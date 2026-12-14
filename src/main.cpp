#include <Arduino.h>
#include <Farm.h>

#define DHTPIN D4
#define DHTTYPE DHT22

Relay RELAY[10] = {
    {"PUMP", D5},
    {"VALVE", D6},
    {"RELAY3", D7},
    {"RELAY4", D8}};

Farm farm(DHTPIN, DHTTYPE, 80);

// #define RED D7
// #define GREEN D6
// #define BLUE D5

void setup()
{
  Serial.begin(115200);
  while (!Serial)
    delay(1);

  farm.relay(RELAY);
  // farm.setRGB(RED, GREEN, BLUE);
  farm.begin();

  // farm.on("PUMP");
}

void loop()
{
  farm.loop();
  if (farm.isModeAuto())
  {
    bool checkTemp = farm.checkTemperature();
    bool checkHum = farm.checkHumidity();
    if (checkTemp || checkHum)
    {
      // farm.rgbOn(farm.RED_RGB);
      static double previousTime = millis();
      double currentTime = millis() - previousTime;
      if (currentTime >= 60000 * farm.pumpDistance)
      {
        previousTime = (millis() + 60000 * (farm.pumpDistance + farm.relayAutoClose) - currentTime);
        farm.on("PUMP");
      }
    }
    else
    {
      // farm.rgbOn(farm.GREEN_RGB);
      farm.off("PUMP");
    }
  }
  else
  {
    farm.readHumidity();
    farm.readTemperature();
  }
}