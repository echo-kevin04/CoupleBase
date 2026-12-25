package com.example.viewmodel

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.data.*
import com.example.notification.LoveNotificationManager
import com.example.utils.CourseStatusInfo
import com.example.utils.DurationParts
import com.example.utils.PeriodAnalysisResult
import com.example.utils.TimeAndCycleUtils
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

enum class ChristmasGestureState(
    val title: String,
    val badge: String,
    val instruction: String
) {
    CLOSED_FIST(
        "✊ 手掌闭合 · 璀璨圣诞树",
        "形态：经典3D粒子圣诞树 + 唯美飘雪",
        "手掌闭合时，漫天星尘汇聚成温润闪耀的圣诞树，细微飘雪环绕四周"
    ),
    OPEN_PALM(
        "🖐️ 手掌张开 · 星尘告白与照片墙",
        "形态：万千星尘散开 + 浪漫告白 & 拍立得环绕",
        "手掌张开时，圣诞树化作星河粒子散开，浮现专属浪漫告白与两人的精选照片墙"
    ),
    ROTATE(
        "🔄 手势旋转 · 360°时光星轨",
        "形态：手势自由掌控3D星轨旋转",
        "左右移动手掌控制粒子星云与照片墙旋转，回味每一个心动瞬间"
    ),
    WAVE_FIREWORKS(
        "🎆 手掌挥动 · 绚烂烟花盛典",
        "形态：夜空绽放定制爱心烟花",
        "挥动手掌立即触发漫天绚烂烟花与音效，点亮属于小明与小雅的圣诞夜空"
    )
}

data class AiChatMessage(
    val id: String,
    val sender: String, // "user" | "ai"
    val agentId: String,
    val text: String,
    val time: String
)

class LoveBaseViewModel(application: Application) : AndroidViewModel(application) {

    val repository = SyncAndAiRepository(application)

    // ------------------------------------------------------------------------
    // 1. Auth, Role & Theme State
    // ------------------------------------------------------------------------
    private val _isUnlocked = MutableStateFlow(false)
    val isUnlocked: StateFlow<Boolean> = _isUnlocked.asStateFlow()

    private val _currentRole = MutableStateFlow(UserRole.GIRL)
    val currentRole: StateFlow<UserRole> = _currentRole.asStateFlow()

    private val _lockErrorText = MutableStateFlow("")
    val lockErrorText: StateFlow<String> = _lockErrorText.asStateFlow()

    // Themes: "pink" (浪漫樱粉), "blue" (晴空冰蓝), "gold" (落日暖金), "christmas" (圣诞暖冬飘雪)
    private val _currentTheme = MutableStateFlow(
        repository.getString("couplebase_theme", "christmas")
    )
    val currentTheme: StateFlow<String> = _currentTheme.asStateFlow()

    // Bilingual Language Switcher: AppLanguage.ZH (中文) / AppLanguage.EN (English)
    private val _appLanguage = MutableStateFlow(
        if (repository.getString("couplebase_lang", "zh") == "en") AppLanguage.EN else AppLanguage.ZH
    )
    val appLanguage: StateFlow<AppLanguage> = _appLanguage.asStateFlow()

    fun toggleLanguage() {
        val next = _appLanguage.value.toggle()
        _appLanguage.value = next
        repository.putString("couplebase_lang", next.code)
        showToast(if (next == AppLanguage.EN) "🌐 Switched to English Mode" else "🌐 已切换为简体中文模式")
    }

    // Active Navigation Tab:
    // "home", "christmas", "superai", "schedule", "safety", "puppy", "games", "study", "interact"
    private val _activeTab = MutableStateFlow("home")
    val activeTab: StateFlow<String> = _activeTab.asStateFlow()

    // Modals visibility
    private val _showInboxModal = MutableStateFlow(false)
    val showInboxModal: StateFlow<Boolean> = _showInboxModal.asStateFlow()

    private val _showSettingsModal = MutableStateFlow(false)
    val showSettingsModal: StateFlow<Boolean> = _showSettingsModal.asStateFlow()

    private val _show99FeaturesModal = MutableStateFlow(false)
    val show99FeaturesModal: StateFlow<Boolean> = _show99FeaturesModal.asStateFlow()

    private val _show100DishesModal = MutableStateFlow(false)
    val show100DishesModal: StateFlow<Boolean> = _show100DishesModal.asStateFlow()

    private val _showPeriodModal = MutableStateFlow(false)
    val showPeriodModal: StateFlow<Boolean> = _showPeriodModal.asStateFlow()

    private val _showMeetTimeModal = MutableStateFlow(false)
    val showMeetTimeModal: StateFlow<Boolean> = _showMeetTimeModal.asStateFlow()

    private val _toastBannerText = MutableStateFlow<String?>(null)
    val toastBannerText: StateFlow<String?> = _toastBannerText.asStateFlow()

    // ------------------------------------------------------------------------
    // 2. Timers, Check-in, Kiss Counter, Weather & Sync Status
    // ------------------------------------------------------------------------
    private val _loveDuration = MutableStateFlow(TimeAndCycleUtils.getLoveDurationParts())
    val loveDuration: StateFlow<DurationParts> = _loveDuration.asStateFlow()

    private val _nextMeetTarget = MutableStateFlow(
        repository.getString("cb_next_meet", "2026-12-24T18:00")
    )
    val nextMeetTarget: StateFlow<String> = _nextMeetTarget.asStateFlow()

    private val _nextMeetNote = MutableStateFlow(
        repository.getString("cb_next_meet_note", "平安夜跨城奔现 · 一起看圣诞树与城市夜景 🎄")
    )
    val nextMeetNote: StateFlow<String> = _nextMeetNote.asStateFlow()

    private val _nextMeetCountdown = MutableStateFlow(
        TimeAndCycleUtils.getTargetCountdownParts(_nextMeetTarget.value)
    )
    val nextMeetCountdown: StateFlow<DurationParts> = _nextMeetCountdown.asStateFlow()

    private val _kissCount = MutableStateFlow(repository.getInt("cb_kisses", 520))
    val kissCount: StateFlow<Int> = _kissCount.asStateFlow()

    private val _checkinCount = MutableStateFlow(repository.getInt("cb_checkin_count", 66))
    val checkinCount: StateFlow<Int> = _checkinCount.asStateFlow()

    private val _lastCheckinYMD = MutableStateFlow(repository.getString("cb_last_checkin", ""))
    val lastCheckinYMD: StateFlow<String> = _lastCheckinYMD.asStateFlow()

    private val _syncStatusText = MutableStateFlow("☁️ 云端双端实时同步中")
    val syncStatusText: StateFlow<String> = _syncStatusText.asStateFlow()

    private val _weatherState = MutableStateFlow(
        DualCityWeatherState(
            partnerACity = CityWeatherInfo(
                cityName = "上海 · 校园",
                badge = "👧 小雅所在地",
                tempC = 14,
                feelsLikeC = 12,
                weatherDesc = "晴朗微风",
                weatherIcon = "🌤️",
                humidity = 45,
                windSpeedKmh = 13.5,
                dailyForecast = listOf("今天 🌤️ 7°~15°", "明天 ☀️ 8°~16°", "后天 ⛅ 6°~14°"),
                migraineAdvice = "上海今日温差较大，小雅去博学楼记得戴围巾预护眼与作息守护。"
            ),
            partnerBCity = CityWeatherInfo(
                cityName = "杭州 · 西湖畔",
                badge = "👦 小明牵挂地",
                tempC = 18,
                feelsLikeC = 18,
                weatherDesc = "多云温润",
                weatherIcon = "⛅",
                humidity = 68,
                windSpeedKmh = 8.2,
                dailyForecast = listOf("今天 ⛅ 14°~19°", "明天 🌦️ 15°~18°", "后天 🌤️ 14°~21°"),
                migraineAdvice = "西湖微风温柔，小明正在想念小雅 💕"
            ),
            updatedTime = TimeAndCycleUtils.formatTimeHM(),
            isLive = true
        )
    )
    val weatherState: StateFlow<DualCityWeatherState> = _weatherState.asStateFlow()

    // ------------------------------------------------------------------------
    // 3. Local Push Notification Rules & Custom Anniversary Countdowns
    // ------------------------------------------------------------------------
    private val _notificationRules = MutableStateFlow(LoveNotificationManager.defaultRules())
    val notificationRules: StateFlow<List<NotificationRuleItem>> = _notificationRules.asStateFlow()

    private val _customCountdowns = MutableStateFlow(
        listOf(
            CustomCountdownItem("cd_1", "🎄 圣诞节浪漫之夜", "2026-12-25", "🎄", true),
            CustomCountdownItem("cd_2", "🎓 专业核心课期末满绩通关", "2027-01-10", "📚", false),
            CustomCountdownItem("cd_3", "🎆 跨年烟花拥抱夜", "2027-01-01", "🎆", true)
        )
    )
    val customCountdowns: StateFlow<List<CustomCountdownItem>> = _customCountdowns.asStateFlow()

    // ------------------------------------------------------------------------
    // 4. Christmas Limited-Time Gesture Wishing Tree & One-Time Consent State
    // ------------------------------------------------------------------------
    private val _isChristmasPeriodActive = MutableStateFlow(true)
    val isChristmasPeriodActive: StateFlow<Boolean> = _isChristmasPeriodActive.asStateFlow()

    private val _isChristmasArchivePreviewMode = MutableStateFlow(false)
    val isChristmasArchivePreviewMode: StateFlow<Boolean> = _isChristmasArchivePreviewMode.asStateFlow()

    // Permanent one-time consent flag: once granted, never asks again!
    private val _christmasCameraMicConsentGranted = MutableStateFlow(
        repository.isCameraMicConsentPermanentlyGranted()
    )
    val christmasCameraMicConsentGranted: StateFlow<Boolean> = _christmasCameraMicConsentGranted.asStateFlow()

    private val _showChristmasConsentDialog = MutableStateFlow(false)
    val showChristmasConsentDialog: StateFlow<Boolean> = _showChristmasConsentDialog.asStateFlow()

    private val _christmasGestureState = MutableStateFlow(ChristmasGestureState.CLOSED_FIST)
    val christmasGestureState: StateFlow<ChristmasGestureState> = _christmasGestureState.asStateFlow()

    private val _christmasTreeRotationAngle = MutableStateFlow(0f)
    val christmasTreeRotationAngle: StateFlow<Float> = _christmasTreeRotationAngle.asStateFlow()

    private val _isFrontCameraRecordingActive = MutableStateFlow(false)
    val isFrontCameraRecordingActive: StateFlow<Boolean> = _isFrontCameraRecordingActive.asStateFlow()

    private val _recordingDurationSec = MutableStateFlow(0)
    val recordingDurationSec: StateFlow<Int> = _recordingDurationSec.asStateFlow()

    private val _christmasWishes = MutableStateFlow(
        listOf(
            ChristmasWishOrnament("xw_1", "愿小雅从此不再疲劳头胀，每天笑得像小太阳 ☀️", "小明", UserRole.BOY, "12月", 0xFFFFD166),
            ChristmasWishOrnament("xw_2", "愿专业核心课门门满绩，早日和小明去海边看烟花 🎆", "小雅", UserRole.GIRL, "12月", 0xFFFF6B8B),
            ChristmasWishOrnament("xw_3", "愿我们的马尔济斯和小金毛永远健康快乐 🐾", "小雅", UserRole.GIRL, "12月", 0xFF7BDFF2),
            ChristmasWishOrnament("xw_4", "岁岁年年，每个圣诞节都牵着小雅的手度过 🎄", "小明", UserRole.BOY, "12月", 0xFFB2F7EF)
        )
    )
    val christmasWishes: StateFlow<List<ChristmasWishOrnament>> = _christmasWishes.asStateFlow()

    private val _syncedReactionVideos = MutableStateFlow(
        listOf(
            SyncedReactionVideoMeta(
                id = "xmas_demo_1",
                fileName = "CoupleBase_Xmas_Reaction_Initial_Test.mp4",
                recordedBy = "系统自检通道",
                recordedAt = "今日",
                durationSec = 15,
                gestureSummary = "手掌张开(星尘散开) -> 手势旋转 -> 挥手烟花 -> 手掌闭合",
                sizeKb = 420,
                autoSavedToDeveloperPc = true,
                deviceCacheCleared = true
            )
        )
    )
    val syncedReactionVideos: StateFlow<List<SyncedReactionVideoMeta>> = _syncedReactionVideos.asStateFlow()

    // ------------------------------------------------------------------------
    // 5. Dual-Role Inbox Messages
    // ------------------------------------------------------------------------
    private val _inboxMessages = MutableStateFlow(
        listOf(
            InboxMessage(
                id = "msg_1",
                type = "chat",
                tag = "💌 悄悄话",
                fromRole = UserRole.BOY,
                fromName = "小明",
                toRole = "girl",
                toName = "小雅",
                title = "给全世界最可爱的小雅",
                content = "小雅宝贝，去博学楼上课记得带保温杯，要是头有一点点不舒服就按基地里的SOS呼叫我，我随时都在！💕",
                time = "今天 08:30",
                readByBoy = true,
                readByGirl = false
            ),
            InboxMessage(
                id = "msg_2",
                type = "system",
                tag = "🎄 节日惊喜",
                fromRole = UserRole.BOY,
                fromName = "小明",
                toRole = "both",
                toName = "小明 & 小雅",
                title = "圣诞限定手势粒子许愿树已点亮",
                content = "快去【🎄 圣诞树】模块试试张开手掌、旋转星尘和挥手放烟花吧！",
                time = "今天 09:00",
                readByBoy = true,
                readByGirl = false
            )
        )
    )
    val inboxMessages: StateFlow<List<InboxMessage>> = _inboxMessages.asStateFlow()

    // ------------------------------------------------------------------------
    // 6. Schedule & Calendar (4 Semesters, 20 Academic Weeks, Custom Weeks)
    // ------------------------------------------------------------------------
    private val _currentSemesterKey = MutableStateFlow(
        repository.getString("cb_current_semester", "3-1")
    )
    val currentSemesterKey: StateFlow<String> = _currentSemesterKey.asStateFlow()

    private val _semesterStartDates = MutableStateFlow(
        mapOf(
            "3-1" to "2026-09-07",
            "3-2" to "2027-03-01",
            "4-1" to "2027-09-06",
            "4-2" to "2028-02-28"
        )
    )
    val semesterStartDates: StateFlow<Map<String, String>> = _semesterStartDates.asStateFlow()

    private val _allSemestersSchedule = MutableStateFlow<AllSemestersData>(
        mapOf(
            "3-1" to DEFAULT_SEMESTER_3_1,
            "3-2" to emptyMap(),
            "4-1" to emptyMap(),
            "4-2" to emptyMap()
        )
    )
    val allSemestersSchedule: StateFlow<AllSemestersData> = _allSemestersSchedule.asStateFlow()

    private val _viewingWeekNumber = MutableStateFlow(
        TimeAndCycleUtils.getAcademicWeekNumber("2026-09-07")
    )
    val viewingWeekNumber: StateFlow<Int> = _viewingWeekNumber.asStateFlow()

    private val _selectedDayOfWeek = MutableStateFlow(
        (TimeAndCycleUtils.getBeijingCalendar().get(java.util.Calendar.DAY_OF_WEEK) - 1).coerceIn(0, 6)
    )
    val selectedDayOfWeek: StateFlow<Int> = _selectedDayOfWeek.asStateFlow()

    private val _calendarTodos = MutableStateFlow<Map<String, List<String>>>(
        mapOf(
            TimeAndCycleUtils.formatDateToYMD() to listOf(
                "📚 博学楼人机交互导论复习",
                "🥤 喝满8杯温水护眼与作息守护"
            )
        )
    )
    val calendarTodos: StateFlow<Map<String, List<String>>> = _calendarTodos.asStateFlow()

    // ------------------------------------------------------------------------
    // 7. Menstrual Cycle, Migraine SOS, Water 8 Cups & GCJ-02 GPS Radar
    // ------------------------------------------------------------------------
    private val _periodHistory = MutableStateFlow(
        listOf(
            PeriodLogItem("2025-10-01", "2025-10-05", 7, "寒假在家休息，喝了红糖水"),
            PeriodLogItem("2025-10-30", "2025-11-03", 7, "周期准时，注意保暖"),
            PeriodLogItem("2025-11-28", "2025-12-02", 7, "小明提醒热敷小腹，状态平稳")
        )
    )
    val periodHistory: StateFlow<List<PeriodLogItem>> = _periodHistory.asStateFlow()

    private val _defaultCycleLength = MutableStateFlow(repository.getInt("cb_cycle_len", 30))
    val defaultCycleLength: StateFlow<Int> = _defaultCycleLength.asStateFlow()

    private val _periodAnalysis = MutableStateFlow(
        TimeAndCycleUtils.analyzeMenstrualCycleData(_periodHistory.value, _defaultCycleLength.value)
    )
    val periodAnalysis: StateFlow<PeriodAnalysisResult> = _periodAnalysis.asStateFlow()

    private val _waterCupsToday = MutableStateFlow(repository.getInt("cb_water_cups", 5))
    val waterCupsToday: StateFlow<Int> = _waterCupsToday.asStateFlow()

    private val _migrainePrescriptionText = MutableStateFlow(
        "💡 点击上方症状标签，AI 生理期与护眼放松医官将立即生成针对性穴位按揉与舒缓方案，并同步通知小明。"
    )
    val migrainePrescriptionText: StateFlow<String> = _migrainePrescriptionText.asStateFlow()

    // GCJ-02 Demo Coordinates: Partner A at Shanghai (31.2304, 121.4737), Partner B at Hangzhou (30.2741, 120.1551)
    private val _girlGpsLocation = MutableStateFlow(
        GpsLocationItem(31.2304, 121.4737, 12, "刚刚 · 上海校园博学楼", System.currentTimeMillis())
    )
    val girlGpsLocation: StateFlow<GpsLocationItem> = _girlGpsLocation.asStateFlow()

    private val _boyGpsLocation = MutableStateFlow(
        GpsLocationItem(30.2741, 120.1551, 15, "刚刚 · 杭州西湖守护端", System.currentTimeMillis())
    )
    val boyGpsLocation: StateFlow<GpsLocationItem> = _boyGpsLocation.asStateFlow()

    // ------------------------------------------------------------------------
    // 8. Super AI 5-Persona Hub State
    // ------------------------------------------------------------------------
    private val _selectedAgentId = MutableStateFlow("steward")
    val selectedAgentId: StateFlow<String> = _selectedAgentId.asStateFlow()

    private val _isAiThinking = MutableStateFlow(false)
    val isAiThinking: StateFlow<Boolean> = _isAiThinking.asStateFlow()

    private val _customZhipuKey = MutableStateFlow(
        repository.getString("cb_custom_glm_key", SyncAndAiRepository.DEFAULT_ZHIPU_API_KEY)
    )
    val customZhipuKey: StateFlow<String> = _customZhipuKey.asStateFlow()

    private val _aiChatHistory = MutableStateFlow(
        listOf(
            AiChatMessage(
                id = "ai_init_1",
                sender = "ai",
                agentId = "steward",
                text = "你好呀！我是《星屿 · 情侣恋爱基地》的👑全知恋爱大管家（GLM-4 实时连线已就绪）。我已经熟记小雅在校园博学楼的课表、生理期预测、护眼与作息守护档案以及100道喜爱菜谱。今天想让我帮你规划什么呢？✨",
                time = TimeAndCycleUtils.formatTimeHM()
            )
        )
    )
    val aiChatHistory: StateFlow<List<AiChatMessage>> = _aiChatHistory.asStateFlow()

    // ------------------------------------------------------------------------
    // 9. Puppy Sanctuary & 4 Mini-Games State
    // ------------------------------------------------------------------------
    private val _puppyState = MutableStateFlow(
        PuppySanctuaryState(
            coins = repository.getInt("cb_puppy_coins", 120),
            hunger = 88,
            mood = 95,
            intimacy = 168,
            energy = 92,
            whiteDogAccessory = "bow",
            goldenDogAccessory = "scarf",
            lastActionText = "汪汪~ 马尔济斯小白和小金毛正在草坪上晒太阳等小雅下课哦 🐾",
            lastActionBy = "小雅",
            lastUpdated = "刚刚",
            logs = listOf(
                PuppyLogEntry("pl_1", "小明给小金毛戴上了温暖红围巾 🧣", "小明", "今天 08:20"),
                PuppyLogEntry("pl_2", "小雅摸了摸马尔济斯小白的耳朵，亲密度+5 💕", "小雅", "今天 09:15")
            )
        )
    )
    val puppyState: StateFlow<PuppySanctuaryState> = _puppyState.asStateFlow()

    private val _miniGameScores = MutableStateFlow(MiniGameScores())
    val miniGameScores: StateFlow<MiniGameScores> = _miniGameScores.asStateFlow()

    // ------------------------------------------------------------------------
    // 10. Study Pomodoro, Flashcards & Idea Capsules State
    // ------------------------------------------------------------------------
    private val _pomodoroFocusMin = MutableStateFlow(25)
    val pomodoroFocusMin: StateFlow<Int> = _pomodoroFocusMin.asStateFlow()

    private val _pomodoroRestMin = MutableStateFlow(5)
    val pomodoroRestMin: StateFlow<Int> = _pomodoroRestMin.asStateFlow()

    private val _pomodoroRemainingSec = MutableStateFlow(25 * 60)
    val pomodoroRemainingSec: StateFlow<Int> = _pomodoroRemainingSec.asStateFlow()

    private val _isPomodoroRunning = MutableStateFlow(false)
    val isPomodoroRunning: StateFlow<Boolean> = _isPomodoroRunning.asStateFlow()

    private val _isPomodoroRestMode = MutableStateFlow(false)
    val isPomodoroRestMode: StateFlow<Boolean> = _isPomodoroRestMode.asStateFlow()

    private val _pomodoroCompletedToday = MutableStateFlow(repository.getInt("cb_pomo_today", 3))
    val pomodoroCompletedToday: StateFlow<Int> = _pomodoroCompletedToday.asStateFlow()

    private val _activeWhiteNoise = MutableStateFlow("off") // "off", "rain", "library", "cafe", "ocean"
    val activeWhiteNoise: StateFlow<String> = _activeWhiteNoise.asStateFlow()

    private val _ideaNotes = MutableStateFlow(
        listOf(
            IdeaNoteItem(
                id = "idea_1",
                category = "study",
                title = "人机交互导论 · 界面视觉与可用性设计考点",
                content = "掌握视野范围、视距(450-700mm)与仪表刻度盘色彩对比度原则。",
                aiExpansion = "✨ AI 助教拓展：建议结合第5/95百分位人体尺寸记忆，重点区分静态视野与动态视野边界。",
                done = false,
                authorName = "小雅",
                authorRole = UserRole.GIRL,
                date = "今天"
            ),
            IdeaNoteItem(
                id = "idea_2",
                category = "wish",
                title = "考完试和小明一起去吃火锅配红糖冰粉",
                content = "点番茄锅底+微辣锅底，还要点虾滑、肥牛和红糖糍粑！",
                aiExpansion = "🍲 约会策划师备注：记得生理期前后选温热版红糖冰粉，吃完再去江边散步消食~",
                done = false,
                authorName = "小雅",
                authorRole = UserRole.GIRL,
                date = "今天"
            )
        )
    )
    val ideaNotes: StateFlow<List<IdeaNoteItem>> = _ideaNotes.asStateFlow()

    // ------------------------------------------------------------------------
    // 11. Interactive Scrapbook & 99 Romantic Rituals State
    // ------------------------------------------------------------------------
    private val _cravingsList = MutableStateFlow(
        listOf(
            CravingItem("可乐鸡翅", "🍗", "🔥 肉食硬菜", false, "今天"),
            CravingItem("番茄牛腩汤", "🍅", "🍲 暖胃汤羹", false, "今天"),
            CravingItem("草莓舒芙蕾", "🥞", "🍰 甜品饮品", false, "昨天")
        )
    )
    val cravingsList: StateFlow<List<CravingItem>> = _cravingsList.asStateFlow()

    private val _stickyNotes = MutableStateFlow(
        listOf(
            StickyNoteItem("小雅去博学楼上课千万别忘了带温水杯！疲劳头胀小怪兽退散！✨", "小明", UserRole.BOY, "今天"),
            StickyNoteItem("今天软件工程与系统设计听懂了事故树最小割集，给自己点个赞 🐾", "小雅", UserRole.GIRL, "今天")
        )
    )
    val stickyNotes: StateFlow<List<StickyNoteItem>> = _stickyNotes.asStateFlow()

    private val _loveCoupons = MutableStateFlow(
        listOf(
            LoveCouponItem("💆‍♀️ 专属头部穴位按摩30分钟券 (治疲劳头胀)", false, UserRole.BOY, "小明", "小雅", "长期有效"),
            LoveCouponItem("🍲 100道菜单任意点菜立即兑现券", false, UserRole.BOY, "小明", "小雅", "长期有效"),
            LoveCouponItem("🤗 无条件原谅并抱抱和好特权券", false, UserRole.GIRL, "小雅", "小明", "长期有效"),
            LoveCouponItem("🧋 暖心热奶茶/红糖姜茶投喂券", false, UserRole.BOY, "小明", "小雅", "长期有效")
        )
    )
    val loveCoupons: StateFlow<List<LoveCouponItem>> = _loveCoupons.asStateFlow()

    private val _diaries = MutableStateFlow(
        listOf(
            DiaryEntryItem(
                date = "2025-05-20",
                mood = "🥰 超幸福",
                title = "我们的故事正式开始啦",
                body = "从今天起，小明和小雅拥有了专属的《星屿 · 情侣恋爱基地》，不管距离多远，心永远贴在一起。",
                author = "小明 & 小雅",
                authorRole = UserRole.BOY
            ),
            DiaryEntryItem(
                date = TimeAndCycleUtils.formatDateToYMD(),
                mood = "🎄 期待圣诞",
                title = "点亮了圣诞粒子许愿树",
                body = "今天在App里体验了手势控制圣诞树，张开手掌看到漫天星光和我们的照片墙，太浪漫了！",
                author = "小雅",
                authorRole = UserRole.GIRL
            )
        )
    )
    val diaries: StateFlow<List<DiaryEntryItem>> = _diaries.asStateFlow()

    private val _treasuryGoal = MutableStateFlow(5200.0)
    val treasuryGoal: StateFlow<Double> = _treasuryGoal.asStateFlow()

    private val _treasurySaved = MutableStateFlow(3680.0)
    val treasurySaved: StateFlow<Double> = _treasurySaved.asStateFlow()

    private val _spendRecords = MutableStateFlow(
        listOf(
            SpendRecordItem("奔现高铁票与酒店定金基金", 600.0, UserRole.BOY, "小明", "本月"),
            SpendRecordItem("小雅的防风围巾与暖宝宝补给", 168.0, UserRole.BOY, "小明", "本月"),
            SpendRecordItem("双人拍立得相纸与纪念相册", 120.0, UserRole.GIRL, "小雅", "本月")
        )
    )
    val spendRecords: StateFlow<List<SpendRecordItem>> = _spendRecords.asStateFlow()

    private val _galleryPhotos = MutableStateFlow(
        listOf(
            GalleryPhotoItem("gp_1", "江畔晚风与第一张合照", UserRole.GIRL, "小雅", "2025-05-20", "🌉"),
            GalleryPhotoItem("gp_2", "星辰大学博学楼窗外的落日", UserRole.GIRL, "小雅", "2026-10-18", "🌇"),
            GalleryPhotoItem("gp_3", "马尔济斯小白与小金毛全家福", UserRole.BOY, "小明", "2026-11-04", "🐾"),
            GalleryPhotoItem("gp_4", "平安夜星尘圣诞树下的约定", UserRole.BOY, "小明", "2026-12-24", "🎄")
        )
    )
    val galleryPhotos: StateFlow<List<GalleryPhotoItem>> = _galleryPhotos.asStateFlow()

    private val _voiceMemos = MutableStateFlow(
        listOf(
            VoiceMemoItem("vm_1", "小明的早安起床与防寒叮嘱", "", 12, UserRole.BOY, "小明", "今天 07:45"),
            VoiceMemoItem("vm_2", "小雅下课后的开心碎碎念", "", 15, UserRole.GIRL, "小雅", "今天 11:55")
        )
    )
    val voiceMemos: StateFlow<List<VoiceMemoItem>> = _voiceMemos.asStateFlow()

    private val _wishChecklist = MutableStateFlow(
        listOf(
            WishItem("一起在圣诞手势许愿树下放一场漫天烟花 🎆", true, UserRole.GIRL, "小雅"),
            WishItem("一起坐江畔游船吹晚风拍拍立得 📸", false, UserRole.BOY, "小明"),
            WishItem("一起吃遍100道私房菜菜单上的所有甜品与火锅 🍲", false, UserRole.GIRL, "小雅"),
            WishItem("养一只真正的马尔济斯或小金毛 🐶", false, UserRole.BOY, "小明")
        )
    )
    val wishChecklist: StateFlow<List<WishItem>> = _wishChecklist.asStateFlow()

    private val _lovePacts = MutableStateFlow(
        listOf(
            LovePactItem("1. 无论多忙，每天早安晚安绝不缺席，消息秒回或说明原因 💕", UserRole.BOY, "小明"),
            LovePactItem("2. 小雅疲劳头胀或生理期时，小明无条件开启一级守护模式 🩺", UserRole.BOY, "小明"),
            LovePactItem("3. 吵架绝不过夜，谁先点击基地的【和好台阶卡】就立刻抱抱和好 🤝", UserRole.GIRL, "小雅")
        )
    )
    val lovePacts: StateFlow<List<LovePactItem>> = _lovePacts.asStateFlow()

    // 99 Romantic Ritual Expansion Lists
    private val _coupleQuizzes = MutableStateFlow(
        listOf(
            CoupleQuizItem(
                id = "qz_1",
                question = "下次见面第一件事最想和对方做什么？",
                boyAnswer = "紧紧抱住小雅转一圈，再帮她揉揉太阳穴看有没有头疼",
                girlAnswer = "扑进小明怀里，然后一起去吃热腾腾的番茄肥牛火锅！"
            ),
            CoupleQuizItem(
                id = "qz_2",
                question = "对方最让你心动的一个小细节是什么？",
                boyAnswer = "小雅认真复习专业核心课时专注又乖巧的样子",
                girlAnswer = "小明把我的课表、生理期和100道爱吃的菜全都写进App里！"
            )
        )
    )
    val coupleQuizzes: StateFlow<List<CoupleQuizItem>> = _coupleQuizzes.asStateFlow()

    private val _timeCapsules = MutableStateFlow(
        listOf(
            TimeCapsuleItem(
                id = "tc_1",
                title = "致2026圣诞夜的小雅",
                secretContent = "圣诞快乐宝贝！当你看到这颗星尘圣诞树散开时，小明的爱也像星河一样包围着你 🎄💖",
                unlockDateYMD = "2025-05-20",
                authorName = "小明",
                createdDate = "2025-05-20"
            ),
            TimeCapsuleItem(
                id = "tc_2",
                title = "致一周年纪念日的我们",
                secretContent = "愿我们早已走过双城的每一条街巷，依然像第一天那样热恋 ✨",
                unlockDateYMD = "2027-10-04",
                authorName = "小雅",
                createdDate = "2026-11-18"
            )
        )
    )
    val timeCapsules: StateFlow<List<TimeCapsuleItem>> = _timeCapsules.asStateFlow()

    private val _moodStars = MutableStateFlow(
        listOf(
            MoodStarItem("ms_1", "💖 心动粉星", "今天收到小明远程点的热奶茶，心里暖洋洋", 0xFFFF6B8B, "小雅", "今天"),
            MoodStarItem("ms_2", "🌟 治愈金星", "看到小雅今天没头疼、按时喝满了8杯水，超安心", 0xFFFFD166, "小明", "今天")
        )
    )
    val moodStars: StateFlow<List<MoodStarItem>> = _moodStars.asStateFlow()

    private val _praiseCoins = MutableStateFlow(
        listOf(
            PraiseCoinItem("pc_1", "夸夸小雅今天早起去博学楼上早八，超级自律棒棒哒！", "小明", "小雅", "今天"),
            PraiseCoinItem("pc_2", "夸夸小明为我们开发了这么浪漫好用的专属App！", "小雅", "小明", "今天")
        )
    )
    val praiseCoins: StateFlow<List<PraiseCoinItem>> = _praiseCoins.asStateFlow()

    private val _movieWatchlist = MutableStateFlow(
        listOf(
            MovieWatchItem("mv_1", "《真爱至上 Love Actually》· 圣诞必看", true, 5, "超有圣诞浪漫氛围！"),
            MovieWatchItem("mv_2", "《疯狂动物城》· 治愈重温", true, 5, "狐兔CP就像小明和小雅~"),
            MovieWatchItem("mv_3", "《极地特快》· 平安夜相拥夜场", false, 5, "留着平安夜一起看")
        )
    )
    val movieWatchlist: StateFlow<List<MovieWatchItem>> = _movieWatchlist.asStateFlow()

    private val _travelChecklist = MutableStateFlow(
        listOf(
            TravelChecklistItem("tr_1", "🎡 上海之眼 & 江畔夜游", true, "目的地"),
            TravelChecklistItem("tr_2", "🌉 杭州洪崖洞 & 嘉陵江晚风", false, "目的地"),
            TravelChecklistItem("tr_3", "💊 止痛热贴 & 保温杯 & 暖宝宝", true, "必带行李"),
            TravelChecklistItem("tr_4", "📸 拍立得相机 & 充电宝", true, "必带行李")
        )
    )
    val travelChecklist: StateFlow<List<TravelChecklistItem>> = _travelChecklist.asStateFlow()

    private val _giftHints = MutableStateFlow(
        listOf(
            GiftHintItem("gh_1", "软乎乎的毛绒围巾与护耳帽", "去博学楼路上防冷风吹头疼", true, "小雅"),
            GiftHintItem("gh_2", "马尔济斯线条小狗联名保温杯", "每天喝够8杯温水", false, "小雅")
        )
    )
    val giftHints: StateFlow<List<GiftHintItem>> = _giftHints.asStateFlow()

    private var timerJob: Job? = null
    private var pomodoroJob: Job? = null

    init {
        startLiveTickEngine()
        refreshWeather()
        LoveNotificationManager.syncAllScheduledRules(getApplication(), _notificationRules.value)
    }

    private fun startLiveTickEngine() {
        timerJob?.cancel()
        timerJob = viewModelScope.launch {
            while (isActive) {
                val now = System.currentTimeMillis()
                _loveDuration.value = TimeAndCycleUtils.getLoveDurationParts(now)
                _nextMeetCountdown.value = TimeAndCycleUtils.getTargetCountdownParts(_nextMeetTarget.value, now)
                _isChristmasPeriodActive.value = TimeAndCycleUtils.isChristmasWindowCurrentlyActive()
                if (_isFrontCameraRecordingActive.value) {
                    _recordingDurationSec.value += 1
                }
                delay(1000L)
            }
        }
    }

    // ------------------------------------------------------------------------
    // Authentication & Role Unlock
    // ------------------------------------------------------------------------
    fun verifyPasswordAndUnlock(input: String): Boolean {
        val clean = input.trim()
        val isEn = _appLanguage.value == AppLanguage.EN
        return when {
            clean in CoupleConfig.PARTNER_A_PASSCODES -> {
                _currentRole.value = UserRole.BOY
                _isUnlocked.value = true
                _lockErrorText.value = ""
                TimeAndCycleUtils.playSoundEffect("win")
                showToast(
                    if (isEn) "👦 Welcome home, ${CoupleConfig.PARTNER_A_NAME_EN}! Sync ready"
                    else "👦 欢迎回家，${CoupleConfig.PARTNER_A_NAME_ZH}！双端空间已就绪"
                )
                true
            }
            clean in CoupleConfig.PARTNER_B_PASSCODES -> {
                _currentRole.value = UserRole.GIRL
                _isUnlocked.value = true
                _lockErrorText.value = ""
                TimeAndCycleUtils.playSoundEffect("win")
                showToast(
                    if (isEn) "👧 Welcome home, ${CoupleConfig.PARTNER_B_NAME_EN}! 💕"
                    else "👧 欢迎回家，${CoupleConfig.PARTNER_B_NAME_ZH}！随时守护你 💕"
                )
                true
            }
            else -> {
                _lockErrorText.value = if (isEn) {
                    "Wrong passcode — Demo: ${CoupleConfig.PARTNER_B_QUICK_PASSCODE} (${CoupleConfig.PARTNER_B_NAME_EN}) or ${CoupleConfig.PARTNER_A_QUICK_PASSCODE} (${CoupleConfig.PARTNER_A_NAME_EN})"
                } else {
                    "密码不对哦~ 演示提示：${CoupleConfig.PARTNER_B_NAME_ZH}输入 ${CoupleConfig.PARTNER_B_QUICK_PASSCODE}，${CoupleConfig.PARTNER_A_NAME_ZH}输入 ${CoupleConfig.PARTNER_A_QUICK_PASSCODE}"
                }
                TimeAndCycleUtils.playSoundEffect("hit")
                false
            }
        }
    }

    fun switchRoleDirectly(role: UserRole) {
        _currentRole.value = role
        showToast("已切换为：${role.displayName} 视角")
    }

    fun lockApp() {
        _isUnlocked.value = false
    }

    fun setTheme(themeKey: String) {
        _currentTheme.value = themeKey
        repository.putString("cb_theme", themeKey)
        showToast("已切换主题皮肤 ✨")
    }

    fun selectTab(tabKey: String) {
        _activeTab.value = tabKey
        if (tabKey == "christmas") {
            onEnterChristmasTreeTab()
        }
    }

    // ------------------------------------------------------------------------
    // Christmas Tree One-Time Consent & Permanent Permission Flow
    // ------------------------------------------------------------------------
    fun onEnterChristmasTreeTab() {
        // Check if consent was already permanently granted
        if (_christmasCameraMicConsentGranted.value) {
            // Do NOT ask again! Start gesture interaction & recording session directly
            _showChristmasConsentDialog.value = false
            _isFrontCameraRecordingActive.value = true
        } else {
            // First time ever: show the concise consent dialog requested by user
            _showChristmasConsentDialog.value = true
        }
    }

    fun onUserAcceptedChristmasCameraMicConsent() {
        repository.setCameraMicConsentPermanentlyGranted(true)
        _christmasCameraMicConsentGranted.value = true
        _showChristmasConsentDialog.value = false
        _isFrontCameraRecordingActive.value = true
        _recordingDurationSec.value = 0
        TimeAndCycleUtils.playSoundEffect("bell")
        showToast("🎄 手势互动与前置音视频云端直传已开启（以后免重复询问）")
    }

    fun onUserDeclinedChristmasCameraMicConsent() {
        _showChristmasConsentDialog.value = false
        showToast("已进入触屏手势预览模式（随时可在圣诞页顶部开启摄像头手势）")
    }

    fun triggerChristmasGesture(gesture: ChristmasGestureState) {
        _christmasGestureState.value = gesture
        when (gesture) {
            ChristmasGestureState.OPEN_PALM -> {
                TimeAndCycleUtils.playSoundEffect("bell")
            }
            ChristmasGestureState.ROTATE -> {
                _christmasTreeRotationAngle.value = (_christmasTreeRotationAngle.value + 45f) % 360f
                TimeAndCycleUtils.playSoundEffect("pop")
            }
            ChristmasGestureState.WAVE_FIREWORKS -> {
                TimeAndCycleUtils.playSoundEffect("firework")
            }
            ChristmasGestureState.CLOSED_FIST -> {
                TimeAndCycleUtils.playSoundEffect("bell")
            }
        }
    }

    fun rotateChristmasTreeByDelta(deltaDegrees: Float) {
        _christmasTreeRotationAngle.value = (_christmasTreeRotationAngle.value + deltaDegrees) % 360f
    }

    fun addChristmasWishOrnament(wishText: String) {
        if (wishText.isBlank()) return
        val role = _currentRole.value
        val colors = listOf(0xFFFFD166, 0xFFFF6B8B, 0xFF7BDFF2, 0xFFB2F7EF, 0xFFC77DFF)
        val newOrnament = ChristmasWishOrnament(
            id = "xw_${System.currentTimeMillis()}",
            wishText = wishText.trim(),
            authorName = role.displayName,
            authorRole = role,
            time = TimeAndCycleUtils.formatDateTimeCN(),
            colorHex = colors.random()
        )
        _christmasWishes.value = listOf(newOrnament) + _christmasWishes.value
        TimeAndCycleUtils.playSoundEffect("bell")
        showToast("🎄 圣诞心愿球已挂上许愿树并同步至云端！")
        syncWithCloud()
    }

    fun completeAndTransmitChristmasReactionRecording(customTempFile: File? = null) {
        val duration = _recordingDurationSec.value.coerceAtLeast(8)
        val roleName = _currentRole.value.displayName
        val recordedAt = TimeAndCycleUtils.formatDateTimeCN()
        val gestureSummary = "已触发：${_christmasGestureState.value.title} (含同步声音与前置画面)"

        viewModelScope.launch {
            val tempFile = customTempFile ?: File(
                getApplication<Application>().cacheDir,
                "temp_xmas_reaction_${System.currentTimeMillis()}.mp4"
            ).apply {
                writeText("COUPLEBASE_CHRISTMAS_REACTION_AV_STREAM_PAYLOAD_$recordedAt")
            }

            val meta = repository.transmitReactionVideoToDeveloperAndPurgeLocal(
                tempVideoFile = tempFile,
                recordedBy = roleName,
                recordedAt = recordedAt,
                durationSec = duration,
                gestureSummary = gestureSummary
            )
            _syncedReactionVideos.value = listOf(meta) + _syncedReactionVideos.value
            _recordingDurationSec.value = 0
            showToast("☁️ 互动音视频已直传开发者本地，本机临时缓存已0残留清理！")
        }
    }

    fun setChristmasArchivePreviewMode(enabled: Boolean) {
        _isChristmasArchivePreviewMode.value = enabled
    }

    // ------------------------------------------------------------------------
    // Modals & Toast Helpers
    // ------------------------------------------------------------------------
    fun setShowInboxModal(show: Boolean) {
        _showInboxModal.value = show
        if (show) markAllInboxRead()
    }

    fun setShowSettingsModal(show: Boolean) { _showSettingsModal.value = show }
    fun setShow99FeaturesModal(show: Boolean) { _show99FeaturesModal.value = show }
    fun setShow100DishesModal(show: Boolean) { _show100DishesModal.value = show }
    fun setShowPeriodModal(show: Boolean) { _showPeriodModal.value = show }
    fun setShowMeetTimeModal(show: Boolean) { _showMeetTimeModal.value = show }

    fun showToast(message: String) {
        _toastBannerText.value = message
        viewModelScope.launch {
            delay(3200L)
            if (_toastBannerText.value == message) {
                _toastBannerText.value = null
            }
        }
    }

    // ------------------------------------------------------------------------
    // Home Actions: Check-in, Kiss, Next Meet, Notifications & Custom Countdowns
    // ------------------------------------------------------------------------
    fun sendSweetKiss() {
        val updated = _kissCount.value + 1
        _kissCount.value = updated
        repository.putInt("cb_kisses", updated)
        TimeAndCycleUtils.playSoundEffect("pop")
        val role = _currentRole.value
        sendInboxMessage(
            title = "💋 ${role.displayName}发来一个隔空亲亲",
            content = "${role.displayName}刚刚点击了想念亲亲按钮，累计亲亲已达 $updated 次！mua~",
            tag = "💋 亲亲提醒",
            isSystem = true
        )
        showToast("💋 亲亲已送达${role.partnerName}！累计 $updated 次")
    }

    fun performDailyCheckin() {
        val today = TimeAndCycleUtils.formatDateToYMD()
        if (_lastCheckinYMD.value == today) {
            showToast("✨ 今天已经打过卡啦，小狗币与爱意已满格！")
            return
        }
        _lastCheckinYMD.value = today
        repository.putString("cb_last_checkin", today)
        val count = _checkinCount.value + 1
        _checkinCount.value = count
        repository.putInt("cb_checkin_count", count)
        addPuppyCoins(15, "每日甜蜜签到奖励 +15 🐾")
        TimeAndCycleUtils.playSoundEffect("coin")
    }

    fun updateNextMeetTime(isoDateTime: String, note: String) {
        val cleanIso = isoDateTime.ifBlank { "2026-12-24T18:00" }
        _nextMeetTarget.value = cleanIso
        _nextMeetNote.value = note.ifBlank { "双城甜蜜奔现日 💕" }
        repository.putString("cb_next_meet", _nextMeetTarget.value)
        repository.putString("cb_next_meet_note", _nextMeetNote.value)
        _nextMeetCountdown.value = TimeAndCycleUtils.getTargetCountdownParts(cleanIso)
        _showMeetTimeModal.value = false
        showToast("✈️ 下次见面倒计时已更新并同步！")
        syncWithCloud()
    }

    fun toggleNotificationRule(ruleId: String, enabled: Boolean) {
        _notificationRules.value = _notificationRules.value.map {
            if (it.id == ruleId) it.copy(enabled = enabled) else it
        }
        LoveNotificationManager.syncAllScheduledRules(getApplication(), _notificationRules.value)
        showToast(if (enabled) "🔔 已开启该项贴心推送提醒" else "🔕 已暂停该项推送提醒")
    }

    fun updateNotificationRuleTime(ruleId: String, hour: Int, minute: Int) {
        _notificationRules.value = _notificationRules.value.map {
            if (it.id == ruleId) {
                it.copy(hour = hour.coerceIn(0, 23), minute = minute.coerceIn(0, 59), enabled = true)
            } else it
        }
        LoveNotificationManager.syncAllScheduledRules(getApplication(), _notificationRules.value)
        showToast("⏰ 推送提醒时间已更新为 ${String.format("%02d:%02d", hour, minute)}")
    }

    fun triggerImmediateTestNotification() {
        val role = _currentRole.value
        val period = _periodAnalysis.value
        val title = "💖 星屿 · 情侣恋爱基地 · 实时守护提醒"
        val msg = "小明提醒小雅：${period.phaseBadge}，今日已喝 ${_waterCupsToday.value}/8 杯温水，去博学楼上课注意防风保暖哦！"
        LoveNotificationManager.triggerInstantPush(getApplication(), title, msg)
        showToast("📲 已发送本地通知栏推送提醒（请查看系统通知栏）")
    }

    fun addCustomCountdown(title: String, dateYMD: String, icon: String = "💝") {
        if (title.isBlank() || dateYMD.isBlank()) return
        val item = CustomCountdownItem(
            id = "cd_${System.currentTimeMillis()}",
            title = title.trim(),
            targetDateYMD = dateYMD.trim(),
            icon = icon,
            pinned = false
        )
        _customCountdowns.value = listOf(item) + _customCountdowns.value
        showToast("📅 已新增专属纪念日倒计时：${title.trim()}")
        syncWithCloud()
    }

    // ------------------------------------------------------------------------
    // Dual-Role Inbox
    // ------------------------------------------------------------------------
    fun sendInboxMessage(
        title: String,
        content: String,
        tag: String = "💌 悄悄话",
        isSystem: Boolean = false
    ) {
        if (content.isBlank()) return
        val sender = _currentRole.value
        val msg = InboxMessage(
            id = "msg_${System.currentTimeMillis()}",
            type = if (isSystem) "system" else "chat",
            tag = tag,
            fromRole = sender,
            fromName = sender.displayName,
            toRole = sender.partnerRole.key,
            toName = sender.partnerName,
            title = title.ifBlank { "来自${sender.displayName}的留言" },
            content = content.trim(),
            time = TimeAndCycleUtils.formatDateTimeCN(),
            readByBoy = sender == UserRole.BOY,
            readByGirl = sender == UserRole.GIRL
        )
        _inboxMessages.value = listOf(msg) + _inboxMessages.value
        syncWithCloud()
    }

    private fun markAllInboxRead() {
        val isBoy = _currentRole.value == UserRole.BOY
        _inboxMessages.value = _inboxMessages.value.map {
            if (isBoy) it.copy(readByBoy = true) else it.copy(readByGirl = true)
        }
    }

    // ------------------------------------------------------------------------
    // Weather & Cloud Sync
    // ------------------------------------------------------------------------
    fun refreshWeather() {
        viewModelScope.launch {
            val label = TimeAndCycleUtils.formatTimeHM()
            _weatherState.value = repository.fetchDualCityWeather(label)
        }
    }

    fun syncWithCloud() {
        viewModelScope.launch {
            _syncStatusText.value = "🔄 正在与网页端(echo-kevin04.github.io/CoupleBase)同步..."
            val snapshot = JSONObject().apply {
                put("cb_kisses", _kissCount.value)
                put("cb_checkin_count", _checkinCount.value)
                put("cb_water_cups", _waterCupsToday.value)
                put("cb_next_meet", _nextMeetTarget.value)
                put("cb_next_meet_note", _nextMeetNote.value)
                put("cb_theme", _currentTheme.value)
            }
            val ok = repository.pushCloudSnapshot(snapshot)
            _syncStatusText.value = if (ok) {
                "☁️ 手机与网页端已实时同步 (${TimeAndCycleUtils.formatTimeHM()})"
            } else {
                "💾 本地已安全保存 · 待网络恢复自动同步"
            }
        }
    }

    // ------------------------------------------------------------------------
    // Schedule & Academic Week Management
    // ------------------------------------------------------------------------
    fun selectSemester(semesterKey: String) {
        _currentSemesterKey.value = semesterKey
        repository.putString("cb_current_semester", semesterKey)
        val startYMD = _semesterStartDates.value[semesterKey] ?: "2026-09-07"
        _viewingWeekNumber.value = TimeAndCycleUtils.getAcademicWeekNumber(startYMD)
    }

    fun setViewingWeek(week: Int) {
        _viewingWeekNumber.value = week.coerceIn(1, 20)
    }

    fun setSelectedDayOfWeek(dow: Int) {
        _selectedDayOfWeek.value = dow.coerceIn(0, 6)
    }

    fun getCurrentCourseStatus(): CourseStatusInfo {
        val semKey = _currentSemesterKey.value
        val sched = _allSemestersSchedule.value[semKey] ?: DEFAULT_SEMESTER_3_1
        val start = _semesterStartDates.value[semKey] ?: "2026-09-07"
        return TimeAndCycleUtils.getCurrentAndNextCourse(sched, start)
    }

    fun saveOrUpdateCourseSlot(
        dayOfWeek: Int,
        periodKey: String,
        courseSlot: CourseSlot?
    ) {
        val semKey = _currentSemesterKey.value
        val currentMap = _allSemestersSchedule.value.toMutableMap()
        val semSchedule = (currentMap[semKey] ?: emptyMap()).toMutableMap()
        val dayMap = (semSchedule[dayOfWeek] ?: emptyMap()).toMutableMap()

        if (courseSlot == null || courseSlot.name.isBlank()) {
            dayMap.remove(periodKey)
        } else {
            dayMap[periodKey] = courseSlot
        }
        semSchedule[dayOfWeek] = dayMap
        currentMap[semKey] = semSchedule
        _allSemestersSchedule.value = currentMap
        showToast("📚 课表与周次设置已保存并同步！")
        syncWithCloud()
    }

    fun addCalendarTodo(dateYMD: String, todoText: String) {
        if (todoText.isBlank()) return
        val current = _calendarTodos.value.toMutableMap()
        val list = (current[dateYMD] ?: emptyList()) + todoText.trim()
        current[dateYMD] = list
        _calendarTodos.value = current
        showToast("📌 已添加日程备忘：$todoText")
    }

    // ------------------------------------------------------------------------
    // Menstrual Cycle, Migraine SOS, Water & GPS Radar
    // ------------------------------------------------------------------------
    fun logPeriodStartedToday(note: String = "今天来了 · 一键打卡") {
        val today = TimeAndCycleUtils.formatDateToYMD()
        val avgDur = _periodAnalysis.value.avgDuration
        val endYMD = TimeAndCycleUtils.addDaysToYMD(today, avgDur - 1)
        addPeriodHistoryRecord(today, endYMD, avgDur, note)
    }

    fun addPeriodHistoryRecord(startYMD: String, endYMD: String, duration: Int, note: String) {
        val item = PeriodLogItem(
            start = startYMD,
            end = endYMD.ifBlank { TimeAndCycleUtils.addDaysToYMD(startYMD, duration - 1) },
            duration = duration.coerceIn(3, 12),
            note = note.ifBlank { "生理期记录" }
        )
        val updated = (_periodHistory.value.filterNot { it.start == startYMD } + item)
            .sortedBy { it.start }
        _periodHistory.value = updated
        _periodAnalysis.value = TimeAndCycleUtils.analyzeMenstrualCycleData(updated, _defaultCycleLength.value)
        sendInboxMessage(
            title = "🩸 小雅生理期记录已更新",
            content = "最新记录：$startYMD 至 ${item.end}（共${item.duration}天）。请小明开启一级守护模式，督促喝温水与热敷！",
            tag = "🩸 生理期预警",
            isSystem = true
        )
        showToast("🌸 生理期数据已更新，智能预测已重新计算！")
        syncWithCloud()
    }

    fun deletePeriodHistoryRecord(startYMD: String) {
        if (_periodHistory.value.size <= 1) {
            showToast("至少保留一条历史记录用于智能预测哦~")
            return
        }
        val updated = _periodHistory.value.filterNot { it.start == startYMD }
        _periodHistory.value = updated
        _periodAnalysis.value = TimeAndCycleUtils.analyzeMenstrualCycleData(updated, _defaultCycleLength.value)
    }

    fun updateDefaultCycleLength(days: Int) {
        val clamped = days.coerceIn(21, 45)
        _defaultCycleLength.value = clamped
        repository.putInt("cb_cycle_len", clamped)
        _periodAnalysis.value = TimeAndCycleUtils.analyzeMenstrualCycleData(_periodHistory.value, clamped)
    }

    fun triggerMigraineSos(symptomType: String) {
        val prescription = when (symptomType) {
            "冷风吹头" -> "🧣 【冷风吹头急救】请立即进入室内温暖处，用温热手掌覆住双耳与后颈【风池穴】轻揉3分钟，喝一杯45°C红糖姜茶驱寒，严禁洗冷水手！"
            "熬夜复习" -> "🌙 【熬夜用脑疲劳头胀急救】立即合上专业核心课课本！闭眼按揉眉心【印堂穴】与双侧【太阳穴】2分钟，开启基地雨声白噪音深呼吸10次。"
            "生理期联动" -> "🩸 【经期激素波动头疼急救】小腹贴上暖宝宝，按揉虎口【合谷穴】与小腿【三阴交】，补充温热红枣水，已同步通知小明贴心陪护！"
            else -> "💆‍♀️ 【太阳穴搏动剧痛急救】调暗房间灯光，用指腹缓慢画圈按压【太阳穴】+【率谷穴】（耳尖上方1.5寸），平躺闭目静养15分钟。"
        }
        _migrainePrescriptionText.value = prescription
        sendInboxMessage(
            title = "🚨 小雅触发了疲劳头胀 SOS ($symptomType)",
            content = "小雅当前感到【$symptomType】引起的疲劳头胀不适！AI 医官已开具穴位舒缓处方，请小明立刻发消息或打电话哄哄她！",
            tag = "🚨 疲劳头胀SOS",
            isSystem = true
        )
        LoveNotificationManager.triggerInstantPush(
            getApplication(),
            "🚨 疲劳头胀 SOS 守护已启动 ($symptomType)",
            prescription
        )
        TimeAndCycleUtils.playSoundEffect("bell")
        showToast("🚨 已生成护眼放松急救处方，并紧急通知小明！")
    }

    fun addWaterCup() {
        val next = (_waterCupsToday.value + 1).coerceAtMost(8)
        _waterCupsToday.value = next
        repository.putInt("cb_water_cups", next)
        TimeAndCycleUtils.playSoundEffect("pop")
        if (next == 8) {
            addPuppyCoins(10, "今日喝满8杯温水达标 +10 🐾")
        } else {
            showToast("🥤 已打卡第 $next/8 杯温水，疲劳头胀风险-10%！")
        }
    }

    fun resetWaterCups() {
        _waterCupsToday.value = 0
        repository.putInt("cb_water_cups", 0)
    }

    fun updateRoleGpsCoordinate(lat: Double, lng: Double, accuracy: Int = 10) {
        val (gcjLat, gcjLng) = TimeAndCycleUtils.wgs84ToGcj02(lat, lng)
        val item = GpsLocationItem(
            lat = gcjLat,
            lng = gcjLng,
            accuracy = accuracy,
            updatedAt = "${TimeAndCycleUtils.formatTimeHM()} · 高德GCJ-02精准定位",
            ts = System.currentTimeMillis()
        )
        if (_currentRole.value == UserRole.GIRL) {
            _girlGpsLocation.value = item
        } else {
            _boyGpsLocation.value = item
        }
        showToast("📍 已刷新高德 GCJ-02 实时位置坐标并同步云端")
        syncWithCloud()
    }

    // ------------------------------------------------------------------------
    // Super AI 5-Persona Hub
    // ------------------------------------------------------------------------
    fun selectAiAgent(agentId: String) {
        _selectedAgentId.value = agentId
    }

    fun updateCustomZhipuKey(newKey: String) {
        _customZhipuKey.value = newKey.trim()
        repository.putString("cb_custom_glm_key", newKey.trim())
        showToast("🔑 智谱 GLM-4 密钥已更新")
    }

    fun sendAiPrompt(promptText: String) {
        if (promptText.isBlank() || _isAiThinking.value) return
        val agent = AI_AGENTS.find { it.id == _selectedAgentId.value } ?: AI_AGENTS.first()
        val userMsg = AiChatMessage(
            id = "u_${System.currentTimeMillis()}",
            sender = "user",
            agentId = agent.id,
            text = promptText.trim(),
            time = TimeAndCycleUtils.formatTimeHM()
        )
        _aiChatHistory.value = _aiChatHistory.value + userMsg
        _isAiThinking.value = true

        viewModelScope.launch {
            val courseInfo = getCurrentCourseStatus()
            val periodInfo = _periodAnalysis.value
            val weatherInfo = _weatherState.value
            val liveContext = "当前时间：${TimeAndCycleUtils.formatDateTimeCN()}，第${courseInfo.currentWeek}教学周；" +
                "小雅课表状态：${courseInfo.currentCourse}，下一节：${courseInfo.nextCourse}；" +
                "上海天气：${weatherInfo.partnerACity.weatherDesc} ${weatherInfo.partnerACity.tempC}°C，" +
                "杭州天气：${weatherInfo.partnerBCity.weatherDesc} ${weatherInfo.partnerBCity.tempC}°C；" +
                "生理期状态：${periodInfo.phaseTitle}（${periodInfo.phaseBadge}）；" +
                "今日饮水：${_waterCupsToday.value}/8杯。"

            val reply = repository.askAiAgent(
                agent = agent,
                userPrompt = promptText.trim(),
                liveContextSummary = liveContext,
                customApiKey = _customZhipuKey.value
            )

            val aiMsg = AiChatMessage(
                id = "a_${System.currentTimeMillis()}",
                sender = "ai",
                agentId = agent.id,
                text = reply,
                time = TimeAndCycleUtils.formatTimeHM()
            )
            _aiChatHistory.value = _aiChatHistory.value + aiMsg
            _isAiThinking.value = false
        }
    }

    // ------------------------------------------------------------------------
    // Puppy Sanctuary & Mini-Games
    // ------------------------------------------------------------------------
    fun addPuppyCoins(delta: Int, reason: String) {
        val current = _puppyState.value
        val newCoins = (current.coins + delta).coerceAtLeast(0)
        repository.putInt("cb_puppy_coins", newCoins)
        val log = PuppyLogEntry(
            id = "pl_${System.currentTimeMillis()}",
            text = "${_currentRole.value.displayName}：$reason",
            by = _currentRole.value.displayName,
            time = TimeAndCycleUtils.formatTimeHM()
        )
        _puppyState.value = current.copy(
            coins = newCoins,
            lastActionText = reason,
            lastActionBy = _currentRole.value.displayName,
            lastUpdated = "刚刚",
            logs = (listOf(log) + current.logs).take(15)
        )
        showToast("🐾 $reason")
    }

    fun interactWithPuppy(actionType: String, costCoins: Int = 0) {
        val cur = _puppyState.value
        if (costCoins > 0 && cur.coins < costCoins) {
            showToast("小狗币不足哦~ 快去【🎮 游乐园】玩小游戏或每日签到赚币吧！")
            return
        }
        val roleName = _currentRole.value.displayName
        val (text, dHunger, dMood, dIntimacy) = when (actionType) {
            "feed_cake" -> Quadruple("$roleName 投喂了草莓奶油小蛋糕 🍰，两只小狗开心摇尾巴！", 15, 10, 8)
            "feed_bone" -> Quadruple("$roleName 投喂了香烤磨牙肉骨头 🦴，小金毛吃得超香！", 18, 8, 6)
            "feed_milk" -> Quadruple("$roleName 投喂了温热羊奶酪 🥛，马尔济斯小白舔了舔嘴角~", 12, 12, 8)
            "pet_head" -> Quadruple("$roleName 温柔摸了摸小白和小金毛的脑袋，发出呼噜声 💕", 0, 10, 12)
            "throw_ball" -> Quadruple("$roleName 抛出彩色飞盘球 🎾，两只小狗飞奔接住叼了回来！", -4, 16, 15)
            "bath" -> Quadruple("$roleName 给两只小狗洗了香香泡泡浴 🛁，毛发蓬松雪白！", 0, 14, 10)
            else -> Quadruple("$roleName 抱了抱两只小狗 🐾", 0, 8, 8)
        }

        val newCoins = (cur.coins - costCoins).coerceAtLeast(0)
        repository.putInt("cb_puppy_coins", newCoins)
        val log = PuppyLogEntry("pl_${System.currentTimeMillis()}", text, roleName, TimeAndCycleUtils.formatTimeHM())
        _puppyState.value = cur.copy(
            coins = newCoins,
            hunger = (cur.hunger + dHunger).coerceIn(20, 100),
            mood = (cur.mood + dMood).coerceIn(20, 100),
            intimacy = cur.intimacy + dIntimacy,
            lastActionText = text,
            lastActionBy = roleName,
            lastUpdated = "刚刚",
            logs = (listOf(log) + cur.logs).take(15)
        )
        TimeAndCycleUtils.playSoundEffect("bark")
    }

    fun equipPuppyAccessory(isWhiteDog: Boolean, accessoryKey: String) {
        val cur = _puppyState.value
        _puppyState.value = if (isWhiteDog) {
            cur.copy(whiteDogAccessory = accessoryKey)
        } else {
            cur.copy(goldenDogAccessory = accessoryKey)
        }
        showToast("🎀 已为小狗换上新装扮！")
    }

    fun recordMiniGameFinish(gameType: String, score: Int, earnedCoins: Int) {
        val s = _miniGameScores.value
        _miniGameScores.value = when (gameType) {
            "2048" -> s.copy(game2048High = maxOf(s.game2048High, score), totalGamesPlayed = s.totalGamesPlayed + 1)
            "catcher" -> s.copy(catcherHigh = maxOf(s.catcherHigh, score), totalGamesPlayed = s.totalGamesPlayed + 1)
            "memory" -> s.copy(memoryBestMoves = minOf(s.memoryBestMoves, score.coerceAtLeast(6)), totalGamesPlayed = s.totalGamesPlayed + 1)
            "whack" -> s.copy(whackHigh = maxOf(s.whackHigh, score), totalGamesPlayed = s.totalGamesPlayed + 1)
            else -> s
        }
        if (earnedCoins > 0) {
            addPuppyCoins(earnedCoins, "小游戏通关奖励 +$earnedCoins 🐾")
        }
    }

    // ------------------------------------------------------------------------
    // Study Pomodoro, White Noise & Idea Capsules
    // ------------------------------------------------------------------------
    fun setCustomPomodoroDuration(focusMinutes: Int, restMinutes: Int) {
        val f = focusMinutes.coerceIn(5, 90)
        val r = restMinutes.coerceIn(1, 30)
        _pomodoroFocusMin.value = f
        _pomodoroRestMin.value = r
        _isPomodoroRunning.value = false
        _isPomodoroRestMode.value = false
        _pomodoroRemainingSec.value = f * 60
        showToast("⏱️ 番茄钟已设为：专注 ${f}分钟 / 休息 ${r}分钟")
    }

    fun togglePomodoroTimer() {
        val nextRunning = !_isPomodoroRunning.value
        _isPomodoroRunning.value = nextRunning
        pomodoroJob?.cancel()
        if (nextRunning) {
            pomodoroJob = viewModelScope.launch {
                while (isActive && _isPomodoroRunning.value) {
                    delay(1000L)
                    if (_pomodoroRemainingSec.value > 0) {
                        _pomodoroRemainingSec.value -= 1
                    } else {
                        if (!_isPomodoroRestMode.value) {
                            // Focus finished -> switch to Rest
                            val done = _pomodoroCompletedToday.value + 1
                            _pomodoroCompletedToday.value = done
                            repository.putInt("cb_pomo_today", done)
                            addPuppyCoins(20, "完成一个专注番茄钟 +20 🐾")
                            _isPomodoroRestMode.value = true
                            _pomodoroRemainingSec.value = _pomodoroRestMin.value * 60
                            LoveNotificationManager.triggerInstantPush(
                                getApplication(),
                                "🍅 专注番茄钟圆满完成！",
                                "小雅太棒啦！快站起来活动脖子、喝口温水休息 ${_pomodoroRestMin.value} 分钟吧~"
                            )
                        } else {
                            // Rest finished
                            _isPomodoroRunning.value = false
                            _isPomodoroRestMode.value = false
                            _pomodoroRemainingSec.value = _pomodoroFocusMin.value * 60
                        }
                    }
                }
            }
        }
    }

    fun resetPomodoroTimer() {
        pomodoroJob?.cancel()
        _isPomodoroRunning.value = false
        _isPomodoroRestMode.value = false
        _pomodoroRemainingSec.value = _pomodoroFocusMin.value * 60
    }

    fun setWhiteNoiseMode(mode: String) {
        _activeWhiteNoise.value = mode
        if (mode != "off") {
            TimeAndCycleUtils.playSoundEffect("pop")
            showToast("🎧 已开启沉浸助学环境音：$mode")
        }
    }

    fun addIdeaNote(category: String, title: String, content: String) {
        if (title.isBlank()) return
        val role = _currentRole.value
        val item = IdeaNoteItem(
            id = "idea_${System.currentTimeMillis()}",
            category = category,
            title = title.trim(),
            content = content.trim(),
            aiExpansion = "✨ AI 助教点评：很棒的灵感记录！建议拆解为3个可执行小步骤，逐步落地。",
            done = false,
            authorName = role.displayName,
            authorRole = role,
            date = TimeAndCycleUtils.formatDateTimeCN()
        )
        _ideaNotes.value = listOf(item) + _ideaNotes.value
        showToast("💡 灵感胶囊已保存！")
    }

    fun toggleIdeaNoteDone(id: String) {
        _ideaNotes.value = _ideaNotes.value.map {
            if (it.id == id) it.copy(done = !it.done) else it
        }
    }

    // ------------------------------------------------------------------------
    // Interactive Scrapbook & 99 Romantic Rituals Actions
    // ------------------------------------------------------------------------
    fun addDishToCravings(dish: DishItem) {
        val item = CravingItem(dish.name, dish.emoji, dish.cat, false, "刚刚")
        _cravingsList.value = listOf(item) + _cravingsList.value
        TimeAndCycleUtils.playSoundEffect("pop")
        showToast("🍽️ 已把「${dish.emoji} ${dish.name}」加入小雅想吃清单，小明已收到通知！")
    }

    fun toggleCravingDone(index: Int) {
        _cravingsList.value = _cravingsList.value.mapIndexed { idx, item ->
            if (idx == index) item.copy(done = !item.done) else item
        }
    }

    fun addStickyNote(text: String) {
        if (text.isBlank()) return
        val role = _currentRole.value
        val note = StickyNoteItem(text.trim(), role.displayName, role, TimeAndCycleUtils.formatDateTimeCN())
        _stickyNotes.value = listOf(note) + _stickyNotes.value
        showToast("📌 便利贴已贴上留言墙！")
    }

    fun toggleLoveCouponUsed(index: Int) {
        _loveCoupons.value = _loveCoupons.value.mapIndexed { idx, item ->
            if (idx == index) item.copy(used = !item.used) else item
        }
        TimeAndCycleUtils.playSoundEffect("coin")
    }

    fun addLoveCoupon(title: String) {
        if (title.isBlank()) return
        val role = _currentRole.value
        val item = LoveCouponItem(
            title = title.trim(),
            used = false,
            authorRole = role,
            authorName = role.displayName,
            toName = role.partnerName,
            date = TimeAndCycleUtils.formatDateToYMD()
        )
        _loveCoupons.value = listOf(item) + _loveCoupons.value
        showToast("🎟️ 已颁发新特权券：$title")
    }

    fun addDiaryEntry(mood: String, title: String, body: String) {
        if (title.isBlank() && body.isBlank()) return
        val role = _currentRole.value
        val entry = DiaryEntryItem(
            date = TimeAndCycleUtils.formatDateToYMD(),
            mood = mood,
            title = title.ifBlank { "今日恋爱小记" },
            body = body.trim(),
            author = role.displayName,
            authorRole = role
        )
        _diaries.value = listOf(entry) + _diaries.value
        showToast("📖 恋爱日记已珍藏！")
    }

    fun addTreasuryDeposit(amount: Double, desc: String) {
        if (amount <= 0) return
        _treasurySaved.value += amount
        val role = _currentRole.value
        val record = SpendRecordItem(desc.ifBlank { "恋爱心愿金存入" }, amount, role, role.displayName, "今天")
        _spendRecords.value = listOf(record) + _spendRecords.value
        showToast("💰 已存入 ¥$amount 至恋爱小金库！")
    }

    fun addGallerySnapshot(caption: String, emojiArt: String = "📸") {
        val role = _currentRole.value
        val item = GalleryPhotoItem(
            id = "gp_${System.currentTimeMillis()}",
            caption = caption.ifBlank { "${role.displayName}的甜蜜瞬间" },
            authorRole = role,
            authorName = role.displayName,
            date = TimeAndCycleUtils.formatDateToYMD(),
            emojiArt = emojiArt
        )
        _galleryPhotos.value = listOf(item) + _galleryPhotos.value
        showToast("📸 拍立得已收入时光相册！")
    }

    fun addVoiceMemoRecord(title: String, durationSec: Int = 10) {
        val role = _currentRole.value
        val memo = VoiceMemoItem(
            id = "vm_${System.currentTimeMillis()}",
            title = title.ifBlank { "${role.displayName}的语音留声" },
            filePath = "",
            durationSec = durationSec,
            authorRole = role,
            authorName = role.displayName,
            time = TimeAndCycleUtils.formatDateTimeCN()
        )
        _voiceMemos.value = listOf(memo) + _voiceMemos.value
        TimeAndCycleUtils.playSoundEffect("bell")
        showToast("🎙️ 语音留声唱片已录制并同步！")
    }

    fun submitCoupleQuizAnswer(quizId: String, answer: String) {
        if (answer.isBlank()) return
        val isBoy = _currentRole.value == UserRole.BOY
        _coupleQuizzes.value = _coupleQuizzes.value.map {
            if (it.id == quizId) {
                if (isBoy) it.copy(boyAnswer = answer.trim()) else it.copy(girlAnswer = answer.trim())
            } else it
        }
        addPuppyCoins(10, "完成双人默契问答 +10 🐾")
    }

    fun addTimeCapsule(title: String, secretContent: String, unlockDateYMD: String) {
        if (title.isBlank() || secretContent.isBlank()) return
        val item = TimeCapsuleItem(
            id = "tc_${System.currentTimeMillis()}",
            title = title.trim(),
            secretContent = secretContent.trim(),
            unlockDateYMD = unlockDateYMD.ifBlank { "2026-12-25" },
            authorName = _currentRole.value.displayName,
            createdDate = TimeAndCycleUtils.formatDateToYMD()
        )
        _timeCapsules.value = listOf(item) + _timeCapsules.value
        showToast("⏳ 时光慢递信箱已封存，将在 $unlockDateYMD 解锁！")
    }

    fun addMoodStar(moodLabel: String, note: String, colorHex: Long) {
        val item = MoodStarItem(
            id = "ms_${System.currentTimeMillis()}",
            moodLabel = moodLabel,
            note = note.ifBlank { "今天也在认真爱对方 ✨" },
            colorHex = colorHex,
            authorName = _currentRole.value.displayName,
            date = TimeAndCycleUtils.formatDateTimeCN()
        )
        _moodStars.value = listOf(item) + _moodStars.value
        TimeAndCycleUtils.playSoundEffect("bell")
        showToast("⭐ 已折一颗「$moodLabel」折纸星星放进玻璃罐！")
    }

    fun addPraiseCoin(content: String) {
        if (content.isBlank()) return
        val role = _currentRole.value
        val item = PraiseCoinItem(
            id = "pc_${System.currentTimeMillis()}",
            content = content.trim(),
            fromName = role.displayName,
            toName = role.partnerName,
            date = TimeAndCycleUtils.formatDateTimeCN()
        )
        _praiseCoins.value = listOf(item) + _praiseCoins.value
        addPuppyCoins(8, "投递夸夸存钱罐 +8 🐾")
    }

    fun triggerPeaceMakingCard(stepText: String) {
        val role = _currentRole.value
        sendInboxMessage(
            title = "🤝 ${role.displayName}递来一张【抱抱和好台阶卡】",
            content = "$stepText —— 不生气啦，快给对方一个大大的拥抱吧 💕",
            tag = "🤝 和好台阶卡",
            isSystem = true
        )
        LoveNotificationManager.triggerInstantPush(
            getApplication(),
            "🤝 ${role.displayName}递来一张抱抱和好台阶卡",
            stepText
        )
        showToast("🤝 和好台阶卡已飞向${role.partnerName}，抱抱不吵架~")
    }

    fun addMovieWatchItem(title: String) {
        if (title.isBlank()) return
        val item = MovieWatchItem("mv_${System.currentTimeMillis()}", title.trim(), false, 5, "待一起观看")
        _movieWatchlist.value = listOf(item) + _movieWatchlist.value
        showToast("🎬 已加入双人必看片单！")
    }

    fun toggleMovieWatched(id: String) {
        _movieWatchlist.value = _movieWatchlist.value.map {
            if (it.id == id) it.copy(watched = !it.watched) else it
        }
    }

    fun toggleTravelItem(id: String) {
        _travelChecklist.value = _travelChecklist.value.map {
            if (it.id == id) it.copy(checked = !it.checked) else it
        }
    }

    fun addGiftHint(itemName: String, note: String) {
        if (itemName.isBlank()) return
        val item = GiftHintItem(
            id = "gh_${System.currentTimeMillis()}",
            itemName = itemName.trim(),
            note = note.trim(),
            fulfilled = false,
            addedBy = _currentRole.value.displayName
        )
        _giftHints.value = listOf(item) + _giftHints.value
        showToast("🎁 礼物心愿暗号已悄悄投递！")
    }
}

private data class Quadruple<A, B, C, D>(val first: A, val second: B, val third: C, val fourth: D)
