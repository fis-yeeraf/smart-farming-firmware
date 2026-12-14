#include <Farm.h>

void Farm::initMqtt()
{
  _client.setServer(mqttServer, mqttPort);
  _client.setSocketTimeout(2); // keep loop() responsive when there is no internet
  _wiFiClient.setTimeout(2000);
  _client.setCallback([this](char *topic, byte *payload, unsigned int length)
                      { this->callback(topic, payload, length); });
}

void Farm::subscription()
{
  subscribe("mode/set");
  subscribe("config/get");
  subscribe("config/set");
  subscribe("timer/distance/set");
  subscribe("timer/autoclose/set");
  subscribe("sensor/humidity/set");
  subscribe("sensor/temperature/set");
  subscribe("status/is_connected");
  subscribe("sensor/rgb/set");
  subscribe("relay/on");
  subscribe("relay/off");
  subscribe("ota/set/url");
  subscribe("ota/update");
}

boolean Farm::connected()
{
  return _client.connected();
}

void Farm::setClientID(const char *clientID)
{
  this->clientID = clientID;
}

void Farm::callback(char *topic, byte *payload, unsigned int length)
{
  payload[length] = '\0';
  String _message = String((char *)payload);
  this->setTopicArrived(topic);

  Serial.print("Message arrived in topic: ");
  Serial.println(topic);
  Serial.print("Message: ");
  Serial.println(_message);

  if (arrived("mode/set"))
  {
    int mode = _message.toInt();
    setMode(mode);
  }
  if (arrived("config/get"))
  {
    DynamicJsonDocument configJson = readConfigFile();
    publish("config/list", toJson(configJson).c_str());
    Serial.printf("Published config: %s\n", toJson(configJson).c_str());
  }
  if (arrived("config/set"))
  {
    boolean err = false;
    DynamicJsonDocument incoming = jsonParse((char *)payload, &err);
    if (err || !incoming.is<JsonObject>())
      Serial.println("config/set: expected a JSON object");
    else
      mergeConfig(incoming.as<JsonObjectConst>());
  }

  if (this->arrived("status/is_connected"))
  {
    this->publish("status/connected", "connected");
  }
  if (this->arrived("sensor/humidity/set"))
  {
    this->setHumidity(_message.toFloat());
  }
  if (this->arrived("sensor/temperature/set"))
  {
    this->setTemperature(_message.toFloat());
  }
  if (arrived("timer/distance/set"))
  {
    setDistance(_message.toInt());
  }
  if (arrived("timer/autoclose/set"))
  {
    setAutoClose(_message.toInt());
  }

  if (this->arrived("sensor/rgb/set"))
  {
    boolean err = false;
    DynamicJsonDocument reqJson = jsonParse((char *)payload, &err);
    if (!err)
    {
      int16_t r = reqJson["r"];
      int16_t g = reqJson["g"];
      int16_t b = reqJson["b"];
      rgbOn(r, g, b);
    }
  }
  if (this->arrived("relay/on"))
  {
    on(_message.c_str());
    this->publish("relay/status/on", _message.c_str());
  }
  if (this->arrived("relay/off"))
  {
    off(_message.c_str());
    this->publish("relay/status/off", _message.c_str());
  }
  if (arrived("ota/set/url"))
  {
    setOtaURL(_message);
  }
  if (arrived("ota/update"))
  {
    otaUpdate();
  }
}

DynamicJsonDocument Farm::jsonParse(char *payload, boolean *error)
{
  return jsonParse((const char *)payload, error);
}

// Parses from a const pointer so ArduinoJson copies strings: the document must outlive
// the source buffer (e.g. readConfigFile returns it after its String is freed).
DynamicJsonDocument Farm::jsonParse(const char *payload, boolean *err)
{
  DynamicJsonDocument reqJson(2048);
  auto error = deserializeJson(reqJson, payload);
  if (error)
  {
    Serial.print(F("deserializeJson() failed with code "));
    Serial.println(error.c_str());
    *err = true;
  }

  return reqJson;
}

void Farm::mqttReconnect()
{
  Serial.println("MQTT reconnecting");
  String clientId = "ESP8266Client-";
  clientId += String(random(0xffff), HEX);
  if (_client.connect(clientId.c_str()))
  {
    Serial.println("MQTT connected");
    mqttRetryMs = 10000;
    publish("sensor/humidity/default", this->initHumidity);
    publish("sensor/temperature/default", this->initTemperate);
    subscription();
    Serial.println("Topic Subscribed");
  }
  else
  {
    mqttRetryMs = 60000;
    Serial.print("failed, rc=");
    Serial.print(_client.state());
    Serial.println(" try again in 60 seconds");
  }
}

String Farm::setTopic(String topic)
{
  if (this->clientID != NULL)
  {
    String _topic = String(this->clientID) + "/" + topic;
    return _topic;
  }
  return topic;
}

Farm &Farm::setTopicArrived(char *topic)
{
  this->_topicArrived = String(topic);
  return *this;
}

void Farm::publish(String topic, const char *payload)
{
  if (_client.connected())
  {
    _client.publish(setTopic(topic).c_str(), payload);
    // Serial.printf("Published to %s", setTopic(topic).c_str());
    // Serial.printf("\nMessage: %s\n", payload);
  }
}

void Farm::publish(String topic, float payload)
{
  if (_client.connected())
  {
    String _payload;
    _payload.concat(payload);
    _client.publish(setTopic(topic).c_str(), _payload.c_str());
  }
}

void Farm::subscribe(String topic)
{
  _client.subscribe(setTopic(topic).c_str());
}

boolean Farm::arrived(String topic)
{
  return this->_topicArrived.equals(setTopic(topic).c_str());
}