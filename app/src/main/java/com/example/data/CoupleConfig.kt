package com.example.data

/**
 * ============================================================================
 * CoupleBase 统一配置文件 (Single-File Couple Personalization Config)
 * ============================================================================
 * 【中文使用说明】
 * 想要部署属于你们两个人的专属「情侣恋爱基地」，只需修改下面这一份文件里的信息，
 * 然后在 Android Studio 中点击 Run / Build APK 即可，完全无需改动其他业务代码！
 *
 * 【English Quick Setup】
 * To customize CoupleBase for you and your partner, simply edit the constants below
 * (names, passcodes, anniversary date, cities, optional ntfy sync topic & AI API key)
 * and build the app in Android Studio!
 */
object CoupleConfig {

    // 1. App Brand Title / 应用名称
    const val APP_NAME_ZH = "星屿 · 情侣恋爱基地"
    const val APP_NAME_EN = "CoupleBase · Love Sanctuary"

    // 2. Partner Display Names / 双方昵称（可替换为你们的真实昵称）
    const val PARTNER_A_NAME_ZH = "小明"
    const val PARTNER_A_NAME_EN = "Alex"
    const val PARTNER_B_NAME_ZH = "小雅"
    const val PARTNER_B_NAME_EN = "Maya"

    // 3. Lock Screen Passcodes / 锁屏密码（默认演示密码，建议改成你们的纪念日或生日）
    val PARTNER_A_PASSCODES = setOf("1234", "5200")
    val PARTNER_B_PASSCODES = setOf("1314", "0520")
    const val PARTNER_A_QUICK_PASSCODE = "1234"
    const val PARTNER_B_QUICK_PASSCODE = "1314"

    // 4. Key Dates / 关键日期（格式 YYYY-MM-DD）
    const val ANNIVERSARY_YMD = "2025-05-20"
    const val PARTNER_A_BIRTHDAY_YMD = "2002-05-20"
    const val PARTNER_B_BIRTHDAY_YMD = "2003-09-14"
    const val NEXT_MEET_DEFAULT_ISO = "2026-12-24T18:00"
    const val NEXT_MEET_NOTE_ZH = "平安夜跨城奔现 · 一起看圣诞树与城市夜景 🎄"
    const val NEXT_MEET_NOTE_EN = "Christmas Eve Reunion · Lights, Hot Cocoa & Stargazing 🎄"

    // 5. Dual-City Weather & Map Defaults / 双城天气与地图默认坐标（示例：上海 & 杭州）
    const val CITY_A_NAME_ZH = "上海 · 校园"
    const val CITY_A_NAME_EN = "Shanghai · Campus"
    const val CITY_A_LAT = 31.2304
    const val CITY_A_LON = 121.4737

    const val CITY_B_NAME_ZH = "杭州 · 西湖畔"
    const val CITY_B_NAME_EN = "Hangzhou · West Lake"
    const val CITY_B_LAT = 30.2741
    const val CITY_B_LON = 120.1551

    // 6. Campus & Study Defaults / 校园与课表通用名称
    const val UNIVERSITY_NAME_ZH = "星辰大学"
    const val UNIVERSITY_NAME_EN = "Starlight University"
    const val BUILDING_NAME_ZH = "博学楼"
    const val MAJOR_NAME_ZH = "信息与计算机科学"

    // 7. Optional Cloud Sync & AI API (Leave blank for 100% offline local mode!)
    // 可选云同步与 AI 密钥（留空则纯本地离线运行，建议在 App 内设置页或此处填入自己的私有频道与 API Key）
    const val NTFY_MAIN_TOPIC = "" // 示例: "couplebase_your_unique_random_topic_123"
    const val NTFY_MEDIA_TOPIC = "" // 示例: "couplebase_your_unique_media_topic_456"
    const val DEFAULT_AI_API_KEY = "" // 可填入智谱 GLM 或在设置页填入 OpenAI 兼容 API Key
    const val COMPANION_WEB_URL = "https://echo-kevin04.github.io/CoupleBase/"
}

enum class AppLanguage(val code: String, val label: String) {
    ZH("zh", "中文"),
    EN("en", "EN");

    fun toggle(): AppLanguage = if (this == ZH) EN else ZH
}
