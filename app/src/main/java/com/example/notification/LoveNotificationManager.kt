package com.example.notification

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build
import com.example.data.NotificationRuleItem
import java.util.Calendar

object LoveNotificationManager {

    fun defaultRules(): List<NotificationRuleItem> = listOf(
        NotificationRuleItem(
            id = "rule_class",
            category = "📚 博学楼课前提醒",
            title = "小雅上课提醒 · 记得带水杯与课本",
            subtitle = "每天早课前温馨提醒当日专业核心课课表与教室",
            enabled = true,
            hour = 7,
            minute = 40
        ),
        NotificationRuleItem(
            id = "rule_period",
            category = "🩸 生理期与防寒预警",
            title = "生理期贴心守护 · 禁冰饮多喝温水",
            subtitle = "经前5天及经期每日推送红糖姜茶与热敷关怀",
            enabled = true,
            hour = 9,
            minute = 0
        ),
        NotificationRuleItem(
            id = "rule_water",
            category = "🥤 每日8杯温水护眼放松",
            title = "叮咚~ 该喝一杯温水啦 (护眼与作息守护)",
            subtitle = "定时提醒小雅补充水分、放松颈肩预护眼与作息守护",
            enabled = true,
            hour = 14,
            minute = 30
        ),
        NotificationRuleItem(
            id = "rule_anniversary",
            category = "💝 纪念日与生日倒计时",
            title = "CoupleBase 纪念日/每月20号/生日浪漫提醒",
            subtitle = "在每月20号、生日及见面日前夕自动推送惊喜提醒",
            enabled = true,
            hour = 20,
            minute = 0
        ),
        NotificationRuleItem(
            id = "rule_night",
            category = "🌙 晚安打卡与思念提醒",
            title = "今日份亲亲与心情日记打卡时间到啦",
            subtitle = "睡前提醒和小明道晚安、喂线条小狗",
            enabled = true,
            hour = 22,
            minute = 15
        )
    )

    fun syncAllScheduledRules(context: Context, rules: List<NotificationRuleItem>) {
        LoveNotificationReceiver.ensureChannel(context)
        val alarmManager = context.getSystemService(Context.ALARM_SERVICE) as? AlarmManager ?: return

        rules.forEach { rule ->
            val intent = Intent(context, LoveNotificationReceiver::class.java).apply {
                putExtra(LoveNotificationReceiver.EXTRA_RULE_ID, rule.id)
                putExtra(LoveNotificationReceiver.EXTRA_TITLE, "${rule.category} · ${rule.title}")
                putExtra(LoveNotificationReceiver.EXTRA_MESSAGE, rule.subtitle)
            }
            val flags = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            } else {
                PendingIntent.FLAG_UPDATE_CURRENT
            }
            val pendingIntent = PendingIntent.getBroadcast(
                context,
                rule.id.hashCode(),
                intent,
                flags
            )

            if (!rule.enabled) {
                alarmManager.cancel(pendingIntent)
            } else {
                val cal = Calendar.getInstance().apply {
                    set(Calendar.HOUR_OF_DAY, rule.hour.coerceIn(0, 23))
                    set(Calendar.MINUTE, rule.minute.coerceIn(0, 59))
                    set(Calendar.SECOND, 0)
                    set(Calendar.MILLISECOND, 0)
                    if (timeInMillis <= System.currentTimeMillis()) {
                        add(Calendar.DAY_OF_MONTH, 1)
                    }
                }
                try {
                    alarmManager.setInexactRepeating(
                        AlarmManager.RTC_WAKEUP,
                        cal.timeInMillis,
                        AlarmManager.INTERVAL_DAY,
                        pendingIntent
                    )
                } catch (_: SecurityException) {
                    // Fallback if exact/inexact alarm permission is restricted
                }
            }
        }
    }

    fun triggerInstantPush(context: Context, title: String, message: String) {
        LoveNotificationReceiver.showLocalNotification(
            context = context,
            notificationId = (System.currentTimeMillis() % 100000).toInt(),
            title = title,
            message = message
        )
    }
}
