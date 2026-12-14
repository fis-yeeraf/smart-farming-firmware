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

// Default for an unused slot: off, but valid, so saving the whole slot list never fails on it.
constexpr Slot DEFAULT_SLOT = {false, 0, 10};

inline bool validSlot(const Slot &s)
{
  return s.start <= 1439 && s.dur >= 1 && s.dur <= 120;
}

// Builds a slot from untrusted input. Ranges are checked before narrowing to uint16_t.
inline bool slotFromInput(bool on, long start, long dur, Slot &out)
{
  if (start < 0 || start > 1439 || dur < 1 || dur > 120)
    return false;
  out = {on, (uint16_t)start, (uint16_t)dur};
  return true;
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
