/* DIAMOND MC 资源数据：照着任意一条的格式复制一份改掉即可新增。字段：cat 分类(mods/shaders/packs)，name 中文名，en 英文原名，desc 短描述，long 长描述，tags 标签，versions 版本组，loaders 加载器，downloads 下载量，icon 图标地址(可留空)，url 官方下载页。数据来源 Modrinth 官方 API，2026-12-26。 */
const RESOURCES = [
 {
  "id": "sodium",
  "cat": "mods",
  "name": "Sodium 钠",
  "en": "Sodium",
  "desc": "现代化的渲染优化模组，大幅提升帧数。",
  "long": "重写了游戏的渲染管线，帧数提升明显、卡顿更少，是 Fabric 优化整合包的标配核心。装光影时通常和 Iris 一起用。",
  "tags": [
   "性能",
   "优化",
   "必备"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "neoforge",
   "quilt"
  ],
  "downloads": 269870529,
  "icon": "https://cdn.modrinth.com/data/AANobbMI/295862f4724dc3f78df3447ad6072b2dcd3ef0c9_96.webp",
  "url": "https://modrinth.com/mod/sodium"
 },
 {
  "id": "iris",
  "cat": "mods",
  "name": "Iris 光影加载器",
  "en": "Iris Shaders",
  "desc": "让 Fabric 也能开光影，和 Sodium 完美配合。",
  "long": "为 Fabric / NeoForge 提供光影支持，兼容大多数 OptiFine 格式光影包，同时保留 Sodium 的高帧数。想开光影先装它。",
  "tags": [
   "光影",
   "必备"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "neoforge",
   "quilt"
  ],
  "downloads": 205836938,
  "icon": "https://cdn.modrinth.com/data/YL57xq9U/18d0e7f076d3d6ed5bedd472b853909aac5da202_96.webp",
  "url": "https://modrinth.com/mod/iris"
 },
 {
  "id": "jei",
  "cat": "mods",
  "name": "JEI 物品管理器",
  "en": "Just Enough Items (JEI)",
  "desc": "查配方、看用途，合成不再靠猜。",
  "long": "右侧显示全部物品，点任意物品就能看它的合成配方和用途，玩大型整合包离不开它。",
  "tags": [
   "配方",
   "工具",
   "必备"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "forge",
   "neoforge"
  ],
  "downloads": 90563340,
  "icon": "https://cdn.modrinth.com/data/u6dRKJwZ/4a3f18ac0d096c9f8e9176984c44be4e58f94c89_96.webp",
  "url": "https://modrinth.com/mod/jei"
 },
 {
  "id": "jade",
  "cat": "mods",
  "name": "Jade 物品信息",
  "en": "Jade",
  "desc": "看着方块和生物，顶部就显示它是什么。",
  "long": "准星对准方块、生物或容器，屏幕顶部立刻显示名称、血量、内容物等信息，探索和建造都方便。",
  "tags": [
   "信息",
   "HUD"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "forge",
   "neoforge",
   "quilt"
  ],
  "downloads": 78140491,
  "icon": "https://cdn.modrinth.com/data/nvQzSEkH/b04217bc2b7dc524c4d12f81ff42cc1cefb9b0fc_96.webp",
  "url": "https://modrinth.com/mod/jade"
 },
 {
  "id": "appleskin",
  "cat": "mods",
  "name": "AppleSkin 苹果皮",
  "en": "AppleSkin",
  "desc": "显示饥饿值细节，吃东西心里有数。",
  "long": "在饥饿条上显示饱和度和食物能恢复的数值，拿着食物时还能预览吃完的效果。",
  "tags": [
   "食物",
   "HUD"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "forge",
   "neoforge",
   "quilt"
  ],
  "downloads": 104920408,
  "icon": "https://cdn.modrinth.com/data/EsAfCjCV/icon.png",
  "url": "https://modrinth.com/mod/appleskin"
 },
 {
  "id": "xaeros-minimap",
  "cat": "mods",
  "name": "Xaero's 小地图",
  "en": "Xaero's Minimap",
  "desc": "经典小地图 + 路径点，探图不迷路。",
  "long": "屏幕角落显示周围地形和生物，还能标记路径点并导航，配合大地图版一起用效果更好。",
  "tags": [
   "地图",
   "探索"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "forge",
   "neoforge",
   "quilt"
  ],
  "downloads": 126496143,
  "icon": "https://cdn.modrinth.com/data/1bokaNcj/354080f65407e49f486fcf9c4580e82c45ae63b8_96.webp",
  "url": "https://modrinth.com/mod/xaeros-minimap"
 },
 {
  "id": "lithium",
  "cat": "mods",
  "name": "Lithium 锂",
  "en": "Lithium",
  "desc": "优化游戏逻辑运算，服务器和单机都更流畅。",
  "long": "优化物理、生物 AI、方块刻等游戏逻辑，不改变任何玩法，纯粹让游戏跑得更省资源。",
  "tags": [
   "性能",
   "优化"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "neoforge",
   "quilt"
  ],
  "downloads": 155092629,
  "icon": "https://cdn.modrinth.com/data/gvQqBUqZ/bcc8686c13af0143adf4285d741256af824f70b7_96.webp",
  "url": "https://modrinth.com/mod/lithium"
 },
 {
  "id": "entityculling",
  "cat": "mods",
  "name": "Entity Culling 实体剔除",
  "en": "Entity Culling",
  "desc": "看不见的实体不渲染，帧数再涨一截。",
  "long": "被墙挡住的生物、箱子、告示牌等实体跳过渲染，建筑密集、农场多的地方提升尤其明显。",
  "tags": [
   "性能",
   "优化"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "forge",
   "neoforge",
   "quilt"
  ],
  "downloads": 203714346,
  "icon": "https://cdn.modrinth.com/data/NNAgCjsB/7873452d6cede4daed12da3d7d8c193ab88b4fd6_96.webp",
  "url": "https://modrinth.com/mod/entityculling"
 },
 {
  "id": "create",
  "cat": "mods",
  "name": "Create 机械动力",
  "en": "Create",
  "desc": "齿轮、传送带、水车——把工厂建进 MC。",
  "long": "用旋转动力驱动各种机械：自动农场、流水线、火车、电梯，玩法深度极高，是最受欢迎的科技模组之一。",
  "tags": [
   "科技",
   "机械",
   "大型"
  ],
  "versions": [
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "forge",
   "neoforge"
  ],
  "downloads": 29360839,
  "icon": "https://cdn.modrinth.com/data/LNytGWDc/61d716699bcf1ec42ed4926a9e1c7311be6087e2_96.webp",
  "url": "https://modrinth.com/mod/create"
 },
 {
  "id": "farmers-delight",
  "cat": "mods",
  "name": "Farmer's Delight 农夫乐事",
  "en": "Farmer's Delight",
  "desc": "种地、做饭、开小馆子，田园生活拉满。",
  "long": "新增大量作物、厨具和料理，烹饪系统丰富又治愈，和建筑、生存玩法都很搭。",
  "tags": [
   "农业",
   "食物",
   "生活"
  ],
  "versions": [
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "forge",
   "neoforge"
  ],
  "downloads": 27136201,
  "icon": "https://cdn.modrinth.com/data/R2OftAxM/8e7aa38ab94d94bb0a2894a218b69beb49002b34.png",
  "url": "https://modrinth.com/mod/farmers-delight"
 },
 {
  "id": "terralith",
  "cat": "mods",
  "name": "Terralith 地形扩展",
  "en": "Terralith",
  "desc": "近百种新地形，世界生成焕然一新。",
  "long": "在原版风格内大幅扩展地形与生物群系：峡谷、火山、浮空岛……探索欲直接拉满，数据包形式也能装。",
  "tags": [
   "地形",
   "探索",
   "世界生成"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "datapack",
   "fabric",
   "forge",
   "neoforge",
   "quilt"
  ],
  "downloads": 26100107,
  "icon": "https://cdn.modrinth.com/data/8oi3bsk5/1959d924a1088944bbf07a06ba523726112d7e7a_96.webp",
  "url": "https://modrinth.com/mod/terralith"
 },
 {
  "id": "modmenu",
  "cat": "mods",
  "name": "Mod Menu 模组菜单",
  "en": "Mod Menu",
  "desc": "在游戏里查看和管理已装的模组。",
  "long": "主菜单多一个模组列表入口，能看每个模组的版本并打开它的设置界面，Fabric 玩家必备。",
  "tags": [
   "工具",
   "必备"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "quilt"
  ],
  "downloads": 172410404,
  "icon": "https://cdn.modrinth.com/data/mOgUt4GM/5a20ed1450a0e1e79a1fe04e61bb4e5878bf1d20.png",
  "url": "https://modrinth.com/mod/modmenu"
 },
 {
  "id": "fabric-api",
  "cat": "mods",
  "name": "Fabric API",
  "en": "Fabric API",
  "desc": "绝大多数 Fabric 模组的前置库。",
  "long": "Fabric 生态的核心前置，绝大多数 Fabric 模组都依赖它，装 Fabric 整合包第一步就是它。",
  "tags": [
   "前置",
   "必备"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric"
  ],
  "downloads": 308165442,
  "icon": "https://cdn.modrinth.com/data/P7dR8mSH/icon.png",
  "url": "https://modrinth.com/mod/fabric-api"
 },
 {
  "id": "controlling",
  "cat": "mods",
  "name": "Controlling 按键搜索",
  "en": "Controlling",
  "desc": "按键设置里能搜索，再也不怕冲突。",
  "long": "给按键绑定界面加上搜索框，模组装多了找键位、查冲突都方便很多。",
  "tags": [
   "工具",
   "按键"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "forge",
   "neoforge"
  ],
  "downloads": 45378420,
  "icon": "https://cdn.modrinth.com/data/xv94TkTM/bdb6feb3d04ca37da4ed5aa73fef062a39d8b3e5_96.webp",
  "url": "https://modrinth.com/mod/controlling"
 },
 {
  "id": "mouse-tweaks",
  "cat": "mods",
  "name": "Mouse Tweaks 鼠标优化",
  "en": "Mouse Tweaks",
  "desc": "整理背包快如闪电的小优化。",
  "long": "按住拖动批量移动物品、滚轮快速转移，整理箱子和背包的效率翻倍。",
  "tags": [
   "背包",
   "优化"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "forge",
   "neoforge"
  ],
  "downloads": 68724120,
  "icon": "https://cdn.modrinth.com/data/aC3cM3Vq/6c0eaa4e60a9c87f4766f222ff63286f09da32c0_96.webp",
  "url": "https://modrinth.com/mod/mouse-tweaks"
 },
 {
  "id": "immediatelyfast",
  "cat": "mods",
  "name": "ImmediatelyFast",
  "en": "ImmediatelyFast",
  "desc": "优化文字、界面等即时渲染，帧数更稳。",
  "long": "针对 HUD、文字、地图等即时模式渲染做优化，和 Sodium 搭配是经典优化组合。",
  "tags": [
   "性能",
   "优化"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "forge",
   "neoforge",
   "quilt"
  ],
  "downloads": 147945791,
  "icon": "https://cdn.modrinth.com/data/5ZwdcRci/e57b6b451425692ac17ad322d5e14bea686a383a_96.webp",
  "url": "https://modrinth.com/mod/immediatelyfast"
 },
 {
  "id": "modernfix",
  "cat": "mods",
  "name": "ModernFix",
  "en": "ModernFix",
  "desc": "修 Bug、省内存、加快加载的综合优化。",
  "long": "修复大量原版与模组问题，减少内存占用、加快启动和进世界速度，大型整合包常用。",
  "tags": [
   "性能",
   "修复"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "forge",
   "neoforge"
  ],
  "downloads": 88577561,
  "icon": "https://cdn.modrinth.com/data/nmDcB62a/2af94de5e08ae54567ee86b968fc7ce076d9fee5_96.webp",
  "url": "https://modrinth.com/mod/modernfix"
 },
 {
  "id": "waystones",
  "cat": "mods",
  "name": "Waystones 传送石碑",
  "en": "Waystones",
  "desc": "建传送点，点一下就回家。",
  "long": "在世界各地放置传送石碑，之后就能在石碑之间快速旅行，探索再远也不怕回不来。",
  "tags": [
   "传送",
   "探索"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "fabric",
   "forge",
   "neoforge"
  ],
  "downloads": 29804996,
  "icon": "https://cdn.modrinth.com/data/LOpKHB2A/d56c030a875582aff5bab477ddcfec317a1610f0_96.webp",
  "url": "https://modrinth.com/mod/waystones"
 },
 {
  "id": "complementary-reimagined",
  "cat": "shaders",
  "name": "Complementary Reimagined",
  "en": "Complementary Shaders - Reimagined",
  "desc": "保留原版味道的光影，干净耐看。",
  "long": "在原版画风基础上加柔和光影、水面反射和天空效果，不夸张、不刺眼，配置要求也友好。需要 Iris 或 OptiFine。",
  "tags": [
   "光影",
   "原版风"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "iris",
   "optifine"
  ],
  "downloads": 77298409,
  "icon": "https://cdn.modrinth.com/data/HVnmMxH1/79cb7c8123bbc54945305b2ebad6b8881efdf5f8_96.webp",
  "url": "https://modrinth.com/shader/complementary-reimagined"
 },
 {
  "id": "complementary-unbound",
  "cat": "shaders",
  "name": "Complementary Unbound",
  "en": "Complementary Shaders - Unbound",
  "desc": "Complementary 的高配版，画面拉满。",
  "long": "更真实的光照、云层、水体和体积光，适合高配电脑截图拍大片。需要 Iris 或 OptiFine。",
  "tags": [
   "光影",
   "高配"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "iris",
   "optifine"
  ],
  "downloads": 50640731,
  "icon": "https://cdn.modrinth.com/data/R6NEzAwj/c85ce4049aac76360d2cd24fd9a7003de01ef312_96.webp",
  "url": "https://modrinth.com/shader/complementary-unbound"
 },
 {
  "id": "bsl-shaders",
  "cat": "shaders",
  "name": "BSL Shaders",
  "en": "BSL Shaders",
  "desc": "暖色调电影感光影，老牌人气王。",
  "long": "标志性的暖阳、柔和阴影和漂亮的水面，画面氛围感强，自定义选项也很丰富。需要 Iris 或 OptiFine。",
  "tags": [
   "光影",
   "电影感"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "iris",
   "optifine"
  ],
  "downloads": 33825018,
  "icon": "https://cdn.modrinth.com/data/Q1vvjJYV/2a611a3cb434fb52fb81fa5dace13c5d8b67e55d_96.webp",
  "url": "https://modrinth.com/shader/bsl-shaders"
 },
 {
  "id": "sildurs-vibrant-shaders",
  "cat": "shaders",
  "name": "Sildur's Vibrant",
  "en": "Sildur's Vibrant Shaders",
  "desc": "色彩鲜艳、档位齐全，从低配到高配都有。",
  "long": "提供从 Lite 到 Extreme 多个档位，低配电脑也能开，色彩明快讨喜。需要 Iris 或 OptiFine。",
  "tags": [
   "光影",
   "低配友好"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "iris",
   "optifine"
  ],
  "downloads": 963281,
  "icon": "https://cdn.modrinth.com/data/z8EjLYqN/ced1ec11046d063d8ff681769061db8f5a29134f_96.webp",
  "url": "https://modrinth.com/shader/sildurs-vibrant-shaders"
 },
 {
  "id": "makeup-ultra-fast-shaders",
  "cat": "shaders",
  "name": "MakeUp Ultra Fast",
  "en": "MakeUp - Ultra Fast",
  "desc": "为低配和核显优化的极速光影。",
  "long": "主打流畅：帧数损失小，依然有阴影、水面和天空效果，笔记本和核显用户的福音。需要 Iris 或 OptiFine。",
  "tags": [
   "光影",
   "极速",
   "低配"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "iris",
   "optifine"
  ],
  "downloads": 15394321,
  "icon": "https://cdn.modrinth.com/data/izsIPI7a/a08432baa86b8ffd58c08f4b3a001ef976ff764d_96.webp",
  "url": "https://modrinth.com/shader/makeup-ultra-fast-shaders"
 },
 {
  "id": "photon-shader",
  "cat": "shaders",
  "name": "Photon Shaders",
  "en": "Photon Shaders",
  "desc": "新晋人气光影，光影质感出色。",
  "long": "光照和大气效果做得很细腻，画面通透自然，近年口碑上升很快。需要 Iris 或 OptiFine。",
  "tags": [
   "光影",
   "新锐"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [
   "iris",
   "optifine"
  ],
  "downloads": 30781403,
  "icon": "https://cdn.modrinth.com/data/lLqFfGNs/39cb5f12e7dcc68d6cb666f225fcb2b801dd70fb_96.webp",
  "url": "https://modrinth.com/shader/photon-shader"
 },
 {
  "id": "faithful-32x",
  "cat": "packs",
  "name": "Faithful 32x",
  "en": "Faithful 32x",
  "desc": "原版风格的 32x 高清材质，经典之选。",
  "long": "把原版 16x 贴图重绘成更细腻的 32x，风格不变、细节翻倍，几乎人人都能接受。",
  "tags": [
   "材质",
   "原版风",
   "32x"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [],
  "downloads": 5647403,
  "icon": "https://cdn.modrinth.com/data/w0TnApzs/e8403d1fb2f55321ae74402c1e8c90a3a5670856.png",
  "url": "https://modrinth.com/resourcepack/faithful-32x"
 },
 {
  "id": "fresh-animations",
  "cat": "packs",
  "name": "Fresh Animations",
  "en": "Fresh Animations",
  "desc": "让生物动起来，表情动作全都有。",
  "long": "给村民、僵尸、动物等生物加上生动的表情和动作动画，世界一下子活了。建议配合实体模型类模组获得完整效果。",
  "tags": [
   "动画",
   "生物"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [],
  "downloads": 55285214,
  "icon": "https://cdn.modrinth.com/data/50dA9Sha/3132c10e9e3c73fde9799720fd3da5561071708c_96.webp",
  "url": "https://modrinth.com/resourcepack/fresh-animations"
 },
 {
  "id": "bare-bones",
  "cat": "packs",
  "name": "Bare Bones",
  "en": "Bare Bones",
  "desc": "预告片同款的简洁平滑画风。",
  "long": "模仿官方预告片的干净色块风格，没有噪点纹理，画面清爽高级，截图特别好看。",
  "tags": [
   "材质",
   "简洁"
  ],
  "versions": [
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [],
  "downloads": 8345574,
  "icon": "https://cdn.modrinth.com/data/rox3U8B6/b502bd8b2a6048f635230da8e8a66eeb4383874b_96.webp",
  "url": "https://modrinth.com/resourcepack/bare-bones"
 },
 {
  "id": "default-dark-mode",
  "cat": "packs",
  "name": "Default Dark Mode",
  "en": "Default Dark Mode",
  "desc": "原版界面深色模式，夜里不刺眼。",
  "long": "把背包、箱子等界面换成深色，风格和原版一致，长时间游玩眼睛更舒服。",
  "tags": [
   "界面",
   "深色"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [],
  "downloads": 8979784,
  "icon": "https://cdn.modrinth.com/data/6SLU7tS5/f90001e4ebed860e7ae913f34c85d745f516a89b.png",
  "url": "https://modrinth.com/resourcepack/default-dark-mode"
 },
 {
  "id": "xalis-enhanced-vanilla",
  "cat": "packs",
  "name": "xali's Enhanced Vanilla",
  "en": "xali's Enhanced Vanilla",
  "desc": "在原版基础上精修细节的材质包。",
  "long": "优化方块纹理的细节和衔接，让原版画面更精致统一，又不改变整体风格。",
  "tags": [
   "材质",
   "原版风"
  ],
  "versions": [
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [],
  "downloads": 2009443,
  "icon": "https://cdn.modrinth.com/data/Srw5RQ6k/icon.png",
  "url": "https://modrinth.com/resourcepack/xalis-enhanced-vanilla"
 },
 {
  "id": "better-leaves",
  "cat": "packs",
  "name": "Better Leaves 更好的树叶",
  "en": "Motschen's Better Leaves",
  "desc": "树叶变得蓬松立体，森林颜值大涨。",
  "long": "给树叶加上外扩的立体层，树冠看起来更茂密自然，配合光影效果更佳。",
  "tags": [
   "树叶",
   "自然"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [],
  "downloads": 22961634,
  "icon": "https://cdn.modrinth.com/data/uvpymuxq/fe1a61998ae57dc6ad1a4bb028334c3c3925d22f_96.webp",
  "url": "https://modrinth.com/resourcepack/better-leaves"
 },
 {
  "id": "round-trees",
  "cat": "packs",
  "name": "Round Trees 圆润的树",
  "en": "Round Trees",
  "desc": "把方方正正的树变成圆润造型。",
  "long": "树干和树冠的模型被改得圆润柔和，整个世界多了一点童话感。",
  "tags": [
   "树木",
   "模型"
  ],
  "versions": [
   "26.x",
   "1.21.x",
   "1.20.1",
   "1.19.2",
   "1.18.2"
  ],
  "loaders": [],
  "downloads": 4405063,
  "icon": "https://cdn.modrinth.com/data/XlqZTP4W/d2024fd3fadaefc23503c947b5735995d87f0fa0_96.webp",
  "url": "https://modrinth.com/resourcepack/round-trees"
 }
];
