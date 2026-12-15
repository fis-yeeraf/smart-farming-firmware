#include <Farm.h>
#include <ESP8266Ping.h>

void Farm::initWiFi()
{
  WiFi.persistent(false); // Don't save WiFi configuration in flash
  WiFi.mode(WIFI_AP_STA); // own AP always up, so the page is reachable without a router
  WiFi.softAP(AP_SSID, AP_PASSWORD);
  Serial.printf("\nAP %s at %s\n", AP_SSID, WiFi.softAPIP().toString().c_str());

  for (auto &key : wifikeys)
    WiFiMulti.addAP(key.ssid, key.password);
  WiFi.setAutoReconnect(true);

  initTime(); // sets TZ; SNTP syncs whenever internet shows up

  Serial.print("Connecting to router");
  if (WiFiMulti.run(connectTimeoutMs) == WL_CONNECTED) // one try at boot; loop() retries without blocking
  {
    randomSeed(micros());
    Serial.printf("\nWiFi connected ssid %s IP %s\n", WiFi.SSID().c_str(), WiFi.localIP().toString().c_str());
  }
  else
    Serial.println("\nNo router, AP only for now");

  if (MDNS.begin(HOSTNAME))
    Serial.printf("DNS started at: %s.local\n", HOSTNAME);
}

// Non-blocking STA retry: async scan every 5 min while disconnected, then join the first known SSID.
// After 60 s down, stop the SDK's own reconnect loop: its channel hopping drops AP clients.
static unsigned long staDownSince = 0;

void Farm::wifiReconnect()
{
  if (WiFi.status() == WL_CONNECTED)
  {
    staDownSince = 0;
    return;
  }
  if (staDownSince == 0)
    staDownSince = millis();
  if (WiFi.getAutoReconnect() && millis() - staDownSince > 60000)
  {
    Serial.println("Router gone: stop STA retries, keep AP");
    WiFi.setAutoReconnect(false);
    WiFi.disconnect(); // station only; the AP stays up
  }
  static unsigned long lastScan = 0;
  int n = WiFi.scanComplete();
  if (n == WIFI_SCAN_RUNNING)
    return;
  if (n >= 0)
  {
    for (int i = 0; i < n; i++)
      for (auto &key : wifikeys)
        if (WiFi.SSID(i) == key.ssid)
        {
          Serial.printf("Joining %s\n", key.ssid);
          WiFi.setAutoReconnect(true);
          staDownSince = millis();
          WiFi.begin(key.ssid, key.password);
          WiFi.scanDelete();
          return;
        }
    WiFi.scanDelete();
    return;
  }
  if (lastScan == 0 || millis() - lastScan > 300000)
  {
    lastScan = millis();
    WiFi.scanNetworks(/*async=*/true, /*hidden=*/false);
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