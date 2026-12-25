package com.example

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.AppLanguage
import com.example.ui.components.*
import com.example.ui.theme.CoupleBaseTheme
import com.example.viewmodel.LoveBaseViewModel

class MainActivity : ComponentActivity() {

    private val viewModel: LoveBaseViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            val currentTheme by viewModel.currentTheme.collectAsState()
            CoupleBaseTheme(themeKey = currentTheme) {
                CoupleBaseAppRoot(viewModel = viewModel)
            }
        }
    }
}

private data class NavTabItem(
    val key: String,
    val icon: String,
    val label: String
)

@Composable
fun CoupleBaseAppRoot(
    viewModel: LoveBaseViewModel
) {
    val isUnlocked by viewModel.isUnlocked.collectAsState()
    val activeTab by viewModel.activeTab.collectAsState()
    val appLanguage by viewModel.appLanguage.collectAsState()
    val toastText by viewModel.toastBannerText.collectAsState()

    val showInboxModal by viewModel.showInboxModal.collectAsState()
    val showSettingsModal by viewModel.showSettingsModal.collectAsState()
    val show99FeaturesModal by viewModel.show99FeaturesModal.collectAsState()
    val show100DishesModal by viewModel.show100DishesModal.collectAsState()
    val showPeriodModal by viewModel.showPeriodModal.collectAsState()
    val showMeetTimeModal by viewModel.showMeetTimeModal.collectAsState()

    if (!isUnlocked) {
        RomanticLockScreen(viewModel = viewModel)
        return
    }

    // BackHandler returns from any secondary tab back to "home"
    BackHandler(enabled = activeTab != "home") {
        viewModel.selectTab("home")
    }

    val isEn = appLanguage == AppLanguage.EN
    val navTabs = remember(isEn) {
        listOf(
            NavTabItem("home", "🏡", if (isEn) "Home" else "首页"),
            NavTabItem("christmas", "🎄", if (isEn) "Tree" else "圣诞树"),
            NavTabItem("superai", "🤖", if (isEn) "AI Hub" else "AI管家"),
            NavTabItem("schedule", "📅", if (isEn) "Schedule" else "课表日程"),
            NavTabItem("safety", "🛡️", if (isEn) "Care/Map" else "守护定位"),
            NavTabItem("puppy", "🐾", if (isEn) "Puppies" else "小狗家园"),
            NavTabItem("games", "🎮", if (isEn) "Games" else "游乐园"),
            NavTabItem("study", "🎓", if (isEn) "Study" else "学习灵感"),
            NavTabItem("interact", "💝", if (isEn) "Moments" else "甜蜜互动")
        )
    }

    Scaffold(
        modifier = Modifier.fillMaxSize(),
        contentWindowInsets = WindowInsets.safeDrawing,
        topBar = {
            TopHeaderBar(viewModel = viewModel)
        },
        bottomBar = {
            Surface(
                color = MaterialTheme.colorScheme.surface,
                tonalElevation = 8.dp,
                shadowElevation = 8.dp
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState())
                        .padding(horizontal = 8.dp, vertical = 6.dp),
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    navTabs.forEach { tab ->
                        val selected = activeTab == tab.key
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = if (selected) {
                                MaterialTheme.colorScheme.primary
                            } else {
                                MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.65f)
                            },
                            modifier = Modifier
                                .heightIn(min = 48.dp)
                                .clickable { viewModel.selectTab(tab.key) }
                                .testTag("nav_tab_${tab.key}")
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.Center
                            ) {
                                Text(text = tab.icon, fontSize = 16.sp)
                                Spacer(modifier = Modifier.width(4.dp))
                                Text(
                                    text = tab.label,
                                    fontSize = 12.sp,
                                    fontWeight = if (selected) FontWeight.ExtraBold else FontWeight.SemiBold,
                                    color = if (selected) Color.White else MaterialTheme.colorScheme.onSurface
                                )
                            }
                        }
                    }
                }
            }
        }
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
        ) {
            when (activeTab) {
                "home" -> HomeAndNotificationTab(viewModel = viewModel)
                "christmas" -> ChristmasTreeTab(viewModel = viewModel)
                "superai" -> SuperAiTab(viewModel = viewModel)
                "schedule" -> ScheduleAndCalendarTab(viewModel = viewModel)
                "safety" -> SafetyAndMapTab(viewModel = viewModel)
                "puppy" -> PuppySanctuaryTab(viewModel = viewModel)
                "games" -> GamesArcadeTab(viewModel = viewModel)
                "study" -> StudyAndIdeasTab(viewModel = viewModel)
                "interact" -> InteractiveScrapbookTab(viewModel = viewModel)
                else -> HomeAndNotificationTab(viewModel = viewModel)
            }

            // Floating Toast Banner
            AnimatedVisibility(
                visible = !toastText.isNullOrBlank(),
                modifier = Modifier
                    .align(Alignment.TopCenter)
                    .padding(top = 8.dp, start = 16.dp, end = 16.dp)
            ) {
                Surface(
                    shape = RoundedCornerShape(50),
                    color = Color(0xFF1F2937).copy(alpha = 0.94f),
                    shadowElevation = 6.dp
                ) {
                    Text(
                        text = toastText.orEmpty(),
                        color = Color.White,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp)
                    )
                }
            }
        }
    }

    // Global Modals
    if (showInboxModal) {
        InboxModalDialog(
            viewModel = viewModel,
            onDismiss = { viewModel.setShowInboxModal(false) }
        )
    }
    if (showSettingsModal) {
        SettingsAndDeveloperReceiverModal(
            viewModel = viewModel,
            onDismiss = { viewModel.setShowSettingsModal(false) }
        )
    }
    if (show99FeaturesModal) {
        Panorama99FeaturesModal(
            viewModel = viewModel,
            onDismiss = { viewModel.setShow99FeaturesModal(false) }
        )
    }
    if (show100DishesModal) {
        Menu100DishesModal(
            viewModel = viewModel,
            onDismiss = { viewModel.setShow100DishesModal(false) }
        )
    }
    if (showPeriodModal) {
        PeriodHistoryEditorModal(
            viewModel = viewModel,
            onDismiss = { viewModel.setShowPeriodModal(false) }
        )
    }
    if (showMeetTimeModal) {
        NextMeetTimeEditorModal(
            viewModel = viewModel,
            onDismiss = { viewModel.setShowMeetTimeModal(false) }
        )
    }
}
