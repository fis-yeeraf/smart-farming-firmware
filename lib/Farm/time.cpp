#include <Farm.h>

void Farm::initTime()
{
  settimeofday_cb([this](bool fromSntp)
                  { if (fromSntp) ntpSynced = true; });
  configTime(TIMEZONE, DST, "pool.ntp.org", "time.nist.gov");
}

void Farm::timeNow()
{
  static double previousTime = millis();
  double currentTime = millis() - previousTime;
  if (currentTime >= 1000)
  {
    previousTime = (millis() + 1000 - currentTime);
    time_t now = time(nullptr);
    struct tm *localTime = localtime(&now);

    Serial.print(localTime->tm_mday);
    Serial.print('/');
    Serial.print(localTime->tm_mon + 1);
    Serial.print('/');
    Serial.print(localTime->tm_year - 100);
    Serial.print('-');
    Serial.print(localTime->tm_hour);
    Serial.print(':');
    Serial.print(localTime->tm_min);
    Serial.print(':');
    Serial.print(localTime->tm_sec);
    Serial.print(" Day of Week ");
    if (localTime->tm_wday == 0)
      Serial.println(7);
    else
      Serial.println(localTime->tm_wday);
  }
}
bool Farm::timeKnown()
{
  return time(nullptr) > 1704067200; // after 2024-01-01
}

bool Farm::setTimeFromClient(time_t epoch)
{
  if (ntpSynced)
    return false;
  timeval tv = {epoch, 0};
  settimeofday(&tv, nullptr);
  return true;
}
