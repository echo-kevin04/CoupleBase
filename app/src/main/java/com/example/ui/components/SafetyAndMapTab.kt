package com.example.ui.components

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.pm.PackageManager
import android.location.LocationManager
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.core.*
import androidx.compose.foundation.Canvas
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
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import com.example.utils.TimeAndCycleUtils
import com.example.viewmodel.LoveBaseViewModel

@SuppressLint("MissingPermission")
@Composable
fun SafetyAndMapTab(
    viewModel: LoveBaseViewModel
) {
    val context = LocalContext.current
    val periodAnalysis by viewModel.periodAnalysis.collectAsState()
    val waterCups by viewModel.waterCupsToday.collectAsState()
    val migraineText by viewModel.migrainePrescriptionText.collectAsState()
    val girlLoc by viewModel.girlGpsLocation.collectAsState()
    val boyLoc by viewModel.boyGpsLocation.collectAsState()

    val distanceKm = remember(girlLoc, boyLoc) {
        TimeAndCycleUtils.calcGeoDistanceKm(
            girlLoc.lat,
            girlLoc.lng,
            boyLoc.lat,
            boyLoc.lng
        )
    }

    val locationPermissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestMultiplePermissions()
    ) { perms ->
        val granted = perms[Manifest.permission.ACCESS_FINE_LOCATION] == true ||
            perms[Manifest.permission.ACCESS_COARSE_LOCATION] == true
        if (granted) {
            fetchHardwareLocationAndUpdate(context, viewModel)
        } else {
            viewModel.updateRoleGpsCoordinate(31.2308, 121.4740, 12)
        }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 12.dp),
        contentPadding = PaddingValues(vertical = 10.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // 1. Migraine SOS Emergency Station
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
                        Column {
                            Text(
                                text = "🚨 小雅护眼与作息守护 SOS 急救守护站",
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 15.sp,
                                color = MaterialTheme.colorScheme.primary
                            )
                            Text(
                                text = "一键触发穴位舒缓处方，并实时发送SOS提醒给小明",
                                fontSize = 11.sp,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    val symptoms = listOf(
                        "冷风吹头" to "🧣 冷风吹头疼",
                        "熬夜复习" to "🌙 熬夜用脑疼",
                        "生理期联动" to "🩸 经期联动疼",
                        "剧烈搏动" to "💆‍♀️ 太阳穴剧痛"
                    )
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        symptoms.forEach { (key, label) ->
                            FilledTonalButton(
                                onClick = { viewModel.triggerMigraineSos(key) },
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("migraine_sos_btn_$key"),
                                contentPadding = PaddingValues(horizontal = 6.dp, vertical = 8.dp),
                                shape = RoundedCornerShape(12.dp)
                            ) {
                                Text(label, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    Surface(
                        shape = RoundedCornerShape(14.dp),
                        color = MaterialTheme.colorScheme.primaryContainer,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text(
                            text = migraineText,
                            fontSize = 12.sp,
                            lineHeight = 18.sp,
                            color = MaterialTheme.colorScheme.onPrimaryContainer,
                            modifier = Modifier.padding(12.dp)
                        )
                    }
                }
            }
        }

        // 2. Menstrual Cycle Prediction & Care Card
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
                                text = "🌸 小雅生理期智能预测与贴心守护",
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 15.sp,
                                color = MaterialTheme.colorScheme.primary
                            )
                            Text(
                                text = "平均周期 ${periodAnalysis.avgCycle} 天 · 经期约 ${periodAnalysis.avgDuration} 天",
                                fontSize = 11.sp,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            Button(
                                onClick = { viewModel.logPeriodStartedToday() },
                                modifier = Modifier.testTag("period_today_came_button"),
                                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 6.dp),
                                shape = RoundedCornerShape(12.dp)
                            ) {
                                Text("🩸 今天来了", fontSize = 11.sp, fontWeight = FontWeight.Bold)
                            }
                            OutlinedButton(
                                onClick = { viewModel.setShowPeriodModal(true) },
                                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 6.dp),
                                shape = RoundedCornerShape(12.dp)
                            ) {
                                Text("历史校准", fontSize = 11.sp)
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    Surface(
                        shape = RoundedCornerShape(14.dp),
                        color = MaterialTheme.colorScheme.surfaceVariant,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(12.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text(
                                    text = periodAnalysis.phaseTitle,
                                    fontWeight = FontWeight.ExtraBold,
                                    fontSize = 14.sp,
                                    color = MaterialTheme.colorScheme.primary
                                )
                                Text(
                                    text = periodAnalysis.phaseBadge,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 12.sp
                                )
                            }
                            Spacer(modifier = Modifier.height(4.dp))
                            Text(
                                text = "最近一次：${periodAnalysis.lastStartYMD} ~ ${periodAnalysis.lastEndYMD} · 下次预测：${periodAnalysis.nextStartYMD}",
                                fontSize = 11.sp,
                                fontWeight = FontWeight.SemiBold
                            )
                            Spacer(modifier = Modifier.height(4.dp))
                            Text(
                                text = periodAnalysis.phaseCareTip,
                                fontSize = 12.sp,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    Text("📅 未来3个周期智能推演：", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                    Spacer(modifier = Modifier.height(6.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        periodAnalysis.futurePredictions.forEach { pred ->
                            Surface(
                                shape = RoundedCornerShape(12.dp),
                                color = MaterialTheme.colorScheme.surfaceVariant,
                                modifier = Modifier.weight(1f)
                            ) {
                                Column(
                                    modifier = Modifier.padding(8.dp),
                                    horizontalAlignment = Alignment.CenterHorizontally
                                ) {
                                    Text("第${pred.cycleIndex}周期", fontSize = 10.sp, color = MaterialTheme.colorScheme.primary, fontWeight = FontWeight.Bold)
                                    Text(pred.startCN, fontSize = 12.sp, fontWeight = FontWeight.ExtraBold)
                                    Text("至 ${pred.endCN}", fontSize = 10.sp)
                                }
                            }
                        }
                    }
                }
            }
        }

        // 3. 8-Cup Warm Water Daily Tracker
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
                        Column {
                            Text(
                                text = "🥤 每日8杯温水打卡 (已喝 $waterCups / 8 杯)",
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 15.sp,
                                color = MaterialTheme.colorScheme.primary
                            )
                            Text(
                                text = "充足水分可降低40%疲劳头胀发作率，喝满8杯奖励小狗币",
                                fontSize = 11.sp,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            Button(
                                onClick = { viewModel.addWaterCup() },
                                modifier = Modifier.testTag("drink_water_button")
                            ) {
                                Text("喝一杯 +1")
                            }
                            TextButton(onClick = { viewModel.resetWaterCups() }) {
                                Text("重置", fontSize = 11.sp)
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        (1..8).forEach { cupIdx ->
                            val filled = cupIdx <= waterCups
                            Surface(
                                shape = CircleShape,
                                color = if (filled) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.surfaceVariant,
                                modifier = Modifier
                                    .size(36.dp)
                                    .clickable { viewModel.addWaterCup() }
                            ) {
                                Box(contentAlignment = Alignment.Center) {
                                    Text(
                                        text = if (filled) "🥤" else "$cupIdx",
                                        fontSize = 14.sp,
                                        color = if (filled) Color.White else MaterialTheme.colorScheme.onSurfaceVariant
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }

        // 4. AutoNavi (Gaode GCJ-02) Real-Time Dual-Role GPS Map Radar
        item {
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .testTag("gaode_gps_radar_card"),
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
                                text = "🗺️ 高德 GCJ-02 双人实时位置守护雷达",
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 15.sp,
                                color = MaterialTheme.colorScheme.primary
                            )
                            Text(
                                text = "双城实时直线距离：$distanceKm km · 心意距离：0.0 km",
                                fontSize = 12.sp,
                                fontWeight = FontWeight.Bold
                            )
                        }
                        FilledTonalButton(
                            onClick = {
                                val hasPerm = ContextCompat.checkSelfPermission(
                                    context,
                                    Manifest.permission.ACCESS_FINE_LOCATION
                                ) == PackageManager.PERMISSION_GRANTED ||
                                    ContextCompat.checkSelfPermission(
                                        context,
                                        Manifest.permission.ACCESS_COARSE_LOCATION
                                    ) == PackageManager.PERMISSION_GRANTED
                                if (hasPerm) {
                                    fetchHardwareLocationAndUpdate(context, viewModel)
                                } else {
                                    try {
                                        locationPermissionLauncher.launch(
                                            arrayOf(
                                                Manifest.permission.ACCESS_FINE_LOCATION,
                                                Manifest.permission.ACCESS_COARSE_LOCATION
                                            )
                                        )
                                    } catch (_: Exception) {
                                        viewModel.updateRoleGpsCoordinate(31.2308, 121.4740, 10)
                                    }
                                }
                            },
                            modifier = Modifier.testTag("refresh_gps_location_button")
                        ) {
                            Text("📍 刷新我的定位", fontSize = 11.sp, fontWeight = FontWeight.Bold)
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    // Interactive Radar Map Canvas
                    DualRoleGpsRadarCanvas(distanceKm = distanceKm)

                    Spacer(modifier = Modifier.height(10.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = MaterialTheme.colorScheme.surfaceVariant,
                            modifier = Modifier.weight(1f)
                        ) {
                            Column(modifier = Modifier.padding(10.dp)) {
                                Text("👧 小雅 · 上海校园博学楼", fontWeight = FontWeight.Bold, fontSize = 12.sp)
                                Text(
                                    text = "GCJ-02: ${String.format("%.4f", girlLoc.lat)}, ${String.format("%.4f", girlLoc.lng)}",
                                    fontSize = 10.sp
                                )
                                Text(girlLoc.updatedAt, fontSize = 10.sp, color = MaterialTheme.colorScheme.primary)
                            }
                        }

                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = MaterialTheme.colorScheme.surfaceVariant,
                            modifier = Modifier.weight(1f)
                        ) {
                            Column(modifier = Modifier.padding(10.dp)) {
                                Text("👦 小明 · 杭州西湖守护端", fontWeight = FontWeight.Bold, fontSize = 12.sp)
                                Text(
                                    text = "GCJ-02: ${String.format("%.4f", boyLoc.lat)}, ${String.format("%.4f", boyLoc.lng)}",
                                    fontSize = 10.sp
                                )
                                Text(boyLoc.updatedAt, fontSize = 10.sp, color = MaterialTheme.colorScheme.primary)
                            }
                        }
                    }
                }
            }
        }
    }
}

@SuppressLint("MissingPermission")
private fun fetchHardwareLocationAndUpdate(
    context: Context,
    viewModel: LoveBaseViewModel
) {
    try {
        val lm = context.getSystemService(Context.LOCATION_SERVICE) as? LocationManager
        val loc = lm?.getLastKnownLocation(LocationManager.GPS_PROVIDER)
            ?: lm?.getLastKnownLocation(LocationManager.NETWORK_PROVIDER)
        if (loc != null) {
            viewModel.updateRoleGpsCoordinate(loc.latitude, loc.longitude, loc.accuracy.toInt())
        } else {
            viewModel.updateRoleGpsCoordinate(31.2304, 121.4737, 10)
        }
    } catch (_: Exception) {
        viewModel.updateRoleGpsCoordinate(31.2304, 121.4737, 10)
    }
}

@Composable
private fun DualRoleGpsRadarCanvas(distanceKm: Double) {
    val infiniteTransition = rememberInfiniteTransition(label = "gpsRadarPulse")
    val pulseRadius by infiniteTransition.animateFloat(
        initialValue = 0.15f,
        targetValue = 0.95f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 2400, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "pulse"
    )

    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(175.dp)
            .background(
                Brush.horizontalGradient(
                    colors = listOf(Color(0xFF0F172A), Color(0xFF1E293B))
                ),
                shape = RoundedCornerShape(16.dp)
            )
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height
            val center = Offset(w / 2f, h / 2f)

            // Radar concentric rings
            listOf(0.25f, 0.5f, 0.75f).forEach { rRatio ->
                drawCircle(
                    color = Color(0xFF38BDF8).copy(alpha = 0.2f),
                    radius = (h * 0.48f) * rRatio,
                    center = center,
                    style = Stroke(width = 2f)
                )
            }

            // Animated pulse ring
            drawCircle(
                color = Color(0xFFFF4D79).copy(alpha = (1f - pulseRadius) * 0.55f),
                radius = (h * 0.48f) * pulseRadius,
                center = center,
                style = Stroke(width = 3f)
            )

            val boyPos = Offset(w * 0.24f, h * 0.62f)
            val girlPos = Offset(w * 0.76f, h * 0.36f)

            // Connecting heart-link line between both cities
            drawLine(
                color = Color(0xFFFFD166),
                start = boyPos,
                end = girlPos,
                strokeWidth = 4f,
                pathEffect = PathEffect.dashPathEffect(floatArrayOf(12f, 8f), 0f)
            )

            drawCircle(color = Color(0xFF38BDF8), radius = 14f, center = boyPos)
            drawCircle(color = Color(0xFFFF4D79), radius = 14f, center = girlPos)
        }

        Text(
            text = "👦 杭州 · 小明",
            color = Color.White,
            fontSize = 11.sp,
            fontWeight = FontWeight.Bold,
            modifier = Modifier
                .align(Alignment.BottomStart)
                .padding(start = 24.dp, bottom = 18.dp)
        )

        Text(
            text = "👧 星辰大学博学楼 · 小雅",
            color = Color.White,
            fontSize = 11.sp,
            fontWeight = FontWeight.Bold,
            modifier = Modifier
                .align(Alignment.TopEnd)
                .padding(end = 20.dp, top = 16.dp)
        )

        Surface(
            shape = RoundedCornerShape(50),
            color = Color.Black.copy(alpha = 0.6f),
            modifier = Modifier.align(Alignment.Center)
        ) {
            Text(
                text = "💞 双城连线 $distanceKm km",
                color = Color(0xFFFFD166),
                fontSize = 11.sp,
                fontWeight = FontWeight.ExtraBold,
                modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
            )
        }
    }
}
