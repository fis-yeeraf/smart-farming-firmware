#ifndef MIST_SLOTS_H
#define MIST_SLOTS_H
#include <stdint.h>
#include <stddef.h>

// Daily misting slot: start = minutes since local midnight, dur = minutes.
struct Slot
{
  bool on;
  uint16_t start;
  uint16_t dur;
};

constexpr size_t SLOT_COUNT = 4;

inline bool validSlot(const Slot &s)
{
  return s.start <= 1439 && s.dur >= 1 && s.dur <= 120;
}

// True if any enabled slot covers minuteOfDay; slots may cross midnight.
inline bool slotActive(const Slot *slots, size_t n, uint16_t minuteOfDay)
{
  for (size_t i = 0; i < n; i++)
    if (slots[i].on && (minuteOfDay + 1440 - slots[i].start) % 1440 < slots[i].dur)
      return true;
  return false;
}

#endif
