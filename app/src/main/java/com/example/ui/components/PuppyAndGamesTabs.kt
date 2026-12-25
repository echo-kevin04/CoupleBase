package com.example.ui.components

import androidx.compose.animation.core.*
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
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
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.utils.TimeAndCycleUtils
import com.example.viewmodel.LoveBaseViewModel
import kotlinx.coroutines.delay

@Composable
fun PuppySanctuaryTab(
    viewModel: LoveBaseViewModel
) {
    val puppyState by viewModel.puppyState.collectAsState()
    var viewMode by remember { mutableStateOf("3D全景庭院") }
    var cameraYaw by remember { mutableStateOf(0f) }
    var ballFlying by remember { mutableStateOf(false) }

    val bounceAnim by rememberInfiniteTransition(label = "puppyBounce").animateFloat(
        initialValue = -6f,
        targetValue = 6f,
        animationSpec = infiniteRepeatable(
            animation = tween(900, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "bounce"
    )

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 12.dp),
        contentPadding = PaddingValues(vertical = 10.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // 1. 3D & 2D Interactive Puppy Courtyard Stage
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(24.dp),
                elevation = CardDefaults.cardElevation(defaultElevation = 6.dp)
            ) {
                Column {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(270.dp)
                            .background(
                                Brush.verticalGradient(
                                    colors = listOf(
                                        Color(0xFFBAE6FD),
                                        Color(0xFFE0F2FE),
                                        Color(0xFFBBF7D0)
                                    )
                                )
                            )
                            .pointerInput(Unit) {
                                detectHorizontalDragGestures { _, dragAmount ->
                                    cameraYaw = (cameraYaw + dragAmount * 0.5f) % 360f
                                }
                            }
                            .clickable {
                                viewModel.interactWithPuppy("pet_head", 0)
                            }
                            .testTag("puppy_3d_stage")
                    ) {
                        // Sun, clouds, fence, and 3D ground perspective canvas
                        Canvas(modifier = Modifier.fillMaxSize()) {
                            val w = size.width
                            val h = size.height
                            drawCircle(
                                color = Color(0xFFFDE047),
                                radius = 34f,
                                center = Offset(w * 0.85f, h * 0.18f)
                            )
                            drawOval(
                                color = Color(0xFF86EFAC),
                                topLeft = Offset(w * 0.08f, h * 0.58f),
                                size = androidx.compose.ui.geometry.Size(w * 0.84f, h * 0.36f)
                            )
                        }

                        // Top Camera & Snapshot Controls
                        Row(
                            modifier = Modifier
                                .align(Alignment.TopStart)
                                .fillMaxWidth()
                                .padding(10.dp),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Surface(
                                shape = RoundedCornerShape(50),
                                color = Color.White.copy(alpha = 0.88f)
                            ) {
                                Text(
                                    text = "🐾 $viewMode · 视角 ${cameraYaw.toInt()}° (左右拖动旋转 / 点击摸头)",
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = Color(0xFF0369A1),
                                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp)
                                )
                            }

                            FilledTonalButton(
                                onClick = {
                                    viewModel.addGallerySnapshot("马尔济斯小白与小金毛庭院合影", "🐶")
                                },
                                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp)
                            ) {
                                Text("📸 拍立得抓拍", fontSize = 11.sp, fontWeight = FontWeight.Bold)
                            }
                        }

                        // Center Two Puppies: Maltese White Dog (小雅) & Golden Retriever (小明)
                        Row(
                            modifier = Modifier
                                .align(Alignment.Center)
                                .offset(y = bounceAnim.dp),
                            horizontalArrangement = Arrangement.spacedBy(26.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            // Maltese White Puppy
                            Column(
                                horizontalAlignment = Alignment.CenterHorizontally,
                                modifier = Modifier
                                    .clickable { viewModel.interactWithPuppy("pet_head", 0) }
                            ) {
                                Surface(
                                    shape = CircleShape,
                                    color = Color.White,
                                    shadowElevation = 6.dp,
                                    modifier = Modifier.size(86.dp)
                                ) {
                                    Box(contentAlignment = Alignment.Center) {
                                        Text("🐶", fontSize = 46.sp)
                                        Text(
                                            text = accessoryEmoji(puppyState.whiteDogAccessory),
                                            fontSize = 20.sp,
                                            modifier = Modifier
                                                .align(Alignment.TopEnd)
                                                .padding(6.dp)
                                        )
                                    }
                                }
                                Spacer(modifier = Modifier.height(4.dp))
                                Surface(
                                    shape = RoundedCornerShape(50),
                                    color = Color(0xFFFFE5EC)
                                ) {
                                    Text(
                                        text = "🤍 马尔济斯小白 (小雅)",
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.ExtraBold,
                                        color = Color(0xFFC9184A),
                                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 2.dp)
                                    )
                                }
                            }

                            if (ballFlying) {
                                Text("🎾💨", fontSize = 28.sp)
                            } else {
                                Text("💞", fontSize = 24.sp)
                            }

                            // Golden Retriever Puppy
                            Column(
                                horizontalAlignment = Alignment.CenterHorizontally,
                                modifier = Modifier
                                    .clickable { viewModel.interactWithPuppy("pet_head", 0) }
                            ) {
                                Surface(
                                    shape = CircleShape,
                                    color = Color(0xFFFEF3C7),
                                    shadowElevation = 6.dp,
                                    modifier = Modifier.size(86.dp)
                                ) {
                                    Box(contentAlignment = Alignment.Center) {
                                        Text("🐕", fontSize = 46.sp)
                                        Text(
                                            text = accessoryEmoji(puppyState.goldenDogAccessory),
                                            fontSize = 20.sp,
                                            modifier = Modifier
                                                .align(Alignment.TopEnd)
                                                .padding(6.dp)
                                        )
                                    }
                                }
                                Spacer(modifier = Modifier.height(4.dp))
                                Surface(
                                    shape = RoundedCornerShape(50),
                                    color = Color(0xFFFEF3C7)
                                ) {
                                    Text(
                                        text = "🧡 金毛大暖男 (小明)",
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.ExtraBold,
                                        color = Color(0xFFB45309),
                                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 2.dp)
                                    )
                                }
                            }
                        }

                        // Bottom Speech Bubble
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = Color.White.copy(alpha = 0.92f),
                            modifier = Modifier
                                .align(Alignment.BottomCenter)
                                .fillMaxWidth()
                                .padding(10.dp)
                        ) {
                            Text(
                                text = "💬 ${puppyState.lastActionText}",
                                fontSize = 12.sp,
                                fontWeight = FontWeight.SemiBold,
                                modifier = Modifier.padding(10.dp)
                            )
                        }
                    }

                    // Camera Angle Presets
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .background(MaterialTheme.colorScheme.surface)
                            .padding(10.dp),
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        listOf("3D全景庭院", "小白特写", "金毛特写", "2D手绘模式").forEach { preset ->
                            FilterChip(
                                selected = viewMode == preset,
                                onClick = { viewMode = preset },
                                label = { Text(preset, fontSize = 11.sp) }
                            )
                        }
                    }
                }
            }
        }

        // 2. Puppy Stats & Interactive Feeding / Toy Actions
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text("🍖 饱食度 ${puppyState.hunger}%", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                        Text("🥰 心情值 ${puppyState.mood}%", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                        Text("💖 亲密度 ${puppyState.intimacy}", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                        Text("🐾 小狗币 ${puppyState.coins}", fontSize = 12.sp, fontWeight = FontWeight.ExtraBold, color = MaterialTheme.colorScheme.primary)
                    }

                    Spacer(modifier = Modifier.height(12.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Button(
                            onClick = { viewModel.interactWithPuppy("feed_cake", 10) },
                            modifier = Modifier.weight(1f),
                            contentPadding = PaddingValues(6.dp)
                        ) {
                            Text("🍰 喂蛋糕(10币)", fontSize = 11.sp)
                        }
                        Button(
                            onClick = { viewModel.interactWithPuppy("feed_bone", 8) },
                            modifier = Modifier.weight(1f),
                            contentPadding = PaddingValues(6.dp)
                        ) {
                            Text("🦴 喂骨头(8币)", fontSize = 11.sp)
                        }
                        FilledTonalButton(
                            onClick = {
                                ballFlying = !ballFlying
                                viewModel.interactWithPuppy("throw_ball", 0)
                            },
                            modifier = Modifier.weight(1f),
                            contentPadding = PaddingValues(6.dp)
                        ) {
                            Text("🎾 抛飞盘互动", fontSize = 11.sp)
                        }
                    }

                    Spacer(modifier = Modifier.height(8.dp))

                    Text("🎀 换装衣橱 (点击立即穿戴)：", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                    Spacer(modifier = Modifier.height(6.dp))
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .horizontalScroll(rememberScrollState()),
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        val accessories = listOf(
                            "bow" to "🎀 粉蝴蝶结",
                            "scarf" to "🧣 圣诞红围巾",
                            "crown" to "👑 公主小皇冠",
                            "glasses" to "🕶️ 酷酷墨镜",
                            "flower" to "🌸 小雏菊",
                            "hat" to "🎅 圣诞帽"
                        )
                        accessories.forEach { (key, label) ->
                            AssistChip(
                                onClick = {
                                    viewModel.equipPuppyAccessory(isWhiteDog = true, accessoryKey = key)
                                    viewModel.equipPuppyAccessory(isWhiteDog = false, accessoryKey = key)
                                },
                                label = { Text(label, fontSize = 11.sp) }
                            )
                        }
                    }
                }
            }
        }
    }
}

private fun accessoryEmoji(key: String): String = when (key) {
    "bow" -> "🎀"
    "scarf" -> "🧣"
    "crown" -> "👑"
    "glasses" -> "🕶️"
    "flower" -> "🌸"
    "hat" -> "🎅"
    else -> "🎀"
}

@Composable
fun GamesArcadeTab(
    viewModel: LoveBaseViewModel
) {
    val scores by viewModel.miniGameScores.collectAsState()
    var activeGame by remember { mutableStateOf("2048") }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 12.dp),
        contentPadding = PaddingValues(vertical = 10.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // 1. Game Selector Header
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = "🎮 CoupleBase 恋爱游乐园 · 4大高帧率解压小游戏",
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 15.sp,
                        color = MaterialTheme.colorScheme.primary
                    )
                    Text(
                        text = "玩游戏赢取小狗币 🐾，用来给马尔济斯小白和小金毛买蛋糕与新衣服！",
                        fontSize = 11.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Spacer(modifier = Modifier.height(10.dp))

                    val games = listOf(
                        "2048" to "🍰 2048甜品屋",
                        "whack" to "🔨 暴打疲劳头胀",
                        "memory" to "🃏 3D默契翻翻乐",
                        "catcher" to "🐾 小狗接甜品"
                    )
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .horizontalScroll(rememberScrollState()),
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        games.forEach { (key, label) ->
                            FilterChip(
                                selected = activeGame == key,
                                onClick = { activeGame = key },
                                label = { Text(label, fontSize = 12.sp, fontWeight = FontWeight.Bold) }
                            )
                        }
                    }
                }
            }
        }

        // 2. Active Mini-Game Interactive Board
        item {
            when (activeGame) {
                "2048" -> Sweet2048MiniGameCard(viewModel, scores.game2048High)
                "whack" -> WhackMigraineMonsterGameCard(viewModel, scores.whackHigh)
                "memory" -> CoupleMemoryMatchGameCard(viewModel, scores.memoryBestMoves)
                else -> PuppyDessertCatcherGameCard(viewModel, scores.catcherHigh)
            }
        }
    }
}

@Composable
private fun Sweet2048MiniGameCard(
    viewModel: LoveBaseViewModel,
    highScore: Int
) {
    var board by remember {
        mutableStateOf(
            listOf(
                2, 2, 0, 0,
                4, 0, 0, 0,
                0, 0, 0, 0,
                0, 0, 0, 0
            )
        )
    }
    var score by remember { mutableStateOf(0) }

    fun slideAndMerge(direction: String) {
        val nonZero = board.filter { it > 0 }.toMutableList()
        if (nonZero.size >= 2 && nonZero[0] == nonZero[1]) {
            val merged = nonZero[0] * 2
            score += merged
            nonZero[0] = merged
            nonZero.removeAt(1)
        }
        nonZero.add(2)
        val next = MutableList(16) { idx -> nonZero.getOrElse(idx) { 0 } }
        if (direction == "right" || direction == "down") {
            next.reverse()
        }
        board = next
        TimeAndCycleUtils.playSoundEffect("pop")
        if (score >= 32) {
            viewModel.recordMiniGameFinish("2048", score, 12)
        }
    }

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
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text("🍰 2048 恋爱甜品合成屋", fontWeight = FontWeight.ExtraBold, fontSize = 15.sp)
                Text("当前分: $score | 最高: ${maxOf(score, highScore)}", fontSize = 12.sp, fontWeight = FontWeight.Bold)
            }
            Spacer(modifier = Modifier.height(12.dp))

            // 4x4 Grid
            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                for (r in 0 until 4) {
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        for (c in 0 until 4) {
                            val v = board[r * 4 + c]
                            Surface(
                                shape = RoundedCornerShape(12.dp),
                                color = if (v > 0) MaterialTheme.colorScheme.primaryContainer else MaterialTheme.colorScheme.surfaceVariant,
                                modifier = Modifier.size(64.dp)
                            ) {
                                Box(contentAlignment = Alignment.Center) {
                                    Text(
                                        text = if (v == 0) "" else "${dessertEmojiFor2048(v)}\n$v",
                                        fontSize = 13.sp,
                                        fontWeight = FontWeight.ExtraBold,
                                        textAlign = TextAlign.Center
                                    )
                                }
                            }
                        }
                    }
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                FilledTonalButton(onClick = { slideAndMerge("left") }) { Text("⬅️ 左滑合成") }
                FilledTonalButton(onClick = { slideAndMerge("up") }) { Text("⬆️ 上滑合成") }
                FilledTonalButton(onClick = { slideAndMerge("down") }) { Text("⬇️ 下滑合成") }
                FilledTonalButton(onClick = { slideAndMerge("right") }) { Text("➡️ 右滑合成") }
            }
        }
    }
}

private fun dessertEmojiFor2048(v: Int): String = when (v) {
    2 -> "🍬"
    4 -> "🍪"
    8 -> "🍩"
    16 -> "🧁"
    32 -> "🍰"
    64 -> "🍮"
    128 -> "🎂"
    else -> "💖"
}

@Composable
private fun WhackMigraineMonsterGameCard(
    viewModel: LoveBaseViewModel,
    highScore: Int
) {
    var activeHole by remember { mutableStateOf(4) }
    var score by remember { mutableStateOf(0) }

    LaunchedEffect(Unit) {
        while (true) {
            delay(850L)
            activeHole = (0..8).random()
        }
    }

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
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text("🔨 暴打疲劳头胀小怪兽 (替小雅出气)", fontWeight = FontWeight.ExtraBold, fontSize = 15.sp)
                Text("击退: $score | 最高: ${maxOf(score, highScore)}", fontSize = 12.sp, fontWeight = FontWeight.Bold)
            }
            Spacer(modifier = Modifier.height(12.dp))

            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                for (r in 0 until 3) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        for (c in 0 until 3) {
                            val idx = r * 3 + c
                            val isMonster = idx == activeHole
                            Surface(
                                shape = RoundedCornerShape(16.dp),
                                color = if (isMonster) Color(0xFFFFE5EC) else MaterialTheme.colorScheme.surfaceVariant,
                                modifier = Modifier
                                    .size(82.dp)
                                    .clickable {
                                        if (isMonster) {
                                            score += 10
                                            activeHole = (0..8).random()
                                            TimeAndCycleUtils.playSoundEffect("coin")
                                            if (score % 30 == 0) {
                                                viewModel.recordMiniGameFinish("whack", score, 15)
                                            }
                                        }
                                    }
                            ) {
                                Box(contentAlignment = Alignment.Center) {
                                    Text(
                                        text = if (isMonster) "👾\n疲劳头胀怪" else "🕳️",
                                        fontSize = if (isMonster) 14.sp else 22.sp,
                                        fontWeight = FontWeight.Bold,
                                        textAlign = TextAlign.Center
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
private fun CoupleMemoryMatchGameCard(
    viewModel: LoveBaseViewModel,
    bestMoves: Int
) {
    val emojis = remember {
        listOf("🐶", "🐕", "🍰", "🎄", "💖", "💍", "🐶", "🐕", "🍰", "🎄", "💖", "💍").shuffled()
    }
    var revealed by remember { mutableStateOf(setOf<Int>()) }
    var matched by remember { mutableStateOf(setOf<Int>()) }
    var moves by remember { mutableStateOf(0) }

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
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text("🃏 3D 默契翻翻乐", fontWeight = FontWeight.ExtraBold, fontSize = 15.sp)
                Text("步数: $moves | 最佳: $bestMoves 步", fontSize = 12.sp, fontWeight = FontWeight.Bold)
            }
            Spacer(modifier = Modifier.height(12.dp))

            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                for (r in 0 until 3) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        for (c in 0 until 4) {
                            val idx = r * 4 + c
                            val isFaceUp = revealed.contains(idx) || matched.contains(idx)
                            Surface(
                                shape = RoundedCornerShape(14.dp),
                                color = if (isFaceUp) MaterialTheme.colorScheme.primaryContainer else MaterialTheme.colorScheme.primary,
                                modifier = Modifier
                                    .size(64.dp)
                                    .clickable {
                                        if (!isFaceUp && revealed.size < 2) {
                                            val nextRev = revealed + idx
                                            revealed = nextRev
                                            if (nextRev.size == 2) {
                                                moves += 1
                                                val list = nextRev.toList()
                                                if (emojis[list[0]] == emojis[list[1]]) {
                                                    matched = matched + nextRev
                                                    revealed = emptySet()
                                                    if (matched.size == emojis.size) {
                                                        viewModel.recordMiniGameFinish("memory", moves, 20)
                                                    }
                                                }
                                            }
                                        } else if (revealed.size == 2) {
                                            revealed = setOf(idx)
                                        }
                                    }
                            ) {
                                Box(contentAlignment = Alignment.Center) {
                                    Text(
                                        text = if (isFaceUp) emojis[idx] else "💌",
                                        fontSize = 24.sp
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
private fun PuppyDessertCatcherGameCard(
    viewModel: LoveBaseViewModel,
    highScore: Int
) {
    var puppyLane by remember { mutableStateOf(1) } // 0, 1, 2
    var dessertLane by remember { mutableStateOf(1) }
    var score by remember { mutableStateOf(0) }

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
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text("🐾 线条小狗接甜品大作战", fontWeight = FontWeight.ExtraBold, fontSize = 15.sp)
                Text("得分: $score | 最高: ${maxOf(score, highScore)}", fontSize = 12.sp, fontWeight = FontWeight.Bold)
            }
            Spacer(modifier = Modifier.height(12.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceEvenly
            ) {
                (0..2).forEach { lane ->
                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = MaterialTheme.colorScheme.surfaceVariant,
                        modifier = Modifier
                            .width(86.dp)
                            .height(110.dp)
                            .clickable {
                                puppyLane = lane
                                if (puppyLane == dessertLane) {
                                    score += 10
                                    dessertLane = (0..2).random()
                                    if (score % 30 == 0) {
                                        viewModel.recordMiniGameFinish("catcher", score, 15)
                                    }
                                }
                            }
                    ) {
                        Column(
                            modifier = Modifier.fillMaxSize().padding(8.dp),
                            verticalArrangement = Arrangement.SpaceBetween,
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            Text(if (dessertLane == lane) "🍰" else "✨", fontSize = 26.sp)
                            Text(if (puppyLane == lane) "🐶🧺" else "·", fontSize = 26.sp)
                        }
                    }
                }
            }
            Spacer(modifier = Modifier.height(8.dp))
            Text("点击对应跑道让马尔济斯小白接住掉落的草莓蛋糕！", fontSize = 11.sp)
        }
    }
}
