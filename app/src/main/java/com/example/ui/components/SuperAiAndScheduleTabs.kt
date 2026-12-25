package com.example.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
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
import com.example.data.*
import com.example.utils.TimeAndCycleUtils
import com.example.viewmodel.LoveBaseViewModel

@Composable
fun SuperAiTab(
    viewModel: LoveBaseViewModel
) {
    val selectedAgentId by viewModel.selectedAgentId.collectAsState()
    val chatHistory by viewModel.aiChatHistory.collectAsState()
    val isThinking by viewModel.isAiThinking.collectAsState()
    var inputPrompt by remember { mutableStateOf("") }

    val currentAgent = remember(selectedAgentId) {
        AI_AGENTS.find { it.id == selectedAgentId } ?: AI_AGENTS.first()
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 12.dp, vertical = 8.dp)
    ) {
        // 1. 5 AI Persona Selector Row
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            AI_AGENTS.forEach { agent ->
                val isSelected = agent.id == selectedAgentId
                Surface(
                    shape = RoundedCornerShape(16.dp),
                    color = if (isSelected) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.surface,
                    shadowElevation = if (isSelected) 4.dp else 1.dp,
                    modifier = Modifier
                        .clickable { viewModel.selectAiAgent(agent.id) }
                        .testTag("ai_agent_chip_${agent.id}")
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(agent.icon, fontSize = 20.sp)
                        Spacer(modifier = Modifier.width(6.dp))
                        Column {
                            Text(
                                text = agent.name,
                                fontSize = 12.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = if (isSelected) Color.White else MaterialTheme.colorScheme.onSurface
                            )
                            Text(
                                text = agent.badge,
                                fontSize = 9.sp,
                                color = if (isSelected) Color.White.copy(alpha = 0.85f) else MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(8.dp))

        // 2. Active Persona Info & Quick Prompt Pills
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
        ) {
            Column(modifier = Modifier.padding(12.dp)) {
                Text(
                    text = "${currentAgent.icon} ${currentAgent.name} · 智谱 GLM-4 实时连线已就绪",
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 13.sp,
                    color = MaterialTheme.colorScheme.primary
                )
                Text(
                    text = currentAgent.roleDesc,
                    fontSize = 11.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Spacer(modifier = Modifier.height(8.dp))
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    currentAgent.quickPrompts.forEach { qp ->
                        FilledTonalButton(
                            onClick = { viewModel.sendAiPrompt(qp.prompt) },
                            contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                            shape = RoundedCornerShape(10.dp)
                        ) {
                            Text(qp.label, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(8.dp))

        // 3. Chat Messages List
        LazyColumn(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth(),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            items(chatHistory, key = { it.id }) { msg ->
                val isUser = msg.sender == "user"
                val msgAgent = AI_AGENTS.find { it.id == msg.agentId } ?: currentAgent
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = if (isUser) Arrangement.End else Arrangement.Start
                ) {
                    Surface(
                        shape = RoundedCornerShape(
                            topStart = 16.dp,
                            topEnd = 16.dp,
                            bottomStart = if (isUser) 16.dp else 4.dp,
                            bottomEnd = if (isUser) 4.dp else 16.dp
                        ),
                        color = if (isUser) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.surface,
                        shadowElevation = 2.dp,
                        modifier = Modifier.widthIn(max = 310.dp)
                    ) {
                        Column(modifier = Modifier.padding(12.dp)) {
                            Text(
                                text = if (isUser) "我 · ${msg.time}" else "${msgAgent.icon} ${msgAgent.name} · ${msg.time}",
                                fontSize = 10.sp,
                                fontWeight = FontWeight.Bold,
                                color = if (isUser) Color.White.copy(alpha = 0.85f) else MaterialTheme.colorScheme.primary
                            )
                            Spacer(modifier = Modifier.height(4.dp))
                            Text(
                                text = msg.text,
                                fontSize = 13.sp,
                                lineHeight = 19.sp,
                                color = if (isUser) Color.White else MaterialTheme.colorScheme.onSurface
                            )
                        }
                    }
                }
            }

            if (isThinking) {
                item {
                    Surface(
                        shape = RoundedCornerShape(14.dp),
                        color = MaterialTheme.colorScheme.surfaceVariant
                    ) {
                        Text(
                            text = "✨ ${currentAgent.name}正在结合课表、天气与生理期档案思考中...",
                            fontSize = 12.sp,
                            modifier = Modifier.padding(12.dp)
                        )
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(8.dp))

        // 4. Input Bar
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            OutlinedTextField(
                value = inputPrompt,
                onValueChange = { inputPrompt = it },
                placeholder = { Text("向${currentAgent.name}提问 (护眼放松/专业核心课/约会/哄小雅)...", fontSize = 12.sp) },
                singleLine = true,
                modifier = Modifier
                    .weight(1f)
                    .testTag("ai_chat_input"),
                shape = RoundedCornerShape(16.dp)
            )
            Button(
                onClick = {
                    if (inputPrompt.isNotBlank()) {
                        viewModel.sendAiPrompt(inputPrompt)
                        inputPrompt = ""
                    }
                },
                enabled = !isThinking,
                modifier = Modifier
                    .height(52.dp)
                    .testTag("ai_chat_send_button"),
                shape = RoundedCornerShape(16.dp)
            ) {
                Text("发送", fontWeight = FontWeight.Bold)
            }
        }
    }
}

@Composable
fun ScheduleAndCalendarTab(
    viewModel: LoveBaseViewModel
) {
    val currentSemester by viewModel.currentSemesterKey.collectAsState()
    val viewingWeek by viewModel.viewingWeekNumber.collectAsState()
    val selectedDow by viewModel.selectedDayOfWeek.collectAsState()
    val allSchedules by viewModel.allSemestersSchedule.collectAsState()
    val calendarTodos by viewModel.calendarTodos.collectAsState()

    var editingPeriodKey by remember { mutableStateOf<String?>(null) }
    var newTodoInput by remember { mutableStateOf("") }

    val semesterSchedule = allSchedules[currentSemester] ?: DEFAULT_SEMESTER_3_1
    val dayCourses = semesterSchedule[selectedDow] ?: emptyMap()
    val dayNames = listOf("周日", "周一", "周二", "周三", "周四", "周五", "周六")

    // Course Slot Custom Week Editor Dialog
    editingPeriodKey?.let { periodKey ->
        val existingSlot = dayCourses[periodKey]
        CourseSlotEditorDialog(
            dayName = dayNames[selectedDow],
            periodKey = periodKey,
            initialSlot = existingSlot,
            onDismiss = { editingPeriodKey = null },
            onSave = { updatedSlot ->
                viewModel.saveOrUpdateCourseSlot(selectedDow, periodKey, updatedSlot)
                editingPeriodKey = null
            }
        )
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 12.dp),
        contentPadding = PaddingValues(vertical = 10.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // 1. Semester & 1-20 Academic Week Switcher Card
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = "🏫 星辰大学 · 博学楼专业核心课课表",
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 15.sp,
                        color = MaterialTheme.colorScheme.primary
                    )
                    Spacer(modifier = Modifier.height(8.dp))

                    val semesters = listOf(
                        "3-1" to "大三上(3-1)",
                        "3-2" to "大三下(3-2)",
                        "4-1" to "大四上(4-1)",
                        "4-2" to "大四下(4-2)"
                    )
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        semesters.forEach { (key, label) ->
                            FilterChip(
                                selected = currentSemester == key,
                                onClick = { viewModel.selectSemester(key) },
                                label = { Text(label, fontSize = 11.sp) }
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(6.dp))

                    // Week 1..20 horizontal selector
                    Text(
                        text = "当前查看：第 $viewingWeek 教学周（支持起止周、单双周及1-20周任意自定义勾选）",
                        fontSize = 11.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Spacer(modifier = Modifier.height(6.dp))
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .horizontalScroll(rememberScrollState()),
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        (1..20).forEach { wk ->
                            val isSelected = wk == viewingWeek
                            Surface(
                                shape = CircleShape,
                                color = if (isSelected) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.surfaceVariant,
                                modifier = Modifier
                                    .size(34.dp)
                                    .clickable { viewModel.setViewingWeek(wk) }
                            ) {
                                Box(contentAlignment = Alignment.Center) {
                                    Text(
                                        text = "${wk}周",
                                        fontSize = 10.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = if (isSelected) Color.White else MaterialTheme.colorScheme.onSurface
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }

        // 2. Day of Week Selector & 5-Period Schedule Table
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        dayNames.forEachIndexed { idx, name ->
                            val isSel = idx == selectedDow
                            Surface(
                                shape = RoundedCornerShape(10.dp),
                                color = if (isSel) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.surfaceVariant,
                                modifier = Modifier
                                    .clickable { viewModel.setSelectedDayOfWeek(idx) }
                                    .padding(2.dp)
                            ) {
                                Text(
                                    text = name,
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = if (isSel) Color.White else MaterialTheme.colorScheme.onSurface,
                                    modifier = Modifier.padding(horizontal = 8.dp, vertical = 6.dp)
                                )
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    PERIOD_TIME_SLOTS.forEach { slot ->
                        val course = dayCourses[slot.period]
                        val isActiveThisWeek = course != null &&
                            TimeAndCycleUtils.isCourseActiveInWeek(course, viewingWeek)

                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = if (isActiveThisWeek) {
                                MaterialTheme.colorScheme.primaryContainer
                            } else {
                                MaterialTheme.colorScheme.surfaceVariant
                            },
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 4.dp)
                                .clickable { editingPeriodKey = slot.period }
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
                                        text = "第 ${slot.period} 大节 · ${slot.time}",
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = MaterialTheme.colorScheme.primary
                                    )
                                    if (course != null && course.name.isNotBlank()) {
                                        Text(
                                            text = "${course.name} (${course.room})",
                                            fontWeight = FontWeight.ExtraBold,
                                            fontSize = 14.sp
                                        )
                                        Text(
                                            text = "上课周次：${TimeAndCycleUtils.formatCourseWeeksLabel(course)} · " +
                                                if (isActiveThisWeek) "✅ 本周有课" else "⏸️ 本周无课",
                                            fontSize = 11.sp,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant
                                        )
                                    } else {
                                        Text(
                                            text = "✨ 空闲自习 / 休息时段 (点击可添加或自定义周次)",
                                            fontSize = 12.sp,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant
                                        )
                                    }
                                }
                                Text(
                                    text = "编辑周次",
                                    fontSize = 11.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = MaterialTheme.colorScheme.primary
                                )
                            }
                        }
                    }
                }
            }
        }

        // 3. Today's Schedule Memo & Built-in Festivals
        item {
            val todayYMD = TimeAndCycleUtils.formatDateToYMD()
            val todayList = calendarTodos[todayYMD] ?: emptyList()

            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = "📌 今日日程备忘 & 恋爱纪念日历 ($todayYMD)",
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 15.sp,
                        color = MaterialTheme.colorScheme.primary
                    )
                    Spacer(modifier = Modifier.height(8.dp))

                    todayList.forEach { todo ->
                        Text("• $todo", fontSize = 13.sp, modifier = Modifier.padding(vertical = 2.dp))
                    }

                    Spacer(modifier = Modifier.height(8.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        OutlinedTextField(
                            value = newTodoInput,
                            onValueChange = { newTodoInput = it },
                            placeholder = { Text("添加今日备忘或提醒...") },
                            singleLine = true,
                            modifier = Modifier.weight(1f)
                        )
                        Button(
                            onClick = {
                                if (newTodoInput.isNotBlank()) {
                                    viewModel.addCalendarTodo(todayYMD, newTodoInput)
                                    newTodoInput = ""
                                }
                            }
                        ) {
                            Text("添加")
                        }
                    }

                    Spacer(modifier = Modifier.height(10.dp))
                    Text("🎉 重点节日与纪念日速览：", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                    BUILTIN_FESTIVALS.entries.take(8).forEach { (mmdd, label) ->
                        Text("• $mmdd : $label", fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            }
        }
    }
}

@Composable
private fun CourseSlotEditorDialog(
    dayName: String,
    periodKey: String,
    initialSlot: CourseSlot?,
    onDismiss: () -> Unit,
    onSave: (CourseSlot?) -> Unit
) {
    var name by remember { mutableStateOf(initialSlot?.name ?: "") }
    var room by remember { mutableStateOf(initialSlot?.room ?: "A-206") }
    var startWeek by remember { mutableStateOf((initialSlot?.startWeek ?: 1).toString()) }
    var endWeek by remember { mutableStateOf((initialSlot?.endWeek ?: 16).toString()) }
    var weekType by remember { mutableStateOf(initialSlot?.weekType ?: "all") }
    var customWeeks by remember {
        mutableStateOf(
            initialSlot?.customWeeks?.toSet() ?: (1..16).toSet()
        )
    }

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("📚 编辑 $dayName 第 $periodKey 大节课程与周次", fontWeight = FontWeight.Bold) },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                OutlinedTextField(
                    value = name,
                    onValueChange = { name = it },
                    label = { Text("课程名称 (留空可清除该节课程)") },
                    singleLine = true
                )
                OutlinedTextField(
                    value = room,
                    onValueChange = { room = it },
                    label = { Text("教室 (如 A-206)") },
                    singleLine = true
                )

                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedTextField(
                        value = startWeek,
                        onValueChange = { startWeek = it },
                        label = { Text("起始周") },
                        singleLine = true,
                        modifier = Modifier.weight(1f)
                    )
                    OutlinedTextField(
                        value = endWeek,
                        onValueChange = { endWeek = it },
                        label = { Text("结束周") },
                        singleLine = true,
                        modifier = Modifier.weight(1f)
                    )
                }

                Text("周次模式：", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    listOf(
                        "all" to "连续周",
                        "odd" to "单周",
                        "even" to "双周",
                        "custom" to "自定义周"
                    ).forEach { (key, label) ->
                        FilterChip(
                            selected = weekType == key,
                            onClick = { weekType = key },
                            label = { Text(label, fontSize = 11.sp) }
                        )
                    }
                }

                if (weekType == "custom") {
                    Text("点击自由勾选上课周次 (1-20周)：", fontSize = 11.sp)
                    Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        for (row in 0 until 4) {
                            Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                                for (col in 1..5) {
                                    val wk = row * 5 + col
                                    val checked = customWeeks.contains(wk)
                                    Surface(
                                        shape = RoundedCornerShape(6.dp),
                                        color = if (checked) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.surfaceVariant,
                                        modifier = Modifier
                                            .clickable {
                                                customWeeks = if (checked) customWeeks - wk else customWeeks + wk
                                            }
                                            .padding(2.dp)
                                    ) {
                                        Text(
                                            text = "${wk}周",
                                            fontSize = 10.sp,
                                            color = if (checked) Color.White else MaterialTheme.colorScheme.onSurface,
                                            modifier = Modifier.padding(horizontal = 6.dp, vertical = 4.dp)
                                        )
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        confirmButton = {
            Button(
                onClick = {
                    if (name.isBlank()) {
                        onSave(null)
                    } else {
                        onSave(
                            CourseSlot(
                                name = name.trim(),
                                room = room.trim().ifBlank { "博学楼" },
                                startWeek = (startWeek.toIntOrNull() ?: 1).coerceIn(1, 20),
                                endWeek = (endWeek.toIntOrNull() ?: 16).coerceIn(1, 20),
                                weekType = weekType,
                                customWeeks = customWeeks.sorted()
                            )
                        )
                    }
                }
            ) {
                Text("保存课程")
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) { Text("取消") }
        }
    )
}
