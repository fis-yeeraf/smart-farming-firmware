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