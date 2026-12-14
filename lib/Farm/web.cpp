#include <Farm.h>
#include "web_index.h"

// JSON API for the on-board control page. Every POST body is a JSON object.

void Farm::sendJson(int code, JsonVariantConst doc)
{
  server.send(code, "application/json", toJson(doc));
}

void Farm::sendError(int code, const char *field)
{
  StaticJsonDocument<64> doc;
  doc["error"] = field;
  sendJson(code, doc);
}

// Parses the request body into doc; sends 400 and returns false unless it is a JSON object.
bool Farm::readBody(JsonDocument &doc)
{
  if (deserializeJson(doc, server.arg("plain")) || !doc.is<JsonObject>())
  {
    sendError(400, "body");
    return false;
  }
  return true;
}

void Farm::buildStatus(JsonObject root)
{
  root["epoch"] = (long)time(nullptr);
  root["timeKnown"] = timeKnown();
  root["sensorOk"] = sensorOk();
  if (sensorOk())
  {
    root["temp"] = temperature;
    root["hum"] = humidity;
  }
  else
  {
    root["temp"] = nullptr;
    root["hum"] = nullptr;
  }
  root["mode"] = (int)isMode;
  root["pump"] = isOn("PUMP");
  JsonArray arr = root.createNestedArray("slots");
  for (auto &s : slots)
  {
    JsonObject o = arr.createNestedObject();
    o["on"] = s.on;
    o["start"] = s.start;
    o["dur"] = s.dur;
  }
  root["humidity"] = initHumidity;
  root["temperature"] = initTemperate;
  root["distance"] = pumpDistance;
  root["autoclose"] = relayAutoClose;
}

void Farm::handleStatus()
{
  DynamicJsonDocument doc(1024);
  buildStatus(doc.to<JsonObject>());
  sendJson(200, doc);
}

void Farm::handleTime()
{
  StaticJsonDocument<128> body;
  if (!readBody(body))
    return;
  JsonVariant epoch = body["epoch"];
  if (!epoch.is<long>() || epoch.as<long>() < 1704067200)
    return sendError(400, "epoch");
  StaticJsonDocument<64> res;
  res["applied"] = setTimeFromClient((time_t)epoch.as<long>());
  sendJson(200, res);
}

void Farm::handleMode()
{
  StaticJsonDocument<128> body;
  if (!readBody(body))
    return;
  JsonVariant mode = body["mode"];
  if (!mode.is<int>() || mode.as<int>() < MANUAL || mode.as<int>() > TIMER)
    return sendError(400, "mode");
  setMode(mode.as<int>());
  handleStatus();
}

void Farm::handlePump()
{
  StaticJsonDocument<128> body;
  if (!readBody(body))
    return;
  if (!body["on"].is<bool>())
    return sendError(400, "on");
  if (!isModeManual())
    return sendError(409, "mode");
  if (body["on"].as<bool>())
    on("PUMP");
  else
    off("PUMP");
  handleStatus();
}

static bool numberIn(JsonVariantConst v, float lo, float hi)
{
  return v.is<float>() && v.as<float>() >= lo && v.as<float>() <= hi;
}

// Validates every field first; applies nothing unless all are valid.
void Farm::handleSettings()
{
  DynamicJsonDocument body(1024);
  if (!readBody(body))
    return;

  Slot parsed[SLOT_COUNT];
  JsonVariant slotsIn = body["slots"];
  if (!slotsIn.isNull())
  {
    if (!slotsIn.is<JsonArray>() || slotsIn.size() != SLOT_COUNT)
      return sendError(400, "slots");
    for (size_t i = 0; i < SLOT_COUNT; i++)
    {
      JsonVariant s = slotsIn[i];
      if (!s["on"].is<bool>() || !s["start"].is<int>() || !s["dur"].is<int>() ||
          s["start"].as<int>() < 0 || s["dur"].as<int>() < 0)
        return sendError(400, "slots");
      parsed[i] = {s["on"].as<bool>(), (uint16_t)s["start"].as<int>(), (uint16_t)s["dur"].as<int>()};
      if (!validSlot(parsed[i]))
        return sendError(400, "slots");
    }
  }
  if (body.containsKey("humidity") && !numberIn(body["humidity"], 0, 100))
    return sendError(400, "humidity");
  if (body.containsKey("temperature") && !numberIn(body["temperature"], 0, 60))
    return sendError(400, "temperature");
  if (body.containsKey("distance") && !(body["distance"].is<int>() && body["distance"].as<int>() >= 0))
    return sendError(400, "distance");
  if (body.containsKey("autoclose") && !(body["autoclose"].is<int>() && body["autoclose"].as<int>() >= 0))
    return sendError(400, "autoclose");

  if (!slotsIn.isNull())
    setSlots(parsed);
  if (body.containsKey("humidity"))
    setHumidity(body["humidity"].as<float>());
  if (body.containsKey("temperature"))
    setTemperature(body["temperature"].as<float>());
  if (body.containsKey("distance"))
    setDistance(body["distance"].as<int>());
  if (body.containsKey("autoclose"))
    setAutoClose(body["autoclose"].as<int>());
  handleStatus();
}

void Farm::handleIndex()
{
  server.sendHeader("Content-Encoding", "gzip");
  server.send_P(200, PSTR("text/html; charset=utf-8"), (PGM_P)INDEX_GZ, INDEX_GZ_LEN);
}
