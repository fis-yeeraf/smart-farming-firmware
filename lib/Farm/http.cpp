#include <Farm.h>

String Farm::toJson(JsonVariantConst source)
{
  String json;
  serializeJson(source, json);
  return json;
}

// void notFound(AsyncWebServerRequest *request)
// {
//   AsyncJsonResponse *response = new AsyncJsonResponse();
//   JsonObject root = response->getRoot();
//   root["status"] = 404;
//   root["message"] = "Not found";
//   response->setCode(404);
//   response->setLength();
//   request->send(response);
// }

void Farm::initHttp()
{
  routes();
  // http.begin();
  server.begin();
  Serial.println("HTTP Server is ready...");
}

void Farm::scanWifiHandler()
{
  DynamicJsonDocument response(1024);
  JsonObject root = response.to<JsonObject>();
  JsonObject data = root.createNestedObject("data");
  JsonArray list = data.createNestedArray("list");

  static double previousTime = millis();
  double currentTime = millis() - previousTime;

  if (currentTime >= 5000 || currentTime == 0)
  {
    previousTime = (millis() + 5000 - currentTime);
    String ssid;
    int32_t rssi;
    uint8_t encryptionType;
    uint8_t *bssid;
    int32_t channel;
    bool hidden;
    int scanResult;

    Serial.println(F("Starting WiFi scan..."));

    scanResult = WiFi.scanNetworks(/*async=*/false, /*hidden=*/true);
    if (scanResult == 0)
    {
      Serial.println(F("No networks found"));
      root["message"] = "No networks found";
    }
    else if (scanResult > 0)
    {
      for (int8_t i = 0; i < scanResult; i++)
      {
        JsonObject wifiObj = list.createNestedObject();
        WiFi.getNetworkInfo(i, ssid, encryptionType, rssi, bssid, channel, hidden);
        switch (WiFi.encryptionType(i))
        {
        case ENC_TYPE_TKIP:
          wifiObj["encryptionType"] = "WPA/PSK";
          break;
        case ENC_TYPE_CCMP:
          wifiObj["encryptionType"] = "WPA2/PSK";
          break;
        case ENC_TYPE_WEP:
          wifiObj["encryptionType"] = "WEP";
          break;
        case ENC_TYPE_NONE:
          wifiObj["encryptionType"] = "Open";
          break;
        case ENC_TYPE_AUTO:
          wifiObj["encryptionType"] = "WPA/WPA2/PSK";
          break;
        default:
          wifiObj["encryptionType"] = "Unknown";
        }
        float RssI = WiFi.RSSI(i);
        RssI = isnan(RssI) ? -100.0 : RssI;
        RssI = min(max(2 * (RssI + 100.0), 0.0), 100.0);
        wifiObj["level"] = RssI;
        wifiObj["ssid"] = WiFi.SSID(i);
        wifiObj["encrypt"] = WiFi.encryptionType(i) != ENC_TYPE_NONE;
        yield();
      }
    }
    else
    {
      Serial.printf(PSTR("WiFi scan error %d"), scanResult);
      root["message"] = "WiFi scan error " + scanResult;
    }
  }

  root["status"] = 200;
  server.send(200, "text/json", toJson(response));
}

void Farm::routes()
{
  // http.onNotFound(notFound);
  String prefixWifi = "/wifi";
  server.on(String(prefixWifi + "/list").c_str(), HTTP_GET, [this]()
            { this->scanWifiHandler(); });
  server.on("/", HTTP_GET, [this]()
            { handleIndex(); });
  server.on("/api/status", HTTP_GET, [this]()
            { handleStatus(); });
  server.on("/api/time", HTTP_POST, [this]()
            { handleTime(); });
  server.on("/api/mode", HTTP_POST, [this]()
            { handleMode(); });
  server.on("/api/pump", HTTP_POST, [this]()
            { handlePump(); });
  server.on("/api/settings", HTTP_POST, [this]()
            { handleSettings(); });
}