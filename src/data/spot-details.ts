import type { TownSlug } from "@/lib/media";

export type SpotDetailExtra = {
  era: string;
  openTime: string;
  visitDuration: string;
  locationHint: string;
  highlights: string[];
  story: string;
};

export const SPOT_DETAILS: Record<TownSlug, Record<string, SpotDetailExtra>> = {
  zhouzhuang: {
    shuangqiao: {
      era: "明崇祯年间（1631年）",
      openTime: "08:00–21:00（随景区）",
      visitDuration: "30–45 分钟",
      locationHint: "周庄古镇中心，双桥景区",
      highlights: ["世德桥", "永安桥", "陈逸飞取景地", "双桥倒影"],
      story:
        "世德桥与永安桥一纵一横、直角相连，形似古钥匙，又称「钥匙桥」。1984年陈逸飞油画《故乡的回忆》让双桥走向世界，成为周庄乃至江南水乡最具辨识度的符号。",
    },
    shenting: {
      era: "清乾隆七年（1742年）",
      openTime: "08:00–17:00",
      visitDuration: "45–60 分钟",
      locationHint: "南市街，近富安桥",
      highlights: ["七进五门楼", "砖雕门楼", "沈万三后裔宅邸", "走马楼"],
      story:
        "沈厅为江南巨富沈万三后裔沈本仁所建，占地两千余平方米，前后共七进、五门楼，是江南水乡保存最完整的明清大户宅院之一，被誉为「江南第一厅」。",
    },
    zhangting: {
      era: "明正统六年（1441年）",
      openTime: "08:00–17:00",
      visitDuration: "40–50 分钟",
      locationHint: "北市街，东市街交叉口",
      highlights: ["轿从门前进", "船自家中过", "明代厅堂", "后花园"],
      story:
        "张厅原名怡顺堂，系明代中山王徐达后裔张维贤所建。宅院前后厅堂相连，轿可从门前进、船可自家中过，生动展现了江南水乡「前厅后堂、船泊内宅」的独特人居格局。",
    },
    nanhu: {
      era: "宋代始建，历代修缮",
      openTime: "08:00–21:00",
      visitDuration: "30–40 分钟",
      locationHint: "周庄南郊，南湖大桥畔",
      highlights: ["南湖秋月", "全福寺", "湖心亭", "落日观景"],
      story:
        "南湖古称南荡，湖面开阔、远山隐约。中秋夜月映水面、桥影婆娑，「南湖秋月」为周庄八景之一。湖畔全福寺香火旺盛，是俯瞰水乡全貌的绝佳制高点。",
    },
  },
  wuzhen: {
    xizha: {
      era: "明清至今，2010年整体保护开发",
      openTime: "09:00–22:00",
      visitDuration: "3–5 小时",
      locationHint: "乌镇西栅景区",
      highlights: ["西栅夜景", "水上集市", "白莲塔", "枕水民宿"],
      story:
        "西栅在保留原住民生活形态的基础上整体保护开发，运河、桥梁、民居与剧场、书院、美术馆交织，日夜景致迥异。夜景灯火倒映运河，被誉为江南夜游标杆。",
    },
    muxin: {
      era: "2015年建成",
      openTime: "09:00–17:00（周一闭馆）",
      visitDuration: "60–90 分钟",
      locationHint: "西栅景区内，元宝湖东侧",
      highlights: ["木心作品", "临水建筑", "手稿文献", "元宝湖景观"],
      story:
        "木心美术馆由贝聿铭弟子设计，临元宝湖而建，展示木心先生书画、手稿与文献。建筑以几何线条呼应水乡，是传统文化小镇中极具当代气质的艺术地标。",
    },
    ranfang: {
      era: "清光绪年间",
      openTime: "08:00–17:30（东栅）",
      visitDuration: "40–50 分钟",
      locationHint: "东栅景区内",
      highlights: ["蓝印花布", "晾晒场", "前店后坊", "非遗染织"],
      story:
        "宏源泰染坊始建于清光绪年间，前店后坊格局完整。晾晒场上蓝白相间的花布随风飘扬，是乌镇最具视觉冲击力的非遗场景，也是蓝印花布文化的活态展示。",
    },
    zhaoming: {
      era: "南朝梁代，历代重修",
      openTime: "09:00–22:00（西栅）",
      visitDuration: "30–40 分钟",
      locationHint: "西栅景区内，龙形田东侧",
      highlights: ["昭明太子读书处", "庭院书香", "南朝文脉", "临水书院"],
      story:
        "昭明书院相传为南朝梁昭明太子萧统读书处，庭院幽深、书香与舟楫声相伴。书院承载千年文脉，是乌镇崇文重教传统的象征，也是西栅慢游中静谧的文化驿站。",
    },
  },
  hexia: {
    "wucheng-en": {
      era: "明代",
      openTime: "08:30–17:30",
      visitDuration: "50–60 分钟",
      locationHint: "河下古镇驸马巷",
      highlights: ["西游记创作", "明代文人故居", "手稿展陈", "科举文化"],
      story:
        "吴承恩故居为明代文学家吴承恩寓居之所，展示《西游记》创作历程与明代文人生活场景。河下古镇进士辈出，吴承恩在此汲取民间传说与运河文化，成就旷世名著。",
    },
    zhuangyuan: {
      era: "清代重建",
      openTime: "08:30–17:30",
      visitDuration: "30–40 分钟",
      locationHint: "河下古镇中心，状元街",
      highlights: ["67名进士", "飞檐斗拱", "崇文重教", "科举纪念"],
      story:
        "状元楼纪念河下古镇历史上走出的67名进士、123名举人，飞檐斗拱、气势恢宏。河下因运河漕运而富、因崇文而盛，状元楼是古镇「科举文化之乡」最醒目的标志。",
    },
    wenlou: {
      era: "明万历年间",
      openTime: "11:00–21:00",
      visitDuration: "60–90 分钟",
      locationHint: "河下古镇湖心寺塔旁",
      highlights: ["蟹黄汤包", "软兜长鱼", "百年酒楼", "淮扬名菜"],
      story:
        "古文楼始建于明万历年间，是河下百年酒楼与淮扬菜活态传承的载体。蟹黄汤包、软兜长鱼等名菜闻名遐迩，食客临窗可见运河与古塔，美食与风景相得益彰。",
    },
    caoyun: {
      era: "2012年建成",
      openTime: "08:30–17:30",
      visitDuration: "50–60 分钟",
      locationHint: "河下古镇漕运广场",
      highlights: ["大运河漕运", "盐运历史", "互动展陈", "邗沟起源"],
      story:
        "漕运博物馆系统展示大运河漕运千年历史，讲述河下因邗沟、因漕运而兴的脉络。淮安作为运河漕运枢纽，河下古镇是南北盐运与科举文化交汇的见证者。",
    },
  },
};

export const getSpotDetailExtra = (
  townSlug: TownSlug,
  spotId: string,
): SpotDetailExtra | undefined => SPOT_DETAILS[townSlug]?.[spotId];
