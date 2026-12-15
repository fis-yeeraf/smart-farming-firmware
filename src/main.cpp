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
    farm.runAutoRule();
  else if (farm.isModeTimer())
    farm.runTimerMode();
  else
  {
    farm.readHumidity();
    farm.readTemperature();
  }
}
