package com.example.utils

import android.media.AudioManager
import android.media.ToneGenerator
import com.example.data.CourseSlot
import com.example.data.PERIOD_TIME_SLOTS
import com.example.data.PeriodLogItem
import com.example.data.SemesterSchedule
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale
import java.util.TimeZone
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.floor
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt
import kotlin.math.sin
import kotlin.math.sqrt

data class DurationParts(
    val days: Long,
    val hours: Long,
    val minutes: Long,
    val seconds: Long,
    val isPast: Boolean = false
)

data class CourseStatusInfo(
    val statusText: String,
    val currentCourse: String,
    val nextCourse: String,
    val currentWeek: Int
)

data class FutureCyclePrediction(
    val cycleIndex: Int,
    val startYMD: String,
    val endYMD: String,
    val startCN: String,
    val endCN: String
)

data class PeriodAnalysisResult(
    val avgCycle: Int,
    val avgDuration: Int,
    val lastStartYMD: String,
    val lastEndYMD: String,
    val nextStartYMD: String,
    val nextEndYMD: String,
    val daysUntilNext: Int,
    val currentDayInCycle: Int,
    val phaseTitle: String,
    val phaseBadge: String,
    val phaseCareTip: String,
    val isDuringPeriod: Boolean,
    val isPrePeriodAlert: Boolean,
    val futurePredictions: List<FutureCyclePrediction>
)

object TimeAndCycleUtils {

    val BEIJING_TZ: TimeZone = TimeZone.getTimeZone("Asia/Shanghai")

    // Love start time: 2025-05-20 00:00:00 BJT (Matches web app LOVE_START_MS)
    const val LOVE_START_YMD = "2025-05-20"

    fun getBeijingCalendar(timeMillis: Long = System.currentTimeMillis()): Calendar {
        return Calendar.getInstance(BEIJING_TZ).apply {
            timeInMillis = timeMillis
        }
    }

    fun formatDateToYMD(cal: Calendar = getBeijingCalendar()): String {
        val y = cal.get(Calendar.YEAR)
        val m = cal.get(Calendar.MONTH) + 1
        val d = cal.get(Calendar.DAY_OF_MONTH)
        return String.format(Locale.US, "%04d-%02d-%02d", y, m, d)
    }

    fun formatTimeHM(cal: Calendar = getBeijingCalendar()): String {
        val h = cal.get(Calendar.HOUR_OF_DAY)
        val m = cal.get(Calendar.MINUTE)
        return String.format(Locale.US, "%02d:%02d", h, m)
    }

    fun formatDateTimeCN(cal: Calendar = getBeijingCalendar()): String {
        val m = cal.get(Calendar.MONTH) + 1
        val d = cal.get(Calendar.DAY_OF_MONTH)
        val h = cal.get(Calendar.HOUR_OF_DAY)
        val min = cal.get(Calendar.MINUTE)
        return String.format(Locale.CHINA, "%02d月%02d日 %02d:%02d", m, d, h, min)
    }

    fun parseYMD(ymd: String): Calendar {
        val cal = getBeijingCalendar()
        val parts = ymd.trim().split("-")
        if (parts.size == 3) {
            val y = parts[0].toIntOrNull() ?: 2026
            val m = (parts[1].toIntOrNull() ?: 1) - 1
            val d = parts[2].toIntOrNull() ?: 1
            cal.set(y, m, d, 0, 0, 0)
            cal.set(Calendar.MILLISECOND, 0)
        }
        return cal
    }

    fun addDaysToYMD(ymd: String, deltaDays: Int): String {
        val cal = parseYMD(ymd)
        cal.add(Calendar.DAY_OF_MONTH, deltaDays)
        return formatDateToYMD(cal)
    }

    fun formatCN(ymd: String): String {
        val parts = ymd.split("-")
        return if (parts.size == 3) {
            "${parts[1].toIntOrNull() ?: parts[1]}月${parts[2].toIntOrNull() ?: parts[2]}日"
        } else {
            ymd
        }
    }

    fun daysBetweenYMD(startYMD: String, endYMD: String): Int {
        val c1 = parseYMD(startYMD).timeInMillis
        val c2 = parseYMD(endYMD).timeInMillis
        val diff = c2 - c1
        return (diff / (1000L * 60 * 60 * 24)).toInt()
    }

    fun getLoveDurationParts(nowMillis: Long = System.currentTimeMillis()): DurationParts {
        val startCal = parseYMD(LOVE_START_YMD)
        val diffMs = abs(nowMillis - startCal.timeInMillis)
        val totalSec = diffMs / 1000L
        val days = totalSec / 86400L
        val hours = (totalSec % 86400L) / 3600L
        val minutes = (totalSec % 3600L) / 60L
        val seconds = totalSec % 60L
        return DurationParts(days, hours, minutes, seconds, isPast = nowMillis >= startCal.timeInMillis)
    }

    fun getTargetCountdownParts(targetIsoOrYMD: String, nowMillis: Long = System.currentTimeMillis()): DurationParts {
        val targetMillis = try {
            if (targetIsoOrYMD.contains("T")) {
                val clean = targetIsoOrYMD.replace("T", " ").take(16)
                val sdf = SimpleDateFormat("yyyy-MM-dd HH:mm", Locale.US).apply {
                    timeZone = BEIJING_TZ
                }
                sdf.parse(clean)?.time ?: (nowMillis + 7 * 86400000L)
            } else {
                parseYMD(targetIsoOrYMD).timeInMillis
            }
        } catch (_: Exception) {
            nowMillis + 7 * 86400000L
        }
        val diff = targetMillis - nowMillis
        if (diff <= 0L) {
            return DurationParts(0, 0, 0, 0, isPast = true)
        }
        val totalSec = diff / 1000L
        return DurationParts(
            days = totalSec / 86400L,
            hours = (totalSec % 86400L) / 3600L,
            minutes = (totalSec % 3600L) / 60L,
            seconds = totalSec % 60L,
            isPast = false
        )
    }

    fun getAnnualCountdown(month: Int, day: Int, nowCal: Calendar = getBeijingCalendar()): Int {
        val today = getBeijingCalendar(nowCal.timeInMillis).apply {
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }
        val target = getBeijingCalendar(nowCal.timeInMillis).apply {
            set(Calendar.MONTH, month - 1)
            set(Calendar.DAY_OF_MONTH, day)
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }
        if (target.timeInMillis < today.timeInMillis) {
            target.add(Calendar.YEAR, 1)
        }
        return ((target.timeInMillis - today.timeInMillis) / 86400000L).toInt()
    }

    fun getMonthlyFourthCountdown(nowCal: Calendar = getBeijingCalendar()): Int {
        val today = getBeijingCalendar(nowCal.timeInMillis).apply {
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }
        val target = getBeijingCalendar(nowCal.timeInMillis).apply {
            set(Calendar.DAY_OF_MONTH, 4)
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }
        if (target.timeInMillis < today.timeInMillis) {
            target.add(Calendar.MONTH, 1)
        }
        return ((target.timeInMillis - today.timeInMillis) / 86400000L).toInt()
    }

    // Academic Week Calculation (1..20)
    fun getAcademicWeekNumber(semesterStartYMD: String, targetYMD: String = formatDateToYMD()): Int {
        val diffDays = daysBetweenYMD(semesterStartYMD, targetYMD)
        if (diffDays < 0) return 1
        val week = (diffDays / 7) + 1
        return week.coerceIn(1, 20)
    }

    fun isCourseActiveInWeek(course: CourseSlot, weekNumber: Int): Boolean {
        if (course.name.isBlank()) return false
        if (course.excludedWeeks.contains(weekNumber)) return false
        return when (course.weekType) {
            "custom" -> {
                if (course.customWeeks.isNotEmpty()) {
                    course.customWeeks.contains(weekNumber)
                } else {
                    weekNumber in course.startWeek..course.endWeek
                }
            }
            "odd" -> weekNumber in course.startWeek..course.endWeek && (weekNumber % 2 == 1)
            "even" -> weekNumber in course.startWeek..course.endWeek && (weekNumber % 2 == 0)
            else -> weekNumber in course.startWeek..course.endWeek
        }
    }

    fun formatCourseWeeksLabel(course: CourseSlot): String {
        return when (course.weekType) {
            "custom" -> {
                val sorted = course.customWeeks.sorted()
                if (sorted.isEmpty()) "${course.startWeek}-${course.endWeek}周"
                else "自定义:${sorted.joinToString(",")}周"
            }
            "odd" -> "${course.startWeek}-${course.endWeek}单周"
            "even" -> "${course.startWeek}-${course.endWeek}双周"
            else -> "${course.startWeek}-${course.endWeek}周"
        }
    }

    fun getCurrentAndNextCourse(
        schedule: SemesterSchedule,
        semesterStartYMD: String,
        cal: Calendar = getBeijingCalendar()
    ): CourseStatusInfo {
        val weekNum = getAcademicWeekNumber(semesterStartYMD, formatDateToYMD(cal))
        // Calendar.DAY_OF_WEEK: SUNDAY=1, MONDAY=2 .. SATURDAY=7 -> convert to 0=Sun, 1=Mon..6=Sat
        val dow = cal.get(Calendar.DAY_OF_WEEK) - 1
        val dayCourses = schedule[dow] ?: emptyMap()
        val nowMinutes = cal.get(Calendar.HOUR_OF_DAY) * 60 + cal.get(Calendar.MINUTE)

        var currentText = "当前无课 · 自由甜蜜时光 ✨"
        var nextText = "今日后续无课 · 安心休息吧 🐾"
        var statusBadge = "课余休息中"

        for (slot in PERIOD_TIME_SLOTS) {
            val course = dayCourses[slot.period]
            if (course != null && isCourseActiveInWeek(course, weekNum)) {
                if (nowMinutes in slot.startMin..slot.endMin) {
                    currentText = "${course.name} (${course.room} · 第${slot.period}大节)"
                    statusBadge = "📚 正在上课"
                } else if (nowMinutes < slot.startMin && nextText.startsWith("今日后续无课")) {
                    nextText = "${slot.time.split("-").firstOrNull() ?: ""} ${course.name} (${course.room})"
                    if (statusBadge == "课余休息中") {
                        statusBadge = "⏳ 待上课"
                    }
                }
            }
        }
        return CourseStatusInfo(
            statusText = statusBadge,
            currentCourse = currentText,
            nextCourse = nextText,
            currentWeek = weekNum
        )
    }

    // Weighted Menstrual Cycle Predictor (Matches web app analyzeMenstrualCycleData)
    fun analyzeMenstrualCycleData(
        history: List<PeriodLogItem>,
        defaultCycleLen: Int = 30,
        defaultDuration: Int = 7,
        todayYMD: String = formatDateToYMD()
    ): PeriodAnalysisResult {
        val sorted = history.sortedBy { it.start }
        val durations = sorted.map { it.duration.coerceIn(3, 12) }
        val avgDuration = if (durations.isNotEmpty()) {
            durations.average().roundToInt().coerceIn(3, 10)
        } else {
            defaultDuration
        }

        val cycleDiffs = mutableListOf<Int>()
        for (i in 1 until sorted.size) {
            val diff = daysBetweenYMD(sorted[i - 1].start, sorted[i].start)
            if (diff in 20..50) {
                cycleDiffs.add(diff)
            }
        }

        val avgCycle = if (cycleDiffs.isNotEmpty()) {
            // Weighted average giving more weight to recent cycles
            var weightedSum = 0.0
            var weightTotal = 0.0
            cycleDiffs.forEachIndexed { idx, value ->
                val w = (idx + 1).toDouble()
                weightedSum += value * w
                weightTotal += w
            }
            (weightedSum / weightTotal).roundToInt().coerceIn(21, 45)
        } else {
            defaultCycleLen.coerceIn(21, 45)
        }

        val lastEntry = sorted.lastOrNull() ?: PeriodLogItem(
            start = "2025-11-28",
            end = "2025-12-02",
            duration = 7,
            note = "默认记录"
        )

        var lastStart = lastEntry.start
        var lastEnd = lastEntry.end.ifBlank { addDaysToYMD(lastStart, avgDuration - 1) }
        var nextStart = addDaysToYMD(lastStart, avgCycle)
        var nextEnd = addDaysToYMD(nextStart, avgDuration - 1)

        // Roll forward if today is way past the predicted cycle
        var safetyCounter = 0
        while (daysBetweenYMD(todayYMD, nextEnd) < -avgCycle && safetyCounter < 24) {
            lastStart = nextStart
            lastEnd = nextEnd
            nextStart = addDaysToYMD(lastStart, avgCycle)
            nextEnd = addDaysToYMD(nextStart, avgDuration - 1)
            safetyCounter++
        }

        val daysSinceLastStart = daysBetweenYMD(lastStart, todayYMD)
        val daysUntilNext = daysBetweenYMD(todayYMD, nextStart)
        val currentDayInCycle = (daysSinceLastStart + 1).coerceAtLeast(1)

        val isDuringPeriod = todayYMD in lastStart..lastEnd || (daysUntilNext <= 0 && daysBetweenYMD(nextStart, todayYMD) < avgDuration)
        val isPrePeriodAlert = !isDuringPeriod && daysUntilNext in 1..5

        val (phaseTitle, phaseBadge, phaseCareTip) = when {
            isDuringPeriod -> Triple(
                "🌸 生理期重点呵护阶段",
                "生理期中 · 严禁冰饮",
                "小雅当前处于生理期，千万别喝冰水、少吃辛辣，小明记得督促热敷小腹、备好红糖姜茶与止痛热贴！"
            )
            isPrePeriodAlert -> Triple(
                "🌷 经前敏感预警阶段 (黄体后期)",
                "距离下次仅剩 ${daysUntilNext} 天",
                "即将进入生理期，容易伴随情绪波动与疲劳头胀前兆，请保证充足睡眠、提前在书包备好卫生巾与温水。"
            )
            currentDayInCycle in (avgDuration + 1)..13 -> Triple(
                "✨ 卵泡元气恢复期",
                "周期第 ${currentDayInCycle} 天 · 状态极佳",
                "生理期刚过，新陈代谢与记忆力处于黄金期，适合推进专业核心课复习与适度散步运动。"
            )
            currentDayInCycle in 14..18 -> Triple(
                "🌼 排卵微温期",
                "周期第 ${currentDayInCycle} 天 · 多喝温水",
                "体温微升，注意规律作息与补充维生素，小明记得多夸夸小雅保持好心情！"
            )
            else -> Triple(
                "🌙 黄体平稳养护期",
                "距离下次还有 ${max(0, daysUntilNext)} 天",
                "注意防风保暖，不要熬夜刷手机，预护眼与作息守护发作。"
            )
        }

        val futureList = (1..3).map { idx ->
            val fStart = addDaysToYMD(lastStart, avgCycle * idx)
            val fEnd = addDaysToYMD(fStart, avgDuration - 1)
            FutureCyclePrediction(
                cycleIndex = idx,
                startYMD = fStart,
                endYMD = fEnd,
                startCN = formatCN(fStart),
                endCN = formatCN(fEnd)
            )
        }

        return PeriodAnalysisResult(
            avgCycle = avgCycle,
            avgDuration = avgDuration,
            lastStartYMD = lastStart,
            lastEndYMD = lastEnd,
            nextStartYMD = nextStart,
            nextEndYMD = nextEnd,
            daysUntilNext = daysUntilNext,
            currentDayInCycle = currentDayInCycle,
            phaseTitle = phaseTitle,
            phaseBadge = phaseBadge,
            phaseCareTip = phaseCareTip,
            isDuringPeriod = isDuringPeriod,
            isPrePeriodAlert = isPrePeriodAlert,
            futurePredictions = futureList
        )
    }

    // Christmas Limited-Time Window Check:
    // Active from development date through 1 week after Christmas (Dec 31).
    // After Dec 31 (e.g. Jan 1..Oct 31), auto-hidden and archived, with optional preview toggle.
    fun isChristmasWindowCurrentlyActive(cal: Calendar = getBeijingCalendar()): Boolean {
        val month = cal.get(Calendar.MONTH) + 1 // 1..12
        val day = cal.get(Calendar.DAY_OF_MONTH)
        // Active during November & December (up to Dec 31, i.e., 1 week after Dec 25 Christmas)
        return (month == 11 || (month == 12 && day <= 31))
    }

    // WGS-84 to GCJ-02 (AutoNavi / Gaode Coordinate Transform)
    private const val PI = 3.1415926535897932384626
    private const val A = 6378245.0
    private const val EE = 0.00669342162296594323

    fun wgs84ToGcj02(lat: Double, lon: Double): Pair<Double, Double> {
        if (outOfChina(lat, lon)) return Pair(lat, lon)
        var dLat = transformLat(lon - 105.0, lat - 35.0)
        var dLon = transformLon(lon - 105.0, lat - 35.0)
        val radLat = lat / 180.0 * PI
        var magic = sin(radLat)
        magic = 1 - EE * magic * magic
        val sqrtMagic = sqrt(magic)
        dLat = (dLat * 180.0) / ((A * (1 - EE)) / (magic * sqrtMagic) * PI)
        dLon = (dLon * 180.0) / (A / sqrtMagic * cos(radLat) * PI)
        val mgLat = lat + dLat
        val mgLon = lon + dLon
        return Pair(mgLat, mgLon)
    }

    private fun outOfChina(lat: Double, lon: Double): Boolean {
        return lon !in 72.004..137.8347 || lat !in 0.8293..55.8271
    }

    private fun transformLat(x: Double, y: Double): Double {
        var ret = -100.0 + 2.0 * x + 3.0 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * sqrt(abs(x))
        ret += (20.0 * sin(6.0 * x * PI) + 20.0 * sin(2.0 * x * PI)) * 2.0 / 3.0
        ret += (20.0 * sin(y * PI) + 40.0 * sin(y / 3.0 * PI)) * 2.0 / 3.0
        ret += (160.0 * sin(y / 12.0 * PI) + 320 * sin(y * PI / 30.0)) * 2.0 / 3.0
        return ret
    }

    private fun transformLon(x: Double, y: Double): Double {
        var ret = 300.0 + x + 2.0 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * sqrt(abs(x))
        ret += (20.0 * sin(6.0 * x * PI) + 20.0 * sin(2.0 * x * PI)) * 2.0 / 3.0
        ret += (20.0 * sin(x * PI) + 40.0 * sin(x / 3.0 * PI)) * 2.0 / 3.0
        ret += (150.0 * sin(x / 12.0 * PI) + 300.0 * sin(x / 30.0 * PI)) * 2.0 / 3.0
        return ret
    }

    fun calcGeoDistanceKm(lat1: Double, lon1: Double, lat2: Double, lon2: Double): Double {
        val r = 6371.0
        val dLat = Math.toRadians(lat2 - lat1)
        val dLon = Math.toRadians(lon2 - lon1)
        val a = sin(dLat / 2) * sin(dLat / 2) +
            cos(Math.toRadians(lat1)) * cos(Math.toRadians(lat2)) *
            sin(dLon / 2) * sin(dLon / 2)
        val c = 2 * atan2(sqrt(a), sqrt(1 - a))
        return ((r * c) * 10.0).roundToInt() / 10.0
    }

    // Lightweight synthesized audio effects (safe in JVM tests & Android devices)
    fun playSoundEffect(type: String) {
        try {
            val toneType = when (type) {
                "coin", "win" -> ToneGenerator.TONE_PROP_ACK
                "bark", "bell", "firework" -> ToneGenerator.TONE_PROP_BEEP2
                "hit" -> ToneGenerator.TONE_PROP_NACK
                else -> ToneGenerator.TONE_PROP_BEEP
            }
            val tg = ToneGenerator(AudioManager.STREAM_MUSIC, 55)
            tg.startTone(toneType, 90)
        } catch (_: Throwable) {
            // Ignored on headless JVM / unit test environments
        }
    }
}
