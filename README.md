# 银河系 3D · Milky Way Atlas

> 把一座可自由探索的三维银河系，装进 DeepSeek Harness。

**GitHub 仓库**：<https://github.com/lkjhgfx/dsh-milky-way> ｜ **v1.0.0 插件发布包**：<https://github.com/lkjhgfx/dsh-milky-way/releases/tag/v1.0.0>

一个 **DeepSeek Harness 插件 + 独立离线 Web 应用**：从银河系旋臂一路看进人马座 A* 的引力透镜，从地球的行政区图集走进近地轨道，看 9 艘真实 TLE/SGP4 航天器实时绕地飞行。

![银河系 3D 主界面](docs/screenshot-galaxy.jpg)

## 它能干什么

### 🌌 一座可以走进去的三维银河系

- 基于 NASA/Spitzer 银河系俯视图（PIA10748）的现代观测布局：**四条主旋臂**（盾牌-半人马臂、矩尺臂、人马臂、英仙臂）、中心棒、核球、外臂、猎户支臂。
- 上万颗恒星的几何粒子、球状星团、电离氢区（H II）、暗尘埃带、旋臂星云，全部是 **WebGL 着色器 + 几何体**，不是一张贴图。
- **8 层图层可单独开关/调透明度**：核球、中心棒、旋臂恒星形成区、电离氢气体、星际尘埃、盘间恒星、银晕/球状星团、标记与交互。
- 可见光 / 红外 / X 射线波段切换、俯视/倾斜/猎户臂视角、银经刻度环、区域标注。
- 鼠标拖拽旋转、滚轮缩放、点击天体看科普卡、双击星云进入立体 3D 视图、点击"太阳系"标注进入行星历表。
- 银河系整体按真实天体尺度比例（约 10.6 万光年直径），银心位置标出 2.6 万光年外的太阳与猎户臂。

![银河系图层与交互](docs/screenshot-galaxy.jpg)

### 🕳 人马座 A*：重力透镜黑洞

- 双击银心或打开黑洞视图，进入 **Gargantua 风格的实时引力透镜**：吸积盘被弯折成上下两道弧，光子环、事件视界暗影、多普勒增亮。
- 所有颜色来自黑体辐射温度（外缘约 3800 K，内缘约 16000 K），不是随意涂色。
- 打开黑洞焦点视图时，银河系的悬浮标注会自动隐藏，画面保持干净。

![黑洞焦点视图](docs/screenshot-blackhole.jpg)

### 🌍 地球：从行政区到旅行足迹

- **真实 1:10m 国界/省界**，可放大到国家、省级、地级市与县级行政区；中国数据精确到 2841 个县级区、363 个地级区、34 个省级区。
- **3D 行政区图集**：点击国家/省份/城市，板块以真实区划边界拉伸成 3D，并随真实平均海拔烘焙地形色彩；支持"平视"切换平铺地图。
- **旅行足迹**：点击任意地区"标记已去过"，点亮整个行政区并保存到本地。
- **地区百科卡**：每张卡片集中展示精选景点、特色建筑、风土活动、实时海拔、离线实景照片；未收录地区明确提示并给出搜索入口。
- 中国省级/世界代表性地区带内嵌照片（105 个地区、210 张离线实景图，均已压缩进单文件）。

![地球行政区 3D 图集](docs/screenshot-earth-atlas.jpg)

### 🪐 太阳系实时观测舱

- 行星轨道使用 **astronomy-engine** 实时计算，不是静态动画；时间可暂停、回到此刻、在时间轴上前后拖动。
- 8 大行星 + 冥王星的轨道、真实相对大小、轴倾角、云层、光环、土卫六等。
- 点击任意行星打开资料卡，可"聚焦"、"进入轨道"或切换自然真彩/观测模式。

### 🛰 9 艘近地航天器的真实飞行

- 国际空间站、天宫空间站、东方红一号、开云一号、星链-34909、星网低轨卫星、试验-27F、天通一号 3、爱因斯坦探针。
- **TLE + SGP4 实时星历**：轨道高度、速度、经纬度全部实时计算，不是写死的假数据。
- **真实飞行（默认）** vs **可视化飞行（×360 演示）** 一键切换，速度/高度实时显示。
- 点击航天器进入**写实 3D 特写**：区分舱段、桁架、太阳翼、天线、喷口、隔热膜、对接机构；可拖拽旋转、滚轮缩放；地球近地视角可切换到**第一视角**。
- 每艘航天器按最低轨道高度做了安全缩放，模型不会穿进地球。
- 地球夜面使用**基于真实夜光与人口密度**的 25,600 个动态城市灯光点，支持闪烁/明暗呼吸；陆地掩膜保证灯光不会落到海里。

![近地航天器与地球](docs/screenshot-spacecraft.jpg)
![地球夜面城市灯光](docs/screenshot-city-lights.jpg)

### 🧩 在 DeepSeek Harness 里随手打开

- 安装后在对话标题栏出现 **「银河系 3D」** 按钮，点击即打开全屏沉浸式应用。
- 支持 **Esc 关闭**、**新窗口打开**、完整同源路由。
- 也支持直接双击 `app/milky-way.htm` 在任意现代浏览器离线打开（不需要 DSH）。

## 安装

### 在 DeepSeek Harness 中安装（推荐）

1. 下载本仓库（Code → Download ZIP 并解压，或 `git clone`）。
2. 在 DSH 中打开 **插件 / Plugins → 添加插件（Add plugin）→ 选择本地目录**，选中本仓库根目录（包含 `package.json` 的文件夹）。
3. 启用 **银河系 3D · Milky Way Atlas**。
4. 打开任意对话，标题栏右侧会出现 **银河系 3D** 按钮；点击打开，按 `Esc` 退出。

如果 DSH 提示需要刷新，刷新一次页面即可看到按钮。

### 独立使用（无需 DSH）

直接用 Chrome / Edge / Firefox 打开：

```
app/milky-way.htm
```

文件完全自包含，无需服务器、无需联网、无需构建。

## 适用环境

- DeepSeek Harness `0.4.0-rc.1` 或兼容版本
- 现代桌面浏览器（Chrome / Edge 113+、Firefox 115+、Safari 16.4+），需要 WebGL2
- 建议独立显卡或支持硬件加速的集成显卡

## 数据与尺度说明

- **银河系**：旋臂位置、太阳到银心距离（约 26,000 光年）、银盘直径（约 10.6 万光年）参考 NASA/Spitzer PIA10748 银河系图谱；银核/旋臂/星云为程序化艺术重建，并非天文观测照片的像素级复刻。
- **太阳系**：行星位置/轨道来自 astronomy-engine；为便于观看，**天体大小与轨道间距经过了压缩/展示化处理**，不是严格 1:1 真实距离。
- **航天器**：轨道位置/速度来自公开 TLE + SGP4 实时计算；**3D 外形为程序化工程化还原**（不是官方 CAD），模型按展示需要放大。
- **地球**：海岸线/国界/行政区边界来自 Natural Earth（公有领域）；中国省级/地级/县级边界来自 DataV.GeoAtlas（公开数据）。海拔基于 ETOPO 低分辨率网格。城市灯光基于真实夜光底图 + Natural Earth 人口密度，**是科学可视化示意，不是逐像素真实夜光**。
- 数字地球/太阳系在有限屏幕上的尺寸用于"看清结构"，不作为工程测量用途。

## 隐私与离线

- 页面为单文件内嵌，所有脚本、着色器、纹理、照片数据都在 `app/milky-way.htm` 内。
- 不加载任何外部 CDN、不发送统计、不上传用户数据。
- 旅行足迹保存在浏览器 `localStorage` 中，不会同步到服务器。

## 包结构

```
dsh-milky-way/
├─ package.json          DSH bundle 元数据 + exports
├─ cordis.patch.yml      DSH 插件挂载声明
├─ index.js              Host 路由：/dsh-milky-way/app.html
├─ client.js             Client：对话标题栏按钮 + 全屏浮层
├─ locale/{zh,en}.json   插件名称/描述/详情
├─ icon.svg              插件图标
├─ docs/                 README 截图与详情图
└─ app/milky-way.htm     离线 3D 应用（约 22 MB，自包含）
```

Host 侧仅注册两个只读同源路径（`/dsh-milky-way/app.html` 与 `/dsh-milky-way/`），以 `GET/HEAD` 返回内嵌 HTML；不创建额外服务，不拦截其他请求。

## 开发与验证

```powershell
# 语法检查（本机需 Node 22+）
node --check index.js
node --check client.js

# 校验 app 文件存在
Test-Path app/milky-way.htm
```

修改应用内容后，只需替换 `app/milky-way.htm` 并重新加载插件；所有应用数据均在单文件内。

[查看完整详情文档](docs/DETAIL.md)

## 发布到 GitHub

仓库内附带一个不依赖 `git` / `gh` 的上传脚本，使用 GitHub REST API 创建公开仓库并上传全部文件：

```powershell
# 设置具有 public_repo 权限的 token（不要提交到仓库）
$env:GITHUB_TOKEN = "ghp_..."
node tools/publish-github.mjs
# 可选：自定义仓库名 / 私有仓库
node tools/publish-github.mjs --repo dsh-milky-way --private
```

脚本会先验证 token、检查/创建仓库，再用 Git Data API 一次性提交所有文件并创建默认分支。

## 许可

插件包装与界面代码采用 [MIT](LICENSE) 许可。内嵌应用中的第三方资源（three.js、Natural Earth、Solar System Scope、NASA/Spitzer 等）遵循其各自许可，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

---

**本产品是非官方科学可视化项目，与 NASA、SpaceX、CelesTrak 等机构无隶属或站台关系。**
