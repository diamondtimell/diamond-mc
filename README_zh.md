# DIAMOND MC · 我的世界 Java 资源库

一个高颜值、动画丝滑的 Minecraft Java 版资源站：精选模组 / 光影 / 材质包，
按游戏版本和加载器筛选，点卡片丝滑展开详情，下载直达官方页面。
还带三个小游戏：挖矿点击、合成记忆翻牌、打方块躲苦力怕。

- 浅色（默认，彩色极光）/ 深色（深蓝紫）双主题，右上角开关切换，会记住你的选择
- 纯静态网站：`index.html` + `style.css` + `script.js` + `data.js` + 三张方块纹理图（grass_top/grass_side/dirt.png，程序生成的像素纹理），无框架、无构建
- 免费托管在 GitHub Pages，不用买服务器，别人访问也不花钱

## 文件说明

| 文件 | 作用 |
|---|---|
| `index.html` | 页面结构（标题、教程、问答等文字在这里改） |
| `style.css` | 全部样式与动画、浅色/深色主题 |
| `script.js` | 筛选、搜索、卡片展开动画、主题切换、小游戏 |
| `data.js` | **资源数据**（31 个资源，加/改资源改这个文件） |
| `preview.png` | 网站预览图 |

## 部署到 GitHub Pages（免费）

1. 注册 / 登录 [GitHub](https://github.com)，新建一个仓库（Repository），
   名字随便起，比如 `diamond-mc`，选 Public。
2. 把本文件夹里的 `index.html`、`style.css`、`script.js`、`data.js`、`grass_top.png`、`grass_side.png`、`dirt.png`
   上传到仓库根目录（仓库页面点 `Add file → Upload files`，拖进去提交；
   也可以直接上传 `diamond-website.zip` 解压后的文件。注意 `index.html`
   必须在仓库最外层，不要套一层文件夹）。
3. 打开仓库的 `Settings → Pages`，Source 选 `Deploy from a branch`，
   Branch 选 `main` 和 `/ (root)`，保存。
4. 等一两分钟，页面上会出现网址，形如
   `https://你的用户名.github.io/diamond-mc/`，这就是你的网站了，
   分享给朋友即可。之后改文件重新上传，网站会自动更新。

## 怎么加 / 改资源

打开 `data.js`，照着任意一条的格式复制一份，改掉字段即可，保存后重新上传：

- `cat`：分类，`mods` 模组 / `shaders` 光影 / `packs` 材质包
- `name`：中文名；`en`：英文原名
- `desc`：卡片上的短描述；`long`：点开后的长描述
- `tags`：标签数组；`versions`：支持的版本组（如 `"1.21.x"`、`"1.20.1"`）
- `loaders`：加载器（`fabric` / `forge` / `neoforge` / `iris` / `optifine`）
- `downloads`：下载量数字；`icon`：图标图片地址（可留空，会显示像素占位图）
- `url`：**官方下载页地址**（请填作者在 Modrinth / CurseForge 的官方页面）

## 关于下载链接（重要）

本站**不存放、不重新分发**任何模组/光影/材质包文件。每个资源的下载按钮
都跳转到作者在 [Modrinth](https://modrinth.com) 的官方页面，由用户在官方
页面按自己的游戏版本和加载器下载。这样既尊重作者版权，也保证下到的是最新版，
还不用担心 GitHub Pages 的容量限制。资源名称、版本、加载器、下载量和图标
来自 Modrinth 官方 API（2026-12-26 抓取），图标为 Modrinth CDN 直链，
加载失败时会自动显示占位图。中文介绍为本站原创撰写。

本站为粉丝自制资源整理站，与 Minecraft / Mojang / Microsoft 无关。
