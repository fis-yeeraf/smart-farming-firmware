#include <Farm.h>

void Farm::setRGB(int8_t red, int8_t green, int8_t blue)
{
  _red = red;
  _green = green;
  _blue = blue;
  pinMode(red, OUTPUT);
  pinMode(green, OUTPUT);
  pinMode(blue, OUTPUT);
}

void Farm::rgbOn(int16_t red, int16_t green, int16_t blue)
{
  analogWrite(_red, red);
  analogWrite(_green, green);
  analogWrite(_blue, blue);
}

void Farm::rgbOn(int16_t rgb[3])
{
  rgbOn(rgb[0], rgb[1], rgb[2]);
}

void Farm::rgbOff()
{
  analogWrite(_red, 0);
  analogWrite(_green, 0);
  analogWrite(_blue, 0);
}