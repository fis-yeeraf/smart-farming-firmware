#include <Farm.h>

// Same order as Farm::CONFIG_KEY.
static const char *const CONFIG_KEYS[] = {"humidity", "temperature", "distance", "autoclose", "otaUrl", "mode"};

static void writeSlots(JsonArray arr, const Slot *slots)
{
  for (size_t i = 0; i < SLOT_COUNT; i++)
  {
    JsonObject o = arr.createNestedObject();
    o["on"] = slots[i].on;
    o["start"] = slots[i].start;
    o["dur"] = slots[i].dur;
  }
}

void Farm::initConfig()
{
  if (!LittleFS.begin())
  {
    Serial.println("Failed to mount file system");
    return;
  }

  // LittleFS.remove(CONFIG_FILENAME);

  File f = LittleFS.open(CONFIG_FILENAME, "r");
  if (f)
  {
    String file;
    while (f.available())
    {
      file = f.readString();
    }
    f.close();

    boolean err = false;
    DynamicJsonDocument resJson = jsonParse(file.c_str(), &err);
    if (err)
    {
      Serial.println("Failed to parse config file");
      LittleFS.remove(CONFIG_FILENAME);
      return;
    }

    bindConfig(resJson);
  }
  else
  {
    DynamicJsonDocument configJson(2048);

    configJson[CONFIG_KEYS[HUMIDITY]] = initHumidity;
    configJson[CONFIG_KEYS[TEMPERATURE]] = initTemperate;
    configJson[CONFIG_KEYS[PUMP_DISTANCE]] = pumpDistance;
    configJson[CONFIG_KEYS[AUTOCLOSE]] = relayAutoClose;
    configJson[CONFIG_KEYS[OTA_URL]] = otaURL;
    configJson[CONFIG_KEYS[AUTOMATIC]] = isMode;
    writeSlots(configJson.createNestedArray("slots"), slots);

    saveConfig(configJson, false);
  }
}

void Farm::bindConfig(DynamicJsonDocument resJson)
{
  // Read only keys that are present, so a partial or older file keeps current values.
  if (resJson.containsKey(CONFIG_KEYS[HUMIDITY]))
    initHumidity = resJson[CONFIG_KEYS[HUMIDITY]].as<float>();
  if (resJson.containsKey(CONFIG_KEYS[TEMPERATURE]))
    initTemperate = resJson[CONFIG_KEYS[TEMPERATURE]].as<float>();
  if (resJson.containsKey(CONFIG_KEYS[AUTOMATIC]))
  {
    int mode = resJson[CONFIG_KEYS[AUTOMATIC]].as<int>(); // also parses "1" as stored by updateConfig
    if (mode >= MANUAL && mode <= TIMER) // config/set comes from a public broker
      isMode = (MODE)mode;
  }
  if (resJson.containsKey(CONFIG_KEYS[PUMP_DISTANCE]))
    pumpDistance = resJson[CONFIG_KEYS[PUMP_DISTANCE]].as<int>();
  if (resJson.containsKey(CONFIG_KEYS[AUTOCLOSE]))
    relayAutoClose = resJson[CONFIG_KEYS[AUTOCLOSE]].as<int>();
  if (resJson.containsKey(CONFIG_KEYS[OTA_URL]))
    otaURL = resJson[CONFIG_KEYS[OTA_URL]].as<String>();

  JsonArrayConst arr = resJson["slots"].as<JsonArrayConst>();
  for (size_t i = 0; i < SLOT_COUNT && i < arr.size(); i++)
  {
    Slot s = {arr[i]["on"].as<bool>(), arr[i]["start"].as<uint16_t>(), arr[i]["dur"].as<uint16_t>()};
    if (validSlot(s))
      slots[i] = s;
  }
}

DynamicJsonDocument Farm::readConfigFile()
{
  DynamicJsonDocument configJson(2048);
  File f = LittleFS.open(CONFIG_FILENAME, "r");
  if (f)
  {
    String file;
    while (f.available())
    {
      file = f.readString();
    }
    f.close();

    boolean err = false;
    configJson = jsonParse(file.c_str(), &err);
    if (err)
    {
      Serial.println("Failed to parse config file");
      LittleFS.remove(CONFIG_FILENAME);
      return configJson;
    }
    return configJson;
  }
  return configJson;
}

DynamicJsonDocument Farm::stagedConfig()
{
  if (configStr.length())
  {
    boolean err = false;
    DynamicJsonDocument staged = jsonParse(configStr.c_str(), &err);
    if (!err)
      return staged;
  }
  return readConfigFile();
}

void Farm::stageConfig(JsonVariantConst doc)
{
  configStr = toJson(doc);
  readyToSave = true;
}

void Farm::updateConfig(CONFIG_KEY key, const char *value)
{
  DynamicJsonDocument config = stagedConfig();
  config[CONFIG_KEYS[key]] = value;
  stageConfig(config);
}

void Farm::setSlots(const Slot in[SLOT_COUNT])
{
  for (size_t i = 0; i < SLOT_COUNT; i++)
    slots[i] = in[i];
  DynamicJsonDocument config = stagedConfig();
  config.remove("slots");
  writeSlots(config.createNestedArray("slots"), slots);
  stageConfig(config);
}

void Farm::mergeConfig(JsonObjectConst incoming)
{
  DynamicJsonDocument config = stagedConfig();
  for (JsonPairConst kv : incoming)
    config[kv.key()] = kv.value();
  MODE before = isMode;
  bindConfig(config);
  if (isMode != before)
  {
    off("PUMP");
    slotNow = false;
  }
  saveConfig(toJson(config), false);
  configStr = "";
  readyToSave = false;
}

void Farm::saveConfig(JsonVariantConst sourceJson, bool restart)
{
  String json = toJson(sourceJson);

  File f = LittleFS.open(CONFIG_FILENAME, "w");
  if (!f)
  {
    Serial.println("Failed to open config file for writing");
    return;
  }
  if (f.print(json))
  {
    f.close();
    Serial.println("WriteConfigFile -> file written");
    Serial.printf("Write content -> %s\n", json.c_str());
    publish("config/list", json.c_str());
    if (restart)
    {
      delay(2000);
      ESP.restart();
    }
  }
  else
  {
    f.close();
    Serial.println("WriteConfigFile -> file failed");
  }
}

void Farm::saveConfig(bool restart)
{
  File f = LittleFS.open(CONFIG_FILENAME, "w");
  if (!f)
  {
    Serial.println("Failed to open config file for writing");
    return;
  }
  if (f.print(configStr))
  {
    f.close();
    Serial.println("WriteConfigFile -> file written");
    Serial.printf("Write content -> %s\n", configStr.c_str());
    publish("config/list", configStr.c_str());
    if (restart)
    {
      delay(2000);
      ESP.restart();
    }
  }
  else
  {
    f.close();
    Serial.println("WriteConfigFile -> file failed");
  }
}

void Farm::saveConfig(const String config, bool restart)
{
  File f = LittleFS.open(CONFIG_FILENAME, "w");
  if (!f)
  {
    Serial.println("Failed to open config file for writing");
    return;
  }
  if (f.print(config))
  {
    f.close();
    Serial.println("WriteConfigFile -> file written");
    Serial.printf("Write content -> %s\n", config.c_str());
    publish("config/list", config.c_str());
    if (restart)
    {
      delay(2000);
      ESP.restart();
    }
  }
  else
  {
    f.close();
    Serial.println("WriteConfigFile -> file failed");
  }
}
