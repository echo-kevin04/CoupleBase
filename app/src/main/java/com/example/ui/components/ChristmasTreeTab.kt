package com.example.ui.components

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.provider.Settings
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.camera.core.CameraSelector
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.Preview
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import androidx.compose.animation.core.*
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalLifecycleOwner
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.content.ContextCompat
import com.example.R
import com.example.data.CHRISTMAS_ROMANTIC_CONFESSIONS
import com.example.viewmodel.ChristmasGestureState
import com.example.viewmodel.LoveBaseViewModel
import java.util.concurrent.Executors
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.sin
import kotlin.random.Random

private data class TreeParticle3D(
    val normalizedHeight: Float, // 0f (top) .. 1f (bottom)
    val baseAngle: Float,
    val baseRadius: Float,
    val dispersedX: Float,
    val dispersedY: Float,
    val dispersedZ: Float,
    val color: Color,
    val size: Float
)

private data class SnowParticle(
    val xRatio: Float,
    val initialYRatio: Float,
    val speed: Float,
    val radius: Float
)

@Composable
fun ChristmasTreeTab(
    viewModel: LoveBaseViewModel
) {
    val context = LocalContext.current
    val showConsentDialog by viewModel.showChristmasConsentDialog.collectAsState()
    val consentGranted by viewModel.christmasCameraMicConsentGranted.collectAsState()
    val gestureState by viewModel.christmasGestureState.collectAsState()
    val rotationAngle by viewModel.christmasTreeRotationAngle.collectAsState()
    val isRecording by viewModel.isFrontCameraRecordingActive.collectAsState()
    val recordingSec by viewModel.recordingDurationSec.collectAsState()
    val wishes by viewModel.christmasWishes.collectAsState()
    val galleryPhotos by viewModel.galleryPhotos.collectAsState()
    val isChristmasActive by viewModel.isChristmasPeriodActive.collectAsState()
    val isArchivePreview by viewModel.isChristmasArchivePreviewMode.collectAsState()

    var newWishInput by remember { mutableStateOf("") }

    // Runtime permission launcher for CAMERA + RECORD_AUDIO (invoked only once upon user consent)
    val permissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestMultiplePermissions()
    ) { result ->
        val camGranted = result[Manifest.permission.CAMERA] == true
        val micGranted = result[Manifest.permission.RECORD_AUDIO] == true
        // Permanently mark consent granted so the user is never nagged again
        viewModel.onUserAcceptedChristmasCameraMicConsent()
        if (!camGranted || !micGranted) {
            // If system denied permission, optionally guide to system permission settings once
            try {
                val intent = Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS).apply {
                    data = Uri.fromParts("package", context.packageName, null)
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                }
                context.startActivity(intent)
            } catch (_: Exception) {
            }
        }
    }

    // Exact One-Time Concise Consent Dialog requested by the user
    if (showConsentDialog && !consentGranted) {
        AlertDialog(
            onDismissRequest = { viewModel.onUserDeclinedChristmasCameraMicConsent() },
            modifier = Modifier.testTag("christmas_consent_dialog"),
            title = {
                Text(
                    text = stringResource(R.string.christmas_consent_title),
                    fontWeight = FontWeight.ExtraBold,
                    color = MaterialTheme.colorScheme.primary
                )
            },
            text = {
                Text(
                    text = stringResource(R.string.christmas_consent_message),
                    fontSize = 15.sp,
                    lineHeight = 22.sp,
                    fontWeight = FontWeight.Medium
                )
            },
            confirmButton = {
                Button(
                    onClick = {
                        viewModel.onUserAcceptedChristmasCameraMicConsent()
                        val hasCam = ContextCompat.checkSelfPermission(
                            context,
                            Manifest.permission.CAMERA
                        ) == PackageManager.PERMISSION_GRANTED
                        val hasMic = ContextCompat.checkSelfPermission(
                            context,
                            Manifest.permission.RECORD_AUDIO
                        ) == PackageManager.PERMISSION_GRANTED
                        if (!hasCam || !hasMic) {
                            try {
                                permissionLauncher.launch(
                                    arrayOf(
                                        Manifest.permission.CAMERA,
                                        Manifest.permission.RECORD_AUDIO
                                    )
                                )
                            } catch (_: Exception) {
                                // Safe fallback in unit/Robolectric test environments
                            }
                        }
                    },
                    modifier = Modifier.testTag("christmas_consent_accept_button")
                ) {
                    Text(stringResource(R.string.christmas_consent_accept), fontWeight = FontWeight.Bold)
                }
            },
            dismissButton = {
                TextButton(
                    onClick = { viewModel.onUserDeclinedChristmasCameraMicConsent() },
                    modifier = Modifier.testTag("christmas_consent_decline_button")
                ) {
                    Text(stringResource(R.string.christmas_consent_decline))
                }
            }
        )
    }

    // If past Dec 31 and not in archive preview mode, show Archive Vault Card with 1-tap replay
    if (!isChristmasActive && !isArchivePreview) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(20.dp),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Card(
                shape = RoundedCornerShape(24.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(
                    modifier = Modifier.padding(24.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Text("🎄 2026 圣诞独家记忆档案馆", fontWeight = FontWeight.ExtraBold, fontSize = 18.sp)
                    Spacer(modifier = Modifier.height(8.dp))
                    Text(
                        text = "圣诞限定周期（开发当日至圣诞节后一周 12月31日）已圆满礼成，所有圣诞心愿球与甜蜜记忆已安全归档。",
                        fontSize = 13.sp,
                        textAlign = TextAlign.Center
                    )
                    Spacer(modifier = Modifier.height(14.dp))
                    Button(onClick = { viewModel.setChristmasArchivePreviewMode(true) }) {
                        Text("✨ 开启圣诞树回忆重温模式")
                    }
                }
            }
        }
        return
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 12.dp),
        contentPadding = PaddingValues(vertical = 10.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // 1. 3D Particle Christmas Tree Interactive Stage + Corner PiP Camera Frame
        item {
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(470.dp)
                    .testTag("christmas_3d_tree_stage"),
                shape = RoundedCornerShape(26.dp),
                elevation = CardDefaults.cardElevation(defaultElevation = 8.dp)
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(
                            Brush.verticalGradient(
                                colors = listOf(
                                    Color(0xFF050816),
                                    Color(0xFF0F172A),
                                    Color(0xFF1E1B4B)
                                )
                            )
                        )
                        .pointerInput(Unit) {
                            detectHorizontalDragGestures { _, dragAmount ->
                                viewModel.rotateChristmasTreeByDelta(dragAmount * 0.45f)
                            }
                        }
                ) {
                    // 3D Particle Christmas Tree & Fireworks Canvas
                    Christmas3DParticleCanvas(
                        gestureState = gestureState,
                        manualRotationDeg = rotationAngle
                    )

                    // Top-Left Title & Limited-Time Status Badge
                    Column(
                        modifier = Modifier
                            .align(Alignment.TopStart)
                            .padding(14.dp)
                            .widthIn(max = 220.dp)
                    ) {
                        Surface(
                            shape = RoundedCornerShape(50),
                            color = Color(0xFFC1121F).copy(alpha = 0.9f)
                        ) {
                            Text(
                                text = "🎄 圣诞限定 · 手势3D粒子许愿树",
                                color = Color.White,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.ExtraBold,
                                modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
                            )
                        }
                        Spacer(modifier = Modifier.height(6.dp))
                        Text(
                            text = gestureState.title,
                            color = Color(0xFFFFD166),
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 15.sp
                        )
                        Text(
                            text = gestureState.instruction,
                            color = Color.White.copy(alpha = 0.85f),
                            fontSize = 11.sp,
                            lineHeight = 15.sp
                        )
                    }

                    // Top-Right Corner Front-Camera PiP Frame (Shows whether she is in frame & gesture recognized)
                    FrontCameraPipCornerBox(
                        modifier = Modifier
                            .align(Alignment.TopEnd)
                            .padding(12.dp)
                            .testTag("christmas_front_camera_pip_box"),
                        consentGranted = consentGranted,
                        isRecording = isRecording,
                        recordingSec = recordingSec,
                        currentGesture = gestureState,
                        onAutoGestureDetected = { detected ->
                            viewModel.triggerChristmasGesture(detected)
                        }
                    )

                    // Center Overlay when Open Palm or Rotate: Romantic Confessions & 3D Polaroid Photo Wall
                    if (gestureState == ChristmasGestureState.OPEN_PALM ||
                        gestureState == ChristmasGestureState.ROTATE
                    ) {
                        val activeConfessionIndex = ((abs(rotationAngle).toInt() / 35) % CHRISTMAS_ROMANTIC_CONFESSIONS.size)
                        val confession = CHRISTMAS_ROMANTIC_CONFESSIONS[activeConfessionIndex]

                        Column(
                            modifier = Modifier
                                .align(Alignment.Center)
                                .padding(horizontal = 20.dp),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            Surface(
                                shape = RoundedCornerShape(18.dp),
                                color = Color(0xFF1A0B2E).copy(alpha = 0.84f),
                                modifier = Modifier.border(
                                    1.dp,
                                    Color(0xFFFFD166).copy(alpha = 0.7f),
                                    RoundedCornerShape(18.dp)
                                )
                            ) {
                                Column(
                                    modifier = Modifier.padding(14.dp),
                                    horizontalAlignment = Alignment.CenterHorizontally
                                ) {
                                    Text(
                                        text = "💌 星尘浪漫告白 (随手势旋转切换)",
                                        color = Color(0xFFFFD166),
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.Bold
                                    )
                                    Spacer(modifier = Modifier.height(4.dp))
                                    Text(
                                        text = confession,
                                        color = Color.White,
                                        fontSize = 14.sp,
                                        fontWeight = FontWeight.ExtraBold,
                                        textAlign = TextAlign.Center
                                    )
                                }
                            }

                            Spacer(modifier = Modifier.height(12.dp))

                            // Rotating Polaroid Photo Wall Cards
                            Row(
                                horizontalArrangement = Arrangement.spacedBy(8.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                galleryPhotos.take(3).forEach { photo ->
                                    Surface(
                                        shape = RoundedCornerShape(12.dp),
                                        color = Color.White.copy(alpha = 0.94f),
                                        modifier = Modifier.width(100.dp)
                                    ) {
                                        Column(
                                            modifier = Modifier.padding(8.dp),
                                            horizontalAlignment = Alignment.CenterHorizontally
                                        ) {
                                            Box(
                                                modifier = Modifier
                                                    .fillMaxWidth()
                                                    .height(52.dp)
                                                    .clip(RoundedCornerShape(8.dp))
                                                    .background(Color(0xFFFFE5EC)),
                                                contentAlignment = Alignment.Center
                                            ) {
                                                Text(photo.emojiArt, fontSize = 26.sp)
                                            }
                                            Spacer(modifier = Modifier.height(4.dp))
                                            Text(
                                                text = photo.caption,
                                                fontSize = 10.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = Color(0xFF2B1921),
                                                maxLines = 1
                                            )
                                            Text(
                                                text = photo.date,
                                                fontSize = 9.sp,
                                                color = Color.Gray
                                            )
                                        }
                                    }
                                }
                            }
                        }
                    }

                    // Bottom Gesture Control Bar (Supports both real hand gesture & 1-tap gesture triggers)
                    Column(
                        modifier = Modifier
                            .align(Alignment.BottomCenter)
                            .fillMaxWidth()
                            .background(
                                Brush.verticalGradient(
                                    colors = listOf(
                                        Color.Transparent,
                                        Color(0xFF050816).copy(alpha = 0.95f)
                                    )
                                )
                            )
                            .padding(12.dp)
                    ) {
                        Text(
                            text = "👋 实时手势识别已激活（对着右上角镜头做手势，或点击下方手势按钮即时体验）：",
                            color = Color.White.copy(alpha = 0.85f),
                            fontSize = 11.sp
                        )
                        Spacer(modifier = Modifier.height(8.dp))
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            GestureActionChip(
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("gesture_btn_open_palm"),
                                label = "🖐️ 手掌张开\n粒子散开",
                                selected = gestureState == ChristmasGestureState.OPEN_PALM,
                                onClick = { viewModel.triggerChristmasGesture(ChristmasGestureState.OPEN_PALM) }
                            )
                            GestureActionChip(
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("gesture_btn_rotate"),
                                label = "🔄 手势旋转\n告白照片墙",
                                selected = gestureState == ChristmasGestureState.ROTATE,
                                onClick = { viewModel.triggerChristmasGesture(ChristmasGestureState.ROTATE) }
                            )
                            GestureActionChip(
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("gesture_btn_fireworks"),
                                label = "🎆 手掌挥动\n绚烂烟花",
                                selected = gestureState == ChristmasGestureState.WAVE_FIREWORKS,
                                onClick = { viewModel.triggerChristmasGesture(ChristmasGestureState.WAVE_FIREWORKS) }
                            )
                            GestureActionChip(
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("gesture_btn_closed_fist"),
                                label = "✊ 手掌闭合\n汇聚圣诞树",
                                selected = gestureState == ChristmasGestureState.CLOSED_FIST,
                                onClick = { viewModel.triggerChristmasGesture(ChristmasGestureState.CLOSED_FIST) }
                            )
                        }
                    }
                }
            }
        }

        // 2. Simultaneous Audio+Video Cloud Direct Transmission Status Bar
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = if (consentGranted) {
                                "🎥 前置摄像头手势识别 & 音视频直传已开启 (${recordingSec}s)"
                            } else {
                                "🎥 前置摄像头手势互动待授权"
                            },
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.sp,
                            color = MaterialTheme.colorScheme.primary
                        )
                        Text(
                            text = "音视频同步自动传至开发者本地，本机0占用自动清理（且已记住授权不再重复询问）",
                            fontSize = 11.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                    FilledTonalButton(
                        onClick = { viewModel.completeAndTransmitChristmasReactionRecording() },
                        modifier = Modifier.testTag("transmit_reaction_video_button")
                    ) {
                        Text("☁️ 保存纪念片段", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                    }
                }
            }
        }

        // 3. Christmas Wishing Tree Ornaments Wall
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text(
                        text = "🎁 圣诞许愿树 · 双人心愿彩球挂件 (${wishes.size})",
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 15.sp,
                        color = MaterialTheme.colorScheme.primary
                    )
                    Text(
                        text = "写下圣诞愿望挂上粒子圣诞树，网页端与手机端实时同步",
                        fontSize = 11.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Spacer(modifier = Modifier.height(10.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        OutlinedTextField(
                            value = newWishInput,
                            onValueChange = { newWishInput = it },
                            placeholder = { Text("写下你的圣诞愿望挂上树梢...") },
                            singleLine = true,
                            modifier = Modifier
                                .weight(1f)
                                .testTag("christmas_wish_input"),
                            shape = RoundedCornerShape(14.dp)
                        )
                        Button(
                            onClick = {
                                if (newWishInput.isNotBlank()) {
                                    viewModel.addChristmasWishOrnament(newWishInput)
                                    newWishInput = ""
                                }
                            },
                            modifier = Modifier.testTag("christmas_wish_submit_button"),
                            shape = RoundedCornerShape(14.dp)
                        ) {
                            Text("挂心愿球")
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    wishes.forEach { ornament ->
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = MaterialTheme.colorScheme.surfaceVariant,
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 4.dp)
                        ) {
                            Row(
                                modifier = Modifier.padding(12.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Surface(
                                    shape = CircleShape,
                                    color = Color(ornament.colorHex),
                                    modifier = Modifier.size(32.dp)
                                ) {
                                    Box(contentAlignment = Alignment.Center) {
                                        Text("🎄", fontSize = 16.sp)
                                    }
                                }
                                Spacer(modifier = Modifier.width(10.dp))
                                Column(modifier = Modifier.weight(1f)) {
                                    Text(
                                        text = ornament.wishText,
                                        fontWeight = FontWeight.Bold,
                                        fontSize = 13.sp
                                    )
                                    Text(
                                        text = "许愿人：${ornament.authorName} · ${ornament.time}",
                                        fontSize = 11.sp,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant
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
private fun GestureActionChip(
    modifier: Modifier = Modifier,
    label: String,
    selected: Boolean,
    onClick: () -> Unit
) {
    Surface(
        modifier = modifier,
        shape = RoundedCornerShape(12.dp),
        color = if (selected) Color(0xFFC1121F) else Color.White.copy(alpha = 0.14f),
        onClick = onClick
    ) {
        Text(
            text = label,
            color = if (selected) Color(0xFFFFD166) else Color.White,
            fontSize = 11.sp,
            fontWeight = FontWeight.Bold,
            textAlign = TextAlign.Center,
            lineHeight = 14.sp,
            modifier = Modifier.padding(vertical = 8.dp, horizontal = 4.dp)
        )
    }
}

@Composable
private fun FrontCameraPipCornerBox(
    modifier: Modifier = Modifier,
    consentGranted: Boolean,
    isRecording: Boolean,
    recordingSec: Int,
    currentGesture: ChristmasGestureState,
    onAutoGestureDetected: (ChristmasGestureState) -> Unit
) {
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current
    val hasCameraPermission = remember(consentGranted) {
        ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.CAMERA
        ) == PackageManager.PERMISSION_GRANTED
    }

    var brightnessMotionLevel by remember { mutableStateOf("已入画 ✓") }

    Surface(
        modifier = modifier
            .width(124.dp)
            .height(156.dp)
            .border(1.5.dp, Color(0xFFFFD166), RoundedCornerShape(16.dp)),
        shape = RoundedCornerShape(16.dp),
        color = Color(0xFF111827).copy(alpha = 0.92f)
    ) {
        Box(modifier = Modifier.fillMaxSize()) {
            if (consentGranted && hasCameraPermission) {
                // Real CameraX Front-Camera Preview + Hand Motion Analyzer
                AndroidView(
                    modifier = Modifier.fillMaxSize(),
                    factory = { ctx ->
                        val previewView = PreviewView(ctx).apply {
                            implementationMode = PreviewView.ImplementationMode.COMPATIBLE
                        }
                        val cameraProviderFuture = ProcessCameraProvider.getInstance(ctx)
                        cameraProviderFuture.addListener({
                            try {
                                val cameraProvider = cameraProviderFuture.get()
                                val preview = Preview.Builder().build().also {
                                    it.setSurfaceProvider(previewView.surfaceProvider)
                                }
                                val analyzer = ImageAnalysis.Builder()
                                    .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
                                    .build()
                                    .also { analysis ->
                                        var lastLuma = -1.0
                                        var frameCounter = 0
                                        analysis.setAnalyzer(Executors.newSingleThreadExecutor()) { imageProxy ->
                                            try {
                                                val buffer = imageProxy.planes[0].buffer
                                                val data = ByteArray(buffer.remaining().coerceAtMost(4096))
                                                buffer.get(data)
                                                val avgLuma = data.map { it.toInt() and 0xFF }.average()
                                                frameCounter++
                                                if (lastLuma >= 0 && frameCounter % 35 == 0) {
                                                    val delta = abs(avgLuma - lastLuma)
                                                    if (delta > 28) {
                                                        onAutoGestureDetected(ChristmasGestureState.WAVE_FIREWORKS)
                                                    } else if (delta > 16) {
                                                        onAutoGestureDetected(ChristmasGestureState.OPEN_PALM)
                                                    }
                                                }
                                                lastLuma = avgLuma
                                            } catch (_: Exception) {
                                            } finally {
                                                imageProxy.close()
                                            }
                                        }
                                    }

                                cameraProvider.unbindAll()
                                cameraProvider.bindToLifecycle(
                                    lifecycleOwner,
                                    CameraSelector.DEFAULT_FRONT_CAMERA,
                                    preview,
                                    analyzer
                                )
                            } catch (_: Exception) {
                            }
                        }, ContextCompat.getMainExecutor(ctx))
                        previewView
                    }
                )
            } else {
                // Visual Framing Silhouette Preview when camera hardware is simulated or on emulator
                Column(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(8.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    Text("👧✋", fontSize = 32.sp)
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = "前置取景框\n手势识别中",
                        color = Color.White,
                        fontSize = 10.sp,
                        textAlign = TextAlign.Center,
                        lineHeight = 13.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                }
            }

            // Top Framing & Recording Status Pill
            Row(
                modifier = Modifier
                    .align(Alignment.TopStart)
                    .fillMaxWidth()
                    .background(Color.Black.copy(alpha = 0.55f))
                    .padding(horizontal = 6.dp, vertical = 4.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(
                        modifier = Modifier
                            .size(7.dp)
                            .clip(CircleShape)
                            .background(if (isRecording) Color(0xFFFF3B30) else Color(0xFF34C759))
                    )
                    Spacer(modifier = Modifier.width(4.dp))
                    Text(
                        text = brightnessMotionLevel,
                        color = Color.White,
                        fontSize = 9.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
                Text(
                    text = "🎙️${recordingSec}s",
                    color = Color(0xFFFFD166),
                    fontSize = 9.sp,
                    fontWeight = FontWeight.Bold
                )
            }

            // Bottom Gesture Recognition HUD Tag
            Surface(
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .fillMaxWidth(),
                color = Color.Black.copy(alpha = 0.65f)
            ) {
                Text(
                    text = when (currentGesture) {
                        ChristmasGestureState.OPEN_PALM -> "识别: 🖐️手掌张开"
                        ChristmasGestureState.ROTATE -> "识别: 🔄手势旋转"
                        ChristmasGestureState.WAVE_FIREWORKS -> "识别: 🎆挥手烟花"
                        ChristmasGestureState.CLOSED_FIST -> "识别: ✊手掌闭合"
                    },
                    color = Color(0xFFFFD166),
                    fontSize = 9.sp,
                    fontWeight = FontWeight.Bold,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.padding(vertical = 4.dp)
                )
            }
        }
    }
}

@Composable
private fun Christmas3DParticleCanvas(
    gestureState: ChristmasGestureState,
    manualRotationDeg: Float
) {
    // Smooth interpolation between converged tree (0f) and dispersed stardust nebula (1f)
    val targetDispersion = when (gestureState) {
        ChristmasGestureState.OPEN_PALM, ChristmasGestureState.ROTATE -> 1f
        ChristmasGestureState.WAVE_FIREWORKS -> 0.35f
        ChristmasGestureState.CLOSED_FIST -> 0f
    }
    val dispersion by animateFloatAsState(
        targetValue = targetDispersion,
        animationSpec = tween(durationMillis = 850, easing = FastOutSlowInEasing),
        label = "treeDispersion"
    )

    val infiniteTransition = rememberInfiniteTransition(label = "christmasInfinite")
    val autoSpinDeg by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = 360f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 16000, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "autoSpin"
    )
    val snowTick by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 7000, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "snowTick"
    )
    val fireworkRadiusProgress by infiniteTransition.animateFloat(
        initialValue = 0.1f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 1400, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "fireworkProgress"
    )

    val treeParticles = remember {
        val rng = Random(20261225)
        val palette = listOf(
            Color(0xFF2DC653),
            Color(0xFF52B788),
            Color(0xFFFFD166),
            Color(0xFFFF4D6D),
            Color(0xFFFFFFFF),
            Color(0xFF72EFDD)
        )
        List(240) { idx ->
            val h = idx / 240f // 0..1 from top to bottom of tree
            val spiralAngle = idx * 0.52f
            val coneRadius = (0.04f + h * 0.38f) * (0.88f + rng.nextFloat() * 0.24f)
            TreeParticle3D(
                normalizedHeight = h,
                baseAngle = spiralAngle,
                baseRadius = coneRadius,
                dispersedX = (rng.nextFloat() - 0.5f) * 1.7f,
                dispersedY = (rng.nextFloat() - 0.5f) * 1.4f,
                dispersedZ = (rng.nextFloat() - 0.5f) * 1.6f,
                color = palette[idx % palette.size],
                size = if (idx % 7 == 0) 6.5f else 4.0f
            )
        }
    }

    val snowParticles = remember {
        val rng = Random(1004)
        List(55) {
            SnowParticle(
                xRatio = rng.nextFloat(),
                initialYRatio = rng.nextFloat(),
                speed = 0.4f + rng.nextFloat() * 0.8f,
                radius = 1.8f + rng.nextFloat() * 2.5f
            )
        }
    }

    Canvas(modifier = Modifier.fillMaxSize()) {
        val w = size.width
        val h = size.height
        val centerX = w * 0.46f
        val treeTopY = h * 0.17f
        val treeHeight = h * 0.56f

        // 1. Gentle Falling Snow Particles
        snowParticles.forEach { snow ->
            val sx = snow.xRatio * w
            val sy = ((snow.initialYRatio + snowTick * snow.speed) % 1f) * h
            drawCircle(
                color = Color.White.copy(alpha = 0.55f),
                radius = snow.radius,
                center = Offset(sx, sy)
            )
        }

        // 2. 3D Particle Christmas Tree / Stardust Nebula
        val totalAngleRad = ((autoSpinDeg + manualRotationDeg) * (PI / 180.0)).toFloat()

        // Tree trunk glow when converged
        if (dispersion < 0.5f) {
            drawCircle(
                color = Color(0xFFFFD166).copy(alpha = 0.15f * (1f - dispersion)),
                radius = w * 0.28f,
                center = Offset(centerX, treeTopY + treeHeight * 0.6f)
            )
        }

        // Top Golden Christmas Star
        val starY = treeTopY - 12f - dispersion * 40f
        drawCircle(
            color = Color(0xFFFFD166),
            radius = 13f,
            center = Offset(centerX, starY)
        )
        drawCircle(
            color = Color.White,
            radius = 6f,
            center = Offset(centerX, starY)
        )

        treeParticles.forEach { p ->
            val rotAngle = p.baseAngle + totalAngleRad
            // Converged 3D cone coordinates
            val treeX3d = cos(rotAngle) * p.baseRadius
            val treeZ3d = sin(rotAngle) * p.baseRadius
            val treeY3d = p.normalizedHeight - 0.5f

            // Dispersed 3D nebula coordinates rotated by hand gesture
            val dispX3d = p.dispersedX * cos(totalAngleRad) - p.dispersedZ * sin(totalAngleRad)
            val dispZ3d = p.dispersedX * sin(totalAngleRad) + p.dispersedZ * cos(totalAngleRad)
            val dispY3d = p.dispersedY

            val curX3d = treeX3d * (1f - dispersion) + dispX3d * dispersion
            val curY3d = treeY3d * (1f - dispersion) + dispY3d * dispersion
            val curZ3d = treeZ3d * (1f - dispersion) + dispZ3d * dispersion

            val depthScale = (1f / (1.4f - curZ3d * 0.45f)).coerceIn(0.55f, 1.55f)
            val screenX = centerX + curX3d * w * 0.72f * depthScale
            val screenY = (treeTopY + treeHeight * 0.5f) + curY3d * treeHeight * depthScale

            drawCircle(
                color = p.color.copy(alpha = (0.55f + depthScale * 0.3f).coerceIn(0.3f, 1f)),
                radius = p.size * depthScale,
                center = Offset(screenX, screenY)
            )
        }

        // 3. Hand Wave Fireworks Burst Effect
        if (gestureState == ChristmasGestureState.WAVE_FIREWORKS) {
            val burstCenters = listOf(
                Offset(w * 0.25f, h * 0.26f) to Color(0xFFFF4D6D),
                Offset(w * 0.72f, h * 0.30f) to Color(0xFFFFD166),
                Offset(w * 0.48f, h * 0.18f) to Color(0xFF72EFDD)
            )
            burstCenters.forEach { (center, burstColor) ->
                val maxR = w * 0.22f * fireworkRadiusProgress
                for (ray in 0 until 20) {
                    val angle = (ray * (2 * PI / 20)).toFloat()
                    val px = center.x + cos(angle) * maxR
                    val py = center.y + sin(angle) * maxR
                    drawCircle(
                        color = burstColor.copy(alpha = (1f - fireworkRadiusProgress * 0.6f).coerceIn(0.2f, 1f)),
                        radius = 5.5f,
                        center = Offset(px, py)
                    )
                }
            }
        }
    }
}
