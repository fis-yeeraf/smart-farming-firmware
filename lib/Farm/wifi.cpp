#include <Farm.h>
#include <ESP8266Ping.h>

void Farm::initWiFi()
{
  Serial.print("\nConnecting to ");
  Serial.println(ssid);

  WiFi.persistent(false); // Don't save WiFi configuration in flash - optional
  WiFi.mode(WIFI_STA);
  WiFi.disconnect();

  WiFiMulti.addAP(wifikeys[0].ssid, wifikeys[0].password);
  WiFiMulti.addAP(wifikeys[1].ssid, wifikeys[1].password);
  WiFiMulti.addAP(wifikeys[2].ssid, wifikeys[2].password);
  WiFiMulti.addAP(wifikeys[3].ssid, wifikeys[3].password);
  WiFiMulti.addAP(wifikeys[4].ssid, wifikeys[4].password);

  // WiFi.begin(ssid, password);

  while (WiFiMulti.run(connectTimeoutMs) != WL_CONNECTED)
  {
    static double previousTime = millis();
    double currentTime = millis() - previousTime;
    if (currentTime >= 10000)
    {
      wifiAP();
      break;
    }
    Serial.print(".");
    delay(500);
  }
  if (WiFi.status() == WL_CONNECTED)
  {
    randomSeed(micros());
    Serial.printf("\nWiFi connected ssid %s ", WiFi.SSID().c_str());
    Serial.println("IP address: ");
    Serial.println(WiFi.localIP());
    initTime();
  }

  if (MDNS.begin(HOSTNAME, WiFi.localIP()))
  {
    Serial.printf("DNS started at: %s.local\n", HOSTNAME);
  }
}

void Farm::wifiAP()
{
  WiFi.mode(WIFI_AP);
  WiFi.softAP(AP_SSID, AP_PASSWORD);
  IPAddress myIP = WiFi.softAPIP();
  Serial.print("\nAP IP address: ");
  Serial.println(myIP);
}

boolean Farm::ping()
{
  return Ping.ping(PING_HOST);
}

void Farm::wifiInfo()
{
  static double previousTime = millis();
  double currentTime = millis() - previousTime;
  if (currentTime >= 5000) // 1 minuet
  {
    previousTime = (millis() + 5000 - currentTime);

    DynamicJsonDocument response(1024);
    JsonObject root = response.to<JsonObject>();
    JsonObject data = root.createNestedObject("data");
    JsonObject wifiObj = data.createNestedObject("wifi");

    float RssI = WiFi.RSSI();
    RssI = isnan(RssI) ? -100.0 : RssI;
    RssI = min(max(2 * (RssI + 100.0), 0.0), 100.0);
    wifiObj["level"] = RssI;
    wifiObj["ssid"] = WiFi.SSID();
    String json = toJson(response);
    publish("wifi/info", json.c_str());
  }
}