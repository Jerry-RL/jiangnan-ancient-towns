import type { TownSlug } from "@/lib/media";
import type { ThemeId } from "@/lib/themes";
import type { TimePeriod } from "@/lib/time-of-day";

export type HistoryMilestone = {
  era: string;
  title: string;
  detail: string;
};

export type TownHistoryContent = {
  sectionSubtitle: string;
  lead: string;
  body: string;
  milestones: HistoryMilestone[];
  cultureTags: string[];
};

type HistoryMatrix = Record<
  TownSlug,
  Record<TimePeriod, Record<ThemeId, TownHistoryContent>>
>;

const zhouzhuangMorning: Record<ThemeId, TownHistoryContent> = {
  "ink-paper": {
    sectionSubtitle: "墨起清晨",
    lead: "晨雾未散，贞丰里已在橹声中醒来。",
    body:
      "北宋元祐年间，周迪功郎捐地修全福寺，百姓感念恩德，将贞丰里改称周庄。清晨的双桥与南湖最是水墨本色——薄雾笼水、炊烟初起，九百余年古镇肌理在晨光中缓缓浮现。",
    milestones: [
      { era: "北宋", title: "贞丰里更名", detail: "元祐年间周迪功郎修寺，古镇得名周庄" },
      { era: "明代", title: "双桥成形", detail: "世德桥、永安桥相连，成为水乡标志" },
      { era: "近代", title: "故乡入画", detail: "陈逸飞《故乡的回忆》让双桥走向世界" },
    ],
    cultureTags: ["阿婆茶", "摇橹船号子", "昆曲雅韵", "水乡婚俗"],
  },
  cinnabar: {
    sectionSubtitle: "朱墨初开",
    lead: "漕运晨钟响起，商埠一日之计始于晨。",
    body:
      "周庄因寺得名，却因水而富。清晨码头已有货物转运，明清时期这里曾是江南漕运支线重镇。沈万三家族财富传说与全福寺香火，共同奠定了「中国第一水乡」的商业与信仰根基。",
    milestones: [
      { era: "北宋", title: "全福寺肇建", detail: "寺院香火带动聚落扩张" },
      { era: "明代", title: "沈万三传说", detail: "巨富故事与水乡商业记忆交织" },
      { era: "清代", title: "漕运支线", detail: "商贾云集，市镇繁华达顶峰" },
    ],
    cultureTags: ["万三蹄", "水乡婚俗", "阿婆茶", "摇橹船号子"],
  },
  celadon: {
    sectionSubtitle: "青瓷晨露",
    lead: "露湿粉墙，非遗手艺在晨光里苏醒。",
    body:
      "清晨的周庄，阿婆茶飘香、昆曲水磨腔隐约可闻。明清宅邸砖雕门楼在晨光中显出青瓷般温润色调，沈厅、张厅的木雕砖刻记录着手艺世代传承的脉络。",
    milestones: [
      { era: "明代", title: "沈厅营建", detail: "七进五门楼，江南民居营造典范" },
      { era: "清代", title: "砖雕鼎盛", detail: "门楼砖雕工艺代表水乡审美" },
      { era: "当代", title: "非遗传承", detail: "昆曲、阿婆茶等活态保护" },
    ],
    cultureTags: ["昆曲雅韵", "水乡婚俗", "阿婆茶", "万三蹄"],
  },
  "night-canal": {
    sectionSubtitle: "夜航记忆",
    lead: "夜色未褪，晨雾已至——水乡昼夜两幅史卷。",
    body:
      "周庄的夜航传统由来已久。清晨前最后一盏水巷灯火熄灭时，摇橹船已准备迎接新一天。从北宋夜泊到今日夜游，水巷灯火串联起古镇九百余年不间断的水上生活史。",
    milestones: [
      { era: "北宋", title: "水巷聚落", detail: "因水成市，夜泊商船络绎不绝" },
      { era: "明清", title: "夜游雏形", detail: "节庆灯会、水上夜戏渐成风俗" },
      { era: "当代", title: "水乡灯会", detail: "春节灯会延续千年夜游传统" },
    ],
    cultureTags: ["摇橹船号子", "水乡灯会", "昆曲雅韵", "阿婆茶"],
  },
  minimal: {
    sectionSubtitle: "史实 · 晨",
    lead: "1086年，贞丰里改称周庄。",
    body:
      "北宋元祐年间周迪功郎捐地修全福寺，聚落改称周庄。明清留存沈厅、张厅、双桥等大量民居桥梁建筑，是中国保存最完整的水乡古镇之一。",
    milestones: [
      { era: "1086", title: "周庄得名", detail: "周迪功郎修全福寺" },
      { era: "明代", title: "双桥", detail: "世德桥、永安桥" },
      { era: "1986", title: "保护开发", detail: "列入江南水乡保护工程" },
    ],
    cultureTags: ["双桥", "沈厅", "张厅", "全福寺"],
  },
};

const zhouzhuangNoon: Record<ThemeId, TownHistoryContent> = {
  "ink-paper": {
    sectionSubtitle: "日暖墨香",
    lead: "日头正暖，古宅厅堂最宜展卷品读。",
    body:
      "中午时分走进沈厅、张厅，阳光穿过花窗落在金砖地面上，明清大户人家的生活图景徐徐展开。张厅「轿从门前进、船自家中过」的设计，是江南水乡人居智慧的笔墨写照。",
    milestones: [
      { era: "明代", title: "沈厅鼎盛", detail: "沈万三后裔宅邸，江南首富气派" },
      { era: "明代", title: "张厅格局", detail: "前厅后堂、船泊内宅的典范" },
      { era: "清代", title: "市镇繁华", detail: "商贾云集，水乡经济鼎盛期" },
    ],
    cultureTags: ["沈厅", "张厅", "万三蹄", "昆曲雅韵"],
  },
  cinnabar: {
    sectionSubtitle: "盛世金晖",
    lead: "正午市集最喧，商路财货在此交汇。",
    body:
      "明清周庄商贾云集，是太湖流域重要市镇。沈万三财富传说虽掺杂演义，却折射出水乡商业文明的高度。日中游人如织、万三蹄飘香，正是千年商贸古镇最鲜活的正午记忆。",
    milestones: [
      { era: "明代", title: "商业巅峰", detail: "丝绸、粮食等货品水陆转运" },
      { era: "清代", title: "市镇管理", detail: "乡约、会馆等自治体系成熟" },
      { era: "近代", title: "近代转型", detail: "传统商业向近代工商业过渡" },
    ],
    cultureTags: ["万三蹄", "水乡婚俗", "摇橹船号子", "阿婆茶"],
  },
  celadon: {
    sectionSubtitle: "午阳青瓷",
    lead: "正午光线最宜细赏砖雕木刻之美。",
    body:
      "中午参观室内古宅，砖雕门楼的层次与木构的精工一目了然。沈厅的厅堂的营造技艺、张厅的船厅设计，代表江南建筑美学的青瓷般温润与严谨，是活态的建筑博物馆。",
    milestones: [
      { era: "明代", title: "砖雕艺术", detail: "门楼砖雕为江南一绝" },
      { era: "清代", title: "民居群落", detail: "大户宅邸与水巷格局共生" },
      { era: "当代", title: "古建修缮", detail: "科学保护延续原真风貌" },
    ],
    cultureTags: ["昆曲雅韵", "水乡婚俗", "阿婆茶", "摇橹船号子"],
  },
  "night-canal": {
    sectionSubtitle: "日昳水巷",
    lead: "正午船影最长，水巷商路一日中最繁忙。",
    body:
      "历史上周庄正午时摇橹船、商船穿梭不息，运河支线载满江南丝帛与粮食。今日正午游船如织，与数百年前的水上交通图景叠合，水巷仍是古镇运转的主动脉。",
    milestones: [
      { era: "明清", title: "水上商道", detail: "水巷承担主要货运功能" },
      { era: "清代", title: "摇橹传承", detail: "船工号子延续水上劳动记忆" },
      { era: "当代", title: "旅游水巷", detail: "摇橹船成为文化体验载体" },
    ],
    cultureTags: ["摇橹船号子", "万三蹄", "阿婆茶", "水乡婚俗"],
  },
  minimal: {
    sectionSubtitle: "史实 · 午",
    lead: "明清时期为江南漕运重镇。",
    body:
      "周庄明清商贾云集，留存大量明清民居与桥梁。沈厅、张厅为代表性大户宅邸，双桥为标志性景观，构成完整水乡人居样本。",
    milestones: [
      { era: "明代", title: "沈厅张厅", detail: "大户宅邸代表" },
      { era: "清代", title: "商业市镇", detail: "漕运支线重镇" },
      { era: "2007", title: "5A景区", detail: "国家5A级旅游景区" },
    ],
    cultureTags: ["双桥", "沈厅", "南湖秋月", "全福寺"],
  },
};

const zhouzhuangEvening: Record<ThemeId, TownHistoryContent> = {
  "ink-paper": {
    sectionSubtitle: "暮写岁华",
    lead: "斜阳为双桥镀上最后一笔金粉。",
    body:
      "傍晚的南湖秋月最负盛名——夕阳熔金、桥影横波，是文人笔下千年不变的江南暮色。明清古镇在斜阳中显出沧桑与温柔，沈厅的剪影与归舟的欸乃，构成水乡黄昏的经典叙事。",
    milestones: [
      { era: "明代", title: "南湖胜景", detail: "赏月、观落日自古有之" },
      { era: "近代", title: "画家驻足", detail: "众多画家以周庄黄昏入画" },
      { era: "当代", title: "摄影圣地", detail: "黄昏双桥为摄影黄金时段" },
    ],
    cultureTags: ["南湖秋月", "双桥", "摇橹船号子", "昆曲雅韵"],
  },
  cinnabar: {
    sectionSubtitle: "斜阳朱栏",
    lead: "暮色里，归舟载着一日商贸余温。",
    body:
      "傍晚码头收市，商船归港，市镇从喧嚣转入宁静。明清周庄的日暮，是账簿合上、酒楼灯火初上的时刻。今日黄昏游客登桥远眺，仍可感受千年市镇从繁华转入夜色的节奏。",
    milestones: [
      { era: "清代", title: "傍晚市集", detail: "临水酒楼、茶肆傍晚最盛" },
      { era: "近代", title: "漕运衰落", detail: "近代交通变革冲击水运商业" },
      { era: "当代", title: "文旅转型", detail: "黄昏游览成为经典路线" },
    ],
    cultureTags: ["万三蹄", "阿婆茶", "水乡婚俗", "摇橹船号子"],
  },
  celadon: {
    sectionSubtitle: "暮色青瓷",
    lead: "夕照粉墙，砖雕纹理在暖光中愈发清晰。",
    body:
      "傍晚光线斜照古宅立面，粉墙黛瓦呈现青瓷釉色般的层次。沈厅门楼砖雕、张厅船厅在暮色中更显工艺精妙，是解读江南建筑史的最佳时段。",
    milestones: [
      { era: "明代", title: "建筑美学", detail: "夕阳凸显立面比例与装饰" },
      { era: "清代", title: "文人题咏", detail: "历代文人暮游题诗不绝" },
      { era: "当代", title: "光影保护", detail: "科学照明兼顾保护与观赏" },
    ],
    cultureTags: ["昆曲雅韵", "沈厅", "张厅", "水乡婚俗"],
  },
  "night-canal": {
    sectionSubtitle: "黄昏入夜",
    lead: "日暮水巷，灯火次第亮起的第一刻最动人。",
    body:
      "周庄傍晚是昼夜交替的仪式：游船归港、水巷灯笼点亮、夜游即将开始。从古代节庆黄昏放灯到今日夜游经济，暮色中的周庄连接着传统水巷生活与现代文旅体验。",
    milestones: [
      { era: "明清", title: "黄昏放灯", detail: "节庆前夕水巷灯笼高挂" },
      { era: "近代", title: "夜游萌芽", detail: "中秋赏月、水巷夜泛传统" },
      { era: "当代", title: "夜游周庄", detail: "16:00后夜游票正式开放" },
    ],
    cultureTags: ["南湖秋月", "水乡灯会", "摇橹船号子", "夜游周庄"],
  },
  minimal: {
    sectionSubtitle: "史实 · 暮",
    lead: "傍晚为古镇观景黄金时段。",
    body:
      "南湖秋月、双桥夕照为周庄经典景致。明清建筑在斜阳下呈现完整轮廓，是摄影与漫步的热门时段。15:00后可购夜游票入园。",
    milestones: [
      { era: "历代", title: "南湖秋月", detail: "赏月胜地" },
      { era: "当代", title: "夜游开放", detail: "夜间游览业态" },
      { era: "1980s", title: "古镇保护", detail: "水乡古镇保护利用起步" },
    ],
    cultureTags: ["南湖秋月", "双桥", "摇橹船", "夜游"],
  },
};

const zhouzhuangNight: Record<ThemeId, TownHistoryContent> = {
  "ink-paper": {
    sectionSubtitle: "灯影史卷",
    lead: "夜深了，水巷灯火仍写着未完的诗篇。",
    body:
      "夜游周庄，灯影桨声交织成另一部水乡史书。明清时期节庆灯会、水上夜戏，与今日夜游水巷一脉相承。迷楼中柳亚子等文人夜话，更添近代文化层积。",
    milestones: [
      { era: "明清", title: "水乡灯会", detail: "春节元宵灯火映波" },
      { era: "民国", title: "迷楼雅集", detail: "南社诗人夜宿题咏" },
      { era: "当代", title: "夜游品牌", detail: "周庄夜游成为全国示范" },
    ],
    cultureTags: ["水乡灯会", "昆曲雅韵", "夜游周庄", "摇橹船号子"],
  },
  cinnabar: {
    sectionSubtitle: "夜泊繁华",
    lead: "夜色里，酒楼灯火延续白昼商贸余韵。",
    body:
      "历史上水乡夜间并未沉寂——酒楼、茶馆、灯会构成夜间经济。周庄夜游票、水巷灯市，让明清「不夜水镇」的记忆在当代重现，夜间消费成为古镇经济新支柱。",
    milestones: [
      { era: "清代", title: "夜间市集", detail: "节庆期间夜市通宵" },
      { era: "民国", title: "文人夜话", detail: "迷楼等场所文化社交" },
      { era: "当代", title: "夜游经济", detail: "夜间文旅产业链成熟" },
    ],
    cultureTags: ["万三蹄", "水乡灯会", "夜游周庄", "阿婆茶"],
  },
  celadon: {
    sectionSubtitle: "夜韵青瓷",
    lead: "夜幕下，昆曲水磨腔是最柔的夜风。",
    body:
      "夜间周庄常有昆曲演出，水磨腔与水面月色相映。传统夜戏、阿婆茶夜话，构成水乡夜间文化生态。古宅在灯光映照下呈现与白日不同的静谧美感。",
    milestones: [
      { era: "清代", title: "昆曲夜戏", detail: "临水戏台夜间演出传统" },
      { era: "民国", title: "文化夜集", detail: "文人雅集延续夜间文脉" },
      { era: "当代", title: "非遗夜展", detail: "夜间非遗展演常态化" },
    ],
    cultureTags: ["昆曲雅韵", "阿婆茶", "水乡灯会", "水乡婚俗"],
  },
  "night-canal": {
    sectionSubtitle: "夜航千年",
    lead: "华灯初上，水巷进入另一段时空。",
    body:
      "夜色水乡是周庄最具辨识度的历史面孔之一。运河灯影、摇橹夜航、红灯高挂的水巷，从古代夜泊到西栅式夜游，江南水乡夜间生活方式在此有完整延续。",
    milestones: [
      { era: "唐宋", title: "夜泊习俗", detail: "商船夜泊水巷成常态" },
      { era: "明清", title: "灯会夜戏", detail: "节庆夜间水上活动繁盛" },
      { era: "当代", title: "夜游标杆", detail: "全国水乡夜游示范古镇" },
    ],
    cultureTags: ["夜游周庄", "水乡灯会", "摇橹船号子", "南湖秋月"],
  },
  minimal: {
    sectionSubtitle: "史实 · 夜",
    lead: "16:00后夜游票入园。",
    body:
      "周庄夜游水巷、灯会节庆延续千年夜间传统。迷楼等近代文化遗存见证文人夜生活。夜间开放景点与摇橹船体验，构成完整夜游产品。",
    milestones: [
      { era: "明清", title: "灯会", detail: "春节元宵水上灯会" },
      { era: "民国", title: "迷楼", detail: "南社文人活动场所" },
      { era: "当代", title: "夜游票", detail: "16:00后专用夜游门票" },
    ],
    cultureTags: ["夜游", "水乡灯会", "迷楼", "昆曲"],
  },
};

const wuzhenMorning: Record<ThemeId, TownHistoryContent> = {
  "ink-paper": {
    sectionSubtitle: "墨起东栅",
    lead: "晨市炊烟起，乌镇在橹声中睁开双眼。",
    body:
      "乌镇古称乌墩、青墩，新石器时代已有先民聚居。清晨东栅早市是最活态的历史切片——蓝印花布晾晒场、沿河早茶，千年运河重镇的生活节奏在晨光里与古时并无二致。",
    milestones: [
      { era: "新石器", title: "先民聚居", detail: "考古证实早期人类活动" },
      { era: "南宋", title: "运河重镇", detail: "京杭大运河带动市镇兴起" },
      { era: "当代", title: "东栅晨市", detail: "原汁原味早市体验保留" },
    ],
    cultureTags: ["蓝印花布", "早市烟火", "三白酒", "姑嫂饼"],
  },
  cinnabar: {
    sectionSubtitle: "漕运晨开",
    lead: "运河晨雾中，商船已整装待发。",
    body:
      "乌镇因运河而兴，清晨是漕运码头最忙碌的时刻。南宋起成为转运节点，明清商贾云集。东栅晨间货物装卸、酱园开工，延续着千年商业水镇的早晨节奏。",
    milestones: [
      { era: "南宋", title: "市镇形成", detail: "运河漕运带动聚落扩张" },
      { era: "明清", title: "商贾繁盛", detail: "酱园、染坊等产业兴起" },
      { era: "清代", title: "水陆码头", detail: "东栅为重要商贸节点" },
    ],
    cultureTags: ["桐乡花鼓戏", "三白酒", "乌镇酱鸭", "蓝印花布"],
  },
  celadon: {
    sectionSubtitle: "青瓷晨染",
    lead: "晨光正好，晒场蓝印花纹渐显。",
    body:
      "清晨宏源泰染坊晒场最为壮观，蓝印花布在晨光中呈现青瓷色调。传统染缬技艺传承数百年，清晨开工染制是乌镇非遗日常，也是可读性最强的活态历史。",
    milestones: [
      { era: "清代", title: "染坊兴盛", detail: "宏源泰等染坊闻名江南" },
      { era: "近代", title: "工艺传承", detail: "蓝印花布技艺代代相传" },
      { era: "当代", title: "非遗展示", detail: "染坊景区化保护与展演" },
    ],
    cultureTags: ["蓝印花布", "评书弹词", "姑嫂饼", "定胜糕"],
  },
  "night-canal": {
    sectionSubtitle: "晨航接续",
    lead: "夜航船刚靠岸，晨市便接过一日序幕。",
    body:
      "乌镇水巷昼夜不息。清晨前运河仍有夜航船只抵达，东栅早市随即开张。从古代夜泊到当代24小时文旅，乌镇的水上交通史在晨昏交替中从未中断。",
    milestones: [
      { era: "明清", title: "夜泊商船", detail: "运河夜航补给水镇" },
      { era: "近代", title: "早市形成", detail: "晨间集市沿运河展开" },
      { era: "当代", title: "全时文旅", detail: "昼夜业态互补发展" },
    ],
    cultureTags: ["早市烟火", "摇橹船", "三白酒", "蓝印花布"],
  },
  minimal: {
    sectionSubtitle: "史实 · 晨",
    lead: "东栅 07:00 开园，早市体验原汁原味生活。",
    body:
      "乌镇新石器时代已有先民聚居，南宋起为运河重镇。东栅保留较多原住民生活场景，清晨早市是了解古镇日常的最佳窗口。",
    milestones: [
      { era: "史前", title: "先民遗址", detail: "新石器时代聚居" },
      { era: "南宋", title: "乌墩改名", detail: "市镇沿运河发展" },
      { era: "当代", title: "东栅保护", detail: "生活态景区保护模式" },
    ],
    cultureTags: ["东栅", "早市", "宏源泰染坊", "三白酒坊"],
  },
};

const wuzhenNoon: Record<ThemeId, TownHistoryContent> = {
  "ink-paper": {
    sectionSubtitle: "日暖书卷",
    lead: "正午宜入昭明书院，展卷读千年。",
    body:
      "中午参观木心美术馆、昭明书院，室内文化空间避开日晒。乌镇的历史不仅是运河商业，更是文人文脉——昭明太子读书传说、木心文学遗产，构成水乡精神海拔。",
    milestones: [
      { era: "南朝", title: "昭明传说", detail: "昭明太子与书院渊源" },
      { era: "明清", title: "书院教育", detail: "私塾书院遍布市镇" },
      { era: "当代", title: "木心美术馆", detail: "当代文学与艺术地标" },
    ],
    cultureTags: ["昭明书院", "木心美术馆", "评书弹词", "乌镇戏剧节"],
  },
  cinnabar: {
    sectionSubtitle: "正午商埠",
    lead: "日头正盛，酱园染坊满负荷运转。",
    body:
      "乌镇正午是产业古镇最忙碌的时刻。明清酱园、染坊、丝行白日开工，运河船只装卸繁忙。今日中午游览染坊、酒坊，仍可感受传统工商业在时间中留下的气味与节奏。",
    milestones: [
      { era: "明清", title: "产业鼎盛", detail: "染、酱、丝等多业并举" },
      { era: "清代", title: "商号林立", detail: "沿街商铺鳞次栉比" },
      { era: "近代", title: "工商转型", detail: "传统手工业近代化尝试" },
    ],
    cultureTags: ["乌镇酱鸭", "三白酒", "蓝印花布", "桐乡花鼓戏"],
  },
  celadon: {
    sectionSubtitle: "午阳匠心",
    lead: "正午光线，最适合细赏染缬与木雕。",
    body:
      "中午在宏源泰染坊、传统作坊参观，工匠劳作场景清晰可见。蓝印花布、姑嫂饼制作等地道手艺，是乌镇青瓷般温润气质的物质载体，正午是体验非遗的最佳时段。",
    milestones: [
      { era: "清代", title: "染缬高峰", detail: "蓝印花布远销各地" },
      { era: "近代", title: "手工业传承", detail: "家庭作坊世代相传" },
      { era: "当代", title: "工坊旅游", detail: "非遗工坊对外展示" },
    ],
    cultureTags: ["蓝印花布", "姑嫂饼", "定胜糕", "评书弹词"],
  },
  "night-canal": {
    sectionSubtitle: "日昳运河",
    lead: "正午运河船影密集，水路仍是古镇主动脉。",
    body:
      "历史上乌镇正午运河船只密度最高，水陆转运昼夜不停。今日中午游船穿梭西栅、东栅，与古时商船络绎的景象叠合，水乡交通史在正午阳光下最为直观。",
    milestones: [
      { era: "明清", title: "漕运枢纽", detail: "京杭大运河关键节点" },
      { era: "清代", title: "码头繁忙", detail: "白日航运峰值时段" },
      { era: "当代", title: "景区水巷", detail: "游船体验传承水上记忆" },
    ],
    cultureTags: ["摇橹船", "运河文化", "三白酒", "蓝印花布"],
  },
  minimal: {
    sectionSubtitle: "史实 · 午",
    lead: "东西栅联票一日有效，适合深度游览。",
    body:
      "乌镇南宋起为运河重镇，明清商贾繁盛。中午适合参观宏源泰染坊、木心美术馆等室内景点。2014年起为世界互联网大会永久会址。",
    milestones: [
      { era: "南宋", title: "运河重镇", detail: "因河成市" },
      { era: "2014", title: "互联网大会", detail: "永久会址落户乌镇" },
      { era: "当代", title: "5A景区", detail: "东西栅联动发展" },
    ],
    cultureTags: ["西栅", "木心美术馆", "宏源泰染坊", "昭明书院"],
  },
};

const wuzhenEvening: Record<ThemeId, TownHistoryContent> = {
  "ink-paper": {
    sectionSubtitle: "暮染水巷",
    lead: "斜阳把西栅染成一幅水墨长卷。",
    body:
      "傍晚西栅临水街巷光影最佳，粉墙黛瓦在暖色天光中如同宣纸上的淡墨。乌镇黄昏是摄影与漫步的黄金时刻，也是理解「枕水人家」空间美学的最佳时段。",
    milestones: [
      { era: "明清", title: "枕水格局", detail: "临水民居黄昏景致绝佳" },
      { era: "近代", title: "画家题材", detail: "水乡黄昏屡入丹青" },
      { era: "当代", title: "黄昏路线", detail: "官方推荐傍晚游览动线" },
    ],
    cultureTags: ["西栅", "评书弹词", "蓝印花布", "乌镇戏剧节"],
  },
  cinnabar: {
    sectionSubtitle: "斜阳商归",
    lead: "暮色里，码头收市，酒楼灯火初上。",
    body:
      "傍晚是乌镇从商贸白昼转入夜间生活的节点。历史上酱园收工、商船归港，临水酒楼点亮灯笼。今日西栅傍晚入园，可体验从黄昏到夜景的完整过渡，感受市镇昼夜节律。",
    milestones: [
      { era: "清代", title: "傍晚收市", detail: "码头白日营业结束" },
      { era: "近代", title: "酒楼文化", detail: "临水餐饮傍晚最盛" },
      { era: "当代", title: "西栅黄昏", detail: "傍晚入园含夜游体验" },
    ],
    cultureTags: ["乌镇酱鸭", "三白酒", "桐乡花鼓戏", "姑嫂饼"],
  },
  celadon: {
    sectionSubtitle: "暮色青瓷",
    lead: "夕照染坊，蓝印布纹如釉色流转。",
    body:
      "傍晚染坊晒场在斜阳下呈现独特色泽，是乌镇非遗景观的高光时刻。手工技艺在暮色中仍有余温，与古建筑立面相映，构成青瓷美学与匠人精神的黄昏合奏。",
    milestones: [
      { era: "清代", title: "晒场景观", detail: "傍晚晒场为经典画面" },
      { era: "近代", title: "工艺美学", detail: "染缬纹样体现江南审美" },
      { era: "当代", title: "文创转化", detail: "蓝印花布文创产品兴盛" },
    ],
    cultureTags: ["蓝印花布", "姑嫂饼", "定胜糕", "评书弹词"],
  },
  "night-canal": {
    sectionSubtitle: "黄昏入夜",
    lead: "西栅傍晚，是灯火序曲奏响的时刻。",
    body:
      "乌镇西栅傍晚入园，亲历从斜阳到华灯的历史性过渡。明清水镇夜间生活与当代夜景经济在此无缝衔接，黄昏一小时浓缩了水乡昼夜两幅面孔。",
    milestones: [
      { era: "明清", title: "黄昏点灯", detail: "水巷灯笼傍晚亮起" },
      { era: "近代", title: "夜生活萌芽", detail: "戏台、酒楼夜间开放" },
      { era: "当代", title: "西栅夜景", detail: "夜景全国知名" },
    ],
    cultureTags: ["西栅夜景", "乌镇戏剧节", "评书弹词", "蓝印花布"],
  },
  minimal: {
    sectionSubtitle: "史实 · 暮",
    lead: "西栅门票含夜游，傍晚入园最佳。",
    body:
      "傍晚西栅临水街巷光影适合摄影。乌镇从南宋运河重镇发展为当代文旅标杆，黄昏是体验古镇空间美的推荐时段。",
    milestones: [
      { era: "明清", title: "西栅聚落", detail: "临水街区格局完整" },
      { era: "2007", title: "西栅开放", detail: "整体保护性开发" },
      { era: "当代", title: "夜景品牌", detail: "西栅夜景享誉全国" },
    ],
    cultureTags: ["西栅", "运河", "夜景", "戏剧节"],
  },
};

const wuzhenNight: Record<ThemeId, TownHistoryContent> = {
  "ink-paper": {
    sectionSubtitle: "灯影诗境",
    lead: "夜深了，戏剧与文学在水乡同时上演。",
    body:
      "夜间乌镇是另一部史书：西栅灯火、戏剧节街头演出、评书弹词夜场。木心笔下的水乡夜色、戏剧节的艺术狂欢，让千年古镇在夜幕中持续书写当代篇章。",
    milestones: [
      { era: "明清", title: "夜戏传统", detail: "临水戏台夜间演出" },
      { era: "2013", title: "戏剧节", detail: "乌镇戏剧节创立" },
      { era: "当代", title: "文学地标", detail: "木心美术馆夜间文化" },
    ],
    cultureTags: ["乌镇戏剧节", "评书弹词", "西栅夜景", "桐乡花鼓戏"],
  },
  cinnabar: {
    sectionSubtitle: "夜泊商灯",
    lead: "华灯点亮，夜间经济接续白昼商贸。",
    body:
      "乌镇夜间并未沉寂——酒楼、酒吧、夜游产品构成完整夜间产业链。从古代运河夜泊到世界互联网大会夜间活动，乌镇夜间经济是古镇历史中最具当代活力的篇章。",
    milestones: [
      { era: "明清", title: "夜市灯会", detail: "节庆夜间市集繁盛" },
      { era: "2014", title: "互联网大会", detail: "国际盛会夜间议程" },
      { era: "当代", title: "夜游收入", detail: "夜间文旅占显著比重" },
    ],
    cultureTags: ["西栅夜游", "三白酒", "乌镇酱鸭", "互联网大会"],
  },
  celadon: {
    sectionSubtitle: "夜韵匠心",
    lead: "夜幕下，古戏台水磨腔最动人心弦。",
    body:
      "夜间乌镇常有花鼓戏、评书等演出，传统曲艺在灯火中传承。非遗夜间展演与手工市集，让青瓷般温润的民间艺术在夜色中散发独特魅力。",
    milestones: [
      { era: "清代", title: "花鼓戏", detail: "民间戏曲夜间演出" },
      { era: "近代", title: "评书场", detail: "夜间曲艺表演场所" },
      { era: "当代", title: "戏剧节", detail: "国际戏剧夜间展演" },
    ],
    cultureTags: ["桐乡花鼓戏", "评书弹词", "蓝印花布", "乌镇戏剧节"],
  },
  "night-canal": {
    sectionSubtitle: "夜航乌镇",
    lead: "灯火运河，乌镇夜景冠绝江南。",
    body:
      "西栅夜景是乌镇历史面孔中最璀璨的一张。运河灯影、桥洞光影、民宿灯火层层叠叠，从古代「夜泊乌镇」到今日夜景旅游标杆，夜间水乡生活方式在此有最完整呈现。",
    milestones: [
      { era: "明清", title: "运河夜航", detail: "夜间船只灯火相望" },
      { era: "近代", title: "夜景审美", detail: "水乡夜景进入大众认知" },
      { era: "当代", title: "夜景标杆", detail: "全国水乡夜游示范" },
    ],
    cultureTags: ["西栅夜景", "运河夜游", "乌镇戏剧节", "评书弹词"],
  },
  minimal: {
    sectionSubtitle: "史实 · 夜",
    lead: "西栅开放至 22:00，夜景全国知名。",
    body:
      "乌镇夜间有西栅夜景、戏剧节、互联网大会等活动。2013年戏剧节、2014年互联网大会永久会址，标志古镇进入当代文化高地。",
    milestones: [
      { era: "2013", title: "戏剧节", detail: "乌镇戏剧节创办" },
      { era: "2014", title: "互联网大会", detail: "永久会址" },
      { era: "当代", title: "夜景旅游", detail: "西栅夜景品牌" },
    ],
    cultureTags: ["戏剧节", "互联网大会", "西栅夜景", "木心美术馆"],
  },
};

const hexiaMorning: Record<ThemeId, TownHistoryContent> = {
  "ink-paper": {
    sectionSubtitle: "墨起漕运",
    lead: "晨钟古文楼，淮扬早茶揭开一日序幕。",
    body:
      "河下清晨最宜古文楼品早茶、茶馓。春秋末伍子胥开凿邗沟，运河晨雾中漕运千年不息。早晨运河步道薄雾轻笼，是读懂「因运而兴」的最佳时刻。",
    milestones: [
      { era: "春秋", title: "邗沟开凿", detail: "伍子胥开凿，运河肇始" },
      { era: "明清", title: "漕运鼎盛", detail: "盐运要冲，商贾云集" },
      { era: "当代", title: "早茶习俗", detail: "古文楼早茶传承淮扬味" },
    ],
    cultureTags: ["淮扬菜系", "茶馓", "古文楼", "漕运文化"],
  },
  cinnabar: {
    sectionSubtitle: "漕运晨开",
    lead: "清晨码头，盐包与漕粮已开始转运。",
    body:
      "河下明清为南北盐运要冲，清晨是漕运码头最繁忙时段。商贾云集、货物集散，运河晨雾中的河下曾是江淮经济命脉上的关键节点。",
    milestones: [
      { era: "明清", title: "盐运枢纽", detail: "南北盐运必经之地" },
      { era: "清代", title: "商业繁盛", detail: "客栈、粮行、盐号林立" },
      { era: "近代", title: "漕运衰落", detail: "近代交通变革冲击水运" },
    ],
    cultureTags: ["漕运文化", "淮扬菜系", "科举文化", "蒲菜"],
  },
  celadon: {
    sectionSubtitle: "青瓷晨膳",
    lead: "晨光里，淮扬厨艺在早茶中显露真章。",
    body:
      "清晨河下是淮扬美食的活态博物馆。茶馓、蒲菜、淮扬早点，在晨光中呈现青瓷般精致的烹饪美学。淮扬菜发源于此，早晨味蕾之旅即是一部饮食文化史。",
    milestones: [
      { era: "明清", title: "淮扬发源", detail: "淮扬菜在此形成体系" },
      { era: "清代", title: "官府菜", detail: "科举官员推动菜系精进" },
      { era: "当代", title: "美食之都", detail: "淮扬菜非遗保护传承" },
    ],
    cultureTags: ["淮扬菜系", "茶馓", "蒲菜", "古文楼"],
  },
  "night-canal": {
    sectionSubtitle: "晨航漕河",
    lead: "夜航船刚靠岸，晨市便接过漕运脉搏。",
    body:
      "运河昼夜通航，河下清晨前仍有夜航船只抵达。从古代漕运夜航到当代运河旅游，淮安段运河在晨昏交替中延续着2500余年水上交通史。",
    milestones: [
      { era: "春秋", title: "邗沟", detail: "中国最早运河段之一" },
      { era: "明清", title: "夜航漕船", detail: "漕运昼夜不息" },
      { era: "当代", title: "运河旅游", detail: "运河文化带建设" },
    ],
    cultureTags: ["漕运博物馆", "运河步道", "茶馓", "淮扬菜系"],
  },
  minimal: {
    sectionSubtitle: "史实 · 晨",
    lead: "古镇街区免费开放，古文楼早茶地道。",
    body:
      "河下因邗沟漕运而兴，距今2500余年。早晨推荐古文楼早茶、茶馓，沿运河步道感受漕运古镇的清晨肌理。",
    milestones: [
      { era: "春秋", title: "邗沟", detail: "伍子胥开凿" },
      { era: "明清", title: "漕运重镇", detail: "盐运要冲" },
      { era: "当代", title: "5A古镇", detail: "国家5A级旅游景区" },
    ],
    cultureTags: ["古文楼", "漕运博物馆", "吴承恩故居", "状元楼"],
  },
};

const hexiaNoon: Record<ThemeId, TownHistoryContent> = {
  "ink-paper": {
    sectionSubtitle: "日暖文脉",
    lead: "正午宜入故居与博物馆，展卷读千年科举。",
    body:
      "中午参观吴承恩故居、漕运博物馆，室内文化空间避开日晒。河下走出67名进士、123名举人，科举文化与《西游记》创作在此交织，正午深度游览最能读懂文脉厚度。",
    milestones: [
      { era: "明清", title: "进士辈出", detail: "67名进士、123名举人" },
      { era: "明代", title: "吴承恩", detail: "在此创作《西游记》" },
      { era: "当代", title: "博物馆群", detail: "漕运、科举专题博物馆" },
    ],
    cultureTags: ["科举文化", "西游记文化", "漕运文化", "淮扬菜系"],
  },
  cinnabar: {
    sectionSubtitle: "正午盐运",
    lead: "日头正盛，盐号粮行一日中最繁忙。",
    body:
      "河下正午是明清商业白昼的峰值。盐运、粮运、漕运在古镇交汇，商号林立、账本翻动。今日中午游览古街，仍可感受江淮商贸重镇的历史气场。",
    milestones: [
      { era: "明清", title: "盐运中枢", detail: "两淮盐运重要节点" },
      { era: "清代", title: "商业街区", detail: "古街商铺格局保留" },
      { era: "近代", title: "经济转型", detail: "漕运衰落后的产业调整" },
    ],
    cultureTags: ["漕运文化", "淮扬菜系", "科举文化", "蒲菜"],
  },
  celadon: {
    sectionSubtitle: "午阳雅馔",
    lead: "正午淮扬宴，是青瓷般精致的味觉史。",
    body:
      "中午品尝淮扬名菜，河下作为淮扬菜发源地，正午宴席最能体现「和精清新」的烹饪哲学。蒲菜、茶馓等在地食材，承载千年饮食文脉。",
    milestones: [
      { era: "明清", title: "菜系成形", detail: "淮扬菜体系确立" },
      { era: "清代", title: "官府影响", detail: "科举文化推动饮食精进" },
      { era: "当代", title: "非遗美食", detail: "淮扬菜制作技艺保护" },
    ],
    cultureTags: ["淮扬菜系", "蒲菜", "茶馓", "科举文化"],
  },
  "night-canal": {
    sectionSubtitle: "日昳运河",
    lead: "正午运河船影密集，漕运脉搏最为强劲。",
    body:
      "历史上河下正午运河船只密度最高，漕运盐运白日峰值。今日中午沿运河步道，仍可感受千年水运动脉在正午阳光下的历史重量。",
    milestones: [
      { era: "明清", title: "漕运峰值", detail: "白日航运最繁忙" },
      { era: "清代", title: "码头设施", detail: "仓储、码头设施完备" },
      { era: "当代", title: "运河公园", detail: "漕运文化展示带" },
    ],
    cultureTags: ["漕运博物馆", "运河文化", "淮扬菜系", "科举文化"],
  },
  minimal: {
    sectionSubtitle: "史实 · 午",
    lead: "中午参观吴承恩故居、漕运博物馆。",
    body:
      "河下明清为南北盐运要冲，67名进士、123名举人。吴承恩在此创作《西游记》，淮扬菜在此发源。景点联票约¥50。",
    milestones: [
      { era: "明清", title: "科举之乡", detail: "进士举人众多" },
      { era: "明代", title: "西游记", detail: "吴承恩创作地" },
      { era: "当代", title: "淮扬源头", detail: "淮扬菜发源地" },
    ],
    cultureTags: ["吴承恩故居", "漕运博物馆", "状元楼", "古文楼"],
  },
};

const hexiaEvening: Record<ThemeId, TownHistoryContent> = {
  "ink-paper": {
    sectionSubtitle: "暮写漕韵",
    lead: "斜阳运河，古街如画，进士故里入暮。",
    body:
      "傍晚沿运河漫步，夕阳为古街粉墙镀上暖色，是河下最具诗意的历史面孔。明清科举士子归乡漫步运河畔的画面，在黄昏光影中仿佛仍可触摸。",
    milestones: [
      { era: "明清", title: "士子归乡", detail: "科举及第者返乡惯例" },
      { era: "清代", title: "运河夕照", detail: "漕运古镇黄昏景观" },
      { era: "当代", title: "黄昏摄影", detail: "运河步道傍晚推荐" },
    ],
    cultureTags: ["科举文化", "漕运文化", "淮扬菜系", "西游记文化"],
  },
  cinnabar: {
    sectionSubtitle: "斜阳盐埠",
    lead: "暮色里，码头收市，古街酒楼灯火初上。",
    body:
      "傍晚河下从商贸白昼转入夜间生活。历史上盐号收工、漕船归港，古街酒楼点亮灯笼。今日傍晚运河漫步，可感受江淮市镇昼夜交替的历史节奏。",
    milestones: [
      { era: "清代", title: "傍晚收市", detail: "码头白日营业结束" },
      { era: "近代", title: "漕运衰落", detail: "近代交通变革" },
      { era: "当代", title: "文旅黄昏", detail: "傍晚游览官方推荐" },
    ],
    cultureTags: ["淮扬菜系", "漕运文化", "茶馓", "蒲菜"],
  },
  celadon: {
    sectionSubtitle: "暮色青瓷",
    lead: "夕照古街，淮扬韵味在暮色中愈发醇厚。",
    body:
      "傍晚河下古街在斜阳中呈现温润色调，青瓷般雅致的街市格局与淮扬饮食文化中「清淡精致」的美学在暮色里高度统一。",
    milestones: [
      { era: "明清", title: "古街格局", detail: "街巷尺度保存完整" },
      { era: "清代", title: "饮食文脉", detail: "淮扬菜与市井生活交融" },
      { era: "当代", title: "街区保护", detail: "古街风貌整体保护" },
    ],
    cultureTags: ["淮扬菜系", "茶馓", "蒲菜", "科举文化"],
  },
  "night-canal": {
    sectionSubtitle: "黄昏运河",
    lead: "运河暮色，是漕运史最具画面感的一页。",
    body:
      "河下傍晚运河步道夕阳如画，是2500年漕运史最温柔的注脚。从邗沟开凿到明清盐运，黄昏运河见证过无数商船归港，今日仍是古镇最具历史感的时刻。",
    milestones: [
      { era: "春秋", title: "邗沟夕照", detail: "古老运河段的黄昏景观" },
      { era: "明清", title: "归港时刻", detail: "傍晚漕船集中抵达" },
      { era: "当代", title: "运河步道", detail: "傍晚漫步官方推荐" },
    ],
    cultureTags: ["漕运博物馆", "运河文化", "科举文化", "淮扬菜系"],
  },
  minimal: {
    sectionSubtitle: "史实 · 暮",
    lead: "傍晚沿运河漫步，景点 17:30 闭园。",
    body:
      "河下傍晚运河夕阳为经典景观。明清漕运鼎盛时期的市镇风貌在黄昏中最易感知，建议在此前完成室内景点参观。",
    milestones: [
      { era: "明清", title: "运河古镇", detail: "因运而兴" },
      { era: "清代", title: "闭园时间", detail: "景点 17:30 闭园" },
      { era: "当代", title: "街区开放", detail: "古镇街区全天开放" },
    ],
    cultureTags: ["运河", "古街", "状元楼", "古文楼"],
  },
};

const hexiaNight: Record<ThemeId, TownHistoryContent> = {
  "ink-paper": {
    sectionSubtitle: "灯影淮扬",
    lead: "夜深了，古街红灯与淮扬夜味写就另一部史。",
    body:
      "夜间河下古街灯笼高挂，淮扬夜宵飘香。科举士子夜读、商贾夜宴的历史记忆，与今日夜游古街、品淮扬夜味形成跨越千年的呼应。",
    milestones: [
      { era: "明清", title: "士子夜读", detail: "科举文化夜间学习传统" },
      { era: "清代", title: "夜市小吃", detail: "淮扬夜宵文化兴盛" },
      { era: "当代", title: "夜游古街", detail: "夜间街区免费开放" },
    ],
    cultureTags: ["淮扬菜系", "茶馓", "科举文化", "西游记文化"],
  },
  cinnabar: {
    sectionSubtitle: "夜泊盐埠",
    lead: "华灯古街，夜间商贸与饮食延续白昼繁华。",
    body:
      "河下夜间古街并未沉寂——淮扬酒楼、夜宵摊贩构成夜间经济。历史上盐商夜宴、漕运相关人员夜宿客栈，夜间仍是江淮商贸网络活跃时段。",
    milestones: [
      { era: "清代", title: "盐商夜宴", detail: "淮扬宴席夜间举办" },
      { era: "近代", title: "客栈文化", detail: "商旅夜宿古镇" },
      { era: "当代", title: "夜宵经济", detail: "淮扬夜宵品牌" },
    ],
    cultureTags: ["淮扬菜系", "漕运文化", "蒲菜", "茶馓"],
  },
  celadon: {
    sectionSubtitle: "夜韵淮扬",
    lead: "夜幕下，一盏清茶配茶馓，最是运河夜话。",
    body:
      "夜间河下品淮扬茶点，青瓷般精致的茶馓与清淡茶汤，是运河古镇夜间文化的味觉表达。传统夜宵技艺在夜色中传承，构成独特的淮扬夜间饮食史。",
    milestones: [
      { era: "清代", title: "茶馓技艺", detail: "传统油炸茶点" },
      { era: "近代", title: "夜宵习俗", detail: "淮扬夜间饮食传统" },
      { era: "当代", title: "美食夜游", detail: "夜游+美食体验路线" },
    ],
    cultureTags: ["茶馓", "淮扬菜系", "蒲菜", "古文楼"],
  },
  "night-canal": {
    sectionSubtitle: "夜航漕河",
    lead: "红灯古街，运河夜色中最暖的一抹。",
    body:
      "夜间河下古街红灯高挂，运河在夜色中静静流淌。2500年漕运史在夜幕中显得深沉而悠远，从夜航漕船到今日夜游古街，运河夜间面孔始终鲜明。",
    milestones: [
      { era: "春秋", title: "邗沟夜航", detail: "古老运河夜间通航" },
      { era: "明清", title: "漕运夜泊", detail: "商船夜宿古镇码头" },
      { era: "当代", title: "夜游古街", detail: "夜间红灯古街景观" },
    ],
    cultureTags: ["运河夜游", "红灯古街", "淮扬菜系", "漕运文化"],
  },
  minimal: {
    sectionSubtitle: "史实 · 夜",
    lead: "夜间古街灯笼高挂，街区全天开放。",
    body:
      "河下夜间古街免费开放，淮扬夜宵值得体验。吴承恩故居等景点夜间闭园，街区夜游可品淮扬夜味、观红灯古街。",
    milestones: [
      { era: "明清", title: "古街夜市", detail: "夜间市集传统" },
      { era: "清代", title: "淮扬夜宵", detail: "夜间饮食文化" },
      { era: "当代", title: "夜游开放", detail: "街区24小时开放" },
    ],
    cultureTags: ["古街", "淮扬菜", "茶馓", "夜游"],
  },
};

const HISTORY_MATRIX: HistoryMatrix = {
  zhouzhuang: {
    morning: zhouzhuangMorning,
    noon: zhouzhuangNoon,
    evening: zhouzhuangEvening,
    night: zhouzhuangNight,
  },
  wuzhen: {
    morning: wuzhenMorning,
    noon: wuzhenNoon,
    evening: wuzhenEvening,
    night: wuzhenNight,
  },
  hexia: {
    morning: hexiaMorning,
    noon: hexiaNoon,
    evening: hexiaEvening,
    night: hexiaNight,
  },
};

export const getTownHistoryContent = (
  slug: TownSlug,
  timePeriod: TimePeriod,
  themeId: ThemeId,
): TownHistoryContent =>
  HISTORY_MATRIX[slug][timePeriod][themeId];
