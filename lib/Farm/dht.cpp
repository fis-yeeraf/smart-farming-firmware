#include <Farm.h>

void Farm::initDHT()
{
  dht.begin();
  sensor_t sensor;
  dht.temperature().getSensor(&sensor);
  dht.humidity().getSensor(&sensor);
}

void Farm::setHumidity(float hum)
{
  this->initHumidity = hum;
  updateConfig(HUMIDITY, String(hum).c_str());
}
void Farm::setTemperature(float temp)
{
  this->initTemperate = temp;
  updateConfig(TEMPERATURE, String(temp).c_str());
}

float Farm::readTemperature()
{
  static double previousTime = millis();
  double currentTime = millis() - previousTime;
  sensors_event_t event;
  if (currentTime >= 2000)
  {
    previousTime = (millis() + 2000 - currentTime);
    dht.temperature().getEvent(&event);
    if (isnan(event.temperature))
    {
      Serial.println(F("Error reading temperature!"));
      tempOk = false;
    }
    else
    {
      Serial.print(F("Temperature: "));
      Serial.print(event.temperature);
      Serial.println(F("°C"));
      this->publish("sensor/temperature/get", event.temperature);
      this->temperature = event.temperature;
      tempOk = true;
    }
  }
  return this->temperature;
}

float Farm::readHumidity()
{
  static double previousTime = millis();
  double currentTime = millis() - previousTime;
  sensors_event_t event;
  if (currentTime >= 2000)
  {
    previousTime = (millis() + 2000 - currentTime);
    dht.humidity().getEvent(&event);
    if (isnan(event.relative_humidity))
    {
      Serial.println(F("Error reading humidity!"));
      humOk = false;
    }
    else
    {
      Serial.print(F("Humidity: "));
      Serial.print(event.relative_humidity);
      Serial.println(F("%"));
      this->publish("sensor/humidity/get", event.relative_humidity);
      this->humidity = event.relative_humidity;
      humOk = true;
    }
  }
  return this->humidity;
}

boolean Farm::checkTemperature()
{
  float t = this->readTemperature();
  if (sensorOk() && t > this->initTemperate)
  {
    return true;
  }
  return false;
}
boolean Farm::checkHumidity()
{
  float h = this->readHumidity();
  if (sensorOk() && h < this->initHumidity)
  {
    return true;
  }
  return false;
}
bool Farm::sensorOk()
{
  return tempOk && humOk;
}
