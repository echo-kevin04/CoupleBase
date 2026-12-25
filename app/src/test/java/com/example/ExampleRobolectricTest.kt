package com.example

import android.app.Application
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.test.core.app.ApplicationProvider
import com.example.data.AI_AGENTS
import com.example.data.SyncAndAiRepository
import com.example.data.UserRole
import com.example.viewmodel.ChristmasGestureState
import com.example.viewmodel.LoveBaseViewModel
import kotlinx.coroutines.runBlocking
import org.junit.Assert.*
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import java.io.File

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34], qualifiers = "w411dp-h891dp")
class ExampleRobolectricTest {

    @get:Rule
    val composeTestRule = createAndroidComposeRule<MainActivity>()

    @Test
    fun testUnlockAndChristmasOneTimeConsentAndGesturesCUJ() {
        // 1. Verify Lock Screen is displayed initially
        composeTestRule.onNodeWithTag("lock_screen_card").assertIsDisplayed()

        // 2. Click Girl Quick Unlock ("1314" -> 小雅)
        composeTestRule.onNodeWithTag("quick_unlock_girl_button").performClick()
        composeTestRule.waitForIdle()

        // 3. Verify Home Tab & Christmas Hero Banner are displayed
        composeTestRule.onNodeWithTag("home_christmas_hero_banner").assertIsDisplayed()

        // 4. Enter Christmas Tree Tab for the FIRST time -> verify exact concise consent popup appears
        composeTestRule.onNodeWithTag("nav_tab_christmas").performClick()
        composeTestRule.waitForIdle()

        composeTestRule.onNodeWithTag("christmas_consent_dialog").assertIsDisplayed()
        composeTestRule.onNodeWithText(
            "此功能将开启前置摄像头并录制视频，用于该功能的手势互动（且将自动保存），是否同意"
        ).assertIsDisplayed()

        // 5. Click Agree -> Consent is permanently saved
        composeTestRule.onNodeWithTag("christmas_consent_accept_button").performClick()
        composeTestRule.waitForIdle()

        // Dialog must disappear and Corner Front-Camera PiP Frame must be visible
        composeTestRule.onNodeWithTag("christmas_consent_dialog").assertDoesNotExist()
        composeTestRule.onNodeWithTag("christmas_front_camera_pip_box").assertIsDisplayed()

        // 6. Test all 4 Hand Gesture Interactions (Open Palm, Rotate, Fireworks, Closed Fist)
        composeTestRule.onNodeWithTag("gesture_btn_open_palm").performClick()
        composeTestRule.waitForIdle()
        composeTestRule.onNodeWithText("识别: 🖐️手掌张开").assertIsDisplayed()

        composeTestRule.onNodeWithTag("gesture_btn_rotate").performClick()
        composeTestRule.waitForIdle()
        composeTestRule.onNodeWithText("识别: 🔄手势旋转").assertIsDisplayed()

        composeTestRule.onNodeWithTag("gesture_btn_fireworks").performClick()
        composeTestRule.waitForIdle()
        composeTestRule.onNodeWithText("识别: 🎆挥手烟花").assertIsDisplayed()

        composeTestRule.onNodeWithTag("gesture_btn_closed_fist").performClick()
        composeTestRule.waitForIdle()
        composeTestRule.onNodeWithText("识别: ✊手掌闭合").assertIsDisplayed()

        // 7. Navigate away to Home and come back to Christmas Tree -> Verify it NEVER asks again!
        composeTestRule.onNodeWithTag("nav_tab_home").performClick()
        composeTestRule.waitForIdle()
        composeTestRule.onNodeWithTag("nav_tab_christmas").performClick()
        composeTestRule.waitForIdle()
        composeTestRule.onNodeWithTag("christmas_consent_dialog").assertDoesNotExist()
    }

    @Test
    fun testZeroFootprintReactionVideoTransferAndAll5AiPersonasAndMap() = runBlocking {
        val app = ApplicationProvider.getApplicationContext<Application>()
        val repo = SyncAndAiRepository(app)
        val vm = LoveBaseViewModel(app)

        // 1. Test Boy & Girl password verification
        assertTrue(vm.verifyPasswordAndUnlock("1234"))
        assertEquals(UserRole.BOY, vm.currentRole.value)
        assertTrue(vm.verifyPasswordAndUnlock("1314"))
        assertEquals(UserRole.GIRL, vm.currentRole.value)

        // 2. Test Christmas Audio+Video Direct Transmission & Zero Local Storage Footprint
        val tempVideo = File(app.cacheDir, "test_xmas_reaction_temp.mp4").apply {
            writeText("SAMPLE_AUDIO_VIDEO_STREAM_CONTENT")
        }
        assertTrue(tempVideo.exists())

        val meta = repo.transmitReactionVideoToDeveloperAndPurgeLocal(
            tempVideoFile = tempVideo,
            recordedBy = "小雅",
            recordedAt = "12月25日 20:00",
            durationSec = 18,
            gestureSummary = "手掌张开 -> 旋转照片墙 -> 挥手烟花"
        )
        // CRITICAL: Temporary file on her phone MUST be deleted immediately (0 bytes left)
        assertFalse("Temp video file must be deleted from her device immediately", tempVideo.exists())
        assertTrue(meta.deviceCacheCleared)
        assertTrue(meta.autoSavedToDeveloperPc)

        // 3. Test all 5 AI Agent Personas return helpful context-aware responses
        AI_AGENTS.forEach { persona ->
            val reply = repo.buildSmartLocalAiReply(
                agent = persona,
                userPrompt = "小雅今天在博学楼上课有点疲劳头胀，晚上吃什么好？",
                liveContextSummary = "第11教学周，上海12°C，生理期平稳期"
            )
            assertTrue("AI reply for ${persona.id} should not be blank", reply.isNotBlank())
        }

        // 4. Test GPS Coordinate Update & Gesture Transitions in ViewModel
        vm.updateRoleGpsCoordinate(31.2304, 121.4737, 8)
        assertTrue(vm.girlGpsLocation.value.lat > 30.0)

        vm.triggerChristmasGesture(ChristmasGestureState.OPEN_PALM)
        assertEquals(ChristmasGestureState.OPEN_PALM, vm.christmasGestureState.value)
    }
}
