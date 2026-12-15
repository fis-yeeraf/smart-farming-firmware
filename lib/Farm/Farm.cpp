#include <Farm.h>

Farm::Farm() : _client(_wiFiClient), dht(-1, DHT22), server(-1) {}
Farm::Farm(uint8_t dhtPin, uint8_t dhtType = DHT22) : _client(_wiFiClient), dht(dhtPin, dhtType), server(-1) {}
Farm::Farm(uint8_t dhtPin, uint8_t dhtType = DHT22, uint16_t port = 80) : _client(_wiFiClient), dht(dhtPin, dhtType), server(port) { _port = port; }

void Farm::begin()
{
  initConfig();
  initWiFi();
  initMqtt();
  initDHT();
  initHttp();
}

void Farm::setMode(int mode)
{
  if ((MODE)mode != isMode)
  {
    off("PUMP"); // don't let a slot or sensor pulse keep running into the new mode
    // off("VALVE"); // enable if plumbing needs the valve
    slotNow = false;
  }
  isMode = (MODE)mode;
  updateConfig(AUTOMATIC, String(mode).c_str());
}

bool Farm::isModeManual()
{
  return isMode == 0;
}

bool Farm::isModeAuto()
{
  return isMode == 1;
}

bool Farm::isModeTimer()
{
  return isMode == 2;
}

String Farm::getModeName()
{
  String mode = "";
  switch (isMode)
  {
  case 0:
    mode = "MANUAL";
    break;
  case 1:
    mode = "AUTO";
    break;
  case 2:
    mode = "TIMER";
    break;

  default:
    mode = "Unknown mode";
    break;
  }

  static double previousTime = millis();
  double currentTime = millis() - previousTime;
  if (currentTime >= 1000)
  {
    previousTime = (millis() + 1000 - currentTime);
    publish("mode/get", mode.c_str());
  }

  return mode;
}

void Farm::loop()
{
  unsigned long currentMillis = millis();
  if (!connected() && WiFi.status() == WL_CONNECTED)
  {
    if (currentMillis - lastReconnectAttempt > mqttRetryMs || lastReconnectAttempt == 0)
    {
      lastReconnectAttempt = currentMillis;
      mqttReconnect(); // Try to reconnect
    }
  }
  wifiReconnect();
  _client.loop();
  server.handleClient();
  MDNS.update();
  // timeNow();
  wifiInfo();
  relayStatus();
  getModeName();

  if (readyToSave)
  {
    double currentTime = millis();
    if (currentTime - lastSaveAttempt > 5000)
    {
      lastSaveAttempt = currentTime;
      saveConfig(false);
      readyToSave = false;
      configStr = "";
    }
  }
  else
  {
    lastSaveAttempt = millis();
  }

  if (pumpOnWithValveState)
  {
    pumpOnWithValve("PUMP", "VALVE");
  }

  if (pumpOffWithValveState)
  {
    pumpOffWithValve("PUMP", "VALVE");
  }
}
void Farm::runAutoRule()
{
  bool checkTemp = checkTemperature();
  bool checkHum = checkHumidity();
  if (checkTemp || checkHum)
  {
    static double previousTime = millis();
    double currentTime = millis() - previousTime;
    if (currentTime >= 60000 * pumpDistance)
    {
      previousTime = (millis() + 60000 * (pumpDistance + relayAutoClose) - currentTime);
      on("PUMP");
    }
  }
  else
  {
    off("PUMP");
  }
}

// Daily slots mist on time regardless of the sensor; outside a slot the AUTO rule runs.
void Farm::runTimerMode()
{
  static unsigned long lastCheck = 0;
  if (lastCheck == 0 || millis() - lastCheck >= 1000)
  {
    lastCheck = millis();
    bool was = slotNow;
    slotNow = false;
    if (timeKnown())
    {
      time_t now = time(nullptr);
      struct tm *t = localtime(&now);
      slotNow = slotActive(slots, SLOT_COUNT, t->tm_hour * 60 + t->tm_min);
    }
    if (slotNow) // level-based: re-assert every second (on() is idempotent)
    {
      on("PUMP");
      // pumpOnWithValve("PUMP", "VALVE"); // enable if plumbing needs the valve
    }
    if (!slotNow && was)
    {
      off("PUMP");
      // pumpOffWithValve("PUMP", "VALVE"); // enable if plumbing needs the valve
    }
  }

  if (slotNow)
  {
    readTemperature(); // keep readings fresh for the page
    readHumidity();
  }
  else
  {
    runAutoRule();
  }
}
