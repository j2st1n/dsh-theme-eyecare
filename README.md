# dsh-theme-eyecare

DeepSeek Harness (DSH) Web GUI 护眼主题与色彩调色板插件。

与 DSH 原生“浅色/深色/跟随系统”明暗模式正交叠加，无缝嵌入在【设置 $\to$ 通用】页面中，提供**柔和豆沙绿**、**暖阳羊皮纸**、**远峰蓝灰**等多套自适应护眼色调。

![DSH 护眼主题设置预览](./docs/images/settings-preview.png)

## 🎨 护眼调色板对照

| 护眼色调 | 浅色模式（Light）视觉 | 深色模式（Dark）视觉 | 适用场景 |
| :--- | :--- | :--- | :--- |
| 🌟 **默认原色** | 经典纯白 + DeepSeek 蓝 | 沉浸纯黑 + 蓝调高亮 | 原版官方默认风格 |
| 🍃 **柔和豆沙绿** | **清爽豆沙浅绿** (`#eaf3ec`)<br>墨绿文字 (`#1b3323`) | **暗夜沉稳墨绿** (`#131c16`)<br>柔绿灰白字 (`#d6e8dc`) | 日间长时间阅读与编码，舒缓眼肌 |
| 📜 **暖阳羊皮纸** | **温和米黄纸张** (`#f6f1e5`)<br>暖棕褐字 (`#2e261d`) | **温暖深褐暗黑** (`#1c1815`)<br>暖米白字 (`#e6ded5`) | 防蓝光抗疲劳，弱光/暖光环境阅读 |
| 🌊 **远峰蓝灰** | **极简柔和淡蓝灰** (`#edf3f8`)<br>深青墨字 (`#192736`) | **极简深青冷灰** (`#111822`)<br>冰蓝亮白字 (`#dbe6f2`) | 极简冷淡高级感，低眩光 |

## 核心特性

1. **双维度独立叠加（明暗 + 色调自适应）**：浅色模式下压暗强光、深色模式下调柔对比度。
2. **深度视觉一体化**：覆盖对话气泡（`--dsw-specific-bubble`）、输入框（`--dsw-specific-input-major`）、行内代码块 `code` 等元素。
3. **原生级设置交互**：注册到【设置 $\to$ 通用】中紧随【外观】后，提供直观双色分半预览球与卡片。
4. **零外部依赖**：纯原生 JS，即装即用。

## 安装与使用

### 方式一：官方 npm 安装（推荐）

```sh
dsh plugin --profile web add dsh-theme-eyecare
```

### 方式二：GitHub 仓库直接安装

```sh
dsh plugin --profile web add github:j2st1n/dsh-theme-eyecare
```

安装后刷新或重启 DSH Web 实例，打开【设置 $\to$ 通用】即可在【护眼色调】中选择。

### 卸载

```sh
dsh plugin --profile web remove dsh-theme-eyecare
```

## License

[MIT](./LICENSE)
