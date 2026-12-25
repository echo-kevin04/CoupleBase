package com.example

import com.example.data.*
import com.example.utils.TimeAndCycleUtils
import org.junit.Assert.*
import org.junit.Test

class ExampleUnitTest {

    @Test
    fun verifyBuiltInCatalogsAndDataIntegrity() {
        // 1. Verify all 99 practical & romantic features exist and are numbered 1..99
        assertEquals(99, FEATURES_99_CATALOG.size)
        assertEquals((1..99).toList(), FEATURES_99_CATALOG.map { it.number })

        // 2. Verify all 100 private kitchen dishes exist
        assertEquals(100, MENU_100_DISHES.size)

        // 3. Verify 5 AI agent personas exist
        assertEquals(5, AI_AGENTS.size)
        assertTrue(AI_AGENTS.any { it.id == "steward" })
        assertTrue(AI_AGENTS.any { it.id == "doctor" })
        assertTrue(AI_AGENTS.any { it.id == "tutor" })
        assertTrue(AI_AGENTS.any { it.id == "planner" })
        assertTrue(AI_AGENTS.any { it.id == "puppy" })

        // 4. Verify 7 university demo courses & 12 bilingual flashcards
        assertEquals(7, SAFETY_COURSE_MODULES.size)
        assertEquals(12, ERGONOMICS_BILINGUAL_TERMS.size)
        assertTrue(CHRISTMAS_ROMANTIC_CONFESSIONS.isNotEmpty())
    }

    @Test
    fun verifyScheduleAndCustomWeeksLogic() {
        val customSlot = CourseSlot(
            name = "人机交互导论(双语)",
            room = "A-206",
            startWeek = 1,
            endWeek = 16,
            weekType = "custom",
            customWeeks = listOf(1, 3, 5, 8, 12)
        )
        assertTrue(TimeAndCycleUtils.isCourseActiveInWeek(customSlot, 1))
        assertFalse(TimeAndCycleUtils.isCourseActiveInWeek(customSlot, 2))
        assertTrue(TimeAndCycleUtils.isCourseActiveInWeek(customSlot, 8))
        assertTrue(TimeAndCycleUtils.formatCourseWeeksLabel(customSlot).contains("1,3,5,8,12"))
    }

    @Test
    fun verifyMenstrualCycleWeightedPrediction() {
        val history = listOf(
            PeriodLogItem("2025-10-01", "2025-10-05", 7, "1月"),
            PeriodLogItem("2025-10-30", "2025-11-03", 7, "2月"),
            PeriodLogItem("2025-11-28", "2025-12-02", 7, "3月")
        )
        val result = TimeAndCycleUtils.analyzeMenstrualCycleData(
            history = history,
            defaultCycleLen = 30,
            defaultDuration = 7,
            todayYMD = "2025-11-30"
        )
        assertEquals(30, result.avgCycle)
        assertEquals(7, result.avgDuration)
        assertTrue(result.isDuringPeriod)
        assertEquals(3, result.futurePredictions.size)
    }

    @Test
    fun verifyGaodeGcj02TransformAndDistance() {
        // Demo cities: Shanghai -> Hangzhou
        val (cityALat, cityALon) = TimeAndCycleUtils.wgs84ToGcj02(31.2304, 121.4737)
        val (cityBLat, cityBLon) = TimeAndCycleUtils.wgs84ToGcj02(30.2741, 120.1551)
        assertNotEquals(31.2304, cityALat, 0.00001)
        val distanceKm = TimeAndCycleUtils.calcGeoDistanceKm(cityALat, cityALon, cityBLat, cityBLon)
        assertTrue("Distance between Shanghai and Hangzhou should be ~140-200 km", distanceKm in 140.0..200.0)
    }
}
