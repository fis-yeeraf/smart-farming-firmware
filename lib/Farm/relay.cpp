#include <Farm.h>

Farm &Farm::relay(Relay relay[])
{
  for (size_t i = 0; i < 10; i++)
  {
    currentTimeClose[i] = 0;
    if (relay[i].relayPin)
    {
      _relay[i].relayName = relay[i].relayName;
      _relay[i].relayPin = relay[i].relayPin;
      pinMode(relay[i].relayPin, OUTPUT);

      Serial.print("\nRelay at: ");
      Serial.print(i);
      Serial.print(" pin ");
      Serial.print(_relay[i].relayPin);
      Serial.print(" name ");
      Serial.println(_relay[i].relayName);
    }
  }
  return *this;
}

void Farm::setRelayType(RELAY_TYPE type = RELAY_TYPE::ACTIVE_HIGH)
{
  this->_relayType = type;
}

uint8_t Farm::findRelayPin(const char *relayName)
{
  for (size_t i = 0; i < 10; i++)
  {
    if (strcmp(_relay[i].relayName, relayName) == 0)
    {
      return _relay[i].relayPin;
    }
  }
  return -1;
}

void Farm::relayStatus()
{
  static double previousTime = millis();
  double currentTime = millis() - previousTime;
  if (currentTime >= 1000)
  {
    previousTime = (millis() + 1000 - currentTime);

    for (size_t i = 0; i < 10; i++)
    {
      if (_relay[i].relayPin)
      {
        auto status = digitalRead(_relay[i].relayPin);
        // Serial.print("Relay ");
        // Serial.print(_relay[i].relayName);
        // Serial.printf(": %s\n", status ? "on" : "off");
        if (status)
        {
          if (slotNow && strcmp(_relay[i].relayName, "PUMP") == 0)
            currentTimeClose[i] = millis(); // a slot runs its full length; autoclose counts from slot end
          else
            handleRelayAutoClose(_relay[i].relayName, i);
          publish("relay/status/on", _relay[i].relayName);
        }
        else
        {
          currentTimeClose[i] = millis();
          publish("relay/status/off", _relay[i].relayName);
        }
      }
    }
  }
}

void Farm::setDistance(int distance)
{
  pumpDistance = distance;
  updateConfig(PUMP_DISTANCE, String(distance).c_str());
}

void Farm::setAutoClose(int autoClose)
{
  relayAutoClose = autoClose;
  updateConfig(AUTOCLOSE, String(autoClose).c_str());
}

void Farm::handleRelayAutoClose(const char *relayName, size_t key)
{
  if (!relayAutoClose)
    return;

  // Serial.println("Checking Auto Close");
  unsigned long currentMillis = millis();
  unsigned long timeClose = relayAutoClose * 60000;
  if (currentMillis - currentTimeClose[key] > timeClose)
  {
    currentTimeClose[key] = currentMillis;
    off(relayName);
    return;
  }

  handlePrintCountdown(relayName, currentMillis - currentTimeClose[key]);
}

void Farm::handlePrintCountdown(const char *relayName, unsigned long remaining)
{
  unsigned long timeClose = relayAutoClose * 60;
  unsigned long allSeconds = timeClose - remaining / 1000;
  int runHours = allSeconds / 3600;
  int secsRemaining = allSeconds % 3600;
  int runMinutes = secsRemaining / 60;
  int runSeconds = secsRemaining % 60;
  char buf[21];
  sprintf(buf, "%02d:%02d:%02d", runHours, runMinutes, runSeconds);
  Serial.println(buf);

  DynamicJsonDocument response(1024);
  JsonObject root = response.to<JsonObject>();
  JsonObject data = root.createNestedObject("data");
  JsonObject autoClose = data.createNestedObject("autoClose");
  autoClose["name"] = relayName;
  autoClose["remaining"] = buf;
  String json = toJson(response);
  publish("relay/status/autoClose", json.c_str());
}

void Farm::on(const char *relayName)
{
  auto pin = findRelayPin(relayName);
  if (digitalRead(pin) != HIGH)
  {
    digitalWrite(pin, HIGH);
    Serial.print("ON relay at: ");
    Serial.print(pin);
    Serial.print(" status: ");
    Serial.println(digitalRead(pin));
  }
}

void Farm::off(const char *relayName)
{
  auto pin = findRelayPin(relayName);
  if (digitalRead(pin) != LOW)
  {
    digitalWrite(pin, LOW);
    Serial.print("OFF relay at: ");
    Serial.print(pin);
    Serial.print(" status: ");
    Serial.println(digitalRead(pin));
  }
}

void Farm::pumpOnWithValve(const char *pumpName, const char *valveName)
{
  on(valveName);
  static double previousTime = millis();
  double currentTime = millis() - previousTime;
  sensors_event_t event;
  if (currentTime >= 3000)
  {
    previousTime = (millis() + 3000 - currentTime);
    on(pumpName);
  }
}

void Farm::pumpOffWithValve(const char *pumpName, const char *valveName)
{
  off(valveName);
  static double previousTime = millis();
  double currentTime = millis() - previousTime;
  sensors_event_t event;
  if (currentTime >= 3000)
  {
    previousTime = (millis() + 3000 - currentTime);
    off(pumpName);
  }
}
bool Farm::isOn(const char *relayName)
{
  return digitalRead(findRelayPin(relayName)) == HIGH;
}
