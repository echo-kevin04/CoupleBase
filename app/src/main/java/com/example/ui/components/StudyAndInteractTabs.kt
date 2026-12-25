package com.example.ui.components

import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.*
import com.example.viewmodel.LoveBaseViewModel

@Composable
fun StudyAndIdeasTab(
    viewModel: LoveBaseViewModel
) {
    val focusMin by viewModel.pomodoroFocusMin.collectAsState()
    val restMin by viewModel.pomodoroRestMin.collectAsState()
    val remainingSec by viewModel.pomodoroRemainingSec.collectAsState()
    val isRunning by viewModel.isPomodoroRunning.collectAsState()
    val isRestMode by viewModel.isPomodoroRestMode.collectAsState()
    val completedToday by viewModel.pomodoroCompletedToday.collectAsState()
    val whiteNoise by viewModel.activeWhiteNoise.collectAsState()
    val ideaNotes by viewModel.ideaNotes.collectAsState()

    var customFocusInput by remember(focusMin) { mutableStateOf(focusMin.toString()) }
    var customRestInput by remember(restMin) { mutableStateOf(restMin.toString()) }
    var flashcardIdx by remember { mutableStateOf(0) }
    var flashcardFlipped by remember { mutableStateOf(false) }

    var ideaTitle by remember { mutableStateOf("") }
    var ideaContent by remember { mutableStateOf("") }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 12.dp),
        contentPadding = PaddingValues(vertical = 10.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // 1. Customizable Pomodoro Timer & White Noise Player
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(
                    modifier = Modifier.padding(16.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = if (isRestMode) "☕ 番茄钟 · 护眼休息中" else "🍅 专业核心课伴学番茄钟",
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 15.sp,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Text(
                            text = "今日已完成 $completedToday 个番茄",
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    val mm = remainingSec / 60
                    val ss = remainingSec % 60
                    Text(
                        text = String.format("%02d : %02d", mm, ss),
                        fontSize = 42.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = MaterialTheme.colorScheme.primary
                    )

                    Spacer(modifier = Modifier.height(8.dp))

                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        Button(
                            onClick = { viewModel.togglePomodoroTimer() },
                            modifier = Modifier.testTag("pomodoro_start_pause_button")
                        ) {
                            Text(if (isRunning) "⏸️ 暂停" else "▶️ 开始专注")
                        }
                        OutlinedButton(onClick = { viewModel.resetPomodoroTimer() }) {
                            Text("🔄 重置")
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    // Custom Focus & Rest Minutes Row
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        OutlinedTextField(
                            value = customFocusInput,
                            onValueChange = { customFocusInput = it },
                            label = { Text("专注(分)", fontSize = 11.sp) },
                            singleLine = true,
                            modifier = Modifier.weight(1f)
                        )
                        OutlinedTextField(
                            value = customRestInput,
                            onValueChange = { customRestInput = it },
                            label = { Text("休息(分)", fontSize = 11.sp) },
                            singleLine = true,
                            modifier = Modifier.weight(1f)
                        )
                        FilledTonalButton(
                            onClick = {
                                val f = customFocusInput.toIntOrNull() ?: 25
                                val r = customRestInput.toIntOrNull() ?: 5
                                viewModel.setCustomPomodoroDuration(f, r)
                            }
                        ) {
                            Text("设定时长", fontSize = 12.sp)
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    // Ambient White Noise Row
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .horizontalScroll(rememberScrollState()),
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        listOf(
                            "off" to "🔇 关闭白噪音",
                            "rain" to "🌧️ 温柔夜雨",
                            "library" to "📚 校园图书馆",
                            "cafe" to "☕ 午后咖啡馆",
                            "ocean" to "🌊 治愈海浪"
                        ).forEach { (key, label) ->
                            FilterChip(
                                selected = whiteNoise == key,
                                onClick = { viewModel.setWhiteNoiseMode(key) },
                                label = { Text(label, fontSize = 11.sp) }
                            )
                        }
                    }
                }
            }
        }

        // 2. Bilingual Ergonomics Flashcard Deck
        item {
            val term = ERGONOMICS_BILINGUAL_TERMS[flashcardIdx % ERGONOMICS_BILINGUAL_TERMS.size]
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { flashcardFlipped = !flashcardFlipped },
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = "🔤 人机交互导论(双语) 闪卡背诵 (${flashcardIdx + 1}/${ERGONOMICS_BILINGUAL_TERMS.size})",
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 14.sp,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Text("点击卡片翻面", fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = MaterialTheme.colorScheme.primaryContainer,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier.padding(16.dp),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            Text(
                                text = term.termEn,
                                fontSize = 20.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = MaterialTheme.colorScheme.onPrimaryContainer
                            )
                            Text(
                                text = term.phonetic,
                                fontSize = 12.sp,
                                color = MaterialTheme.colorScheme.onPrimaryContainer.copy(alpha = 0.8f)
                            )
                            Spacer(modifier = Modifier.height(6.dp))
                            if (flashcardFlipped) {
                                Text(
                                    text = "中文释义：${term.termCn}",
                                    fontSize = 15.sp,
                                    fontWeight = FontWeight.Bold
                                )
                                Text(
                                    text = "例句：${term.example}",
                                    fontSize = 12.sp
                                )
                            } else {
                                Text(
                                    text = "👆 点击查看中文专业释义与考题例句",
                                    fontSize = 12.sp
                                )
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(8.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        OutlinedButton(
                            onClick = {
                                flashcardIdx = (flashcardIdx - 1 + ERGONOMICS_BILINGUAL_TERMS.size) % ERGONOMICS_BILINGUAL_TERMS.size
                                flashcardFlipped = false
                            }
                        ) {
                            Text("⬅️ 上一词")
                        }
                        Button(
                            onClick = {
                                flashcardIdx = (flashcardIdx + 1) % ERGONOMICS_BILINGUAL_TERMS.size
                                flashcardFlipped = false
                            }
                        ) {
                            Text("下一词 ➡️")
                        }
                    }
                }
            }
        }

        // 3. 7 University Courses & AI Exam Summary
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text(
                        text = "📚 星辰大学博学楼 · 专业核心课7大核心课考点速记",
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 15.sp,
                        color = MaterialTheme.colorScheme.primary
                    )
                    Spacer(modifier = Modifier.height(8.dp))

                    SAFETY_COURSE_MODULES.forEach { mod ->
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = MaterialTheme.colorScheme.surfaceVariant,
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 4.dp)
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Text(
                                        text = "${mod.name} (${mod.room})",
                                        fontWeight = FontWeight.ExtraBold,
                                        fontSize = 13.sp,
                                        color = MaterialTheme.colorScheme.primary
                                    )
                                    Text(mod.schedule, fontSize = 11.sp)
                                }
                                Text(mod.coreSummary, fontSize = 12.sp, modifier = Modifier.padding(top = 4.dp))
                            }
                        }
                    }
                }
            }
        }

        // 4. Idea Capsules Wall
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text(
                        text = "💡 灵感与心愿备忘胶囊 (${ideaNotes.size})",
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 15.sp,
                        color = MaterialTheme.colorScheme.primary
                    )
                    Spacer(modifier = Modifier.height(8.dp))

                    OutlinedTextField(
                        value = ideaTitle,
                        onValueChange = { ideaTitle = it },
                        placeholder = { Text("灵感/复习笔记标题...") },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth()
                    )
                    Spacer(modifier = Modifier.height(6.dp))
                    OutlinedTextField(
                        value = ideaContent,
                        onValueChange = { ideaContent = it },
                        placeholder = { Text("详细内容...") },
                        modifier = Modifier.fillMaxWidth()
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    Button(
                        onClick = {
                            if (ideaTitle.isNotBlank()) {
                                viewModel.addIdeaNote("study", ideaTitle, ideaContent)
                                ideaTitle = ""
                                ideaContent = ""
                            }
                        }
                    ) {
                        Text("✨ 保存灵感并生成AI助教点评")
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    ideaNotes.forEach { note ->
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = MaterialTheme.colorScheme.surfaceVariant,
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 4.dp)
                                .clickable { viewModel.toggleIdeaNoteDone(note.id) }
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Text(
                                    text = "${if (note.done) "✅" else "📌"} ${note.title} (${note.authorName})",
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 13.sp
                                )
                                Text(note.content, fontSize = 12.sp)
                                if (note.aiExpansion.isNotBlank()) {
                                    Text(
                                        text = note.aiExpansion,
                                        fontSize = 11.sp,
                                        color = MaterialTheme.colorScheme.primary,
                                        modifier = Modifier.padding(top = 4.dp)
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun InteractiveScrapbookTab(
    viewModel: LoveBaseViewModel
) {
    val cravings by viewModel.cravingsList.collectAsState()
    val stickyNotes by viewModel.stickyNotes.collectAsState()
    val coupons by viewModel.loveCoupons.collectAsState()
    val diaries by viewModel.diaries.collectAsState()
    val treasuryGoal by viewModel.treasuryGoal.collectAsState()
    val treasurySaved by viewModel.treasurySaved.collectAsState()
    val spendRecords by viewModel.spendRecords.collectAsState()
    val galleryPhotos by viewModel.galleryPhotos.collectAsState()
    val voiceMemos by viewModel.voiceMemos.collectAsState()
    val coupleQuizzes by viewModel.coupleQuizzes.collectAsState()
    val timeCapsules by viewModel.timeCapsules.collectAsState()
    val moodStars by viewModel.moodStars.collectAsState()
    val praiseCoins by viewModel.praiseCoins.collectAsState()
    val movieWatchlist by viewModel.movieWatchlist.collectAsState()
    val travelChecklist by viewModel.travelChecklist.collectAsState()
    val giftHints by viewModel.giftHints.collectAsState()

    var activeSection by remember { mutableStateOf("rituals") }

    // Zero-permission Google Play compliant Photo Picker
    val photoPickerLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.PickVisualMedia()
    ) { uri ->
        if (uri != null) {
            viewModel.addGallerySnapshot("来自手机相册的甜蜜精选", "🖼️")
        }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 12.dp),
        contentPadding = PaddingValues(vertical = 10.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // Section Switcher
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                listOf(
                    "rituals" to "💞 99项仪式感互动",
                    "food_voice" to "🍽️ 100道菜&留声机",
                    "notes_coupons" to "📌 便利贴&特权券",
                    "diary_treasury" to "📖 日记&小金库",
                    "gallery_draw" to "📸 拍立得&画板"
                ).forEach { (key, label) ->
                    FilterChip(
                        selected = activeSection == key,
                        onClick = { activeSection = key },
                        label = { Text(label, fontSize = 12.sp, fontWeight = FontWeight.Bold) }
                    )
                }
            }
        }

        if (activeSection == "rituals") {
            // 1. Daily Couple Soul Quiz & Peace-Making Card
            item {
                var quizAnswer by remember { mutableStateOf("") }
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
                                text = "💬 双人每日默契灵魂问答 & 抱抱和好卡",
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 15.sp,
                                color = MaterialTheme.colorScheme.primary
                            )
                            FilledTonalButton(
                                onClick = {
                                    viewModel.triggerPeaceMakingCard("不许不开心啦，给你递上一张无条件抱抱和好台阶卡！")
                                }
                            ) {
                                Text("🤝 递和好台阶卡", fontSize = 11.sp, fontWeight = FontWeight.Bold)
                            }
                        }

                        Spacer(modifier = Modifier.height(8.dp))

                        coupleQuizzes.forEach { qz ->
                            Surface(
                                shape = RoundedCornerShape(14.dp),
                                color = MaterialTheme.colorScheme.surfaceVariant,
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(vertical = 4.dp)
                            ) {
                                Column(modifier = Modifier.padding(12.dp)) {
                                    Text("❓ ${qz.question}", fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                    Text("👦 小明回答：${qz.boyAnswer}", fontSize = 12.sp)
                                    Text("👧 小雅回答：${qz.girlAnswer}", fontSize = 12.sp, color = MaterialTheme.colorScheme.primary)
                                }
                            }
                        }

                        Spacer(modifier = Modifier.height(8.dp))
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            OutlinedTextField(
                                value = quizAnswer,
                                onValueChange = { quizAnswer = it },
                                placeholder = { Text("更新我的默契回答...") },
                                singleLine = true,
                                modifier = Modifier.weight(1f)
                            )
                            Button(
                                onClick = {
                                    if (quizAnswer.isNotBlank()) {
                                        viewModel.submitCoupleQuizAnswer(coupleQuizzes.first().id, quizAnswer)
                                        quizAnswer = ""
                                    }
                                }
                            ) {
                                Text("提交")
                            }
                        }
                    }
                }
            }

            // 2. Mood Rainbow Origami Star Jar & Praise Piggy Bank
            item {
                var praiseInput by remember { mutableStateOf("") }
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(20.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Text(
                            text = "⭐ 情绪彩虹折纸许愿星罐 & 夸夸存钱罐",
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 15.sp,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Spacer(modifier = Modifier.height(8.dp))
                        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            FilledTonalButton(
                                onClick = { viewModel.addMoodStar("💖 心动粉星", "想念对方的一天", 0xFFFF6B8B) },
                                modifier = Modifier.weight(1f)
                            ) { Text("折颗心动星 ⭐", fontSize = 11.sp) }
                            FilledTonalButton(
                                onClick = { viewModel.addMoodStar("🌟 治愈金星", "今天没有疲劳头胀超棒", 0xFFFFD166) },
                                modifier = Modifier.weight(1f)
                            ) { Text("折颗治愈星 🌟", fontSize = 11.sp) }
                        }
                        Spacer(modifier = Modifier.height(6.dp))
                        Text("已收集 ${moodStars.size} 颗幸运星 · ${praiseCoins.size} 枚夸夸币", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                        praiseCoins.take(3).forEach { pc ->
                            Text("✨ [${pc.fromName}夸${pc.toName}] ${pc.content}", fontSize = 12.sp)
                        }
                        Spacer(modifier = Modifier.height(8.dp))
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            OutlinedTextField(
                                value = praiseInput,
                                onValueChange = { praiseInput = it },
                                placeholder = { Text("写一句夸夸对方的话存入罐子...") },
                                singleLine = true,
                                modifier = Modifier.weight(1f)
                            )
                            Button(
                                onClick = {
                                    if (praiseInput.isNotBlank()) {
                                        viewModel.addPraiseCoin(praiseInput)
                                        praiseInput = ""
                                    }
                                }
                            ) {
                                Text("夸夸TA")
                            }
                        }
                    }
                }
            }

            // 3. Time Capsules, Movie Watchlist, Travel Checklist & Gift Hint Box
            item {
                var giftInput by remember { mutableStateOf("") }
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(20.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Text(
                            text = "⏳ 时光慢递 · 🎬 双人影院 · ✈️ 旅行清单 · 🎁 礼物暗号",
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 14.sp,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Spacer(modifier = Modifier.height(8.dp))

                        timeCapsules.forEach { tc ->
                            Surface(
                                shape = RoundedCornerShape(12.dp),
                                color = MaterialTheme.colorScheme.surfaceVariant,
                                modifier = Modifier.fillMaxWidth().padding(vertical = 3.dp)
                            ) {
                                Column(modifier = Modifier.padding(10.dp)) {
                                    Text("⏳ ${tc.title} (解锁日: ${tc.unlockDateYMD})", fontWeight = FontWeight.Bold, fontSize = 12.sp)
                                    Text(tc.secretContent, fontSize = 11.sp)
                                }
                            }
                        }

                        Spacer(modifier = Modifier.height(6.dp))
                        Text("🎬 双人必看片单：", fontWeight = FontWeight.Bold, fontSize = 12.sp)
                        movieWatchlist.forEach { mv ->
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clickable { viewModel.toggleMovieWatched(mv.id) }
                                    .padding(vertical = 2.dp),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text("${if (mv.watched) "✅" else "⬜"} ${mv.title}", fontSize = 12.sp)
                                Text(mv.comment, fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                            }
                        }

                        Spacer(modifier = Modifier.height(6.dp))
                        Text("✈️ 跨城奔现旅行与行李核对：", fontWeight = FontWeight.Bold, fontSize = 12.sp)
                        travelChecklist.forEach { tr ->
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clickable { viewModel.toggleTravelItem(tr.id) }
                                    .padding(vertical = 2.dp),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text("${if (tr.checked) "✅" else "⬜"} [${tr.category}] ${tr.cityOrItem}", fontSize = 12.sp)
                            }
                        }

                        Spacer(modifier = Modifier.height(6.dp))
                        Text("🎁 礼物心愿暗号盒：", fontWeight = FontWeight.Bold, fontSize = 12.sp)
                        giftHints.forEach { gh ->
                            Text("• ${gh.itemName} (${gh.note}) — by ${gh.addedBy}", fontSize = 12.sp)
                        }
                        Spacer(modifier = Modifier.height(6.dp))
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            OutlinedTextField(
                                value = giftInput,
                                onValueChange = { giftInput = it },
                                placeholder = { Text("悄悄记下想要的礼物暗号...") },
                                singleLine = true,
                                modifier = Modifier.weight(1f)
                            )
                            Button(
                                onClick = {
                                    if (giftInput.isNotBlank()) {
                                        viewModel.addGiftHint(giftInput, "心愿暗号")
                                        giftInput = ""
                                    }
                                }
                            ) {
                                Text("投递")
                            }
                        }
                    }
                }
            }
        }

        if (activeSection == "food_voice") {
            item {
                var memoTitle by remember { mutableStateOf("") }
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
                            Text("🍽️ 小雅想吃清单 & 100道私房菜", fontWeight = FontWeight.ExtraBold, fontSize = 15.sp)
                            Button(onClick = { viewModel.setShow100DishesModal(true) }) {
                                Text("打开100道菜谱")
                            }
                        }
                        Spacer(modifier = Modifier.height(8.dp))
                        cravings.forEachIndexed { idx, cr ->
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clickable { viewModel.toggleCravingDone(idx) }
                                    .padding(vertical = 4.dp),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text("${if (cr.done) "✅" else "🍴"} ${cr.emoji} ${cr.name} (${cr.cat})", fontSize = 13.sp)
                                Text(cr.time, fontSize = 11.sp)
                            }
                        }

                        HorizontalDivider(modifier = Modifier.padding(vertical = 12.dp))

                        Text("🎙️ 复古黑胶语音留声机", fontWeight = FontWeight.ExtraBold, fontSize = 15.sp)
                        Spacer(modifier = Modifier.height(8.dp))
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            OutlinedTextField(
                                value = memoTitle,
                                onValueChange = { memoTitle = it },
                                placeholder = { Text("输入语音唱片标题...") },
                                singleLine = true,
                                modifier = Modifier.weight(1f)
                            )
                            Button(
                                onClick = {
                                    viewModel.addVoiceMemoRecord(memoTitle.ifBlank { "想念语音唱片" }, 12)
                                    memoTitle = ""
                                }
                            ) {
                                Text("🎙️ 录制留声")
                            }
                        }
                        Spacer(modifier = Modifier.height(8.dp))
                        voiceMemos.forEach { vm ->
                            Text("💿 ${vm.title} (${vm.durationSec}s · ${vm.authorName} · ${vm.time})", fontSize = 12.sp)
                        }
                    }
                }
            }
        }

        if (activeSection == "notes_coupons") {
            item {
                var stickyInput by remember { mutableStateOf("") }
                var couponInput by remember { mutableStateOf("") }
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(20.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Text("📌 恋爱便利贴留言墙", fontWeight = FontWeight.ExtraBold, fontSize = 15.sp)
                        Spacer(modifier = Modifier.height(8.dp))
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            OutlinedTextField(
                                value = stickyInput,
                                onValueChange = { stickyInput = it },
                                placeholder = { Text("写一张便利贴...") },
                                singleLine = true,
                                modifier = Modifier.weight(1f)
                            )
                            Button(
                                onClick = {
                                    if (stickyInput.isNotBlank()) {
                                        viewModel.addStickyNote(stickyInput)
                                        stickyInput = ""
                                    }
                                }
                            ) {
                                Text("贴上")
                            }
                        }
                        Spacer(modifier = Modifier.height(8.dp))
                        stickyNotes.forEach { sn ->
                            Surface(
                                shape = RoundedCornerShape(12.dp),
                                color = MaterialTheme.colorScheme.primaryContainer,
                                modifier = Modifier.fillMaxWidth().padding(vertical = 3.dp)
                            ) {
                                Text(
                                    text = "“${sn.text}” —— ${sn.author} (${sn.date})",
                                    fontSize = 12.sp,
                                    modifier = Modifier.padding(10.dp)
                                )
                            }
                        }

                        HorizontalDivider(modifier = Modifier.padding(vertical = 12.dp))

                        Text("🎟️ 恋爱特权兑换券", fontWeight = FontWeight.ExtraBold, fontSize = 15.sp)
                        Spacer(modifier = Modifier.height(8.dp))
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            OutlinedTextField(
                                value = couponInput,
                                onValueChange = { couponInput = it },
                                placeholder = { Text("新增特权券名称...") },
                                singleLine = true,
                                modifier = Modifier.weight(1f)
                            )
                            Button(
                                onClick = {
                                    if (couponInput.isNotBlank()) {
                                        viewModel.addLoveCoupon(couponInput)
                                        couponInput = ""
                                    }
                                }
                            ) {
                                Text("颁发")
                            }
                        }
                        Spacer(modifier = Modifier.height(8.dp))
                        coupons.forEachIndexed { idx, cp ->
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clickable { viewModel.toggleLoveCouponUsed(idx) }
                                    .padding(vertical = 4.dp),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text("${if (cp.used) "✅已兑现" else "🎟️可使用"} ${cp.title}", fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
                            }
                        }
                    }
                }
            }
        }

        if (activeSection == "diary_treasury") {
            item {
                var diaryTitle by remember { mutableStateOf("") }
                var diaryBody by remember { mutableStateOf("") }
                var depositInput by remember { mutableStateOf("") }

                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(20.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Text("📖 恋爱日记本 (${diaries.size}篇)", fontWeight = FontWeight.ExtraBold, fontSize = 15.sp)
                        Spacer(modifier = Modifier.height(6.dp))
                        OutlinedTextField(
                            value = diaryTitle,
                            onValueChange = { diaryTitle = it },
                            placeholder = { Text("日记标题...") },
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth()
                        )
                        Spacer(modifier = Modifier.height(4.dp))
                        OutlinedTextField(
                            value = diaryBody,
                            onValueChange = { diaryBody = it },
                            placeholder = { Text("记录今天的小确幸...") },
                            modifier = Modifier.fillMaxWidth()
                        )
                        Spacer(modifier = Modifier.height(6.dp))
                        Button(
                            onClick = {
                                if (diaryTitle.isNotBlank() || diaryBody.isNotBlank()) {
                                    viewModel.addDiaryEntry("🥰 甜蜜", diaryTitle, diaryBody)
                                    diaryTitle = ""
                                    diaryBody = ""
                                }
                            }
                        ) {
                            Text("保存日记")
                        }
                        Spacer(modifier = Modifier.height(8.dp))
                        diaries.forEach { d ->
                            Text("• [${d.date} ${d.mood}] ${d.title}: ${d.body} (${d.author})", fontSize = 12.sp)
                        }

                        HorizontalDivider(modifier = Modifier.padding(vertical = 12.dp))

                        Text(
                            text = "💰 恋爱小金库 (已存 ¥${treasurySaved.toInt()} / 目标 ¥${treasuryGoal.toInt()})",
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 15.sp
                        )
                        Spacer(modifier = Modifier.height(6.dp))
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            OutlinedTextField(
                                value = depositInput,
                                onValueChange = { depositInput = it },
                                placeholder = { Text("存入金额 (¥)") },
                                singleLine = true,
                                modifier = Modifier.weight(1f)
                            )
                            Button(
                                onClick = {
                                    val amt = depositInput.toDoubleOrNull() ?: 0.0
                                    if (amt > 0) {
                                        viewModel.addTreasuryDeposit(amt, "甜蜜心愿基金存入")
                                        depositInput = ""
                                    }
                                }
                            ) {
                                Text("存入")
                            }
                        }
                        Spacer(modifier = Modifier.height(6.dp))
                        spendRecords.take(4).forEach { sp ->
                            Text("• ${sp.desc}: ¥${sp.amount} (${sp.authorName})", fontSize = 12.sp)
                        }
                    }
                }
            }
        }

        if (activeSection == "gallery_draw") {
            item {
                val lines = remember { mutableStateListOf<Pair<Offset, Offset>>() }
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
                            Text("📸 拍立得时光相册 (${galleryPhotos.size})", fontWeight = FontWeight.ExtraBold, fontSize = 15.sp)
                            Button(
                                onClick = {
                                    try {
                                        photoPickerLauncher.launch(
                                            PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly)
                                        )
                                    } catch (_: Exception) {
                                        viewModel.addGallerySnapshot("甜蜜拍立得留念", "📸")
                                    }
                                }
                            ) {
                                Text("➕ 选照片入册", fontSize = 11.sp)
                            }
                        }
                        Spacer(modifier = Modifier.height(8.dp))
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .horizontalScroll(rememberScrollState()),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            galleryPhotos.forEach { gp ->
                                Surface(
                                    shape = RoundedCornerShape(12.dp),
                                    color = MaterialTheme.colorScheme.surfaceVariant,
                                    modifier = Modifier.width(120.dp)
                                ) {
                                    Column(
                                        modifier = Modifier.padding(10.dp),
                                        horizontalAlignment = Alignment.CenterHorizontally
                                    ) {
                                        Text(gp.emojiArt, fontSize = 32.sp)
                                        Text(gp.caption, fontSize = 11.sp, fontWeight = FontWeight.Bold, maxLines = 1)
                                        Text("${gp.authorName} · ${gp.date}", fontSize = 9.sp)
                                    }
                                }
                            }
                        }

                        HorizontalDivider(modifier = Modifier.padding(vertical = 12.dp))

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text("🎨 你画我猜 · 双人指尖涂鸦板", fontWeight = FontWeight.ExtraBold, fontSize = 15.sp)
                            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                TextButton(onClick = { lines.clear() }) { Text("清空画板") }
                                FilledTonalButton(
                                    onClick = { viewModel.addGallerySnapshot("双人涂鸦画作", "🎨") }
                                ) { Text("保存至相册", fontSize = 11.sp) }
                            }
                        }

                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(160.dp)
                                .background(Color(0xFFFFF8FA), RoundedCornerShape(14.dp))
                                .pointerInput(Unit) {
                                    detectDragGestures { change, dragAmount ->
                                        change.consume()
                                        val start = change.position - dragAmount
                                        val end = change.position
                                        lines.add(start to end)
                                    }
                                }
                        ) {
                            Canvas(modifier = Modifier.fillMaxSize()) {
                                lines.forEach { (s, e) ->
                                    drawLine(
                                        color = Color(0xFFFF4D79),
                                        start = s,
                                        end = e,
                                        strokeWidth = 8f,
                                        cap = StrokeCap.Round
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
