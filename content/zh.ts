import { contact, experience, highlight, MORE_PROJECTS, organizations, projects, skills, SOCIAL, toArtifacts, type PlaceNames } from "./shared";
import type { Site } from "./types";

/** What each field photo shows, keyed by file name (content/photos.json). */
const PHOTO_CAPTIONS: Record<string, string> = {
  "1767448192604": "在白板上梳理应用的数据流程。",
  "IMG_20231004_103159": "向合作伙伴团队介绍网页平台。",
  "DSC03273": "向合作伙伴演示应用的使用方法。",
  "DSC03284": "与合作伙伴边吃点心边轻松交流。",
  "1767448015071": "向满场听众讲解应用。",
  "1767470111411": "田间考察：讲解树木如何被监测。",
  "1776178418132": "与合作伙伴团队的培训课。",
  "1776178632321": "与合作伙伴的田间团队在现场。",
  "20260323_050719554_iOS": "与合作伙伴团队一起观看实时地图演示。",
  "20260325_044654049_iOS": "与合作伙伴团队讨论现场遇到的问题。",
  "20260325_044700303_iOS": "讲解 GPS 定位缓慢时的应对技巧。",
  "20260325_054100388_iOS": "与合作伙伴团队合影。",
  "20260324_051618365_iOS": "与合作伙伴团队在田间查看幼树。",
  "WhatsApp_Image_2026-07-15_at_12.21.00": "向来访团体介绍 TREEO 的工作。",
  "WhatsApp_Image_2026-07-15_at_12.21.01": "陪同来访嘉宾参观。",
  "1767450272259": "在商场进行产品推广。",
  "1767450462000": "在 Quick 展位。",
  "1767449744249": "在车间交接物资。",
  "1767449865596": "交接运营用摩托车及相关文件。",
  "1767448633670": "在木材堆场，安全装备齐全。",
  "1767449049378": "在田间直接处理数据。",
  "1767449198151": "用卷尺测量树木胸径（DBH）。",
  "1767449413255": "将树苗分拣装箱。",
  "1767450018751": "在野外基地召开团队简报会。",
  "1767450619913": "与 BPS 团队及实习伙伴合影。",
  "1767470916699": "开发 Android 应用时的工作台。",
  "1767470404965": "向田间团队演示如何使用应用。",
  "IMG_20250813_085717": "实地走访时与农户一起喝咖啡。",
  "IMG-20250812-WA0007": "与实地团队一起开启培训课程。",
  "1767469955052": "在巴厘岛举行的 2023 印尼碳数字大会（Carbon Digital Conference Indonesia）。",
  "IMG_0835": "在 TREEO 壁画前合影。",
  "DSC02001": "与同事们共进晚餐。",
  "IMG-20250429-WA0007": "一起在应用中查看树木记录。",
  "IMG-20250429-WA0008": "与合作伙伴一起查看幼树。",
  "IMG-20250429-WA0005": "给树挂上 TREEO 标签。",
  "DSC03948": "在雾中眺望山坡。",
  "DSC03958": "应用中的 Go/No-Go 区域地图，旁边是树木照片。",
  "DSC04045": "与田间团队一起使用应用。",
  "DSC04067": "与田间团队在小路上休息。",
  "IMG-20250206-WA0010": "在线上线下结合的会议中介绍 TREEO 的解决方案。",
  "PXL_20240517_043744399": "与当地团队一起喝新鲜椰子。",
};

/** Town or regency and its province or country, for each place in content/places.ts. */
const PLACE_NAMES: PlaceNames = {
  denpasar: { name: "登巴萨", region: "巴厘岛" },
  kintamani: { name: "京打马尼", region: "巴厘岛" },
  bali: { name: "巴厘岛", region: "印度尼西亚" },
  "bandar-lampung": { name: "班达楠榜", region: "楠榜省" },
  sekincau: { name: "Sekincau", region: "楠榜省" },
  yogyakarta: { name: "日惹", region: "日惹特区" },
  jakarta: { name: "雅加达", region: "印度尼西亚" },
  "samboja-lestari": { name: "Samboja Lestari", region: "东加里曼丹" },
  cimaung: { name: "Cimaung", region: "西爪哇" },
  flores: { name: "弗洛勒斯岛", region: "东努沙登加拉" },
  solok: { name: "索洛克", region: "西苏门答腊" },
  "palangka-raya": { name: "帕朗卡拉亚", region: "中加里曼丹" },
  "gunung-mas": { name: "Gunung Mas", region: "中加里曼丹" },
  sampit: { name: "Sampit", region: "中加里曼丹" },
  balikpapan: { name: "巴厘巴板", region: "东加里曼丹" },
  maumere: { name: "毛梅雷", region: "东努沙登加拉" },
  bengaluru: { name: "班加罗尔", region: "印度" },
};

const exps = experience([
  {
    role: "技术与客户成功经理",
    company: "TREEO Indonesia",
    period: "2026年5月 – 至今",
    body: [
      highlight(
        "端到端统筹 TREEO 在印尼五个项目地点的技术与客户成功——深入实地与合作伙伴紧密协作，理解他们的需求，分析现场与平台数据以支持数据驱动决策，构建实用的数字化工具来优化日常工作流程，并为合作伙伴提供实用的培训与文档支持。",
        "端到端统筹 TREEO 在印尼五个项目地点的技术与客户成功",
      ),
    ],
  },
  {
    role: "运营与客户成功经理",
    company: "TREEO",
    period: "2024年5月 – 2026年5月",
    body: [
      highlight(
        "与分布在印尼五个地区（东努沙登加拉、勿里洞、中爪哇、西爪哇和东南苏拉威西）的五个种树合作伙伴（Tree Planting Partners）共同开展日常运营——种植项目的规划与监控、担任每位合作伙伴的主要联系人、维护数据质量与报告——同时在实地负责客户成功：评估 TREEO 用户体验、监控系统每日活动，并优化应用 UI/UX。",
        "五个种树合作伙伴",
      ),
    ],
  },
  {
    role: "客户成功工程师",
    company: "TREEO",
    period: "2023年5月 – 2024年5月",
    body: [
      "实地评估与考察 TREEO 的用户体验。",
      "监控云平台上的每日系统活动。",
      "参与应用 UI/UX 的改进与开发。",
      highlight("直接向用户提供技术支持与培训。", "技术支持与培训"),
    ],
  },
  {
    role: "移动端开发工程师",
    company: "自由职业顾问",
    period: "2022年10月 – 2023年4月",
    body: [
      highlight(
        "使用 Kotlin 和 Java 在 Android Studio 中设计并发布 Android 应用。为移动端与网页端制作线框图和高保真原型，并与利益相关者密切合作，将业务需求转化为直观的用户界面。",
        "设计并发布 Android 应用",
      ),
    ],
  },
  {
    role: "HPPS项目协调员助理",
    company: "Fairventures Worldwide",
    period: "2022年2月 – 2023年3月",
    body: [highlight("编制数据流程与安全材料，管理数据收集与处理流程，并确保新的安全规程在整个团队中得到一致落实。", "新的安全规程")],
  },
  {
    role: "综合事务专员",
    company: "Fairventures Worldwide",
    period: "2019年10月 – 2022年2月",
    body: [highlight("负责全部办公室运营，涵盖合同管理、资产交接、安保与司机团队协调、公务车辆维护，以及公司全部资产的盘点。", "全部办公室运营")],
  },
  {
    role: "产品演示专员",
    company: "Quick Tractor",
    period: "2019年7月 – 2019年9月",
    body: [highlight("全程负责 B2B 客户沟通，并在苏门答腊、苏拉威西和加里曼丹地区的油棕种植园演示 Quick Tractor 产品。", "Quick Tractor 产品")],
  },
  {
    role: "实习生",
    company: "Indonesia Central Bureau of Statistics",
    period: "2018年7月 – 2018年12月",
    body: [highlight("为年度人口普查出版物设计封面，并制作海报与矢量图形等视觉素材，以支持发布活动。", "为年度人口普查出版物设计封面")],
  },
], PHOTO_CAPTIONS, PLACE_NAMES);

export const zh: Site = {
  lang: "zh",
  meta: {
    title: "Mardiansyah Gunting（吗尔迪按夏）— 打造让运营运转更顺畅的工具",
    description: "打造让运营运转更顺畅的工具，专注项目管理、数据自动化与运营——连接团队，清除重复性工作。",
  },
  name: "吗尔迪按夏",
  role: "技术与客户成功经理 · 运营与自动化",
  status: { label: "联系我", note: "点击复制我的邮箱" },
  hero: [
    "我的工作落在运营、技术与战略的交汇处——连接团队，构建",
    { text: "他们真正需要的工具", href: "#projects" },
    "，并清除那些悄悄拖慢业务的重复性工作。目前我在 ",
    { text: "TREEO Indonesia", href: "https://treeo.id/" },
    " 做这件事。",
  ],
  now: {
    lead: "目前我担任技术与客户成功经理，就职于",
    company: "TREEO Indonesia",
    rest: "我实地走访合作伙伴，分析运营数据以支持数据驱动决策，构建实用的数字化工具来优化工作流程，并为合作伙伴准备他们依赖的培训与文档。",
    about: [
      "我打造帮助人们减少不必要阻力的应用——根据每个项目的具体情境选用最合适的编程语言来实现数据请求自动化，帮助团队简化数据采集的工作流程，并将重复的手工流程变成可靠的工具。无论是在印度尼西亚各地协调植树项目，还是发布一款 Android 应用，目标始终一致：可衡量、有用、能长久延续。",
      "与初创公司、国际非政府组织和政府机构共事的经历，让我学会了快速适应并跨文化沟通，也让我更加确信：真正出色的成果，来自扎实的领域理解与恰当技术的结合。我始终乐意交流新的想法与合作。",
    ],
  },
  organizations: organizations({
    "treeo-indonesia": { name: "TREEO Indonesia", note: "2026 – 至今" },
    "fairventures-digital": { name: "TREEO", note: "TREEO · 2023 – 2026" },
    "fairventures-worldwide": { name: "Fairventures Worldwide gGmbH", note: "2019 – 2023" },
    "karya-hidup-sentosa": { name: "CV Karya Hidup Sentosa", note: "Quick · 2019" },
    bps: { name: "Badan Pusat Statistik", note: "印尼中央统计局 · 2018" },
  }),
  productsLine: [
    "工作之余，我也开发了一些自己的项目，部分可以在 ",
    { text: "GitHub", href: MORE_PROJECTS },
    " 上查看。",
  ],
  projects: projects(
    {
      "workflow-automation": {
        title: "工作流自动化",
        kind: "内部项目 · Python",
        summary: "构建内部自动化流程，简化数据工作流（ETL：抽取、转换、加载）与格式更新。通过可靠、安全的数据处理，提升团队日常运营效率。",
        captions: ["原始数据输入，整洁报表输出——按计划完成抽取、转换与加载。", "自动化如何运作"],
      },
      "treeo-website": {
        title: "TREEO Indonesia 网站",
        kind: "网站",
        summary: "参与 TREEO Indonesia 网站的开发，优化动画并设计响应式移动端布局，以提升移动设备的性能与用户体验。",
        captions: ["更流畅、经过优化的动画。", "为手机打造的响应式布局。"],
      },
      "clino-converter": {
        title: "Clino-Converter",
        kind: "Android 应用",
        summary:
          "一款轻量级 Android 应用，用双角测高仪（clinometer）法测量树高：输入到树的水平距离和两个仰角，应用即可算出树高——无需爬树。专为 TREEO Indonesia 的环保志愿者打造，支持印尼语/英语，在低内存手机上也能流畅运行。",
        captions: ["双角测高法：一个距离，两个仰角。", "在现场输入数据，应用立即算出树高。"],
      },
      "tree-monitoring": {
        title: "Tree Monitoring",
        kind: "Android 应用",
        summary:
          "开发双语（印尼语/英语）原生 Android 应用，帮助农民和田间技术人员识别植物物种、评估树木健康、记录胸径（DBH）测量，并通过 GPS 步测进行土地测绘。",
        body: [
          "目前处于 UI 原型阶段，后端集成另行开发。",
        ],
        captions: ["在田间直接识别物种、评估树木健康。", "胸径（DBH）测量与 GPS 步测土地测绘。"],
      },
      "ops-toolkit": {
        title: "办公自动化工具集",
        kind: "Python 工具",
        summary:
          "一组小巧的 Python 工具，专门处理那些悄悄占用一整天的行政杂务：只备份真正需要的文档、安全合并文件夹而不覆盖任何文件、为 PDF 加密码、根据地块 ID 生成 TREEO Cloud 链接，以及一次把消息发给整个联系人列表。",
        body: [
          "folder-compress — 只归档你选定的文件类型（zip、tar.xz 或 7z）。",
          "folder-mover — 安全合并文件夹，绝不覆盖文件，并清理空文件夹。",
          "PDF-password — 生成带密码保护的 PDF 副本。",
          "merge-link — 为 CSV 中的每个地块 ID 添加 TREEO Cloud 链接。",
          "wa-broadcast — 把一条 WhatsApp 消息发给整个联系人列表。",
        ],
        captions: ["五个小工具，各管一项重复性杂务。", "在终端运行一次，重复的部分就完成了。"],
      },
      "audio-transkript": {
        title: "Audio Transkript",
        kind: "Python 工具",
        summary:
          "一个 Python 工具，把访谈、会议等长录音转成可直接编辑的 Word 文字稿，省去数小时的手动打字；默认支持印尼语，也支持其他语言。",
        captions: ["输入音频，按 45 秒切段，语音识别，输出 Word 文档。", "在 Jupyter Notebook 中运行。"],
      },
      "cad-converter": {
        title: "CAD Converter",
        kind: "Python 工具",
        summary:
          "使用 GDAL 和 GeoPandas 构建 Python 工具，将 CAD 格式（DWG/DXF）转换为 GIS 格式（Esri Shapefile/GeoJSON），支持 API 集成，并准备空间数据结构以满足 GIS 分析需求。",
        captions: ["输入 DWG/DXF，输出 Esri Shapefile 或 GeoJSON。", "转换后的图层，可直接用于 GIS 制图与分析。"],
      },
    },
    { github: "在 GitHub 查看", website: "访问网站" },
  ),
  moreProjectsHref: MORE_PROJECTS,
  skills: skills(
    ["软件工程", "客户成功与客户关系", "运营与项目管理", "外勤、调研与数据", "物流与行政总务"],
    { title: "语言", items: ["英语（专业工作水平）", "印尼语（母语）", "中文（初级）"] },
    {
      title: "各技能在岗位中的使用频率",
      labels: {
        communication: "沟通与利益相关方关系",
        fieldops: "实地考察与现场运营",
        datamonitoring: "数据监测、质量与报告",
        training: "培训与用户文档",
        uiux: "UI/UX 与产品设计",
        opsmgmt: "运营与流程管理",
      },
      of: (n, total) => `${total} 段经历中有 ${n} 段`,
    },
  ),
  experience: exps,
  caseStudy: {
    title: "从田间的一棵树，到值得信赖的报告",
    lead: "在 TREEO Indonesia，每份报告背后的数据，都始于有人站在一棵树旁。我的工作，是让数据从田间、经过平台、最终成为报告的整条路径，对每个参与者都顺畅无阻。",
    steps: [
      {
        title: "在田间",
        body: ["我前往合作伙伴的现场，培训他们使用 TREEO 应用，并亲眼看到工作在哪里卡住。我为 TREEO Indonesia 的环保志愿者开发了 ", { text: "Clino-Converter", project: "clino-converter" }, "，一款轻量级 Android 应用，用一个距离和两个测高仪角度算出树高。"],
      },
      {
        title: "在平台上",
        body: ["来自五个种树合作伙伴的数据汇入平台。我监控系统每日活动，并在数据进入报告前把好质量关。"],
      },
      {
        title: "进入报告",
        body: ["重复性的数据清理交给了", { text: "工作流自动化", project: "workflow-automation" }, "：按计划自动抽取、校验并重新整理原始文件的 Python 脚本。其他零碎工作则交给", { text: "办公自动化工具集", project: "ops-toolkit" }, "，例如根据地块 ID 生成 TREEO Cloud 链接。"],
      },
    ],
    outcome: "结果：[[田间与报告之间的手工工作大大减少]]——合作伙伴在现场得到支持，团队得到可靠的数据。",
  },
  artifacts: toArtifacts(exps),
  contact: contact("zh"),
  social: SOCIAL,
  ui: {
    sections: {
      now: "现在",
      projects: "项目",
      skills: "技能",
      experience: "经历",
      caseStudy: "案例",
      map: "足迹",
      gallery: "现场记录",
    },
    map: {
      hint: "现场照片的拍摄地点。点击图钉查看照片；拖动、双指缩放或使用 + 和 − 来探索。",
      label: "照片拍摄地点地图",
      photo: "{n} 张照片",
      photos: "{n} 张照片",
      equator: "赤道",
      zoomIn: "放大",
      zoomOut: "缩小",
      reset: "显示所有地点",
      viewLarger: "查看大图",
      countries: { indonesia: "印度尼西亚", india: "印度" },
    },
    readMore: "阅读更多",
    visitSite: "访问网站",
    opensNewTab: "在新标签页中打开",
    galleryHint: "滚动深入 · 点击细看",
    close: "关闭",
    previous: "上一张",
    next: "下一张",
    copied: "已复制到剪贴板",
    downloadCv: "下载简历",
    sendMessage: "发送消息",
    emailLabel: "邮箱",
    rights: "版权所有。",
    language: "语言",
    moreProjects: "想了解更多？在 GitHub 查看我的全部项目",
    form: {
      title: "发送消息",
      name: "姓名",
      email: "邮箱",
      message: "留言",
      send: "发送",
      incomplete: "请填写所有字段。",
      sending: "发送中…",
      sent: "消息已发送 — 谢谢！",
      error: "发送失败。请重试或直接给我发邮件。",
    },
  },
};
