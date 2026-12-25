package com.example.data

enum class UserRole(val key: String, val displayName: String, val partnerName: String) {
    BOY("boy", "小明", "小雅"),
    GIRL("girl", "小雅", "小明");

    val partnerRole: UserRole
        get() = if (this == BOY) GIRL else BOY
}

data class CourseSlot(
    val name: String,
    val room: String,
    val startWeek: Int = 1,
    val endWeek: Int = 16,
    val weekType: String = "all", // "all", "odd", "even", "custom"
    val excludedWeeks: List<Int> = emptyList(),
    val customWeeks: List<Int> = emptyList()
)

typealias DayCourses = Map<String, CourseSlot>
typealias SemesterSchedule = Map<Int, DayCourses>
typealias AllSemestersData = Map<String, SemesterSchedule>

data class PeriodTimeSlot(
    val period: String,
    val time: String,
    val startMin: Int,
    val endMin: Int,
    val detail: String
)

data class DishItem(
    val id: Int,
    val cat: String,
    val name: String,
    val emoji: String,
    val desc: String
)

data class QuickPromptItem(
    val label: String,
    val sub: String,
    val prompt: String
)

data class AIAgentPersona(
    val id: String,
    val name: String,
    val badge: String,
    val icon: String,
    val roleDesc: String,
    val systemPromptAddon: String,
    val quickPrompts: List<QuickPromptItem>
)

data class SafetyCourseModule(
    val code: String,
    val name: String,
    val room: String,
    val schedule: String,
    val tags: List<String>,
    val coreSummary: String
)

data class ErgonomicsTerm(
    val termEn: String,
    val phonetic: String,
    val termCn: String,
    val example: String
)

data class PeriodLogItem(
    val start: String,
    val end: String,
    val duration: Int,
    val note: String = ""
)

data class InboxMessage(
    val id: String,
    val type: String, // "chat" | "system"
    val tag: String,
    val fromRole: UserRole,
    val fromName: String,
    val toRole: String, // "boy" | "girl" | "both"
    val toName: String,
    val title: String,
    val content: String,
    val time: String,
    val readByBoy: Boolean,
    val readByGirl: Boolean
)

data class PuppyLogEntry(
    val id: String,
    val text: String,
    val by: String,
    val time: String
)

data class PuppySanctuaryState(
    val coins: Int = 60,
    val hunger: Int = 85,
    val mood: Int = 92,
    val intimacy: Int = 120,
    val energy: Int = 90,
    val whiteDogAccessory: String = "bow",
    val goldenDogAccessory: String = "scarf",
    val lastActionText: String = "汪汪~ 欢迎小明和小雅回家！今天我们也在乖乖看家哦 🐾",
    val lastActionBy: String = "小雅",
    val lastUpdated: String = "今天",
    val logs: List<PuppyLogEntry> = emptyList()
)

data class IdeaNoteItem(
    val id: String,
    val category: String, // "study" | "idea" | "wish" | "todo"
    val title: String,
    val content: String,
    val aiExpansion: String = "",
    val done: Boolean = false,
    val authorName: String,
    val authorRole: UserRole,
    val date: String
)

data class MiniGameScores(
    val catcherHigh: Int = 120,
    val game2048High: Int = 512,
    val memoryBestMoves: Int = 14,
    val whackHigh: Int = 150,
    val totalGamesPlayed: Int = 2
)

data class CravingItem(
    val name: String,
    val emoji: String,
    val cat: String,
    val done: Boolean,
    val time: String
)

data class VoiceMemoItem(
    val id: String,
    val title: String,
    val filePath: String,
    val durationSec: Int,
    val authorRole: UserRole,
    val authorName: String,
    val time: String
)

data class StickyNoteItem(
    val text: String,
    val author: String,
    val authorRole: UserRole,
    val date: String
)

data class LoveCouponItem(
    val title: String,
    val used: Boolean,
    val authorRole: UserRole,
    val authorName: String,
    val toName: String,
    val date: String
)

data class DiaryEntryItem(
    val date: String,
    val mood: String,
    val title: String,
    val body: String,
    val author: String,
    val authorRole: UserRole
)

data class SpendRecordItem(
    val desc: String,
    val amount: Double,
    val authorRole: UserRole,
    val authorName: String,
    val date: String
)

data class GalleryPhotoItem(
    val id: String,
    val caption: String,
    val authorRole: UserRole,
    val authorName: String,
    val date: String,
    val emojiArt: String = "📸",
    val base64OrUri: String = ""
)

data class WishItem(
    val text: String,
    val done: Boolean,
    val authorRole: UserRole,
    val authorName: String
)

data class LovePactItem(
    val text: String,
    val authorRole: UserRole,
    val authorName: String
)

data class GpsLocationItem(
    val lat: Double,
    val lng: Double,
    val accuracy: Int,
    val updatedAt: String,
    val ts: Long
)

data class CustomCountdownItem(
    val id: String,
    val title: String,
    val targetDateYMD: String,
    val icon: String = "💝",
    val pinned: Boolean = false
)

data class NotificationRuleItem(
    val id: String,
    val category: String,
    val title: String,
    val subtitle: String,
    val enabled: Boolean,
    val hour: Int,
    val minute: Int
)

data class ChristmasWishOrnament(
    val id: String,
    val wishText: String,
    val authorName: String,
    val authorRole: UserRole,
    val time: String,
    val colorHex: Long = 0xFFFFD166
)

data class SyncedReactionVideoMeta(
    val id: String,
    val fileName: String,
    val recordedBy: String,
    val recordedAt: String,
    val durationSec: Int,
    val gestureSummary: String,
    val sizeKb: Int,
    val autoSavedToDeveloperPc: Boolean = true,
    val deviceCacheCleared: Boolean = true
)

data class CoupleQuizItem(
    val id: String,
    val question: String,
    val boyAnswer: String = "",
    val girlAnswer: String = ""
)

data class TimeCapsuleItem(
    val id: String,
    val title: String,
    val secretContent: String,
    val unlockDateYMD: String,
    val authorName: String,
    val createdDate: String
)

data class MoodStarItem(
    val id: String,
    val moodLabel: String,
    val note: String,
    val colorHex: Long,
    val authorName: String,
    val date: String
)

data class PraiseCoinItem(
    val id: String,
    val content: String,
    val fromName: String,
    val toName: String,
    val date: String
)

data class MovieWatchItem(
    val id: String,
    val title: String,
    val watched: Boolean,
    val rating: Int = 5,
    val comment: String = ""
)

data class TravelChecklistItem(
    val id: String,
    val cityOrItem: String,
    val checked: Boolean,
    val category: String // "目的地" | "必带行李"
)

data class GiftHintItem(
    val id: String,
    val itemName: String,
    val note: String,
    val fulfilled: Boolean,
    val addedBy: String
)

data class Feature99Descriptor(
    val number: Int,
    val category: String,
    val title: String,
    val targetTab: String,
    val badge: String
)
