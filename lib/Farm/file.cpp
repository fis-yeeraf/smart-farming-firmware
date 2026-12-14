#include <Farm.h>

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
    const char *configKeySTR[] = {
        "humidity",
        "temperature",
        "distance",
        "autoclose",
        "otaUrl",
        "mode"};
    DynamicJsonDocument configJson(2048);

    configJson[configKeySTR[HUMIDITY]] = initHumidity;
    configJson[configKeySTR[TEMPERATURE]] = initTemperate;
    configJson[configKeySTR[PUMP_DISTANCE]] = pumpDistance;
    configJson[configKeySTR[AUTOCLOSE]] = relayAutoClose;
    configJson[configKeySTR[OTA_URL]] = otaURL;
    configJson[configKeySTR[AUTOMATIC]] = isMode;

    saveConfig(configJson, false);
  }
}

void Farm::bindConfig(DynamicJsonDocument resJson)
{
  const char *configKeySTR[] = {
      "humidity",
      "temperature",
      "distance",
      "autoclose",
      "otaUrl",
      "mode"};

  initHumidity = static_cast<float>(resJson[configKeySTR[HUMIDITY]]);
  initTemperate = static_cast<float>(resJson[configKeySTR[TEMPERATURE]]);
  isMode = (MODE)resJson[configKeySTR[AUTOMATIC]];
  pumpDistance = (int)resJson[configKeySTR[PUMP_DISTANCE]];
  relayAutoClose = (int)resJson[configKeySTR[AUTOCLOSE]];
  otaURL = (String)resJson[configKeySTR[OTA_URL]];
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

void Farm::updateConfig(CONFIG_KEY key, const char *value)
{
  const char *configKeySTR[] = {
      "humidity",
      "temperature",
      "distance",
      "autoclose",
      "otaUrl",
      "mode"};
  DynamicJsonDocument config(2048);
  if (configStr.length())
  {
    boolean err = false;
    config = jsonParse(configStr.c_str(), &err);
    if (err)
    {
      Serial.println("Failed to parse config file");
      config = readConfigFile();
    }
    else
    {
      Serial.println("Read config");
    }
  }
  else
  {
    config = readConfigFile();
    Serial.println("Read file");
  }

  config[configKeySTR[key]] = value;
  // saveConfig(config, false);
  Serial.printf("Write content -> %s\n", toJson(config).c_str());
  configStr = toJson(config);
  readyToSave = true;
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
    delay(2000);
    if (restart)
    {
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
    delay(2000);
    if (restart)
    {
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
    delay(2000);
    if (restart)
    {
      ESP.restart();
    }
  }
  else
  {
    f.close();
    Serial.println("WriteConfigFile -> file failed");
  }
}
