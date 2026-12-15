#include <unity.h>
#include <MistSlots.h>

void setUp() {}
void tearDown() {}

void test_inside_and_edges()
{
  Slot s[] = {{true, 360, 10}};
  TEST_ASSERT_FALSE(slotActive(s, 1, 359));
  TEST_ASSERT_TRUE(slotActive(s, 1, 360));
  TEST_ASSERT_TRUE(slotActive(s, 1, 369));
  TEST_ASSERT_FALSE(slotActive(s, 1, 370));
}

void test_disabled_slot_ignored()
{
  Slot s[] = {{false, 360, 10}};
  TEST_ASSERT_FALSE(slotActive(s, 1, 365));
}

void test_wraps_midnight()
{
  Slot s[] = {{true, 1430, 20}};
  TEST_ASSERT_FALSE(slotActive(s, 1, 1429));
  TEST_ASSERT_TRUE(slotActive(s, 1, 1439));
  TEST_ASSERT_TRUE(slotActive(s, 1, 0));
  TEST_ASSERT_TRUE(slotActive(s, 1, 9));
  TEST_ASSERT_FALSE(slotActive(s, 1, 10));
}

void test_any_of_four()
{
  Slot s[SLOT_COUNT] = {{false, 0, 1}, {true, 600, 5}, {false, 0, 1}, {true, 1000, 1}};
  TEST_ASSERT_TRUE(slotActive(s, SLOT_COUNT, 602));
  TEST_ASSERT_TRUE(slotActive(s, SLOT_COUNT, 1000));
  TEST_ASSERT_FALSE(slotActive(s, SLOT_COUNT, 1001));
}

void test_valid_slot()
{
  TEST_ASSERT_TRUE(validSlot({true, 1439, 120}));
  TEST_ASSERT_FALSE(validSlot({true, 1440, 10}));
  TEST_ASSERT_FALSE(validSlot({true, 0, 0}));
  TEST_ASSERT_FALSE(validSlot({true, 0, 121}));
}

void test_default_slot_is_valid()
{
  // A fresh board's disabled slots must pass validation, or the page can't save at all.
  TEST_ASSERT_TRUE(validSlot(DEFAULT_SLOT));
  TEST_ASSERT_FALSE(DEFAULT_SLOT.on);
}

void test_slot_from_input_rejects_before_narrowing()
{
  Slot s;
  TEST_ASSERT_FALSE(slotFromInput(true, 65546, 10, s)); // would wrap to start 10 as uint16_t
  TEST_ASSERT_FALSE(slotFromInput(true, 10, 65537, s)); // would wrap to dur 1
  TEST_ASSERT_FALSE(slotFromInput(true, -1, 10, s));
  TEST_ASSERT_FALSE(slotFromInput(true, 10, 0, s));
  TEST_ASSERT_TRUE(slotFromInput(true, 1439, 120, s));
  TEST_ASSERT_EQUAL_UINT16(1439, s.start);
  TEST_ASSERT_EQUAL_UINT16(120, s.dur);
}

int main()
{
  UNITY_BEGIN();
  RUN_TEST(test_inside_and_edges);
  RUN_TEST(test_disabled_slot_ignored);
  RUN_TEST(test_wraps_midnight);
  RUN_TEST(test_any_of_four);
  RUN_TEST(test_valid_slot);
  RUN_TEST(test_default_slot_is_valid);
  RUN_TEST(test_slot_from_input_rejects_before_narrowing);
  return UNITY_END();
}
