#ifndef FARM_H
#define FARM_H
#include <PubSubClient.h>
// #include <ESP8266WiFi.h>
#include <ESP8266WiFiMulti.h>
#include <ESP8266mDNS.h>
#include <Adafruit_Sensor.h>
#include <DHT.h>
#include <DHT_U.h>
#include "ArduinoJson.h"
#include <ESP8266httpUpdate.h>
// #include <ESPAsyncWebServer.h>
#include <ESP8266WebServer.h>
#include "FS.h"
#include <LittleFS.h>
#include <MistSlots.h>
#include <coredecls.h> // settimeofday_cb
#include <sys/time.h>

#define CONFIG_FILENAME F("/config.json")
#define TIMEZONE 7 * 3600
#define DST 0
#define HOSTNAME "smartfarming"
#define PING_HOST "www.google.com"

enum MODE
{
  MANUAL,
  AUTO,
  TIMER
};

struct Relay
{
  const char *relayName;
  uint8_t relayPin;
};

struct WiFiKey
{
  const char *ssid;
  const char *password;
};

enum RELAY_TYPE
{
  ACTIVE_LOW = LOW,
  ACTIVE_HIGH = HIGH
};

class Farm
{
private:
  MODE isMode = AUTO;
  uint8_t findRelayPin(const char *relayName);
  void subscription();
  DynamicJsonDocument jsonParse(const char *payload, boolean *error);
  DynamicJsonDocument jsonParse(char *payload, boolean *error);
  String toJson(JsonVariantConst source);

  void initConfig();
  void initWiFi();
  void initMqtt();
  void initDHT();
  void initHttp();
  void initTime();
  void wifiReconnect();

  /* HTTP */
  void routes();
  uint16_t _port;

  enum CONFIG_KEY
  {
    HUMIDITY,
    TEMPERATURE,
    PUMP_DISTANCE,
    AUTOCLOSE,
    OTA_URL,
    AUTOMATIC
  };

public:
  Farm();
  Farm(uint8_t dhtPin, uint8_t dhtType);
  Farm(uint8_t dhtPin, uint8_t dhtType, uint16_t port);
  void begin();
  void loop();

  // CONFIG
  String configStr = "";
  bool readyToSave = false;
  unsigned long lastSaveAttempt = 0;
  DynamicJsonDocument readConfigFile();
  void saveConfig(JsonVariantConst sourceJson, bool restart = false);
  void saveConfig(bool restart = false);
  void saveConfig(const String config, bool restart);
  void bindConfig(DynamicJsonDocument resJson);
  void updateConfig(CONFIG_KEY key, const char *value);
  DynamicJsonDocument stagedConfig();
  void stageConfig(JsonVariantConst doc);
  void mergeConfig(JsonObjectConst incoming);

  /* MISTING SLOTS */
  Slot slots[SLOT_COUNT] = {DEFAULT_SLOT, DEFAULT_SLOT, DEFAULT_SLOT, DEFAULT_SLOT};
  void setSlots(const Slot in[SLOT_COUNT]);

  void setMode(int mode);
  bool isModeManual();
  bool isModeAuto();
  bool isModeTimer();
  String getModeName();

  void
  wifiAP();
  boolean ping();
  boolean connected();
  void wifiInfo();
  void mqttReconnect();
  void callback(char *topic, byte *payload, unsigned int length);
  String setTopic(String topic);
  Farm &setTopicArrived(char *topic);
  void setClientID(const char *clientID);
  boolean arrived(String topic);
  void subscribe(String topic);
  void publish(String topic, float payload);
  void publish(String topic, const char *payload);
  String _topicArrived;
  unsigned long lastReconnectAttempt = 0;
  unsigned long mqttRetryMs = 10000; // 10 s after success, 60 s after a failed connect

  void setHumidity(float hum);
  void setTemperature(float temp);
  float readTemperature();
  float readHumidity();
  boolean checkTemperature();
  boolean checkHumidity();
  bool sensorOk(); // true only after the last temperature and humidity reads both succeeded

  /* TIME */
  bool ntpSynced = false;
  bool timeKnown();
  bool setTimeFromClient(time_t epoch); // ignored once NTP has synced

  /* TIMER MODE */
  bool slotNow = false; // a misting slot is active right now
  void runAutoRule();
  void runTimerMode();
  bool isOn(const char *relayName);

  /* RELAY */
  int pumpDistance = 5;   // default auto close 5 minuet;
  int relayAutoClose = 1; // default auto close 1 minuet
  bool pumpOnWithValveState = false;
  bool pumpOffWithValveState = false;
  Farm &relay(Relay relay[]);
  void setDistance(int distance);
  void setAutoClose(int autoClose);
  void setRelayType(RELAY_TYPE type);
  void on(const char *relayName);
  void off(const char *relayName);
  void pumpOnWithValve(const char *pumpName, const char *valveName);
  void pumpOffWithValve(const char *pumpName, const char *valveName);

  /* RGB LED */
  void setRGB(int8_t red, int8_t green, int8_t blue);
  void rgbOn(int16_t red, int16_t green, int16_t blue);
  void rgbOn(int16_t rgb[3]);
  void rgbOff();
  int16_t RED_RGB[3] = {255, 0, 0};
  int16_t GREEN_RGB[3] = {0, 255, 0};

  /* OTA */
  void otaUpdate();
  void setOtaURL(String url);
  boolean firmwareReadyUpdate = true;
  String otaURL = "http://192.168.1.4:3000/ota/update";

protected:
  ESP8266WiFiMulti WiFiMulti;
  WiFiClient _wiFiClient;
  PubSubClient _client;
  const uint32_t connectTimeoutMs = 5000;
  WiFiKey wifikeys[5] = {
      {"IIovephotography_2.4G", "0808650240"},
      {"ILovephotography", "0808650240"},
      {"Donny Come Back", "1qazZAQ1"},
      {"Yeeraf 2G", "24681357"},
      {"Family_2.4G", "2123264312"},
  };
  const char *ssid = "IIovephotography_2.4G";
  const char *password = "0808650240";
  const char *AP_SSID = "SMART FARMING";
  const char *AP_PASSWORD = "11111111";
  const char *mqttServer = "broker.hivemq.com";
  const char *clientID = "IAM_YORK"; // Client ID username+0001
  const int mqttPort = 1883;

  DHT_Unified dht;
  float initHumidity = 80;
  float initTemperate = 30;
  float temperature = 0;
  float humidity = 0;
  bool tempOk = false;
  bool humOk = false;

  RELAY_TYPE _relayType = ACTIVE_HIGH;
  Relay _relay[10];
  uint8_t relayPin;
  unsigned long currentTimeClose[10];
  void relayStatus();
  void handleRelayAutoClose(const char *relayName, size_t key);
  void handlePrintCountdown(const char *relayName, unsigned long remaining);

  int8_t _red,
      _green, _blue;

  // AsyncWebServer http;
  ESP8266WebServer server;
  void scanWifiHandler();

  /* JSON API (web.cpp) */
  void sendJson(int code, JsonVariantConst doc);
  void sendError(int code, const char *field);
  bool readBody(JsonDocument &doc);
  void buildStatus(JsonObject root);
  void handleIndex();
  void handleStatus();
  void handleTime();
  void handleMode();
  void handlePump();
  void handleSettings();

  // TIME
  void timeNow();
};

#endif