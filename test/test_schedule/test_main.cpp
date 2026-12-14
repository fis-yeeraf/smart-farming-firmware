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

int main()
{
  UNITY_BEGIN();
  RUN_TEST(test_inside_and_edges);
  RUN_TEST(test_disabled_slot_ignored);
  RUN_TEST(test_wraps_midnight);
  RUN_TEST(test_any_of_four);
  RUN_TEST(test_valid_slot);
  return UNITY_END();
}
