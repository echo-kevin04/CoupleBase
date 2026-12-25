package com.example.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.example.data.*
import com.example.utils.TimeAndCycleUtils
import com.example.viewmodel.LoveBaseViewModel

@Composable
fun RomanticLockScreen(
    viewModel: LoveBaseViewModel
) {
    var passwordInput by remember { mutableStateOf("") }
    val errorText by viewModel.lockErrorText.collectAsState()
    val loveDuration by viewModel.loveDuration.collectAsState()
    val appLanguage by viewModel.appLanguage.collectAsState()
    val isEn = appLanguage == AppLanguage.EN

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(
                    colors = listOf(
                        Color(0xFF1A0B1E),
                        Color(0xFF3C163B),
                        Color(0xFF6A1B4D)
                    )
                )
            )
            .padding(20.dp),
        contentAlignment = Alignment.Center
    ) {
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .widthIn(max = 460.dp)
                .testTag("lock_screen_card"),
            shape = RoundedCornerShape(28.dp),
            colors = CardDefaults.cardColors(containerColor = Color.White.copy(alpha = 0.96f)),
            elevation = CardDefaults.cardElevation(defaultElevation = 12.dp)
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .verticalScroll(rememberScrollState())
                    .padding(24.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.End
                ) {
                    AssistChip(
                        onClick = { viewModel.toggleLanguage() },
                        label = { Text(if (isEn) "🌐 中文" else "🌐 English", fontSize = 11.sp, fontWeight = FontWeight.Bold) }
                    )
                }

                Surface(
                    shape = CircleShape,
                    color = MaterialTheme.colorScheme.primaryContainer,
                    modifier = Modifier.size(76.dp)
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        Text(text = "💖", fontSize = 36.sp)
                    }
                }

                Spacer(modifier = Modifier.height(12.dp))

                Text(
                    text = if (isEn) CoupleConfig.APP_NAME_EN else CoupleConfig.APP_NAME_ZH,
                    style = MaterialTheme.typography.headlineSmall,
                    fontWeight = FontWeight.ExtraBold,
                    color = MaterialTheme.colorScheme.primary
                )

                Text(
                    text = if (isEn) {
                        "${CoupleConfig.PARTNER_A_NAME_EN} ❤️ ${CoupleConfig.PARTNER_B_NAME_EN} · Private Couple Sanctuary"
                    } else {
                        "${CoupleConfig.PARTNER_A_NAME_ZH} (${CoupleConfig.PARTNER_A_NAME_EN}) ❤️ ${CoupleConfig.PARTNER_B_NAME_ZH} (${CoupleConfig.PARTNER_B_NAME_EN}) · 专属甜蜜宇宙"
                    },
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    textAlign = TextAlign.Center
                )

                Spacer(modifier = Modifier.height(8.dp))

                Surface(
                    shape = RoundedCornerShape(50),
                    color = Color(0xFFFFF0F3)
                ) {
                    Text(
                        text = if (isEn) {
                            "✨ Together ${loveDuration.days}d ${loveDuration.hours}h · 99 Couple Features + 3D Tree"
                        } else {
                            "✨ 相爱已满 ${loveDuration.days} 天 ${loveDuration.hours} 小时 · 99项实用功能 + 圣诞手势许愿树"
                        },
                        fontSize = 11.sp,
                        color = Color(0xFFC9184A),
                        fontWeight = FontWeight.SemiBold,
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp)
                    )
                }

                Spacer(modifier = Modifier.height(18.dp))

                OutlinedTextField(
                    value = passwordInput,
                    onValueChange = { passwordInput = it },
                    label = {
                        Text(
                            if (isEn) "Enter Passcode (Demo: 1314 / 1234)"
                            else "输入专属暗号解锁 (演示密码: 1314 / 1234)"
                        )
                    },
                    singleLine = true,
                    visualTransformation = PasswordVisualTransformation(),
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.NumberPassword),
                    modifier = Modifier
                        .fillMaxWidth()
                        .testTag("lock_password_input"),
                    shape = RoundedCornerShape(16.dp)
                )

                if (errorText.isNotBlank()) {
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = errorText,
                        color = MaterialTheme.colorScheme.error,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Medium
                    )
                }

                Spacer(modifier = Modifier.height(16.dp))

                Button(
                    onClick = { viewModel.verifyPasswordAndUnlock(passwordInput) },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(50.dp)
                        .testTag("unlock_submit_button"),
                    shape = RoundedCornerShape(16.dp)
                ) {
                    Text(
                        text = if (isEn) "🔐 Unlock CoupleBase" else "🔐 开启专属恋爱基地",
                        fontSize = 16.sp,
                        fontWeight = FontWeight.Bold
                    )
                }

                Spacer(modifier = Modifier.height(14.dp))

                Text(
                    text = if (isEn) "Quick Demo Role Switch (Edit CoupleConfig.kt to customize)"
                    else "快捷演示入口（修改 CoupleConfig.kt 即可定制专属版本）",
                    fontSize = 11.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )

                Spacer(modifier = Modifier.height(8.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    FilledTonalButton(
                        onClick = {
                            passwordInput = CoupleConfig.PARTNER_B_QUICK_PASSCODE
                            viewModel.verifyPasswordAndUnlock(CoupleConfig.PARTNER_B_QUICK_PASSCODE)
                        },
                        modifier = Modifier
                            .weight(1f)
                            .testTag("quick_unlock_girl_button"),
                        shape = RoundedCornerShape(14.dp)
                    ) {
                        Text(
                            if (isEn) "👧 ${CoupleConfig.PARTNER_B_NAME_EN}" else "👧 ${CoupleConfig.PARTNER_B_NAME_ZH}一键进入",
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }

                    FilledTonalButton(
                        onClick = {
                            passwordInput = CoupleConfig.PARTNER_A_QUICK_PASSCODE
                            viewModel.verifyPasswordAndUnlock(CoupleConfig.PARTNER_A_QUICK_PASSCODE)
                        },
                        modifier = Modifier
                            .weight(1f)
                            .testTag("quick_unlock_boy_button"),
                        shape = RoundedCornerShape(14.dp)
                    ) {
                        Text(
                            if (isEn) "👦 ${CoupleConfig.PARTNER_A_NAME_EN}" else "👦 ${CoupleConfig.PARTNER_A_NAME_ZH}一键进入",
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun TopHeaderBar(
    viewModel: LoveBaseViewModel
) {
    val role by viewModel.currentRole.collectAsState()
    val syncStatus by viewModel.syncStatusText.collectAsState()
    val inboxList by viewModel.inboxMessages.collectAsState()
    val puppyState by viewModel.puppyState.collectAsState()
    val appLanguage by viewModel.appLanguage.collectAsState()
    val isEn = appLanguage == AppLanguage.EN

    val unreadCount = remember(inboxList, role) {
        inboxList.count { msg ->
            if (role == UserRole.BOY) !msg.readByBoy else !msg.readByGirl
        }
    }

    Surface(
        color = MaterialTheme.colorScheme.surface,
        tonalElevation = 4.dp,
        shadowElevation = 4.dp
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 12.dp, vertical = 8.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier
                        .clip(RoundedCornerShape(50))
                        .clickable {
                            viewModel.switchRoleDirectly(role.partnerRole)
                        }
                        .padding(horizontal = 6.dp, vertical = 4.dp)
                        .testTag("header_role_switch")
                ) {
                    Surface(
                        shape = CircleShape,
                        color = MaterialTheme.colorScheme.primaryContainer,
                        modifier = Modifier.size(36.dp)
                    ) {
                        Box(contentAlignment = Alignment.Center) {
                            Text(
                                text = if (role == UserRole.GIRL) "👧" else "👦",
                                fontSize = 18.sp
                            )
                        }
                    }
                    Spacer(modifier = Modifier.width(8.dp))
                    Column {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(
                                text = if (isEn) {
                                    "CoupleBase · ${if (role == UserRole.BOY) CoupleConfig.PARTNER_A_NAME_EN else CoupleConfig.PARTNER_B_NAME_EN}"
                                } else {
                                    "${CoupleConfig.APP_NAME_ZH} · ${role.displayName}"
                                },
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 15.sp,
                                color = MaterialTheme.colorScheme.primary
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Surface(
                                shape = RoundedCornerShape(6.dp),
                                color = MaterialTheme.colorScheme.primaryContainer,
                                modifier = Modifier.clickable { viewModel.toggleLanguage() }
                            ) {
                                Text(
                                    text = if (isEn) "中" else "EN",
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.ExtraBold,
                                    color = MaterialTheme.colorScheme.primary,
                                    modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                                )
                            }
                            Spacer(modifier = Modifier.width(4.dp))
                            Surface(
                                shape = RoundedCornerShape(6.dp),
                                color = MaterialTheme.colorScheme.secondaryContainer
                            ) {
                                Text(
                                    text = "🐾 ${puppyState.coins}",
                                    fontSize = 11.sp,
                                    fontWeight = FontWeight.Bold,
                                    modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                                )
                            }
                        }
                        Text(
                            text = syncStatus,
                            fontSize = 10.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                }

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    // 99 Features Panorama Button
                    FilledTonalIconButton(
                        onClick = { viewModel.setShow99FeaturesModal(true) },
                        modifier = Modifier
                            .size(38.dp)
                            .testTag("open_99_features_button")
                    ) {
                        Text("99", fontWeight = FontWeight.ExtraBold, fontSize = 12.sp)
                    }

                    // Dual-Role Inbox Button
                    BadgedBox(
                        badge = {
                            if (unreadCount > 0) {
                                Badge { Text(unreadCount.toString()) }
                            }
                        }
                    ) {
                        FilledTonalIconButton(
                            onClick = { viewModel.setShowInboxModal(true) },
                            modifier = Modifier
                                .size(38.dp)
                                .testTag("open_inbox_button")
                        ) {
                            Text("💌", fontSize = 16.sp)
                        }
                    }

                    // Theme & Developer Video Receiver Settings
                    FilledTonalIconButton(
                        onClick = { viewModel.setShowSettingsModal(true) },
                        modifier = Modifier
                            .size(38.dp)
                            .testTag("open_settings_button")
                    ) {
                        Icon(
                            imageVector = Icons.Default.Settings,
                            contentDescription = "主题与开发者同步设置",
                            modifier = Modifier.size(18.dp)
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun Panorama99FeaturesModal(
    viewModel: LoveBaseViewModel,
    onDismiss: () -> Unit
) {
    var searchQuery by remember { mutableStateOf("") }
    var selectedCategory by remember { mutableStateOf("全部") }

    val categories = remember {
        listOf("全部") + FEATURES_99_CATALOG.map { it.category }.distinct()
    }

    val filteredList = remember(searchQuery, selectedCategory) {
        FEATURES_99_CATALOG.filter { item ->
            val matchCat = selectedCategory == "全部" || item.category == selectedCategory
            val matchQuery = searchQuery.isBlank() ||
                item.title.contains(searchQuery, ignoreCase = true) ||
                item.category.contains(searchQuery, ignoreCase = true) ||
                item.number.toString() == searchQuery.trim()
            matchCat && matchQuery
        }
    }

    Dialog(
        onDismissRequest = onDismiss,
        properties = DialogProperties(usePlatformDefaultWidth = false)
    ) {
        Surface(
            modifier = Modifier
                .fillMaxSize()
                .padding(12.dp)
                .testTag("modal_99_features"),
            shape = RoundedCornerShape(24.dp),
            color = MaterialTheme.colorScheme.background
        ) {
            Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column {
                        Text(
                            text = "🌟 CoupleBase 99项具体实用功能百宝箱",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.ExtraBold,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Text(
                            text = "点击任意编号功能立即直达对应模块体验（共 ${FEATURES_99_CATALOG.size} 项已全部激活）",
                            fontSize = 11.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                    IconButton(onClick = onDismiss) {
                        Icon(Icons.Default.Close, contentDescription = "关闭")
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))

                OutlinedTextField(
                    value = searchQuery,
                    onValueChange = { searchQuery = it },
                    placeholder = { Text("搜索99项功能名称或编号 (1~99)...") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(14.dp)
                )

                Spacer(modifier = Modifier.height(8.dp))

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    categories.forEach { cat ->
                        FilterChip(
                            selected = selectedCategory == cat,
                            onClick = { selectedCategory = cat },
                            label = { Text(cat, fontSize = 12.sp) }
                        )
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))

                LazyColumn(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    items(filteredList, key = { it.number }) { feat ->
                        Card(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable {
                                    viewModel.selectTab(feat.targetTab)
                                    onDismiss()
                                },
                            shape = RoundedCornerShape(14.dp),
                            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                        ) {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(12.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Row(
                                    verticalAlignment = Alignment.CenterVertically,
                                    modifier = Modifier.weight(1f)
                                ) {
                                    Surface(
                                        shape = CircleShape,
                                        color = MaterialTheme.colorScheme.primaryContainer,
                                        modifier = Modifier.size(34.dp)
                                    ) {
                                        Box(contentAlignment = Alignment.Center) {
                                            Text(
                                                text = "#${feat.number}",
                                                fontSize = 11.sp,
                                                fontWeight = FontWeight.ExtraBold,
                                                color = MaterialTheme.colorScheme.primary
                                            )
                                        }
                                    }
                                    Spacer(modifier = Modifier.width(10.dp))
                                    Column {
                                        Text(
                                            text = feat.title,
                                            fontWeight = FontWeight.Bold,
                                            fontSize = 14.sp
                                        )
                                        Text(
                                            text = "${feat.category} · ${feat.badge}",
                                            fontSize = 11.sp,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant
                                        )
                                    }
                                }
                                Text(
                                    text = "直达 →",
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = MaterialTheme.colorScheme.primary
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun InboxModalDialog(
    viewModel: LoveBaseViewModel,
    onDismiss: () -> Unit
) {
    val messages by viewModel.inboxMessages.collectAsState()
    val role by viewModel.currentRole.collectAsState()
    var titleInput by remember { mutableStateOf("") }
    var contentInput by remember { mutableStateOf("") }

    Dialog(
        onDismissRequest = onDismiss,
        properties = DialogProperties(usePlatformDefaultWidth = false)
    ) {
        Surface(
            modifier = Modifier
                .fillMaxWidth(0.95f)
                .fillMaxHeight(0.85f),
            shape = RoundedCornerShape(24.dp),
            color = MaterialTheme.colorScheme.background
        ) {
            Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "💌 小明 ⇄ 小雅 双人专属信箱",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.ExtraBold,
                        color = MaterialTheme.colorScheme.primary
                    )
                    IconButton(onClick = onDismiss) {
                        Icon(Icons.Default.Close, contentDescription = "关闭信箱")
                    }
                }

                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        Text(
                            text = "给 ${role.partnerName} 写封悄悄话（网页与手机实时同步）",
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Bold,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Spacer(modifier = Modifier.height(6.dp))
                        OutlinedTextField(
                            value = titleInput,
                            onValueChange = { titleInput = it },
                            placeholder = { Text("信件标题 (选填)") },
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth()
                        )
                        Spacer(modifier = Modifier.height(6.dp))
                        OutlinedTextField(
                            value = contentInput,
                            onValueChange = { contentInput = it },
                            placeholder = { Text("写下想对${role.partnerName}说的话...") },
                            modifier = Modifier.fillMaxWidth()
                        )
                        Spacer(modifier = Modifier.height(8.dp))
                        Button(
                            onClick = {
                                if (contentInput.isNotBlank()) {
                                    viewModel.sendInboxMessage(titleInput, contentInput)
                                    titleInput = ""
                                    contentInput = ""
                                }
                            },
                            modifier = Modifier.align(Alignment.End)
                        ) {
                            Text("📨 投递给${role.partnerName}")
                        }
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                LazyColumn(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    items(messages, key = { it.id }) { msg ->
                        Card(
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(14.dp),
                            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Text(
                                        text = "${msg.tag} · ${msg.fromName} → ${msg.toName}",
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = MaterialTheme.colorScheme.primary
                                    )
                                    Text(
                                        text = msg.time,
                                        fontSize = 11.sp,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant
                                    )
                                }
                                Spacer(modifier = Modifier.height(4.dp))
                                Text(
                                    text = msg.title,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 14.sp
                                )
                                Text(
                                    text = msg.content,
                                    fontSize = 13.sp,
                                    color = MaterialTheme.colorScheme.onSurface
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun SettingsAndDeveloperReceiverModal(
    viewModel: LoveBaseViewModel,
    onDismiss: () -> Unit
) {
    val currentTheme by viewModel.currentTheme.collectAsState()
    val syncedVideos by viewModel.syncedReactionVideos.collectAsState()
    val consentGranted by viewModel.christmasCameraMicConsentGranted.collectAsState()
    val customKey by viewModel.customZhipuKey.collectAsState()
    var keyInput by remember(customKey) { mutableStateOf(customKey) }

    Dialog(
        onDismissRequest = onDismiss,
        properties = DialogProperties(usePlatformDefaultWidth = false)
    ) {
        Surface(
            modifier = Modifier
                .fillMaxWidth(0.95f)
                .fillMaxHeight(0.88f),
            shape = RoundedCornerShape(24.dp),
            color = MaterialTheme.colorScheme.background
        ) {
            LazyColumn(
                modifier = Modifier.fillMaxSize().padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                item {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "🎨 主题皮肤 & 开发者云端同步中心",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.ExtraBold,
                            color = MaterialTheme.colorScheme.primary
                        )
                        IconButton(onClick = onDismiss) {
                            Icon(Icons.Default.Close, contentDescription = "关闭")
                        }
                    }
                }

                // 4 Theme Skins Selector
                item {
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                    ) {
                        Column(modifier = Modifier.padding(14.dp)) {
                            Text("✨ 4套浪漫主题皮肤切换", fontWeight = FontWeight.Bold, fontSize = 14.sp)
                            Spacer(modifier = Modifier.height(8.dp))
                            val themes = listOf(
                                "christmas" to "🎄 圣诞暖冬飘雪 (节日主打)",
                                "pink" to "🌸 浪漫樱粉 (经典甜蜜)",
                                "blue" to "❄️ 晴空冰蓝 (清新治愈)",
                                "gold" to "🌅 落日暖金 (温馨浪漫)"
                            )
                            themes.forEach { (key, label) ->
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clickable { viewModel.setTheme(key) }
                                        .padding(vertical = 6.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    RadioButton(
                                        selected = currentTheme == key,
                                        onClick = { viewModel.setTheme(key) }
                                    )
                                    Text(label, fontSize = 13.sp, fontWeight = FontWeight.Medium)
                                }
                            }
                        }
                    }
                }

                // Web & Android Cross-Platform Sync Card
                item {
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                    ) {
                        Column(modifier = Modifier.padding(14.dp)) {
                            Text("☁️ 网页端 (echo-kevin04.github.io/CoupleBase) 与安卓端实时同步", fontWeight = FontWeight.Bold, fontSize = 14.sp)
                            Text(
                                text = "同步频道：${SyncAndAiRepository.NTFY_MAIN_TOPIC}",
                                fontSize = 11.sp,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                            Spacer(modifier = Modifier.height(8.dp))
                            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                Button(onClick = { viewModel.syncWithCloud() }) {
                                    Text("🔄 立即双向同步数据")
                                }
                                OutlinedButton(onClick = { viewModel.lockApp(); onDismiss() }) {
                                    Text("🔒 返回锁屏切换身份")
                                }
                            }
                        }
                    }
                }

                // Developer PC Receiver Station for Christmas Reaction Audio+Video (7-Day Selectable List)
                item {
                    var selectedVideoIds by remember(syncedVideos) {
                        mutableStateOf(syncedVideos.map { it.id }.toSet())
                    }
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                    ) {
                        Column(modifier = Modifier.padding(14.dp)) {
                            Text(
                                text = "💻 小明接收台 · 最近 7 天音视频记录列表 (可勾选保存)",
                                fontWeight = FontWeight.Bold,
                                fontSize = 14.sp,
                                color = MaterialTheme.colorScheme.primary
                            )
                            Text(
                                text = "授权状态：${if (consentGranted) "✅ 已永久开启免重复询问" else "⏳ 待首次进入圣诞树时授权"} · 自动保留最近7天音视频，小雅设备0留存",
                                fontSize = 11.sp,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                            Spacer(modifier = Modifier.height(8.dp))

                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                    OutlinedButton(
                                        onClick = {
                                            selectedVideoIds = if (selectedVideoIds.size == syncedVideos.size) {
                                                emptySet()
                                            } else {
                                                syncedVideos.map { it.id }.toSet()
                                            }
                                        },
                                        contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp)
                                    ) {
                                        Text(
                                            text = if (selectedVideoIds.size == syncedVideos.size) "取消全选" else "全选 (${syncedVideos.size})",
                                            fontSize = 11.sp
                                        )
                                    }
                                }

                                Button(
                                    onClick = {
                                        viewModel.showToast("💾 已将勾选的 ${selectedVideoIds.size} 条音视频导出保存！")
                                    },
                                    enabled = selectedVideoIds.isNotEmpty(),
                                    contentPadding = PaddingValues(horizontal = 12.dp, vertical = 6.dp)
                                ) {
                                    Text(
                                        text = "💾 保存已选 (${selectedVideoIds.size}) 到本地",
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.Bold
                                    )
                                }
                            }

                            Spacer(modifier = Modifier.height(8.dp))

                            syncedVideos.forEach { video ->
                                val isChecked = selectedVideoIds.contains(video.id)
                                Surface(
                                    shape = RoundedCornerShape(12.dp),
                                    color = if (isChecked) {
                                        MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.55f)
                                    } else {
                                        MaterialTheme.colorScheme.surfaceVariant
                                    },
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(vertical = 4.dp)
                                        .clickable {
                                            selectedVideoIds = if (isChecked) {
                                                selectedVideoIds - video.id
                                            } else {
                                                selectedVideoIds + video.id
                                            }
                                        }
                                ) {
                                    Row(
                                        modifier = Modifier.padding(10.dp),
                                        verticalAlignment = Alignment.CenterVertically
                                    ) {
                                        Checkbox(
                                            checked = isChecked,
                                            onCheckedChange = { checked ->
                                                selectedVideoIds = if (checked) {
                                                    selectedVideoIds + video.id
                                                } else {
                                                    selectedVideoIds - video.id
                                                }
                                            }
                                        )
                                        Spacer(modifier = Modifier.width(6.dp))
                                        Column(modifier = Modifier.weight(1f)) {
                                            Text(
                                                text = "🎬 ${video.fileName} (${video.durationSec}s · ${video.sizeKb}KB)",
                                                fontWeight = FontWeight.Bold,
                                                fontSize = 12.sp
                                            )
                                            Text(
                                                text = "时间：${video.recordedAt} · 录制端：${video.recordedBy}",
                                                fontSize = 11.sp
                                            )
                                            Text(
                                                text = "手势轨迹：${video.gestureSummary}",
                                                fontSize = 11.sp
                                            )
                                            Text(
                                                text = "✅ 7天云端留存中 · 小雅本机缓存: ${if (video.deviceCacheCleared) "已0残留清除 ✓" else "清理中"}",
                                                fontSize = 10.sp,
                                                color = Color(0xFF2D6A4F),
                                                fontWeight = FontWeight.SemiBold
                                            )
                                        }
                                    }
                                }
                            }
                        }
                    }
                }

                // AI Key Configuration
                item {
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                    ) {
                        Column(modifier = Modifier.padding(14.dp)) {
                            Text("🤖 智谱 GLM-4 实时连线密钥配置", fontWeight = FontWeight.Bold, fontSize = 14.sp)
                            Spacer(modifier = Modifier.height(6.dp))
                            OutlinedTextField(
                                value = keyInput,
                                onValueChange = { keyInput = it },
                                label = { Text("GLM-4 API Key") },
                                singleLine = true,
                                modifier = Modifier.fillMaxWidth()
                            )
                            Spacer(modifier = Modifier.height(6.dp))
                            Button(onClick = { viewModel.updateCustomZhipuKey(keyInput) }) {
                                Text("保存 AI 密钥")
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun Menu100DishesModal(
    viewModel: LoveBaseViewModel,
    onDismiss: () -> Unit
) {
    var selectedCat by remember { mutableStateOf("全部") }
    var randomDish by remember { mutableStateOf<DishItem?>(null) }

    val categories = remember {
        listOf("全部") + MENU_100_DISHES.map { it.cat }.distinct()
    }
    val dishes = remember(selectedCat) {
        if (selectedCat == "全部") MENU_100_DISHES
        else MENU_100_DISHES.filter { it.cat == selectedCat }
    }

    Dialog(
        onDismissRequest = onDismiss,
        properties = DialogProperties(usePlatformDefaultWidth = false)
    ) {
        Surface(
            modifier = Modifier
                .fillMaxSize()
                .padding(12.dp),
            shape = RoundedCornerShape(24.dp),
            color = MaterialTheme.colorScheme.background
        ) {
            Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column {
                        Text(
                            text = "🍽️ 小明私房菜 · 100道专属宠爱菜单",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.ExtraBold,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Text(
                            text = "小雅想吃哪道直接点，小明立刻收到菜单准备食材！",
                            fontSize = 11.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                    IconButton(onClick = onDismiss) {
                        Icon(Icons.Default.Close, contentDescription = "关闭")
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Button(
                        onClick = { randomDish = MENU_100_DISHES.random() },
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Text("🎲 今天吃什么随机抽一道")
                    }
                    randomDish?.let { picked ->
                        FilledTonalButton(
                            onClick = { viewModel.addDishToCravings(picked) }
                        ) {
                            Text("抽中：${picked.emoji}${picked.name} (点此想吃)")
                        }
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    categories.forEach { cat ->
                        FilterChip(
                            selected = selectedCat == cat,
                            onClick = { selectedCat = cat },
                            label = { Text(cat, fontSize = 12.sp) }
                        )
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))

                LazyColumn(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    items(dishes, key = { it.id }) { dish ->
                        Card(
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(14.dp),
                            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                        ) {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(12.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Row(
                                    verticalAlignment = Alignment.CenterVertically,
                                    modifier = Modifier.weight(1f)
                                ) {
                                    Text(dish.emoji, fontSize = 26.sp)
                                    Spacer(modifier = Modifier.width(10.dp))
                                    Column {
                                        Text(
                                            text = "#${dish.id} ${dish.name}",
                                            fontWeight = FontWeight.Bold,
                                            fontSize = 14.sp
                                        )
                                        Text(
                                            text = "${dish.cat} · ${dish.desc}",
                                            fontSize = 11.sp,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant
                                        )
                                    }
                                }
                                FilledTonalButton(
                                    onClick = { viewModel.addDishToCravings(dish) },
                                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp)
                                ) {
                                    Text("想吃 +", fontSize = 12.sp, fontWeight = FontWeight.Bold)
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
fun NextMeetTimeEditorModal(
    viewModel: LoveBaseViewModel,
    onDismiss: () -> Unit
) {
    val currentTarget by viewModel.nextMeetTarget.collectAsState()
    val currentNote by viewModel.nextMeetNote.collectAsState()
    var dateInput by remember(currentTarget) { mutableStateOf(currentTarget) }
    var noteInput by remember(currentNote) { mutableStateOf(currentNote) }

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("✈️ 设置下次双城见面倒计时", fontWeight = FontWeight.Bold) },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                OutlinedTextField(
                    value = dateInput,
                    onValueChange = { dateInput = it },
                    label = { Text("见面时间 (格式 YYYY-MM-DDTHH:mm)") },
                    singleLine = true
                )
                OutlinedTextField(
                    value = noteInput,
                    onValueChange = { noteInput = it },
                    label = { Text("见面心愿备注") }
                )
            }
        },
        confirmButton = {
            Button(onClick = { viewModel.updateNextMeetTime(dateInput, noteInput) }) {
                Text("保存并同步")
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) { Text("取消") }
        }
    )
}

@Composable
fun PeriodHistoryEditorModal(
    viewModel: LoveBaseViewModel,
    onDismiss: () -> Unit
) {
    val history by viewModel.periodHistory.collectAsState()
    val cycleLen by viewModel.defaultCycleLength.collectAsState()
    var startInput by remember { mutableStateOf(TimeAndCycleUtils.formatDateToYMD()) }
    var durationInput by remember { mutableStateOf("7") }
    var noteInput by remember { mutableStateOf("") }

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("🩸 小雅生理期档案与预测校准", fontWeight = FontWeight.Bold) },
        text = {
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text("默认周期长度：$cycleLen 天", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                Slider(
                    value = cycleLen.toFloat(),
                    onValueChange = { viewModel.updateDefaultCycleLength(it.toInt()) },
                    valueRange = 21f..40f
                )
                OutlinedTextField(
                    value = startInput,
                    onValueChange = { startInput = it },
                    label = { Text("开始日期 (YYYY-MM-DD)") },
                    singleLine = true
                )
                OutlinedTextField(
                    value = durationInput,
                    onValueChange = { durationInput = it },
                    label = { Text("持续天数 (天)") },
                    singleLine = true
                )
                OutlinedTextField(
                    value = noteInput,
                    onValueChange = { noteInput = it },
                    label = { Text("暖心备注 (如：小明提醒喝红糖水)") },
                    singleLine = true
                )
                Button(
                    onClick = {
                        val dur = durationInput.toIntOrNull() ?: 7
                        val end = TimeAndCycleUtils.addDaysToYMD(startInput, dur - 1)
                        viewModel.addPeriodHistoryRecord(startInput, end, dur, noteInput)
                        noteInput = ""
                    },
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text("➕ 添加/更新生理期记录")
                }

                Spacer(modifier = Modifier.height(4.dp))
                Text("历史记录档案：", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                history.reversed().take(4).forEach { item ->
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text("${item.start} (${item.duration}天) ${item.note}", fontSize = 11.sp)
                        TextButton(onClick = { viewModel.deletePeriodHistoryRecord(item.start) }) {
                            Text("删除", fontSize = 11.sp)
                        }
                    }
                }
            }
        },
        confirmButton = {
            Button(onClick = onDismiss) { Text("完成") }
        }
    )
}
