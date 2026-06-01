# Split Link Navigator

[English](#english) · [中文](#中文)

A **Zotero 8** plugin for academic PDF reading. When you use Zotero’s native **vertical split view**, clicks on internal links (lemmas, theorems, figures, etc.) in the **main pane** navigate the **secondary pane** instead—so your reading position in the main text stays put.

---

## 中文

### 简介

读论文时，Zotero 的 **View → Split Vertically** 可以把 PDF 分成左右两屏。默认情况下，点击正文里的「Lemma 7」等链接会在**当前屏**跳转，正文位置就丢了。

**Split Link Navigator** 让你指定一侧为**主屏**、另一侧为**副屏**：在主屏点内部链接时，**只有副屏**跳到目标位置，主屏保持不动。适合「左屏读正文、右屏看附录/证明」的场景。

### 功能

| 功能 | 说明 |
|------|------|
| 垂直分屏 | 仅在使用 Zotero 原生 **Split Vertically** 时生效 |
| 主/副屏 | 右键菜单 **设为主屏** / **取消主屏** |
| 链接转发 | 主屏上的 PDF 内部链接（引理、定理、图表、页内锚点）在副屏打开 |
| 多语言 | 右键菜单支持中文 / 英文（随 Zotero 界面语言） |

### 环境要求

- **Zotero 8.0+**（macOS / Windows / Linux）

### 安装

#### 从 Release 安装（推荐）

1. 打开 [Releases](https://github.com/yangheihei2/zotero-split-link-navigator/releases) 页面
2. 下载最新的 `split-link-navigator.xpi`
3. Zotero → **工具** → **插件** → 齿轮 → **Install Add-on From File…**
4. 选择下载的 `.xpi` 文件
5. **重启 Zotero**

#### 自行打包

```bash
git clone https://github.com/yangheihei2/zotero-split-link-navigator.git
cd zotero-split-link-navigator
npm run build
# 输出: build/split-link-navigator.xpi
```

#### 开发模式（源码加载）

1. 在 Zotero 配置目录的 `extensions/` 下新建文件  
   `split-link-navigator@zotero-link.dev`
2. 文件内容为 `addon` 目录的**绝对路径**，例如：

   ```
   /path/to/zotero-split-link-navigator/addon
   ```

3. 重启 Zotero

macOS 配置目录示例：`~/Library/Application Support/Zotero/Profiles/<profile>/extensions/`

### 使用步骤

1. 打开一篇 PDF
2. **View → Split Vertically**（垂直分屏）
3. 左屏翻到正文，右屏翻到附录或证明部分
4. 在**主屏**（例如左屏）空白处 **右键 → 设为主屏**
5. 在主屏点击蓝色内部链接（如 Lemma 7）→ 副屏跳转到对应位置，主屏不移动

### 当前版本范围

**支持：**

- 垂直分屏（Split Vertically）
- PDF 内部链接跳转

**暂不支持：**

- 水平分屏
- 目录 / 缩略图 / 批注面板的跳转
- 外部 URL 链接

### 项目结构

```
zotero-split-link-navigator/
├── addon/
│   ├── bootstrap.js
│   ├── manifest.json
│   ├── content/split-link-navigator.js   # 核心逻辑
│   └── locale/                           # 界面文案
├── scripts/build.sh
└── README.md
```

### 开发

```bash
npm run build
```

修改 `addon/content/split-link-navigator.js` 后，开发模式下重启 Zotero 进行测试。

### 许可证

[MIT](LICENSE)

---

## English

### Overview

Zotero’s built-in **Split Vertically** shows two panes of the same PDF. By default, clicking an in-document link (e.g. “Lemma 7”) navigates the pane you clicked in, which disrupts your place in the main text.

**Split Link Navigator** lets you mark one pane as **main** and the other as **secondary**. Internal link clicks in the main pane open in the secondary pane only; the main pane does not move. Ideal for reading the body on the left and proofs/appendix on the right.

### Features

| Feature | Description |
|---------|-------------|
| Vertical split only | Works with Zotero’s native **Split Vertically** |
| Main pane | Context menu: **Set as Main Pane** / **Clear Main Pane** |
| Link redirect | Internal PDF links navigate the secondary pane |
| i18n | Menu labels follow Zotero locale (EN / ZH) |

### Requirements

- **Zotero 8.0+** (macOS, Windows, or Linux)

### Installation

#### From Releases (recommended)

1. Open [Releases](https://github.com/yangheihei2/zotero-split-link-navigator/releases)
2. Download the latest `split-link-navigator.xpi`
3. Zotero → **Tools** → **Add-ons** → gear → **Install Add-on From File…**
4. Select the `.xpi` file
5. **Restart Zotero**

#### Build from source

```bash
git clone https://github.com/yangheihei2/zotero-split-link-navigator.git
cd zotero-split-link-navigator
npm run build
# Output: build/split-link-navigator.xpi
```

### Usage

1. Open a PDF
2. **View → Split Vertically**
3. Position the left pane on the main text and the right pane on appendix/proofs
4. **Right-click** in the main pane → **Set as Main Pane**
5. Click an internal link in the main pane → the secondary pane jumps to the target; the main pane stays put

### Scope (v1)

**Supported:** vertical split, in-PDF internal links  

**Not yet:** horizontal split, outline/thumbnail/annotation navigation, external URLs

### License

[MIT](LICENSE)

---

## 致谢 / Acknowledgments

Built for researchers who read proofs and appendices side-by-side with the main text. Feedback and PRs are welcome.
