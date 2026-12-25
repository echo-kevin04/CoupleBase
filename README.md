<div align="center">

# CoupleBase · 星屿情侣恋爱基地 (Open-Source Edition)

**开源双语情侣专属空间（Android Kotlin + Jetpack Compose + 双语互动网页 Demo & 配置生成器）**  
*9 大核心互动模块 · 99 项情侣实用小功能 · 3D 手势粒子圣诞树 · 电子小狗双犬家园 · 5 人格 AI 恋爱管家 · 双城天气与大学课表 · 经期本地关怀 · 中文/English 一键切换*

[![Live Demo](https://img.shields.io/badge/🚀%20Live%20Demo-双语在线体验与配置生成器-EC4899?style=for-the-badge)](https://echo-kevin04.github.io/CoupleBase/)

[![Android Kotlin](https://img.shields.io/badge/Android-Kotlin%20%2B%20Jetpack%20Compose-7F52FF?logo=kotlin&logoColor=white)](https://developer.android.com/jetpack/compose)
[![Bilingual](https://img.shields.io/badge/Language-中文%20%2F%20English%20Toggle-10B981)](#-快速定制配置3-分钟改成你们专属-app)
[![Privacy First](https://img.shields.io/badge/Privacy-100%25%20Local%20%26%20Self--Hosted-0EA5E9)](#-隐私与安全说明)
[![License: MIT](https://img.shields.io/badge/License-MIT-F59E0B.svg)](LICENSE)

[简体中文](README.md) · [English](README_EN.md)

<br/>

| 中文首页体验（樱粉皮肤） | English 3D Particle Tree（圣诞皮肤） |
| :---: | :---: |
| ![CoupleBase 中文首页演示](docs/screenshots/demo_zh.png) | ![CoupleBase English 3D Tree Demo](docs/screenshots/demo_en.png) |

</div>

---

## 一、项目简介

市面上的商业情侣软件不仅广告多、会员贵，还会把双方的私密日记、定位和生理期数据上传到第三方商业服务器。

**CoupleBase（星屿情侣恋爱基地）** 是一款完全开源、隐私可控、支持 **简体中文 / English 一键切换** 的情侣专属私人空间模板：
- **Android 原生客户端**：基于 Kotlin + Jetpack Compose 构建，包含 **9 大主功能区 + 99 项浪漫实用细节**，支持 4 套主题皮肤（浪漫樱粉 / 晴空冰蓝 / 落日暖金 / 圣诞飘雪）；
- **在线双语体验 + 零代码配置生成器**：打开 [GitHub Pages 在线体验版](https://echo-kevin04.github.io/CoupleBase/)（演示密码：`1314` 或 `1234`），直接体验粒子圣诞树与小狗互动，还能在线填表 **30 秒生成你们专属的 `CoupleConfig.kt`**！

---

## 二、核心功能全景（9 大主模块）

| 模块 | 核心亮点 |
| :--- | :--- |
| **🏡 首页与纪念日** | 实时跳动相恋天数/小时/秒计时器、下次见面倒计时、双城实时天气关怀（Open-Meteo 免费接口）、每日打卡、想亲亲计数器与自定义本地推送提醒 |
| **🎄 3D 圣诞手势粒子树** | 粒子圣诞树 + 飘雪特效 + 4 种手势交互（闭合聚树 / 张开星尘告白 / 360°旋转星轨 / 挥手爱心烟花）+ 挂饰许愿墙 |
| **🤖 5 人格 AI 恋爱管家** | 内置「全知大管家 / 健康守护医官 / 大学学习助教 / 美食约会策划师 / 线条小狗陪伴官」5 种角色，支持自定义接入 OpenAI/智谱兼容 API，离线也自带智能本地回复 |
| **📅 大学课表与日程** | 支持 4 学期、20 教学周、单双周与自定义周次排课，自动显示当前/下一节课与教室 |
| **🛡️ 守护定位与经期关怀** | 100% 本地生理期周期推算、未来 3 周期预测、经前 5 天温柔提醒、每日 8 杯水打卡与双城地图距离展示 |
| **🐾 线条小狗双犬家园** | 共同云养「马尔济斯小白」与「金毛大暖男」，投喂、摸头、换装、赚金币与双人互动日志 |
| **🎮 情侣双人游乐园** | 内置 4 款离线小游戏（接爱心、2048、记忆翻牌、打地鼠）与最高分排行 |
| **🎓 学习与灵感手账** | 25 分钟番茄钟 + 专业课程知识点卡 + 双语术语背诵 + 奇思妙想灵感板 |
| **💝 甜蜜互动百宝箱** | 100 道私房菜随机抽签、悄悄话传书信箱、恋爱兑换券、时光胶囊、恋爱小金库、心情星罐、电影清单与旅行清单 |

---

## 三、快速定制配置（3 分钟改成你们专属 App！）

本开源版已将所有个人信息抽离至单一配置文件 `app/src/main/java/com/example/data/CoupleConfig.kt`：

### 方式一：零代码可视化配置（推荐新手）
1. 打开在线配置生成器：https://echo-kevin04.github.io/CoupleBase/ （演示密码 `1314`）
2. 切到 **「⚙️ 一键定制配置生成器」**，填入你们的昵称、密码、纪念日与双城名称，点击下载 **`CoupleConfig.kt`**；
3. 将下载的文件覆盖到 `app/src/main/java/com/example/data/CoupleConfig.kt`；
4. 用 **Android Studio** 打开本项目目录，点击 `Build → Build APK(s)` 即可打包出属于你们俩的专属安装包！

### 方式二：手动修改 `CoupleConfig.kt`
直接编辑 `CoupleConfig.kt` 中的：
- `PARTNER_A_NAME_ZH` / `PARTNER_B_NAME_ZH`（双方昵称）
- `PARTNER_A_PASSCODES` / `PARTNER_B_PASSCODES`（锁屏密码）
- `ANNIVERSARY_YMD`（相恋纪念日）
- `CITY_A_LAT/LON` & `CITY_B_LAT/LON`（双城天气坐标）
- `NTFY_MAIN_TOPIC`（可选：自定义一个随机私密字符串即可免费开启双端云同步；留空则 100% 纯本地运行）
- `DEFAULT_AI_API_KEY`（可选：填入你自己的大模型 API Key；留空则使用内置智能离线回复）

---

## 四、隐私与安全说明

- 本开源仓库**不包含任何真实个人隐私数据、照片、密钥或云端频道**，所有内置名称、课表、生理期和坐标均为公开演示数据；
- 默认配置下云同步频道与 API Key 均为空，所有日记、密码、周期数据 **100% 存储在用户自己的手机本地**。

---

## 五、支持作者 / 定制打包服务 ☕

如果你喜欢这个项目，欢迎给仓库点一个免费的 **⭐ Star**！  
如果你是非技术同学、不想自己折腾 Android Studio 环境，也可以在 Issues 中留言交流定制需求，或通过赞助支持学生开发者继续维护更新（支持自定义专属 APK 打包、专属照片墙与主题定制）。

## License

MIT License — 详见 [LICENSE](LICENSE)。
