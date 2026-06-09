import { IMAGES } from "@/lib/images";

export type ScenicSpot = {
  id: string;
  name: string;
  description: string;
  /** 本地兜底图，始终可用 */
  image: string;
  /** 可选远程高清图，加载失败自动回退 */
  imageRemote?: string;
  tag: string;
};

export type TicketTier = {
  name: string;
  price: string;
  note: string;
};

export type RouteStop = {
  name: string;
  time: string;
  highlight: string;
};

export type TourRoute = {
  id: string;
  name: string;
  duration: string;
  distance: string;
  suitable: string;
  stops: RouteStop[];
  tip: string;
};

export type SpecialtyFood = {
  id: string;
  name: string;
  description: string;
  where: string;
  price: string;
  tag: string;
};

export type CulturalLandmark = {
  id: string;
  name: string;
  era: string;
  description: string;
  significance: string;
};

export type CheckInSpot = {
  id: string;
  name: string;
  bestTime: string;
  angle: string;
  tags: string[];
  description: string;
  imageKey: "bridge" | "ancient" | "night" | "museum" | "canal";
};

export type Town = {
  slug: string;
  name: string;
  subtitle: string;
  slogan: string;
  description: string;
  location: string;
  rating: string;
  established: string;
  heroImage: string;
  heroImageRemote?: string;
  accent: string;
  accentLight: string;
  accentDark: string;
  ink: string;
  paper: string;
  highlights: string[];
  history: string;
  culture: string[];
  spots: ScenicSpot[];
  tickets: TicketTier[];
  openTime: string;
  traffic: string[];
  events: { name: string; period: string; desc: string }[];
  routes: TourRoute[];
  foods: SpecialtyFood[];
  landmarks: CulturalLandmark[];
  checkIns: CheckInSpot[];
};

export const towns: Town[] = [
  {
    slug: "zhouzhuang",
    name: "周庄",
    subtitle: "中国第一水乡",
    slogan: "小桥流水人家，粉墙黛瓦江南",
    description:
      "周庄古镇位于苏州昆山市，距今已有九百余年历史。双桥、沈厅、张厅与纵横交错的水巷，构成了最具代表性的江南水乡画卷，被誉为「中国第一水乡」。",
    location: "江苏省苏州市昆山市周庄镇",
    rating: "国家5A级旅游景区",
    established: "北宋元祐年间（1086年）",
    heroImage: IMAGES.zhouzhuangHero,
    heroImageRemote:
      "https://images.unsplash.com/photo-1599571297969-0215a6c7e8c0?w=1920&q=80",
    accent: "#2d6a6a",
    accentLight: "#e8f4f4",
    accentDark: "#1a4545",
    ink: "#1a2420",
    paper: "#f6f2ea",
    highlights: ["双桥", "沈厅", "张厅", "全福寺", "南湖秋月"],
    history:
      "周庄原名贞丰里，北宋元祐年间周迪功郎捐地修全福寺，百姓感其恩德，改称周庄。明清时期商贾云集，成为江南漕运重镇，留存大量明清民居与桥梁建筑。",
    culture: ["水乡婚俗", "阿婆茶", "万三蹄", "昆曲雅韵", "摇橹船号子"],
    spots: [
      {
        id: "shuangqiao",
        name: "双桥",
        description:
          "世德桥与永安桥呈直角相连，是周庄最具标志性的景观，陈逸飞油画《故乡的回忆》即取材于此。",
        image: IMAGES.bridge,
        imageRemote:
          "https://images.unsplash.com/photo-1547981609-4c86b36009ec?w=800&q=80",
        tag: "地标",
      },
      {
        id: "shenting",
        name: "沈厅",
        description:
          "江南巨富沈万三后裔宅邸，七进五门楼，厅堂宽敞，砖雕门楼精美，展现明清大户人家生活风貌。",
        image: IMAGES.ancientHouse,
        imageRemote:
          "https://images.unsplash.com/photo-1529923181889-5cec39d9d9a5?w=800&q=80",
        tag: "古宅",
      },
      {
        id: "zhangting",
        name: "张厅",
        description:
          "明代建筑，前后厅堂相连，轿从门前进、船自家中过，是江南水乡「前厅后堂、船泊内宅」的典范。",
        image: IMAGES.ancientHouse,
        imageRemote:
          "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&q=80",
        tag: "古宅",
      },
      {
        id: "nanhu",
        name: "南湖秋月",
        description:
          "南湖开阔宁静，中秋夜月映水面，桥影婆娑，是周庄赏月的绝佳去处。",
        image: IMAGES.nightScene,
        imageRemote:
          "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&q=80",
        tag: "夜景",
      },
    ],
    tickets: [
      { name: "日游门票", price: "¥100", note: "08:00–16:00 入园" },
      { name: "夜游门票", price: "¥80", note: "16:00 后入园，赏水乡夜色" },
      { name: "摇橹船", price: "¥150/船", note: "每船最多6人，约20分钟" },
    ],
    openTime: "全天开放（景点 08:00–21:00）",
    traffic: [
      "上海虹桥枢纽 → 昆山南站 → 旅游专线约40分钟",
      "苏州北站 → 昆山 → 周庄旅游巴士",
      "自驾：沪常高速周庄出口，景区停车场充足",
    ],
    events: [
      {
        name: "水乡灯会",
        period: "春节至元宵",
        desc: "千盏花灯映水巷，夜游周庄别有韵味。",
      },
      {
        name: "端午龙舟",
        period: "农历五月初五",
        desc: "南湖竞渡，锣鼓喧天，再现江南民俗。",
      },
    ],
    routes: [
      {
        id: "classic-half",
        name: "经典半日游",
        duration: "约 3 小时",
        distance: "步行 2.5 公里",
        suitable: "适合首次到访、时间有限的游客",
        stops: [
          { name: "古牌楼", time: "10 分钟", highlight: "古镇入口标志性建筑，可拍全景" },
          { name: "双桥", time: "30 分钟", highlight: "世德桥与永安桥，周庄第一地标" },
          { name: "沈厅", time: "45 分钟", highlight: "七进五门楼，江南大户人家典范" },
          { name: "张厅", time: "40 分钟", highlight: "轿从门前进、船自家中过" },
          { name: "全福寺", time: "30 分钟", highlight: "俯瞰水乡全貌，香火旺盛" },
        ],
        tip: "建议上午入园，中午在古镇内品尝万三蹄后返程。",
      },
      {
        id: "depth-full",
        name: "深度一日游",
        duration: "约 6–8 小时",
        distance: "步行 5 公里 + 游船",
        suitable: "适合摄影爱好者与文化深度游",
        stops: [
          { name: "双桥", time: "40 分钟", highlight: "清晨或傍晚光线最佳" },
          { name: "沈厅 · 张厅", time: "1.5 小时", highlight: "明清建筑精华" },
          { name: "迷楼", time: "30 分钟", highlight: "柳亚子、陈去病曾居于此" },
          { name: "南湖秋月", time: "1 小时", highlight: "开阔水面，落日绝佳" },
          { name: "摇橹船", time: "20 分钟", highlight: "水巷穿行，听船娘吴歌" },
          { name: "夜游水乡", time: "2 小时", highlight: "灯火阑珊，与白日景致迥异" },
        ],
        tip: "购买日游+夜游联票更划算，建议16:00前入园可无缝衔接夜游。",
      },
      {
        id: "photo-morning",
        name: "晨雾摄影线",
        duration: "约 2 小时",
        distance: "步行 1.5 公里",
        suitable: "适合摄影发烧友、清晨入园",
        stops: [
          { name: "双桥", time: "50 分钟", highlight: "晨雾笼罩水面，宛如水墨画" },
          { name: "北市街水巷", time: "30 分钟", highlight: "逆光拍摄石板路与倒影" },
          { name: "南湖", time: "40 分钟", highlight: "日出时分湖面金光粼粼" },
        ],
        tip: "冬季清晨6:30–8:00雾气最浓，需早起入园。",
      },
    ],
    foods: [
      {
        id: "wansan-ti",
        name: "万三蹄",
        description: "周庄最负盛名的传统名菜，选用当地猪腿，以万三蹄卤法慢炖，皮糯肉烂、肥而不腻。",
        where: "万三酒家 · 沈厅附近",
        price: "¥58 起/份",
        tag: "招牌",
      },
      {
        id: "apo-tea",
        name: "阿婆茶",
        description: "周庄民俗茶饮，临水茶馆配传统茶点，是体验水乡慢生活的经典方式。",
        where: "南湖茶社 · 贞丰街茶馆",
        price: "¥20–40/壶",
        tag: "民俗",
      },
      {
        id: "qianshi-cake",
        name: "周庄芡实糕",
        description: "以水乡特产芡实粉制成，软糯清香，是周庄独有的传统糕点。",
        where: "贞丰街各糕点铺",
        price: "¥15–25/盒",
        tag: "小吃",
      },
      {
        id: "youtun",
        name: "油氽shu烫",
        description: "周庄传统油炸小吃，外酥里嫩，配阿婆茶是地道搭配。",
        where: "古镇内小吃摊",
        price: "¥10–15/份",
        tag: "小吃",
      },
      {
        id: "wansan-wine",
        name: "万三黄酒",
        description: "周庄自酿糯米黄酒，醇厚甘甜，有驱寒暖胃之效，是当地宴饮佳品。",
        where: "万三酒庄 · 全福寺路",
        price: "¥30–80/瓶",
        tag: "饮品",
      },
    ],
    landmarks: [
      {
        id: "shenting-lm",
        name: "沈厅",
        era: "明清",
        description: "江南首富沈万三后裔宅邸，占地2900余平方米，七进五门楼，100余间厅堂。",
        significance: "「江南第一厅」，展现明清商贾文化与建筑艺术巅峰。",
      },
      {
        id: "zhangting-lm",
        name: "张厅",
        era: "明代",
        description: "明代建筑，前后厅堂相连，轿从门前进、船自家中过，是江南水乡人居典范。",
        significance: "中国保存最完整的明代民居之一，体现水乡生活智慧。",
      },
      {
        id: "milou",
        name: "迷楼",
        era: "民国",
        description: "原名德记酒店，南社诗人柳亚子、陈去病曾在此居住并写下大量诗文。",
        significance: "近代文人雅集之地，见证水乡与近代文化的交融。",
      },
      {
        id: "quanfu",
        name: "全福寺",
        era: "北宋",
        description: "始建于北宋元祐年间，周庄因寺得名，寺内有水中观音等胜景。",
        significance: "周庄建镇起源，佛教文化与水乡景观融为一体。",
      },
      {
        id: "ye-ju",
        name: "叶楚伦故居",
        era: "近代",
        description: "近代教育家、国民党元老叶楚伦故居，典型的江南水乡书斋格局。",
        significance: "见证近代教育与政治人物与水乡的深厚渊源。",
      },
    ],
    checkIns: [
      {
        id: "shuangqiao-ci",
        name: "双桥合影",
        bestTime: "清晨 / 傍晚",
        angle: "世德桥西侧，低机位拍倒影",
        tags: ["地标", "必拍", "倒影"],
        description: "陈逸飞《故乡的回忆》取景地，周庄最具辨识度画面。",
        imageKey: "bridge",
      },
      {
        id: "nanhu-ci",
        name: "南湖秋月",
        bestTime: "日落前1小时",
        angle: "南湖大桥上俯拍水面",
        tags: ["落日", "全景", "秋景"],
        description: "开阔湖面与远山相映，中秋赏月更是绝佳。",
        imageKey: "canal",
      },
      {
        id: "boat-ci",
        name: "摇橹船水巷",
        bestTime: "上午9–11点",
        angle: "船头视角或岸边侧拍",
        tags: ["水乡", "人文", "动态"],
        description: "乘摇橹船穿行水巷，两岸粉墙黛瓦尽收眼底。",
        imageKey: "canal",
      },
      {
        id: "shenting-ci",
        name: "沈厅砖雕门楼",
        bestTime: "全天",
        angle: "正面仰拍门楼细节",
        tags: ["古建", "细节", "文化"],
        description: "精美砖雕门楼是明清建筑艺术的缩影。",
        imageKey: "ancient",
      },
    ],
  },
  {
    slug: "wuzhen",
    name: "乌镇",
    subtitle: "最后的枕水人家",
    slogan: "戏剧之镇，数字之芯，千年水乡",
    description:
      "乌镇地处浙江嘉兴，京杭大运河畔。东栅原汁原味、西栅精致夜游、乌村田园度假，传统水乡与当代文化在此交融，是世界互联网大会永久会址。",
    location: "浙江省嘉兴市桐乡市乌镇镇",
    rating: "国家5A级旅游景区",
    established: "新石器时代（考古证实）",
    heroImage: IMAGES.wuzhenHero,
    heroImageRemote:
      "https://images.unsplash.com/photo-1529923181889-5cec39d9d9a5?w=1920&q=80",
    accent: "#3d4f6f",
    accentLight: "#eef1f7",
    accentDark: "#243044",
    ink: "#1a1f2e",
    paper: "#f5f3ef",
    highlights: [
      "西栅夜景",
      "木心美术馆",
      "宏源泰染坊",
      "昭明书院",
      "乌镇戏剧节",
    ],
    history:
      "乌镇古称乌墩、青墩，新石器时代已有先民聚居。南宋起为运河重镇，明清商贾繁盛。2014年起成为世界互联网大会永久会址，古老水乡焕发当代活力。",
    culture: ["蓝印花布", "桐乡花鼓戏", "三白酒", "乌镇戏剧节", "评书弹词"],
    spots: [
      {
        id: "xizha",
        name: "西栅",
        description:
          "夜景堪称江南一绝，灯火倒映运河，民宿、剧场、书院错落有致，适合深度慢游。",
        image: IMAGES.nightScene,
        imageRemote:
          "https://images.unsplash.com/photo-1547981609-4c86b36009ec?w=800&q=80",
        tag: "夜游",
      },
      {
        id: "muxin",
        name: "木心美术馆",
        description:
          "贝聿铭弟子设计，临水而建，展示木心先生书画与手稿，是水乡中的当代艺术地标。",
        image: IMAGES.museum,
        imageRemote:
          "https://images.unsplash.com/photo-1518997543909-41f04d738c0d?w=800&q=80",
        tag: "艺术",
      },
      {
        id: "ranfang",
        name: "宏源泰染坊",
        description:
          "前店后坊的蓝印花布染坊，晾晒场蓝白相间，是乌镇最具视觉张力的文化场景之一。",
        image: IMAGES.waterCanal,
        imageRemote:
          "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&q=80",
        tag: "非遗",
      },
      {
        id: "zhaoming",
        name: "昭明书院",
        description:
          "南朝昭明太子萧统读书处，庭院幽深，书香与舟楫声相伴，承载千年文脉。",
        image: IMAGES.ancientHouse,
        imageRemote:
          "https://images.unsplash.com/photo-1599571297969-0215a6c7e8c0?w=800&q=80",
        tag: "文脉",
      },
    ],
    tickets: [
      { name: "东栅景区", price: "¥110", note: "民俗体验为主" },
      { name: "西栅景区", price: "¥150", note: "含夜游，建议留宿" },
      { name: "东西栅联票", price: "¥190", note: "一日畅游两栅" },
    ],
    openTime: "东栅 07:00–18:00 · 西栅 09:00–22:00",
    traffic: [
      "杭州东站 → 桐乡站 → K282公交至乌镇",
      "上海虹桥 → 桐乡 → 景区直达巴士",
      "自驾：申嘉湖高速乌镇出口",
    ],
    events: [
      {
        name: "乌镇戏剧节",
        period: "每年10月",
        desc: "百台剧目、街头嘉年华，水乡变身戏剧之城。",
      },
      {
        name: "世界互联网大会",
        period: "每年11月",
        desc: "千年古镇对话数字文明，科技与传统共生。",
      },
    ],
    routes: [
      {
        id: "dongzha-half",
        name: "东栅民俗半日游",
        duration: "约 3–4 小时",
        distance: "步行 2 公里",
        suitable: "适合感受原汁原味水乡生活",
        stops: [
          { name: "茅盾故居", time: "40 分钟", highlight: "文学巨匠成长地，江南木构宅院" },
          { name: "江南百床馆", time: "30 分钟", highlight: "收藏明清古床数十张" },
          { name: "宏源泰染坊", time: "40 分钟", highlight: "蓝印花布晾晒场，视觉震撼" },
          { name: "高杆船表演", time: "20 分钟", highlight: "非遗民俗，节假日有演出" },
          { name: "东栅老街", time: "1 小时", highlight: "临水民居、小店、茶馆" },
        ],
        tip: "东栅07:00开园，建议早到避开旅行团高峰。",
      },
      {
        id: "xizha-night",
        name: "西栅夜游精华线",
        duration: "约 4–5 小时",
        distance: "步行 3 公里",
        suitable: "适合首次到访、想体验夜景的游客",
        stops: [
          { name: "西栅牌楼", time: "15 分钟", highlight: "夜景入口，华灯初上" },
          { name: "昭明书院", time: "40 分钟", highlight: "南朝太子读书处，庭院清幽" },
          { name: "水上集市", time: "30 分钟", highlight: "傍晚起灯火通明，可品小吃" },
          { name: "白莲塔", time: "30 分钟", highlight: "登塔俯瞰西栅全景" },
          { name: "乌镇大剧院", time: "视演出", highlight: "戏剧节主场地，建筑现代" },
        ],
        tip: "西栅门票含夜游，建议17:00入园一次看遍日景与夜景。",
      },
      {
        id: "full-day",
        name: "东西栅联游一日线",
        duration: "约 8–10 小时",
        distance: "步行 6 公里 + 班车",
        suitable: "适合时间充裕、想全面体验乌镇",
        stops: [
          { name: "东栅", time: "3 小时", highlight: "上午游览民俗与非遗" },
          { name: "午餐", time: "1 小时", highlight: "品尝白水鱼、酱鸭" },
          { name: "木心美术馆", time: "1 小时", highlight: "当代艺术与水乡交融" },
          { name: "西栅", time: "4 小时", highlight: "下午至夜间深度漫游" },
        ],
        tip: "购买东西栅联票¥190，两栅间有免费班车。",
      },
    ],
    foods: [
      {
        id: "baishuiyu",
        name: "白水鱼",
        description: "乌镇特产淡水鱼，清蒸烹制，肉质细嫩、原汁原味，是水乡宴席头牌。",
        where: "西栅临水餐馆 · 裕生餐馆",
        price: "¥68–98/份",
        tag: "招牌",
      },
      {
        id: "jiangya",
        name: "乌镇酱鸭",
        description: "选用当地麻鸭，以传统酱制工艺腌制，酱香浓郁、咸鲜适口。",
        where: "乌镇土特产店 · 老街酱鸭铺",
        price: "¥35–55/只",
        tag: "招牌",
      },
      {
        id: "gusao-bing",
        name: "姑嫂饼",
        description: "乌镇传统名点，传说源于姑嫂情深，酥松香甜，配茶绝佳。",
        where: "西栅小吃街 · 昭明书院旁",
        price: "¥15–20/盒",
        tag: "小吃",
      },
      {
        id: "sanbaijiu",
        name: "三白酒",
        description: "乌镇自酿白酒，以糯米、大麦、豌豆为原料，口感醇厚。",
        where: "三白酒坊 · 东栅景区内",
        price: "¥25–50/瓶",
        tag: "饮品",
      },
      {
        id: "dingsheng",
        name: "定胜糕",
        description: "江南传统糕点，寓意吉祥，松软香甜，是乌镇街头常见小吃。",
        where: "各景区小吃摊",
        price: "¥5–8/块",
        tag: "小吃",
      },
    ],
    landmarks: [
      {
        id: "zhaoming-lm",
        name: "昭明书院",
        era: "南朝",
        description: "南朝梁昭明太子萧统在此读书，书院临水而建，环境清幽。",
        significance: "乌镇文脉源头，承载千年书香传统。",
      },
      {
        id: "maodun-lm",
        name: "茅盾故居",
        era: "近代",
        description: "文学巨匠茅盾（沈德鸿）出生与成长之地，典型的江南水乡大宅。",
        significance: "中国现代文学重要地标，见证水乡孕育文人。",
      },
      {
        id: "muxin-lm",
        name: "木心美术馆",
        era: "当代",
        description: "贝聿铭弟子设计，展示木心先生书画与手稿，临水而建。",
        significance: "传统水乡与当代艺术对话的典范建筑。",
      },
      {
        id: "fenfu",
        name: "江浙分府",
        era: "明代",
        description: "明代江浙两省盐运分府衙门，体现乌镇作为运河重镇的行政地位。",
        significance: "研究明清盐运与地方行政的重要遗存。",
      },
      {
        id: "church",
        name: "乌镇基督教堂",
        era: "近代",
        description: "清末民初建造，中西合璧建筑风格，是乌镇多元文化见证。",
        significance: "水乡古镇开放包容历史的物质载体。",
      },
    ],
    checkIns: [
      {
        id: "ranfang-ci",
        name: "宏源泰染坊晾晒场",
        bestTime: "上午10–12点",
        angle: "仰拍蓝白相间布匹矩阵",
        tags: ["非遗", "色彩", "必拍"],
        description: "蓝印花布晾晒场是乌镇最具视觉张力的场景之一。",
        imageKey: "canal",
      },
      {
        id: "xizha-night-ci",
        name: "西栅夜景",
        bestTime: "19:00–21:00",
        angle: "桥上俯拍运河灯火倒影",
        tags: ["夜景", "必拍", "灯火"],
        description: "西栅夜景被誉为江南一绝，灯火倒映水面如梦似幻。",
        imageKey: "night",
      },
      {
        id: "muxin-ci",
        name: "木心美术馆",
        bestTime: "下午",
        angle: "建筑与水岸线条构图",
        tags: ["建筑", "艺术", "简约"],
        description: "极简建筑临水，适合现代感构图与文艺风打卡。",
        imageKey: "museum",
      },
      {
        id: "bailian-ci",
        name: "白莲塔",
        bestTime: "日落时分",
        angle: "塔下仰拍或对岸全景",
        tags: ["古塔", "落日", "全景"],
        description: "西栅制高点，可俯瞰古镇全貌，日落时分尤为壮观。",
        imageKey: "ancient",
      },
    ],
  },
  {
    slug: "hexia",
    name: "河下古镇",
    subtitle: "运河漕运千年古镇",
    slogan: "淮扬食府，状元故里，漕运明珠",
    description:
      "河下古镇位于江苏淮安，因运河而兴，距今2500余年。明清漕运鼎盛时期，商贾云集、进士辈出，被誉为「淮扬菜发源地」与「中国科举文化之乡」。",
    location: "江苏省淮安市淮安区河下古镇",
    rating: "国家5A级旅游景区",
    established: "春秋末（伍子胥开凿邗沟）",
    heroImage: IMAGES.hexiaHero,
    heroImageRemote:
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1920&q=80",
    accent: "#8b3a2a",
    accentLight: "#faf0ed",
    accentDark: "#5c2418",
    ink: "#2a1f1a",
    paper: "#f8f4ef",
    highlights: [
      "吴承恩故居",
      "状元楼",
      "古文楼",
      "漕运博物馆",
      "淮扬美食",
    ],
    history:
      "河下因邗沟漕运而兴，明清为南北盐运要冲。古镇走出67名进士、123名举人，吴承恩在此创作《西游记》，淮扬菜在此发源并走向全国。",
    culture: ["淮扬菜系", "科举文化", "西游记文化", "蒲菜", "茶馓"],
    spots: [
      {
        id: "wucheng-en",
        name: "吴承恩故居",
        description:
          "明代文学家吴承恩寓居之所，展示《西游记》创作历程与明代文人生活场景。",
        image: IMAGES.ancientHouse,
        imageRemote:
          "https://images.unsplash.com/photo-1529923181889-5cec39d9d9a5?w=800&q=80",
        tag: "人文",
      },
      {
        id: "zhuangyuan",
        name: "状元楼",
        description:
          "纪念河下历代状元的标志性建筑，飞檐斗拱，彰显崇文重教的古镇传统。",
        image: IMAGES.ancientHouse,
        imageRemote:
          "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&q=80",
        tag: "古建",
      },
      {
        id: "wenlou",
        name: "古文楼",
        description:
          "始建于明代的百年酒楼，淮扬菜经典名店，蟹黄汤包、软兜长鱼闻名遐迩。",
        image: IMAGES.waterCanal,
        imageRemote:
          "https://images.unsplash.com/photo-1547981609-4c86b36009ec?w=800&q=80",
        tag: "美食",
      },
      {
        id: "caoyun",
        name: "漕运博物馆",
        description:
          "展示大运河漕运历史，了解河下因运而兴、因运而盛的千年脉络。",
        image: IMAGES.museum,
        imageRemote:
          "https://images.unsplash.com/photo-1518997543909-41f04d738c0d?w=800&q=80",
        tag: "博物馆",
      },
    ],
    tickets: [
      { name: "古镇漫游", price: "免费", note: "开放式街区免费游览" },
      { name: "景点联票", price: "¥50", note: "含吴承恩故居等6处景点" },
      { name: "导览讲解", price: "¥100/团", note: "约60分钟专业讲解" },
    ],
    openTime: "全天开放（景点 08:30–17:30）",
    traffic: [
      "淮安站 → 有轨电车1号线至河下古镇",
      "南京南站 → 淮安东站 → 公交或出租车约30分钟",
      "自驾：京沪高速淮安出口",
    ],
    events: [
      {
        name: "淮扬菜美食节",
        period: "每年4月",
        desc: "名厨汇聚，品味中国四大菜系之一的淮扬风味。",
      },
      {
        name: "科举文化周",
        period: "每年9月",
        desc: "状元巡游、开笔礼，再现崇文重教传统。",
      },
    ],
    routes: [
      {
        id: "keju-culture",
        name: "科举文化线",
        duration: "约 3 小时",
        distance: "步行 2 公里",
        suitable: "适合文化爱好者、亲子研学",
        stops: [
          { name: "状元楼", time: "40 分钟", highlight: "纪念67名进士的标志性建筑" },
          { name: "吴承恩故居", time: "50 分钟", highlight: "西游记作者生活场景" },
          { name: "古文楼", time: "40 分钟", highlight: "百年酒楼与淮扬文化" },
          { name: "科举博物馆展", time: "30 分钟", highlight: "了解河下崇文传统" },
        ],
        tip: "建议请讲解员，深度了解科举文化与河下人才辈出历史。",
      },
      {
        id: "huaiyang-food",
        name: "淮扬美食线",
        duration: "约 4 小时",
        distance: "步行 1.5 公里",
        suitable: "适合美食爱好者",
        stops: [
          { name: "古文楼", time: "1 小时", highlight: "蟹黄汤包、软兜长鱼" },
          { name: "老淮陈", time: "1 小时", highlight: "正宗淮扬宴席" },
          { name: "茶馓铺", time: "30 分钟", highlight: "河下传统油炸茶点" },
          { name: "古街小吃", time: "1 小时", highlight: "蒲菜、钦工肉等特产" },
        ],
        tip: "河下是淮扬菜发源地，建议空腹前往、少食多餐。",
      },
      {
        id: "canal-heritage",
        name: "运河漕运线",
        duration: "约 2.5 小时",
        distance: "步行 2 公里",
        suitable: "适合历史爱好者",
        stops: [
          { name: "漕运博物馆", time: "50 分钟", highlight: "大运河漕运千年历史" },
          { name: "河下古街", time: "40 分钟", highlight: "明清盐商聚居街区" },
          { name: "湖心寺塔", time: "30 分钟", highlight: "古运河地标建筑" },
          { name: "韩侯故里", time: "30 分钟", highlight: "韩信与河下历史渊源" },
        ],
        tip: "结合有轨电车1号线，可从淮安站直达古镇。",
      },
    ],
    foods: [
      {
        id: "xiehuang",
        name: "蟹黄汤包",
        description: "河下名点，皮薄馅大、蟹黄鲜美，轻提慢移、先开窗后喝汤。",
        where: "古文楼 · 文楼汤包店",
        price: "¥25–40/笼",
        tag: "招牌",
      },
      {
        id: "ruandou",
        name: "软兜长鱼",
        description: "淮扬名菜，鳝鱼去骨切段，火候精准、鲜嫩滑爽。",
        where: "老淮陈酒楼 · 古文楼",
        price: "¥68–88/份",
        tag: "招牌",
      },
      {
        id: "pingqiao",
        name: "平桥豆腐",
        description: "淮安传统名菜，豆腐细嫩、汤汁醇厚，相传与乾隆南巡有关。",
        where: "各淮扬酒楼",
        price: "¥28–38/份",
        tag: "名菜",
      },
      {
        id: "chasun",
        name: "茶馓",
        description: "河下传统油炸面食，细如发丝、酥脆香甜，配茶绝佳。",
        where: "河下古街茶馓铺",
        price: "¥10–15/袋",
        tag: "小吃",
      },
      {
        id: "pucai",
        name: "蒲菜",
        description: "淮安特产水生蔬菜，鲜嫩爽口，是淮扬菜重要食材。",
        where: "季春时各餐馆",
        price: "¥30–50/份",
        tag: "时令",
      },
    ],
    landmarks: [
      {
        id: "wuchengen-lm",
        name: "吴承恩故居",
        era: "明代",
        description: "明代文学家吴承恩寓居之所，在此创作《西游记》重要章节。",
        significance: "中国古典文学巅峰之作的诞生地之一。",
      },
      {
        id: "zhuangyuan-lm",
        name: "状元楼",
        era: "明清",
        description: "纪念河下历代67名进士、多名状元的标志性建筑。",
        significance: "「中国科举文化之乡」的核心地标。",
      },
      {
        id: "hanhou",
        name: "韩侯故里",
        era: "汉代",
        description: "相传韩信少年时曾寓居河下，留下胯下之辱等历史典故。",
        significance: "汉文化与河下古镇渊源的重要见证。",
      },
      {
        id: "guantianpei",
        name: "关天培祠",
        era: "清代",
        description: "纪念鸦片战争民族英雄关天培的专祠，爱国主义教育基地。",
        significance: "近代爱国精神与河下人文的交汇点。",
      },
      {
        id: "caoyun-lm",
        name: "漕运博物馆",
        era: "当代展陈",
        description: "系统展示大运河漕运历史，河下因运而兴的千年脉络。",
        significance: "理解河下古镇与大运河共生关系的必访之所。",
      },
    ],
    checkIns: [
      {
        id: "zhuangyuan-ci",
        name: "状元楼牌坊",
        bestTime: "上午",
        angle: "牌坊正面仰拍，可着汉服",
        tags: ["科举", "必拍", "古建"],
        description: "飞檐斗拱、气势恢宏，是河下崇文气质的最佳背景。",
        imageKey: "ancient",
      },
      {
        id: "wenlou-ci",
        name: "古文楼",
        bestTime: "中午（用餐时）",
        angle: "楼前街拍或窗边取景",
        tags: ["美食", "百年", "地标"],
        description: "百年酒楼外观古朴，是淮扬美食与古建的完美结合。",
        imageKey: "ancient",
      },
      {
        id: "street-ci",
        name: "古街灯笼巷",
        bestTime: "傍晚 / 夜间",
        angle: "巷道中轴对称构图",
        tags: ["夜景", "红灯", "氛围"],
        description: "红灯高挂、古街幽深，夜间氛围感极强。",
        imageKey: "night",
      },
      {
        id: "canal-ci",
        name: "漕运码头",
        bestTime: "日落时分",
        angle: "码头对岸拍倒影",
        tags: ["运河", "落日", "历史"],
        description: "千年漕运码头遗存，运河水面倒映古街夕阳。",
        imageKey: "canal",
      },
    ],
  },
];

export const getTownBySlug = (slug: string): Town | undefined =>
  towns.find((t) => t.slug === slug);

export const getSpotBySlug = (
  townSlug: string,
  spotId: string,
): { town: Town; spot: ScenicSpot } | undefined => {
  const town = getTownBySlug(townSlug);
  if (!town) return undefined;
  const spot = town.spots.find((s) => s.id === spotId);
  if (!spot) return undefined;
  return { town, spot };
};

export const getAllSpotParams = (): { town: string; spotId: string }[] =>
  towns.flatMap((t) =>
    t.spots.map((spot) => ({ town: t.slug, spotId: spot.id })),
  );
