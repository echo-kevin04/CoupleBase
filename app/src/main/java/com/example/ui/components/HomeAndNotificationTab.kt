package com.example.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.UserRole
import com.example.utils.TimeAndCycleUtils
import com.example.viewmodel.LoveBaseViewModel

@Composable
fun HomeAndNotificationTab(
    viewModel: LoveBaseViewModel
) {
    val role by viewModel.currentRole.collectAsState()
    val loveDuration by viewModel.loveDuration.collectAsState()
    val nextMeetCountdown by viewModel.nextMeetCountdown.collectAsState()
    val nextMeetNote by viewModel.nextMeetNote.collectAsState()
    val kissCount by viewModel.kissCount.collectAsState()
    val checkinCount by viewModel.checkinCount.collectAsState()
    val weatherState by viewModel.weatherState.collectAsState()
    val periodAnalysis by viewModel.periodAnalysis.collectAsState()
    val waterCups by viewModel.waterCupsToday.collectAsState()
    val notificationRules by viewModel.notificationRules.collectAsState()
    val customCountdowns by viewModel.customCountdowns.collectAsState()
    val isChristmasActive by viewModel.isChristmasPeriodActive.collectAsState()

    val courseStatus = remember(role) { viewModel.getCurrentCourseStatus() }
    val girlBirthdayDays = remember { TimeAndCycleUtils.getAnnualCountdown(8, 28) }
    val boyBirthdayDays = remember { TimeAndCycleUtils.getAnnualCountdown(4, 22) }
    val annualOct4Days = remember { TimeAndCycleUtils.getAnnualCountdown(10, 4) }
    val monthly4Days = remember { TimeAndCycleUtils.getMonthlyFourthCountdown() }

    var newCdTitle by remember { mutableStateOf("") }
    var newCdDate by remember { mutableStateOf("2026-12-31") }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 14.dp),
        contentPadding = PaddingValues(vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // 1. Christmas Limited-Time Entry Hero Banner
        item {
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { viewModel.selectTab("christmas") }
                    .testTag("home_christmas_hero_banner"),
                shape = RoundedCornerShape(22.dp),
                elevation = CardDefaults.cardElevation(defaultElevation = 6.dp)
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(
                            Brush.horizontalGradient(
                                colors = listOf(
                                    Color(0xFF9B0000),
                                    Color(0xFFC1121F),
                                    Color(0xFF1B4332)
                                )
                            )
                        )
                        .padding(16.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Surface(
                                shape = RoundedCornerShape(50),
                                color = Color(0xFFFFD166)
                            ) {
                                Text(
                                    text = if (isChristmasActive) "🎄 圣诞节限定开放中 (至12月31日)" else "🎄 圣诞独家记忆档案馆",
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.ExtraBold,
                                    color = Color(0xFF590D22),
                                    modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
                                )
                            }
                            Spacer(modifier = Modifier.height(6.dp))
                            Text(
                                text = "✨ 3D手势互动粒子圣诞许愿树",
                                color = Color.White,
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 17.sp
                            )
                            Text(
                                text = "张开手掌星尘散开 · 手势旋转照片墙 · 挥手绽放绚烂烟花",
                                color = Color.White.copy(alpha = 0.9f),
                                fontSize = 12.sp
                            )
                        }
                        Surface(
                            shape = CircleShape,
                            color = Color.White.copy(alpha = 0.2f),
                            modifier = Modifier.size(48.dp)
                        ) {
                            Box(contentAlignment = Alignment.Center) {
                                Text("🎄", fontSize = 26.sp)
                            }
                        }
                    }
                }
            }
        }

        // 2. Role Exclusive Daily Briefing Card (Boy vs Girl)
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                elevation = CardDefaults.cardElevation(defaultElevation = 3.dp)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = if (role == UserRole.GIRL) {
                                "👧 小雅的今日专属贴心管家"
                            } else {
                                "👦 小明的远程护航指挥台"
                            },
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 16.sp,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Surface(
                            shape = RoundedCornerShape(50),
                            color = MaterialTheme.colorScheme.primaryContainer
                        ) {
                            Text(
                                text = "第 ${courseStatus.currentWeek} 教学周",
                                fontSize = 11.sp,
                                fontWeight = FontWeight.Bold,
                                color = MaterialTheme.colorScheme.primary,
                                modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    Surface(
                        shape = RoundedCornerShape(14.dp),
                        color = MaterialTheme.colorScheme.surfaceVariant,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier.padding(12.dp),
                            verticalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Text(
                                text = "🏫 校园博学楼动态：${courseStatus.currentCourse}",
                                fontSize = 12.sp,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = "⏭️ 下一节安排：${courseStatus.nextCourse}",
                                fontSize = 12.sp
                            )
                            Text(
                                text = "🌸 生理期与健康：${periodAnalysis.phaseTitle} (${periodAnalysis.phaseBadge}) · 今日已喝 $waterCups/8 杯温水",
                                fontSize = 12.sp,
                                color = MaterialTheme.colorScheme.primary,
                                fontWeight = FontWeight.SemiBold
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Button(
                            onClick = { viewModel.performDailyCheckin() },
                            modifier = Modifier
                                .weight(1f)
                                .testTag("home_checkin_button"),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Text("📅 签到 ($checkinCount)", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                        }
                        FilledTonalButton(
                            onClick = { viewModel.sendSweetKiss() },
                            modifier = Modifier
                                .weight(1f)
                                .testTag("home_kiss_button"),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Text("💋 亲亲 ($kissCount)", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                        }
                        OutlinedButton(
                            onClick = { viewModel.setShow100DishesModal(true) },
                            modifier = Modifier
                                .weight(1f)
                                .testTag("home_100_dishes_button"),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Text("🍽️ 100道菜", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
        }

        // 3. Love Duration Timer & Next Meeting Countdown
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Card(
                    modifier = Modifier.weight(1f),
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(
                        modifier = Modifier.padding(14.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Text("💑 我们相爱已满", fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = "${loveDuration.days} 天",
                            fontSize = 24.sp,
                            fontWeight = FontWeight.ExtraBold,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Text(
                            text = String.format(
                                "%02d时 %02d分 %02d秒",
                                loveDuration.hours,
                                loveDuration.minutes,
                                loveDuration.seconds
                            ),
                            fontSize = 11.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                        Text("起始: 2025-05-20", fontSize = 10.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }

                Card(
                    modifier = Modifier
                        .weight(1f)
                        .clickable { viewModel.setShowMeetTimeModal(true) },
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(
                        modifier = Modifier.padding(14.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Text("✈️ 下次见面倒计时 (点击修改)", fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = "${nextMeetCountdown.days} 天",
                            fontSize = 24.sp,
                            fontWeight = FontWeight.ExtraBold,
                            color = MaterialTheme.colorScheme.secondary
                        )
                        Text(
                            text = String.format(
                                "%02d时 %02d分 %02d秒",
                                nextMeetCountdown.hours,
                                nextMeetCountdown.minutes,
                                nextMeetCountdown.seconds
                            ),
                            fontSize = 11.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                        Text(
                            text = nextMeetNote,
                            fontSize = 10.sp,
                            maxLines = 1,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }
        }

        // 4. Anniversary & Birthday Countdown Matrix + Custom Countdown Creator
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text(
                        text = "🎂 纪念日与生日倒计时矩阵",
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 15.sp,
                        color = MaterialTheme.colorScheme.primary
                    )
                    Spacer(modifier = Modifier.height(10.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        CountdownMiniBadge(
                            modifier = Modifier.weight(1f),
                            icon = "👧",
                            title = "小雅生日(08-28)",
                            days = girlBirthdayDays
                        )
                        CountdownMiniBadge(
                            modifier = Modifier.weight(1f),
                            icon = "👦",
                            title = "小明生日(04-22)",
                            days = boyBirthdayDays
                        )
                    }
                    Spacer(modifier = Modifier.height(8.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        CountdownMiniBadge(
                            modifier = Modifier.weight(1f),
                            icon = "💖",
                            title = "每月20号纪念日",
                            days = monthly4Days
                        )
                        CountdownMiniBadge(
                            modifier = Modifier.weight(1f),
                            icon = "💍",
                            title = "10.04周年庆典",
                            days = annualOct4Days
                        )
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    customCountdowns.forEach { cd ->
                        val daysLeft = TimeAndCycleUtils.daysBetweenYMD(
                            TimeAndCycleUtils.formatDateToYMD(),
                            cd.targetDateYMD
                        ).coerceAtLeast(0)
                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = MaterialTheme.colorScheme.surfaceVariant,
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 3.dp)
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text("${cd.icon} ${cd.title} (${cd.targetDateYMD})", fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
                                Text("还有 $daysLeft 天", fontSize = 12.sp, fontWeight = FontWeight.ExtraBold, color = MaterialTheme.colorScheme.primary)
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(8.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(6.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        OutlinedTextField(
                            value = newCdTitle,
                            onValueChange = { newCdTitle = it },
                            placeholder = { Text("新增纪念日名称", fontSize = 11.sp) },
                            singleLine = true,
                            modifier = Modifier.weight(1.2f)
                        )
                        OutlinedTextField(
                            value = newCdDate,
                            onValueChange = { newCdDate = it },
                            placeholder = { Text("YYYY-MM-DD", fontSize = 11.sp) },
                            singleLine = true,
                            modifier = Modifier.weight(1f)
                        )
                        Button(
                            onClick = {
                                if (newCdTitle.isNotBlank()) {
                                    viewModel.addCustomCountdown(newCdTitle, newCdDate)
                                    newCdTitle = ""
                                }
                            },
                            contentPadding = PaddingValues(horizontal = 10.dp, vertical = 10.dp)
                        ) {
                            Text("添加", fontSize = 12.sp)
                        }
                    }
                }
            }
        }

        // 5. Customizable Local Push Notification Center
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = "🔔 本地推送提醒与自定义时间中枢",
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 15.sp,
                                color = MaterialTheme.colorScheme.primary
                            )
                            Text(
                                text = "支持自由开关每一类贴心提醒并调整每日推送时间",
                                fontSize = 11.sp,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                        FilledTonalButton(
                            onClick = { viewModel.triggerImmediateTestNotification() },
                            modifier = Modifier.testTag("test_local_push_button")
                        ) {
                            Text("📲 立即测试推送", fontSize = 11.sp, fontWeight = FontWeight.Bold)
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    notificationRules.forEach { rule ->
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = MaterialTheme.colorScheme.surfaceVariant,
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 4.dp)
                        ) {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(12.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Column(modifier = Modifier.weight(1f)) {
                                    Text(
                                        text = "${rule.category} · ${String.format("%02d:%02d", rule.hour, rule.minute)}",
                                        fontWeight = FontWeight.Bold,
                                        fontSize = 13.sp,
                                        color = MaterialTheme.colorScheme.primary
                                    )
                                    Text(rule.title, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
                                    Text(rule.subtitle, fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                                    Spacer(modifier = Modifier.height(4.dp))
                                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                        AssistChip(
                                            onClick = {
                                                val nextHour = (rule.hour + 1) % 24
                                                viewModel.updateNotificationRuleTime(rule.id, nextHour, rule.minute)
                                            },
                                            label = { Text("小时+1 (${rule.hour}时)", fontSize = 10.sp) }
                                        )
                                        AssistChip(
                                            onClick = {
                                                val nextMin = (rule.minute + 15) % 60
                                                viewModel.updateNotificationRuleTime(rule.id, rule.hour, nextMin)
                                            },
                                            label = { Text("分钟+15 (${rule.minute}分)", fontSize = 10.sp) }
                                        )
                                    }
                                }
                                Switch(
                                    checked = rule.enabled,
                                    onCheckedChange = { viewModel.toggleNotificationRule(rule.id, it) }
                                )
                            }
                        }
                    }
                }
            }
        }

        // 6. Dual-City Real-Time Weather (Partner A & Partner B)
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "🌤️ 双城实时天气 & 护眼放松指数",
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 15.sp,
                            color = MaterialTheme.colorScheme.primary
                        )
                        TextButton(onClick = { viewModel.refreshWeather() }) {
                            Text("🔄 刷新 (${weatherState.updatedTime})", fontSize = 11.sp)
                        }
                    }

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        CityWeatherCard(
                            modifier = Modifier.weight(1f),
                            city = weatherState.partnerACity
                        )
                        CityWeatherCard(
                            modifier = Modifier.weight(1f),
                            city = weatherState.partnerBCity
                        )
                    }

                    Spacer(modifier = Modifier.height(8.dp))

                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = MaterialTheme.colorScheme.primaryContainer,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text(
                            text = "🩺 气候护眼与作息守护叮嘱：${weatherState.partnerACity.migraineAdvice}",
                            fontSize = 12.sp,
                            color = MaterialTheme.colorScheme.onPrimaryContainer,
                            modifier = Modifier.padding(10.dp)
                        )
                    }
                }
            }
        }

        // 7. Quick Panorama Entry Card for All 99 Features
        item {
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { viewModel.setShow99FeaturesModal(true) },
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.secondaryContainer)
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "🌟 探索全部 99 项具体且实用的恋爱与生活功能",
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 14.sp,
                            color = MaterialTheme.colorScheme.onSecondaryContainer
                        )
                        Text(
                            text = "涵盖课表学习、护眼放松守护、双城天气、AI管家、3D小狗、游乐园、99件仪式感挑战",
                            fontSize = 11.sp,
                            color = MaterialTheme.colorScheme.onSecondaryContainer.copy(alpha = 0.8f)
                        )
                    }
                    Text("打开百宝箱 →", fontWeight = FontWeight.Bold, fontSize = 12.sp)
                }
            }
        }
    }
}

@Composable
private fun CountdownMiniBadge(
    modifier: Modifier = Modifier,
    icon: String,
    title: String,
    days: Int
) {
    Surface(
        modifier = modifier,
        shape = RoundedCornerShape(14.dp),
        color = MaterialTheme.colorScheme.surfaceVariant
    ) {
        Row(
            modifier = Modifier.padding(10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(icon, fontSize = 18.sp)
                Spacer(modifier = Modifier.width(6.dp))
                Text(title, fontSize = 11.sp, fontWeight = FontWeight.SemiBold)
            }
            Text(
                text = "${days}天",
                fontSize = 13.sp,
                fontWeight = FontWeight.ExtraBold,
                color = MaterialTheme.colorScheme.primary
            )
        }
    }
}

@Composable
private fun CityWeatherCard(
    modifier: Modifier = Modifier,
    city: com.example.data.CityWeatherInfo
) {
    Surface(
        modifier = modifier,
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surfaceVariant
    ) {
        Column(modifier = Modifier.padding(12.dp)) {
            Text(city.badge, fontSize = 10.sp, color = MaterialTheme.colorScheme.primary, fontWeight = FontWeight.Bold)
            Text(city.cityName, fontSize = 13.sp, fontWeight = FontWeight.ExtraBold)
            Spacer(modifier = Modifier.height(4.dp))
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(city.weatherIcon, fontSize = 26.sp)
                Spacer(modifier = Modifier.width(6.dp))
                Column {
                    Text("${city.tempC}°C", fontSize = 20.sp, fontWeight = FontWeight.ExtraBold)
                    Text(city.weatherDesc, fontSize = 11.sp)
                }
            }
            Spacer(modifier = Modifier.height(4.dp))
            Text("体感 ${city.feelsLikeC}°C · 湿度 ${city.humidity}%", fontSize = 10.sp)
            city.dailyForecast.forEach { dayStr ->
                Text(dayStr, fontSize = 10.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }
    }
}
