#include <ESP8266WiFi.h>
#include <WiFiClientSecure.h>
// #include <ESP8266WebServer.h>
#include <ArduinoJson.h>
#include "FS.h"
#include <LittleFS.h>
#include <uri/UriBraces.h>
#include <PubSubClient.h>
#include <ESPAsyncWebServer.h>
#include "AsyncJson.h"

#ifndef APSSID
#define APSSID "SMART FARMING"
#define APPSK "11111111"
#endif

/* Set these to your desired credentials. */
const char *ssid = APSSID;
const char *password = APPSK;

// ESP8266WebServer server(80);
AsyncWebServer http(3000);

#define LED 2
#define CONFIG_FILENAME F("/config.json")

const char *SSID;
const char *PASSWORD;

// String toJson(JsonVariantConst source);
// void wifiListHandler();
// void wifiConfigHandler();
// void saveConfig(JsonVariantConst source);

// void handleRoot()
// {
//   server.send(200, "text/json", "{\"status\": \"connected\"}");
// }

// void routes()
// {
//   String prefixWifi = "/wifi";
//   server.on(prefixWifi + "/list", HTTP_GET, wifiListHandler);
//   server.on(prefixWifi + "/config", HTTP_POST, wifiConfigHandler);
//   server.on(UriBraces("/led/{}"), HTTP_GET, []()
//             {
//               String p = server.pathArg(0);
//               if (p.equals("off"))
//               {
//                 digitalWrite(LED, HIGH);
//               }
//               else
//               {
//                 digitalWrite(LED, LOW);
//               }
//               StaticJsonDocument<200> resJson;
//               resJson["message"] = "led " + p;
//               server.send(200, "text/json", toJson(resJson)); });
// }

// String toJson(JsonVariantConst source)
// {
//   String json;
//   serializeJson(source, json);
//   return json;
// }

// void wifiListHandler()
// {
//   static double previousTime = millis();
//   double currentTime = millis() - previousTime;
//   DynamicJsonDocument response(1024);

//   if (currentTime >= 5000)
//   {
//     previousTime = (millis() + 5000 - currentTime);
//     String ssid;
//     int32_t rssi;
//     uint8_t encryptionType;
//     uint8_t *bssid;
//     int32_t channel;
//     bool hidden;
//     int scanResult;

//     Serial.println(F("Starting WiFi scan..."));

//     scanResult = WiFi.scanNetworks(/*async=*/false, /*hidden=*/true);

//     if (scanResult == 0)
//     {
//       Serial.println(F("No networks found"));
//       response["message"] = "No networks found";
//       server.send(200, "text/json", toJson(response));
//     }
//     else if (scanResult > 0)
//     {
//       JsonObject root = response.to<JsonObject>();
//       JsonArray data = root.createNestedArray("data");

//       Serial.printf(PSTR("%d networks found:\n"), scanResult);

//       // Print unsorted scan results
//       for (int8_t i = 0; i < scanResult; i++)
//       {
//         JsonObject wifiObj = data.createNestedObject();
//         WiFi.getNetworkInfo(i, ssid, encryptionType, rssi, bssid, channel, hidden);

//         // get extra info
//         const bss_info *bssInfo = WiFi.getScanInfoByIndex(i);
//         String phyMode;
//         const char *wps = "";
//         if (bssInfo)
//         {
//           phyMode.reserve(12);
//           phyMode = F("802.11");
//           String slash;
//           if (bssInfo->phy_11b)
//           {
//             phyMode += 'b';
//             slash = '/';
//           }
//           if (bssInfo->phy_11g)
//           {
//             phyMode += slash + 'g';
//             slash = '/';
//           }
//           if (bssInfo->phy_11n)
//           {
//             phyMode += slash + 'n';
//           }
//           if (bssInfo->wps)
//           {
//             wps = PSTR("WPS");
//           }
//         }
//         switch (WiFi.encryptionType(i))
//         {
//         case ENC_TYPE_TKIP:
//           wifiObj["encryptionType"] = "WPA/PSK";
//           break;
//         case ENC_TYPE_CCMP:
//           wifiObj["encryptionType"] = "WPA2/PSK";
//           break;
//         case ENC_TYPE_WEP:
//           wifiObj["encryptionType"] = "WEP";
//           break;
//         case ENC_TYPE_NONE:
//           wifiObj["encryptionType"] = "Open";
//           break;
//         case ENC_TYPE_AUTO:
//           wifiObj["encryptionType"] = "WPA/WPA2/PSK";
//           break;
//         default:
//           wifiObj["encryptionType"] = "Unknown";
//         }
//         Serial.printf(PSTR("  %02d: [CH %02d] [%02X:%02X:%02X:%02X:%02X:%02X] %ddBm %c %c %-11s %3S %s\n"), i, channel, bssid[0], bssid[1], bssid[2], bssid[3], bssid[4], bssid[5], rssi, (encryptionType == ENC_TYPE_NONE) ? ' ' : '*', hidden ? 'H' : 'V', phyMode.c_str(), wps, ssid.c_str());
//         wifiObj["level"] = WiFi.RSSI(i);
//         wifiObj["ssid"] = WiFi.SSID(i);
//         wifiObj["encrypt"] = WiFi.encryptionType(i) != ENC_TYPE_NONE;
//         yield();
//       }
//     }
//     else
//     {
//       Serial.printf(PSTR("WiFi scan error %d"), scanResult);
//       response["message"] = "WiFi scan error " + scanResult;
//       server.send(200, "text/json", toJson(response));
//     }
//     server.send(200, "text/json", toJson(response));
//   }
//   else
//   {
//     server.send(200, "text/json", toJson(response));
//   }
// }

// void wifiConfigHandler()
// {
//   DynamicJsonDocument reqJson(2048), resJson(2048), configJson(2048);

//   auto error = deserializeJson(reqJson, server.arg("plain"));
//   if (error)
//   {
//     Serial.print(F("deserializeJson() failed with code "));
//     Serial.println(error.c_str());
//     resJson["error"] = error.c_str();
//     server.send(500, "text/json", toJson(resJson));
//   }

//   {
//     File f = LittleFS.open(CONFIG_FILENAME, "r");
//     if (f)
//     {
//       String configStr;
//       while (f.available())
//       {
//         configStr = f.readString();
//       }
//       f.close();
//       auto error = deserializeJson(configJson, configStr);
//       if (error)
//       {
//         Serial.println("Failed to parse config file");
//       }
//     }
//   }

//   resJson["ssid"] = reqJson["ssid"].isNull() || reqJson["ssid"] == "" ? configJson["ssid"] : reqJson["ssid"];
//   resJson["password"] = reqJson["password"].isNull() || reqJson["password"] == "" ? configJson["password"] : reqJson["password"];
//   resJson["mqtt_server"] = reqJson["mqtt_server"].isNull() || reqJson["mqtt_server"] == "" ? configJson["mqtt_server"] : reqJson["mqtt_server"];
//   resJson["mqtt_username"] = reqJson["mqtt_username"].isNull() || reqJson["mqtt_username"] == "" ? configJson["mqtt_username"] : reqJson["mqtt_username"];
//   resJson["mqtt_password"] = reqJson["mqtt_password"].isNull() || reqJson["mqtt_password"] == "" ? configJson["mqtt_password"] : reqJson["mqtt_password"];
//   resJson["mqtt_port"] = reqJson["mqtt_port"].isNull() || reqJson["mqtt_port"] == "" ? configJson["mqtt_port"] : reqJson["mqtt_port"];

//   server.send(200, "text/json", toJson(resJson));
//   saveConfig(resJson);
// }

// void saveConfig(JsonVariantConst source)
// {
//   String json;
//   serializeJson(source, json);

//   File f = LittleFS.open(CONFIG_FILENAME, "w");
//   if (!f)
//   {
//     Serial.println("Failed to open config file for writing");
//     return;
//   }
//   if (f.print(json))
//   {
//     f.close();
//     Serial.println("WriteConfigFile -> file written");
//     delay(2000);
//     WiFi.softAPdisconnect();
//     ESP.restart();
//   }
//   else
//   {
//     f.close();
//     Serial.println("WriteConfigFile -> file failed");
//   }
// }

void scanWifiHandler(AsyncWebServerRequest *request)
{
  AsyncJsonResponse *response = new AsyncJsonResponse();
  JsonObject root = response->getRoot();
  JsonObject data = root.createNestedObject("data");
  JsonArray list = data.createNestedArray("list");

  static double previousTime = millis();
  double currentTime = millis() - previousTime;

  if (currentTime >= 5000)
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
      JsonObject wifiObj = list.createNestedObject();
      for (int8_t i = 0; i < scanResult; i++)
      {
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
        wifiObj["level"] = WiFi.RSSI(i);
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
  response->setLength();
  request->send(response);
}

void setup()
{
  delay(1000);
  Serial.begin(115200);
  pinMode(LED, OUTPUT);

  // if (!LittleFS.begin())
  // {
  //   Serial.println("Failed to mount file system");
  //   return;
  // }

  // File f = LittleFS.open(CONFIG_FILENAME, "r");
  // if (f)
  // {
  //   String configJson;
  //   while (f.available())
  //   {
  //     configJson = f.readString();
  //   }
  //   f.close();

  //   StaticJsonDocument<2048> doc;
  //   auto error = deserializeJson(doc, configJson);
  //   if (error)
  //   {
  //     Serial.println("Failed to parse config file");
  //     LittleFS.remove(CONFIG_FILENAME);
  //     return;
  //   }

  //   SSID = doc["ssid"];
  //   PASSWORD = doc["password"];

  //   // const char *MQTT_SERVER = doc["mqtt_server"];
  //   // const char *MQTT_USERNAME = doc["mqtt_username"];
  //   // const char *MQTT_PASSWORD = doc["mqtt_password"];
  //   // const int MQTT_PORT = doc["mqtt_port"];

  //   WiFi.mode(WIFI_STA);
  //   WiFi.begin(SSID, PASSWORD);
  //   while (WiFi.status() != WL_CONNECTED)
  //   {
  //     delay(500);
  //     Serial.print(".");
  //   }

  //   Serial.println("");
  //   Serial.println("WiFi connected");
  //   Serial.println("IP address: ");
  //   Serial.println(WiFi.localIP());

  //   routes();
  //   server.begin();
  // }
  // else
  // {
  //   Serial.print("Configuring access point...");
  //   /* You can remove the password parameter if you want the AP to be open. */
  //   WiFi.softAP(ssid, password);

  //   IPAddress myIP = WiFi.softAPIP();
  //   Serial.print("AP IP address: ");
  //   Serial.println(myIP);
  //   server.on("/", handleRoot);
  //   routes();
  //   server.begin();
  //   Serial.println("HTTP server started");
  // }
  const char *ssid = "Donny Come Back";
  const char *password = "1qazZAQ1";
  WiFi.mode(WIFI_STA);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED)
  {
    delay(500);
    Serial.print(".");
  }

  Serial.println("");
  Serial.println("WiFi connected");
  Serial.println("IP address: ");
  Serial.println(WiFi.localIP());

  // routes();
  // server.begin();
  String prefixWifi = "/wifi";
  http.on(String(prefixWifi + "/list").c_str(), HTTP_GET, scanWifiHandler);
  http.begin();
}

void loop()
{
  // server.handleClient();
}