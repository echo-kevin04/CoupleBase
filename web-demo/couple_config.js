/**
 * CoupleBase Open-Source Config Studio & Live Bilingual Switcher (ZH / EN)
 * Non-intrusive overlay: keeps 100% of the original UI & 3D Christmas Tree untouched!
 */
(function () {
  "use strict";

  var CFG_KEY = "couplebase_user_config_v1";
  var PHOTOS_KEY = "couplebase_custom_xmas_photos_v1";
  var LANG_KEY = "couplebase_ui_lang_v1";

  var DEFAULT_CFG = {
    siteTitle: "CoupleBase · 星屿情侣恋爱基地",
    boyName: "小明",
    girlName: "小雅",
    boyCode: "1234",
    girlCode: "1314",
    anniversaryDate: "2025-05-20",
    nextMeetDt: "2026-12-24T18:00",
    cityAName: "上海",
    cityALat: 31.2304,
    cityALon: 121.4737,
    cityBName: "杭州",
    cityBLat: 30.2741,
    cityBLon: 120.1551,
    schoolName: "星辰大学",
    aiApiKey: "",
    ntfyTopic: ""
  };

  function loadConfig() {
    try {
      var raw = localStorage.getItem(CFG_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        return Object.assign({}, DEFAULT_CFG, parsed);
      }
    } catch (_e) {}
    return Object.assign({}, DEFAULT_CFG);
  }

  function loadPhotos() {
    try {
      var raw = localStorage.getItem(PHOTOS_KEY);
      if (raw) {
        var arr = JSON.parse(raw);
        if (Array.isArray(arr)) return arr;
      }
    } catch (_e) {}
    return [];
  }

  window.__CB_CFG = loadConfig();
  window.__CB_CUSTOM_PHOTOS__ = loadPhotos();

  window.__CB_GET_START_MS__ = function () {
    var d = (window.__CB_CFG && window.__CB_CFG.anniversaryDate) || "2025-05-20";
    var ts = Date.parse(d + "T00:00:00+08:00");
    return isNaN(ts) ? Date.UTC(2025, 4, 19, 16, 0, 0) : ts;
  };

  window.__CB_GET_PHOTO__ = function (index) {
    var list = window.__CB_CUSTOM_PHOTOS__ || [];
    if (list[index]) return list[index];
    return "./assets/christmas_photos/" + String(index + 1).padStart(2, "0") + ".jpg";
  };

  var currentLang = "zh";
  try {
    currentLang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "zh";
  } catch (_e) {}

  // Phrase dictionary for seamless live EN / ZH switching without breaking React bindings
  var EN_DICT = [
    ["CoupleBase · 星屿情侣恋爱基地", "CoupleBase · Love Sanctuary"],
    ["想把所有可爱，都分你一半 · 双密码进入专属空间", "Sharing every cute moment · Enter passcode to unlock"],
    ["输入密码解锁（默认 1314 / 1234）", "Enter passcode (Demo: 1314 / 1234)"],
    ["恋爱基地 · ", "CoupleBase · "],
    ["专属界面", "'s View"],
    ["数字化AI伴侣", "AI Companion"],
    ["的专属宠爱空间 · 智能贴心伴侣已就绪", "'s Sweet Space · Smart Companion Ready"],
    ["欢迎回家，", "Welcome home, "],
    ["你的专属伴侣提醒已就绪", "your daily reminders are ready"],
    ["已根据你的课表、", "Auto-triggered from your schedule, "],
    ["已根据你的博学楼课表、周边实时天气与生理期数据自动触发今日提醒，所有状态都会让", "Auto-synced with schedule, live weather & cycle care. Updates notify "],
    ["第一时间知晓并关心你", "instantly"],
    ["基于你的课表、天气与周期自动触发的今日提醒：", "Today's Smart Reminders:"],
    ["实时智能守护中", "Smart Care Active"],
    ["今天生理期来了", "Period Started Today"],
    ["记录/修改生理期", "Log / Edit Cycle"],
    ["今日打卡 & 传书互动", "Daily Check-in & Love Notes"],
    ["发消息/看叮嘱", "Messages"],
    ["每日签到点亮陪伴，奖励+10狗爪恋爱币", "Daily check-in rewards +10 Paw Coins"],
    ["点亮红心并传书告诉", "Send a heart & tell "],
    ["我想你", " I miss you"],
    ["确认关系", "Together Since"],
    ["已经相恋了", " Together For"],
    ["距离下次与", "Countdown to next meetup with "],
    ["见面", ""],
    ["改时间", "Edit Date"],
    ["刷新AI建议", "Refresh AI Tip"],
    ["实时气象", "Live Weather"],
    ["AI 实时双城天气与护眼舒缓叮嘱：", "AI Dual-City Weather & Care Tip:"],
    ["国内直连实时分析", "Live Analysis"],
    ["圣诞 3D 手势许愿树", "3D Gesture Xmas Tree"],
    ["有人为你准备了一场雪", "Someone prepared a snowfall for you"],
    ["拆开礼物", "Unwrap Gift"],
    ["跳过开场", "Skip Intro"],
    ["换肤/设置", "Theme / Settings"],
    ["开启专属恋爱空间", "Unlock Love Space"],
    ["进入恋爱基地", "Enter CoupleBase"],
    ["解锁进入", "Unlock"],
    ["打开圣诞树", "3D Xmas Tree"],
    ["🎄 圣诞手势树", "🎄 3D Xmas Tree"],
    ["🎄 3D 圣诞树", "🎄 3D Xmas Tree"],
    ["圣诞快乐", "Merry Christmas"],
    ["手势互动", "Hand Gestures"],
    ["手掌张开", "Open Palm"],
    ["手掌闭合", "Closed Fist"],
    ["手势旋转", "Rotate Orbit"],
    ["挥手烟花", "Fireworks"],
    ["日历课表", "Schedule"],
    ["学习灵感", "Study & Ideas"],
    ["想吃&手账", "Food & Notes"],
    ["日常", "Home"],
    ["首页", "Home"],
    ["总览", "Home"],
    ["恋爱总览", "Overview"],
    ["课表", "Schedule"],
    ["超级AI", "Super AI"],
    ["AI管家", "AI Hub"],
    ["智能体", "AI Hub"],
    ["生理期", "Cycle Care"],
    ["健康守护", "Wellness"],
    ["天气", "Weather"],
    ["线条小狗治愈乐园", "Puppy Sanctuary"],
    ["线条小狗", "Puppies"],
    ["小狗乐园", "Puppies"],
    ["解压游乐场", "Mini Arcade"],
    ["小游戏", "Games"],
    ["游乐园", "Arcade"],
    ["自习室", "Study Room"],
    ["百宝箱", "Extras"],
    ["传书信箱", "Love Inbox"],
    ["悄悄话", "Whispers"],
    ["想亲亲", "Miss You"],
    ["今日打卡", "Check-in"],
    ["今日已打卡", "Checked In"],
    ["纪念日", "Milestones"],
    ["已相恋", "Together"],
    ["倒计时", "Countdown"],
    ["下次见面", "Next Meetup"],
    ["私房菜", "100 Dishes"],
    ["想吃菜单", "Food Menu"],
    ["恋爱小金库", "Budget Jar"],
    ["心愿清单", "Wish List"],
    ["时光胶囊", "Time Capsule"],
    ["恋爱兑换券", "Love Coupons"],
    ["番茄钟", "Pomodoro"],
    ["双语闪卡", "Flashcards"],
    ["灵感胶囊", "Idea Notes"],
    ["全知恋爱大管家", "All-in-One Love Steward"],
    ["护眼与作息守护医官", "Wellness & Cycle Guide"],
    ["大学学习助教", "Study Tutor"],
    ["美食与约会策划师", "Date & Food Planner"],
    ["线条小狗陪伴官", "Virtual Puppy Pal"],
    ["双城实时天气", "Dual-City Weather"],
    ["切换视角", "Switch View"],
    ["切换主题", "Theme"],
    ["锁屏", "Lock"],
    ["退出锁屏", "Lock"],
    ["保存", "Save"],
    ["取消", "Cancel"],
    ["删除", "Delete"],
    ["发送", "Send"],
    ["清空", "Clear"],
    ["确定", "Confirm"],
    ["关闭", "Close"]
  ];

  // Track original text per text node so toggling EN -> ZH is 100% lossless
  var origTextMap = new WeakMap();
  var origPlaceholderMap = new WeakMap();

  function applyCustomNamesAndLangToString(rawText) {
    var out = rawText;
    var cfg = window.__CB_CFG || DEFAULT_CFG;

    // 1. Apply user-configured names / cities / school over default placeholders
    if (cfg.boyName && cfg.boyName !== "小明") out = out.split("小明").join(cfg.boyName);
    if (cfg.girlName && cfg.girlName !== "小雅") out = out.split("小雅").join(cfg.girlName);
    if (cfg.cityAName && cfg.cityAName !== "上海") out = out.split("上海").join(cfg.cityAName);
    if (cfg.cityBName && cfg.cityBName !== "杭州") out = out.split("杭州").join(cfg.cityBName);
    if (cfg.schoolName && cfg.schoolName !== "星辰大学") out = out.split("星辰大学").join(cfg.schoolName);

    // 2. If English mode is active, apply phrase translations
    if (currentLang === "en") {
      for (var i = 0; i < EN_DICT.length; i++) {
        if (out.indexOf(EN_DICT[i][0]) !== -1) {
          out = out.split(EN_DICT[i][0]).join(EN_DICT[i][1]);
        }
      }
    }
    return out;
  }

  var isTranslating = false;

  function processDomSubtree(rootNode) {
    if (!rootNode || isTranslating) return;
    isTranslating = true;
    try {
      var walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, null);
      var node;
      while ((node = walker.nextNode())) {
        var parent = node.parentElement;
        if (!parent) continue;
        if (parent.closest("#cb-config-modal") || parent.closest("#cb-floating-tools")) continue;
        var tag = parent.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA") continue;
        var val = node.nodeValue;
        if (!val || !val.trim()) continue;
        if (!origTextMap.has(node)) {
          origTextMap.set(node, val);
        }
        var base = origTextMap.get(node);
        var next = applyCustomNamesAndLangToString(base);
        if (next !== val) {
          node.nodeValue = next;
        }
      }

      if (rootNode.querySelectorAll) {
        var inputs = rootNode.querySelectorAll("input[placeholder], textarea[placeholder]");
        inputs.forEach(function (inp) {
          if (inp.closest("#cb-config-modal")) return;
          var ph = inp.getAttribute("placeholder") || "";
          if (!origPlaceholderMap.has(inp)) origPlaceholderMap.set(inp, ph);
          var basePh = origPlaceholderMap.get(inp);
          var nextPh = applyCustomNamesAndLangToString(basePh);
          if (nextPh !== ph) inp.setAttribute("placeholder", nextPh);
        });
      }
    } catch (_e) {
    } finally {
      isTranslating = false;
    }
  }

  function updateDocumentTitle() {
    var cfg = window.__CB_CFG || DEFAULT_CFG;
    document.title = currentLang === "en"
      ? (cfg.siteTitle.indexOf("CoupleBase") !== -1 ? "CoupleBase · Open-Source Couple Sanctuary" : cfg.siteTitle)
      : cfg.siteTitle;
  }

  function buildKotlinConfig(cfg) {
    return [
      "package com.example.data",
      "",
      "enum class AppLanguage { ZH, EN }",
      "",
      "object CoupleConfig {",
      '    const val APP_NAME_ZH = "' + (cfg.siteTitle || "星屿 · 情侣恋爱基地").replace(/"/g, '\\"') + '"',
      '    const val APP_NAME_EN = "CoupleBase · Love Sanctuary"',
      '    const val PARTNER_A_NAME_ZH = "' + (cfg.boyName || "小明").replace(/"/g, '\\"') + '"',
      '    const val PARTNER_A_NAME_EN = "' + (cfg.boyName || "Alex").replace(/"/g, '\\"') + '"',
      '    const val PARTNER_B_NAME_ZH = "' + (cfg.girlName || "小雅").replace(/"/g, '\\"') + '"',
      '    const val PARTNER_B_NAME_EN = "' + (cfg.girlName || "Maya").replace(/"/g, '\\"') + '"',
      '    val PARTNER_A_PASSCODES = setOf("' + (cfg.boyCode || "1234").replace(/"/g, '\\"') + '")',
      '    val PARTNER_B_PASSCODES = setOf("' + (cfg.girlCode || "1314").replace(/"/g, '\\"') + '", "520")',
      '    const val ANNIVERSARY_START_DATE = "' + (cfg.anniversaryDate || "2025-05-20") + '"',
      '    const val CITY_A_NAME_ZH = "' + (cfg.cityAName || "上海").replace(/"/g, '\\"') + '"',
      "    const val CITY_A_LAT = " + Number(cfg.cityALat || 31.2304),
      "    const val CITY_A_LON = " + Number(cfg.cityALon || 121.4737),
      '    const val CITY_B_NAME_ZH = "' + (cfg.cityBName || "杭州").replace(/"/g, '\\"') + '"',
      "    const val CITY_B_LAT = " + Number(cfg.cityBLat || 30.2741),
      "    const val CITY_B_LON = " + Number(cfg.cityBLon || 120.1551),
      '    const val NTFY_MAIN_TOPIC = "' + (cfg.ntfyTopic || "").replace(/"/g, '\\"') + '"',
      '    const val NTFY_MEDIA_TOPIC = ""',
      '    const val DEFAULT_AI_API_KEY = "' + (cfg.aiApiKey || "").replace(/"/g, '\\"') + '"',
      "}"
    ].join("\n");
  }

  function downloadTextFile(filename, content) {
    var blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      URL.revokeObjectURL(url);
      a.remove();
    }, 300);
  }

  function resizeImageToDataUrl(file, maxDim) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          var scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          var w = Math.max(1, Math.round(img.width * scale));
          var h = Math.max(1, Math.round(img.height * scale));
          var canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          canvas.getContext("2d").drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function openConfigModal() {
    if (document.getElementById("cb-config-modal")) return;
    var cfg = window.__CB_CFG || DEFAULT_CFG;
    var isEn = currentLang === "en";
    var t = function (zh, en) { return isEn ? en : zh; };

    var modal = document.createElement("div");
    modal.id = "cb-config-modal";
    modal.style.cssText =
      "position:fixed;inset:0;z-index:100020;background:rgba(15,23,42,0.58);backdrop-filter:blur(8px);" +
      "display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,sans-serif;";

    var photoCount = (window.__CB_CUSTOM_PHOTOS__ || []).filter(Boolean).length;

    modal.innerHTML =
      '<div style="background:#fff;color:#1e293b;width:100%;max-width:640px;max-height:90vh;overflow-y:auto;' +
      'border-radius:22px;padding:24px;box-shadow:0 24px 60px rgba(15,23,42,0.32);position:relative;">' +
      '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1px solid #f1f5f9;padding-bottom:12px;">' +
      '    <div>' +
      '      <h2 style="margin:0;font-size:19px;font-weight:800;color:#be185d;">⚙️ ' + t("专属恋爱基地 · 自由配置中心", "CoupleBase · Personalization Studio") + '</h2>' +
      '      <p style="margin:4px 0 0;font-size:12px;color:#64748b;">' + t("所有配置仅保存在你自己的浏览器本地，绝不上传任何第三方服务器", "100% local in your browser — zero personal data leaves your device") + '</p>' +
      '    </div>' +
      '    <button id="cb-cfg-close" style="border:none;background:#f1f5f9;color:#334155;width:34px;height:34px;border-radius:50%;cursor:pointer;font-size:16px;font-weight:700;">✕</button>' +
      '  </div>' +
      '  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;font-size:13px;">' +
      '    <label style="grid-column:1/-1;display:flex;flex-direction:column;gap:4px;">' +
      '      <span style="font-weight:700;color:#475569;">' + t("网站标题", "Site Title") + '</span>' +
      '      <input id="cb-f-title" type="text" style="padding:9px 11px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '    </label>' +
      '    <label style="display:flex;flex-direction:column;gap:4px;">' +
      '      <span style="font-weight:700;color:#475569;">👦 ' + t("伴侣 A 昵称（男生）", "Partner A Name") + '</span>' +
      '      <input id="cb-f-boy" type="text" style="padding:9px 11px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '    </label>' +
      '    <label style="display:flex;flex-direction:column;gap:4px;">' +
      '      <span style="font-weight:700;color:#475569;">👧 ' + t("伴侣 B 昵称（女生）", "Partner B Name") + '</span>' +
      '      <input id="cb-f-girl" type="text" style="padding:9px 11px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '    </label>' +
      '    <label style="display:flex;flex-direction:column;gap:4px;">' +
      '      <span style="font-weight:700;color:#475569;">🔑 ' + t("伴侣 A 登录密码", "Partner A Passcode") + '</span>' +
      '      <input id="cb-f-boycode" type="text" style="padding:9px 11px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '    </label>' +
      '    <label style="display:flex;flex-direction:column;gap:4px;">' +
      '      <span style="font-weight:700;color:#475569;">🔑 ' + t("伴侣 B 登录密码", "Partner B Passcode") + '</span>' +
      '      <input id="cb-f-girlcode" type="text" style="padding:9px 11px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '    </label>' +
      '    <label style="display:flex;flex-direction:column;gap:4px;">' +
      '      <span style="font-weight:700;color:#475569;">💕 ' + t("相恋纪念日 (YYYY-MM-DD)", "Anniversary Date") + '</span>' +
      '      <input id="cb-f-anniv" type="date" style="padding:9px 11px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '    </label>' +
      '    <label style="display:flex;flex-direction:column;gap:4px;">' +
      '      <span style="font-weight:700;color:#475569;">🏫 ' + t("学校 / 地点名称", "University / Campus") + '</span>' +
      '      <input id="cb-f-school" type="text" style="padding:9px 11px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '    </label>' +
      '    <label style="display:flex;flex-direction:column;gap:4px;">' +
      '      <span style="font-weight:700;color:#475569;">🌤️ ' + t("城市 A（名称 / 纬度,经度）", "City A (Name & Lat,Lon)") + '</span>' +
      '      <div style="display:flex;gap:6px;">' +
      '        <input id="cb-f-citya" type="text" style="width:40%;padding:8px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '        <input id="cb-f-lata" type="number" step="0.0001" style="width:30%;padding:8px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '        <input id="cb-f-lona" type="number" step="0.0001" style="width:30%;padding:8px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '      </div>' +
      '    </label>' +
      '    <label style="display:flex;flex-direction:column;gap:4px;">' +
      '      <span style="font-weight:700;color:#475569;">🌤️ ' + t("城市 B（名称 / 纬度,经度）", "City B (Name & Lat,Lon)") + '</span>' +
      '      <div style="display:flex;gap:6px;">' +
      '        <input id="cb-f-cityb" type="text" style="width:40%;padding:8px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '        <input id="cb-f-latb" type="number" step="0.0001" style="width:30%;padding:8px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '        <input id="cb-f-lonb" type="number" step="0.0001" style="width:30%;padding:8px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '      </div>' +
      '    </label>' +
      '    <label style="display:flex;flex-direction:column;gap:4px;">' +
      '      <span style="font-weight:700;color:#475569;">🤖 ' + t("AI API Key（选填，留空可用离线回复）", "AI API Key (Optional)") + '</span>' +
      '      <input id="cb-f-aikey" type="password" placeholder="Optional GLM / OpenAI Key" style="padding:9px 11px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '    </label>' +
      '    <label style="display:flex;flex-direction:column;gap:4px;">' +
      '      <span style="font-weight:700;color:#475569;">📡 ' + t("双端云同步频道（选填 ntfy.sh 暗号）", "Cloud Sync Topic (Optional ntfy.sh)") + '</span>' +
      '      <input id="cb-f-ntfy" type="text" placeholder="e.g. my_secret_couple_room_9981" style="padding:9px 11px;border:1px solid #cbd5e1;border-radius:10px;" />' +
      '    </label>' +
      '    <div style="grid-column:1/-1;background:#fff1f2;border:1px dashed #fda4af;border-radius:14px;padding:12px;">' +
      '      <div style="font-weight:700;color:#be123c;margin-bottom:6px;">🎄 ' + t("自定义 3D 圣诞树照片墙（最多选 13 张本地照片，仅存当前设备）", "Custom 3D Christmas Tree Photos (Up to 13 local photos)") + '</div>' +
      '      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
      '        <input id="cb-f-photos" type="file" accept="image/*" multiple style="font-size:12px;" />' +
      '        <span id="cb-photo-status" style="font-size:12px;color:#881337;font-weight:600;">' +
      (photoCount > 0 ? t("已上传 " + photoCount + " 张专属照片", photoCount + " custom photo(s) saved") : t("当前使用内置浪漫星空插画（0 张私人照片）", "Using clean built-in starry art")) +
      '</span>' +
      '        <button id="cb-clear-photos" type="button" style="margin-left:auto;border:1px solid #fda4af;background:#fff;color:#be123c;padding:4px 10px;border-radius:8px;font-size:11px;cursor:pointer;">' + t("恢复默认插画", "Reset Art") + '</button>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:18px;padding-top:14px;border-top:1px solid #f1f5f9;">' +
      '    <button id="cb-btn-save" style="flex:1;min-width:140px;background:linear-gradient(135deg,#ec4899,#f43f5e);color:#fff;border:none;padding:11px 16px;border-radius:12px;font-weight:800;cursor:pointer;">💾 ' + t("保存并立即生效", "Save & Apply") + '</button>' +
      '    <button id="cb-btn-kt" style="background:#f8fafc;color:#334155;border:1px solid #cbd5e1;padding:10px 14px;border-radius:12px;font-weight:700;cursor:pointer;font-size:12px;">📱 ' + t("导出 Android 配置", "Export Android .kt") + '</button>' +
      '    <button id="cb-btn-json" style="background:#f8fafc;color:#334155;border:1px solid #cbd5e1;padding:10px 14px;border-radius:12px;font-weight:700;cursor:pointer;font-size:12px;">📤 ' + t("导出 JSON", "Export JSON") + '</button>' +
      '    <button id="cb-btn-reset" style="background:#fff;color:#64748b;border:1px solid #e2e8f0;padding:10px 12px;border-radius:12px;font-weight:600;cursor:pointer;font-size:12px;">↺ ' + t("重置", "Reset") + '</button>' +
      '  </div>' +
      '</div>';

    document.body.appendChild(modal);

    // Populate fields
    document.getElementById("cb-f-title").value = cfg.siteTitle || "";
    document.getElementById("cb-f-boy").value = cfg.boyName || "";
    document.getElementById("cb-f-girl").value = cfg.girlName || "";
    document.getElementById("cb-f-boycode").value = cfg.boyCode || "1234";
    document.getElementById("cb-f-girlcode").value = cfg.girlCode || "1314";
    document.getElementById("cb-f-anniv").value = cfg.anniversaryDate || "2025-05-20";
    document.getElementById("cb-f-school").value = cfg.schoolName || "";
    document.getElementById("cb-f-citya").value = cfg.cityAName || "";
    document.getElementById("cb-f-lata").value = cfg.cityALat;
    document.getElementById("cb-f-lona").value = cfg.cityALon;
    document.getElementById("cb-f-cityb").value = cfg.cityBName || "";
    document.getElementById("cb-f-latb").value = cfg.cityBLat;
    document.getElementById("cb-f-lonb").value = cfg.cityBLon;
    document.getElementById("cb-f-aikey").value = cfg.aiApiKey || "";
    document.getElementById("cb-f-ntfy").value = cfg.ntfyTopic || "";

    function readFormCfg() {
      return {
        siteTitle: document.getElementById("cb-f-title").value.trim() || DEFAULT_CFG.siteTitle,
        boyName: document.getElementById("cb-f-boy").value.trim() || DEFAULT_CFG.boyName,
        girlName: document.getElementById("cb-f-girl").value.trim() || DEFAULT_CFG.girlName,
        boyCode: document.getElementById("cb-f-boycode").value.trim() || "1234",
        girlCode: document.getElementById("cb-f-girlcode").value.trim() || "1314",
        anniversaryDate: document.getElementById("cb-f-anniv").value || DEFAULT_CFG.anniversaryDate,
        nextMeetDt: cfg.nextMeetDt || DEFAULT_CFG.nextMeetDt,
        schoolName: document.getElementById("cb-f-school").value.trim() || DEFAULT_CFG.schoolName,
        cityAName: document.getElementById("cb-f-citya").value.trim() || DEFAULT_CFG.cityAName,
        cityALat: parseFloat(document.getElementById("cb-f-lata").value) || DEFAULT_CFG.cityALat,
        cityALon: parseFloat(document.getElementById("cb-f-lona").value) || DEFAULT_CFG.cityALon,
        cityBName: document.getElementById("cb-f-cityb").value.trim() || DEFAULT_CFG.cityBName,
        cityBLat: parseFloat(document.getElementById("cb-f-latb").value) || DEFAULT_CFG.cityBLat,
        cityBLon: parseFloat(document.getElementById("cb-f-lonb").value) || DEFAULT_CFG.cityBLon,
        aiApiKey: document.getElementById("cb-f-aikey").value.trim(),
        ntfyTopic: document.getElementById("cb-f-ntfy").value.trim()
      };
    }

    var pendingPhotos = (window.__CB_CUSTOM_PHOTOS__ || []).slice();

    document.getElementById("cb-f-photos").addEventListener("change", function (ev) {
      var files = Array.from(ev.target.files || []).slice(0, 13);
      if (!files.length) return;
      var statusEl = document.getElementById("cb-photo-status");
      statusEl.textContent = t("正在压缩处理照片...", "Processing photos...");
      Promise.all(files.map(function (f) { return resizeImageToDataUrl(f, 512); }))
        .then(function (urls) {
          pendingPhotos = urls;
          statusEl.textContent = t("已就绪 " + urls.length + " 张照片（点击保存生效）", urls.length + " photo(s) ready (click Save)");
        })
        .catch(function () {
          statusEl.textContent = t("部分图片读取失败，请重试", "Some images failed to read");
        });
    });

    document.getElementById("cb-clear-photos").onclick = function () {
      pendingPhotos = [];
      try { localStorage.removeItem(PHOTOS_KEY); } catch (_e) {}
      window.__CB_CUSTOM_PHOTOS__ = [];
      document.getElementById("cb-photo-status").textContent = t("已恢复内置浪漫插画", "Reset to built-in art");
    };

    document.getElementById("cb-cfg-close").onclick = function () { modal.remove(); };
    modal.addEventListener("click", function (e) { if (e.target === modal) modal.remove(); });

    document.getElementById("cb-btn-save").onclick = function () {
      var nextCfg = readFormCfg();
      try {
        localStorage.setItem(CFG_KEY, JSON.stringify(nextCfg));
        if (pendingPhotos.length) {
          localStorage.setItem(PHOTOS_KEY, JSON.stringify(pendingPhotos));
        }
      } catch (_e) {}
      window.__CB_CFG = nextCfg;
      window.__CB_CUSTOM_PHOTOS__ = pendingPhotos;
      modal.remove();
      window.location.reload();
    };

    document.getElementById("cb-btn-kt").onclick = function () {
      downloadTextFile("CoupleConfig.kt", buildKotlinConfig(readFormCfg()));
    };

    document.getElementById("cb-btn-json").onclick = function () {
      downloadTextFile("couplebase-config.json", JSON.stringify(readFormCfg(), null, 2));
    };

    document.getElementById("cb-btn-reset").onclick = function () {
      try {
        localStorage.removeItem(CFG_KEY);
        localStorage.removeItem(PHOTOS_KEY);
      } catch (_e) {}
      window.location.reload();
    };
  }

  function mountFloatingBar() {
    if (document.getElementById("cb-floating-tools")) return;
    var bar = document.createElement("div");
    bar.id = "cb-floating-tools";
    bar.style.cssText =
      "position:fixed;bottom:18px;left:18px;z-index:99995;display:flex;gap:8px;align-items:center;" +
      "font-family:system-ui,-apple-system,sans-serif;";

    var pillStyle =
      "border:1px solid rgba(244,114,182,0.38);background:rgba(255,255,255,0.88);backdrop-filter:blur(10px);" +
      "color:#9d174d;border-radius:999px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;" +
      "box-shadow:0 4px 14px rgba(157,23,77,0.12);transition:transform 0.15s ease;";

    var langBtn = document.createElement("button");
    langBtn.id = "cb-lang-toggle-btn";
    langBtn.type = "button";
    langBtn.style.cssText = pillStyle;
    langBtn.textContent = currentLang === "en" ? "🌐 中文" : "🌐 EN";
    langBtn.onclick = function () {
      currentLang = currentLang === "en" ? "zh" : "en";
      try { localStorage.setItem(LANG_KEY, currentLang); } catch (_e) {}
      langBtn.textContent = currentLang === "en" ? "🌐 中文" : "🌐 EN";
      cfgBtn.textContent = currentLang === "en" ? "⚙️ Config" : "⚙️ 配置";
      updateDocumentTitle();
      processDomSubtree(document.body);
    };

    var cfgBtn = document.createElement("button");
    cfgBtn.id = "cb-open-config-btn";
    cfgBtn.type = "button";
    cfgBtn.style.cssText = pillStyle;
    cfgBtn.textContent = currentLang === "en" ? "⚙️ Config" : "⚙️ 配置";
    cfgBtn.onclick = openConfigModal;

    bar.appendChild(langBtn);
    bar.appendChild(cfgBtn);
    document.body.appendChild(bar);
  }

  document.addEventListener("DOMContentLoaded", function () {
    updateDocumentTitle();
    mountFloatingBar();
    processDomSubtree(document.body);

    var timer = null;
    var observer = new MutationObserver(function () {
      if (isTranslating) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        mountFloatingBar();
        processDomSubtree(document.body);
      }, 60);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  });
})();
