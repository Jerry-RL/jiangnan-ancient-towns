import type { TimePeriod } from "@/lib/time-of-day";
import type { TownSlug } from "@/lib/media";

export type SpotTimeContent = {
  mood: string;
  narrative: string;
  visitTip: string;
  photoTip: string;
};

type SpotTimeMap = Record<string, Record<TimePeriod, SpotTimeContent>>;

const periodDefaults: Record<TimePeriod, Omit<SpotTimeContent, "mood">> = {
  morning: {
    narrative: "晨光薄雾中，古镇苏醒，适合慢行细品建筑细节与人文气息。",
    visitTip: "建议开园后一小时内到达，避开人流高峰。",
    photoTip: "侧光柔和，适合拍摄建筑纹理与水面倒影。",
  },
  noon: {
    narrative: "日头正暖，室内展厅与深宅大院是避暑游览的好去处。",
    visitTip: "中午可在周边品尝当地小吃，下午继续深度参观。",
    photoTip: "光线充足，适合记录建筑全貌与展陈细节。",
  },
  evening: {
    narrative: "斜阳为粉墙黛瓦镀上暖色，是漫步与摄影的黄金时段。",
    visitTip: "傍晚光线变化快，提前规划动线，预留充足游览时间。",
    photoTip: "落日时分拍剪影与暖调倒影，效果最佳。",
  },
  night: {
    narrative: "夜色中灯火点缀，水乡呈现与白日截然不同的静谧或繁华。",
    visitTip: "夜间注意安全，建议结伴而行，提前确认闭园时间。",
    photoTip: "使用长曝光捕捉灯火倒影，避免强光直射镜头。",
  },
};

const zhouzhuang: SpotTimeMap = {
  shuangqiao: {
    morning: {
      mood: "晨雾双桥",
      narrative:
        "清晨薄雾笼罩双桥，世德桥与永安桥在雾气中若隐若现，欸乃桨声破静，是摄影爱好者梦寐以求的画面。",
      visitTip: "07:00 前到达双桥，可避开旅行团，独享空镜。",
      photoTip: "低机位贴近水面，拍摄双桥倒影与晨雾。",
    },
    noon: {
      mood: "正午映桥",
      narrative:
        "正午阳光直射，双桥线条清晰、色彩饱和，适合仔细观赏桥身结构与周边水巷格局。",
      visitTip: "中午游客较多，可先到沈厅参观，14:00 后再回双桥。",
      photoTip: "正午拍桥体细节与砖石纹理，避免逆光。",
    },
    evening: {
      mood: "斜阳双桥",
      narrative:
        "傍晚斜阳为石桥镀上金边，水面倒影拉长，双桥宛如一幅徐徐展开的水墨长卷。",
      visitTip: "日落前一小时为最佳观赏窗口，建议从南湖方向步行而来。",
      photoTip: "西侧取景，捕捉夕阳与双桥同框。",
    },
    night: {
      mood: "灯影双桥",
      narrative:
        "夜游周庄时，双桥灯火与水面波光交相辉映，桨声灯影里别有江南水乡的夜韵。",
      visitTip: "夜游票 16:00 后入园，双桥夜景约 19:00 后最为璀璨。",
      photoTip: "长曝光拍摄灯火倒影，三脚架效果更佳。",
    },
  },
  shenting: {
    morning: {
      mood: "晨入沈厅",
      narrative: "晨光透过天井洒入厅堂，七进深宅在清晨格外幽静，可细品砖雕门楼与木雕细节。",
      visitTip: "上午参观室内古宅，光线柔和不刺眼。",
      photoTip: "天井框景拍摄，突出纵深与光影层次。",
    },
    noon: {
      mood: "厅深幽邃",
      narrative: "正午进入沈厅避暑，七进五门楼的格局在阴凉厅堂中更显气势恢宏。",
      visitTip: "跟随讲解了解沈万三家族历史，约需 45 分钟。",
      photoTip: "砖雕门楼正面仰拍，展现雕刻精细度。",
    },
    evening: {
      mood: "暮色厅堂",
      narrative: "傍晚游人渐少，沈厅回廊静谧，走马楼与厅堂在暮色中透出百年大户的沉稳气韵。",
      visitTip: "闭园前最后一小时人少，适合静心参观。",
      photoTip: "回廊纵深构图，利用门框作前景。",
    },
    night: {
      mood: "夜闭古宅",
      narrative: "沈厅夜间不开放，可在周边水巷感受古宅外延的夜游氛围与桨声灯影。",
      visitTip: "白天未能参观可次日优先安排，夜游时可在富安桥远眺沈厅轮廓。",
      photoTip: "夜间在外围拍摄古宅剪影与灯笼点缀。",
    },
  },
  zhangting: {
    morning: {
      mood: "晨过张厅",
      narrative: "清晨张厅水巷边舟楫稀少，「轿从门前进、船自家中过」的格局在静水中看得真切。",
      visitTip: "从后花园一侧进入，先赏园林再观厅堂。",
      photoTip: "在厅内拍船过门洞的经典画面。",
    },
    noon: {
      mood: "厅堂正午",
      narrative: "正午光线照亮明代厅堂结构，前后厅相连的独特布局一目了然。",
      visitTip: "与沈厅相邻，可安排连续参观，注意保存体力。",
      photoTip: "厅堂正中对称构图，突出明代建筑规制。",
    },
    evening: {
      mood: "黄昏张厅",
      narrative: "傍晚后花园光影斑驳，亭台水榭在斜阳下更显江南园林意趣。",
      visitTip: "花园傍晚关闭较早，建议 16:30 前入园。",
      photoTip: "花窗框景，拍摄园林与厅堂层次。",
    },
    night: {
      mood: "夜巷张厅",
      narrative: "张厅夜间闭馆，北市街灯笼亮起，水巷夜色中仍可感受明代宅第的历史厚重。",
      visitTip: "夜游时沿北市街漫步，感受古镇夜间生活气息。",
      photoTip: "街灯与水面倒影，营造夜游氛围。",
    },
  },
  nanhu: {
    morning: {
      mood: "晨雾南湖",
      narrative: "清晨南湖雾气未散，湖面如镜，远山隐约，是全庄最开阔静谧的晨景观赏点。",
      visitTip: "早起沿湖步行，可顺路参观全福寺。",
      photoTip: "南湖大桥上俯拍湖面晨雾。",
    },
    noon: {
      mood: "湖光正午",
      narrative: "正午南湖碧波荡漾，湖心亭与远山相映，适合在湖畔休憩、远观全庄水乡全貌。",
      visitTip: "可在湖畔茶座小憩，避开正午暴晒。",
      photoTip: "广角拍摄湖面与古镇天际线。",
    },
    evening: {
      mood: "南湖落日",
      narrative: "傍晚南湖秋月景区迎来一天中最美的时刻，落日熔金、桥影婆娑，摄影爱好者云集。",
      visitTip: "日落前 1 小时到达南湖大桥，占位观景。",
      photoTip: "剪影构图，太阳落于远山与湖面之间。",
    },
    night: {
      mood: "月夜南湖",
      narrative: "中秋前后月夜南湖最为著名，平日夜间湖面灯火点点，夜游桨声悠扬。",
      visitTip: "中秋赏月需提前预订临湖民宿或夜游船票。",
      photoTip: "月夜拍摄湖面月光倒影，降低 ISO 防噪。",
    },
  },
};

const wuzhen: SpotTimeMap = {
  xizha: {
    morning: {
      mood: "晨醒西栅",
      narrative: "清晨西栅居民开门浣衣、生火做饭，烟火气与运河晨雾交织，是体验原生态枕水生活的最佳时刻。",
      visitTip: "建议 09:00 开园即入，先逛安静巷弄再赴热门点位。",
      photoTip: "巷弄晨雾与临水民居，记录生活气息。",
    },
    noon: {
      mood: "日中漫游",
      narrative: "正午可在西栅书院、染坊等室内景点避暑，感受古镇日间最鲜活的商业与文旅氛围。",
      visitTip: "中午在水上集市品尝小吃，下午继续深度游览。",
      photoTip: "染坊晾晒场蓝白对比，正午色彩最鲜明。",
    },
    evening: {
      mood: "暮色西栅",
      narrative: "傍晚华灯初上，西栅由日景向夜景过渡，运河两岸光影渐变，是「一次入园看遍日夜」的关键时段。",
      visitTip: "17:00 入园可一次看尽日景与夜景，西栅门票含夜游。",
      photoTip: "华灯初上时拍摄暖调街巷，避免完全入夜后过曝。",
    },
    night: {
      mood: "夜色西栅",
      narrative: "西栅夜景堪称江南一绝，灯火倒映运河，剧场、书院、民宿在夜色中焕发别样风情。",
      visitTip: "夜景高峰 19:00–21:00，白莲塔登高俯瞰全景。",
      photoTip: "运河两岸长曝光，灯火倒影如绸缎铺展。",
    },
  },
  muxin: {
    morning: {
      mood: "晨光美术馆",
      narrative: "清晨元宝湖镜面无波，美术馆几何轮廓与湖水相映，艺术建筑在晨光中格外清朗。",
      visitTip: "周一闭馆，请提前确认开放时间，建议上午参观。",
      photoTip: "馆外湖畔拍摄建筑倒影，极简构图。",
    },
    noon: {
      mood: "艺术正午",
      narrative: "正午室内展厅光线稳定，适合细细品味木心书画、手稿与文献展陈。",
      visitTip: "馆内禁止闪光灯，参观约需 1 小时。",
      photoTip: "展陈空间对称构图，注意禁止摄影区域标识。",
    },
    evening: {
      mood: "夕照美术馆",
      narrative: "傍晚馆外元宝湖落日，建筑立面被染成暖色，是馆外摄影的绝佳时机。",
      visitTip: "闭馆前半小时可在湖畔漫步，馆外景观免费开放。",
      photoTip: "侧光拍摄建筑立面线条与湖水。",
    },
    night: {
      mood: "夜映元宝湖",
      narrative: "夜间美术馆外观灯光点亮，临水而立，与西栅夜景融为一体，静谧而富有当代气息。",
      visitTip: "夜间馆外可自由参观，馆内不开放。",
      photoTip: "夜景拍摄建筑灯光与湖面倒影。",
    },
  },
  ranfang: {
    morning: {
      mood: "晨染东栅",
      narrative: "清晨染坊晾晒场尚无游客，蓝印花布在晨光中色彩清新，非遗场景最为纯粹。",
      visitTip: "东栅 07:00 开园，染坊宜作为第一站。",
      photoTip: "仰拍晾晒花布，蓝天与蓝白对比。",
    },
    noon: {
      mood: "蓝白正午",
      narrative: "正午阳光直射晾晒场，蓝印花布视觉张力最强，前店后坊的染织流程可完整参观。",
      visitTip: "可体验蓝印花布制作，约 20 分钟。",
      photoTip: "晾晒场全景，突出蓝白几何图案。",
    },
    evening: {
      mood: "斜阳染坊",
      narrative: "傍晚花布在斜阳下呈暖调，与清晨冷调形成对比，展现染坊不同时段的风貌。",
      visitTip: "东栅闭园较早，注意 17:30 前到达。",
      photoTip: "斜阳侧光拍摄布匹纹理。",
    },
    night: {
      mood: "夜静东栅",
      narrative: "东栅夜间不开放，西栅染坊主题夜景可在水乡灯会期间感受非遗与灯火的融合。",
      visitTip: "白天务必参观东栅染坊，夜游可选西栅。",
      photoTip: "灯会期间拍摄染布与灯笼同框。",
    },
  },
  zhaoming: {
    morning: {
      mood: "晨读书院",
      narrative: "清晨昭明书院庭院幽深，书香与舟楫声相伴，南朝文脉在晨雾中格外清幽。",
      visitTip: "书院在西栅，建议与西栅晨游路线结合。",
      photoTip: "庭院框景，拍摄深宅书香意境。",
    },
    noon: {
      mood: "书院正午",
      narrative: "正午在书院凉亭休憩，了解昭明太子与乌镇千年崇文传统，庭院绿植生机盎然。",
      visitTip: "阅读书院碑刻与介绍，约 30 分钟。",
      photoTip: "亭台水榭与古木相映构图。",
    },
    evening: {
      mood: "暮色书院",
      narrative: "傍晚书院游人散去，回廊静谧，是西栅黄昏慢游中难得的文化静点。",
      visitTip: "傍晚西栅人流向夜景集中，书院相对清静。",
      photoTip: "回廊纵深与夕照组合拍摄。",
    },
    night: {
      mood: "夜泊书院",
      narrative: "夜间书院灯火柔和，与西栅水巷夜景相融，文脉古镇在夜色中延续千年书香。",
      visitTip: "夜游西栅可将书院纳入夜景路线。",
      photoTip: "灯笼与书院门楼夜景构图。",
    },
  },
};

const hexia: SpotTimeMap = {
  "wucheng-en": {
    morning: {
      mood: "晨访故居",
      narrative: "清晨驸马巷游人稀少，吴承恩故居在晨光中宁静肃穆，适合细读《西游记》创作历程。",
      visitTip: "08:30 开园即到，可请讲解员深度了解。",
      photoTip: "故居门楼与庭院，记录明代文人生活场景。",
    },
    noon: {
      mood: "文脉正午",
      narrative: "正午展厅光线适宜，手稿与展陈清晰可辨，科举文化与西游文化在此交汇。",
      visitTip: "联票含故居，建议与状元楼同日参观。",
      photoTip: "展陈与古建结合，注意展厅禁闪规定。",
    },
    evening: {
      mood: "斜阳故居",
      narrative: "傍晚故居庭院光影柔和，古槐与青砖在斜阳下更显历史厚重。",
      visitTip: "17:00 前入园，闭园 17:30。",
      photoTip: "庭院古树与故居立面合影。",
    },
    night: {
      mood: "夜巷文脉",
      narrative: "故居夜间闭馆，驸马巷灯笼亮起，可沿古街感受河下夜间淮扬烟火气。",
      visitTip: "夜游古街免费，可品尝夜宵后再回民宿。",
      photoTip: "古街灯笼与青砖路面夜景。",
    },
  },
  zhuangyuan: {
    morning: {
      mood: "晨仰状元",
      narrative: "清晨状元楼前广场开阔，飞檐斗拱在晨光中轮廓分明，崇文氛围油然而生。",
      visitTip: "早晨适合在状元楼前拍全景，随后进入参观。",
      photoTip: "仰拍飞檐斗拱，突出建筑气势。",
    },
    noon: {
      mood: "进士正午",
      narrative: "正午参观进士名录与科举展陈，了解河下 67 名进士、123 名举人的辉煌历史。",
      visitTip: "科举文化周期间有特别活动，可关注景区公告。",
      photoTip: "展厅内进士名录与匾额细节。",
    },
    evening: {
      mood: "暮色状元",
      narrative: "傍晚状元楼在斜阳下金光隐约，与运河古街相映，是河下黄昏摄影的经典机位。",
      visitTip: "闭园前参观，之后可沿运河散步。",
      photoTip: "状元楼与古街天际线合影。",
    },
    night: {
      mood: "红灯状元",
      narrative: "夜间古街红灯高挂，状元楼轮廓在夜色与灯笼映照中更显庄严。",
      visitTip: "古街夜间免费开放，适合夜游摄影。",
      photoTip: "红灯与状元楼夜景，长曝光增艳。",
    },
  },
  wenlou: {
    morning: {
      mood: "晨茶古文楼",
      narrative: "早晨古文楼尚未营业，湖心寺塔与酒楼在晨光中相映，可先赏景再候开门品茗。",
      visitTip: "古文楼 11:00 营业，建议 10:30 到达占位。",
      photoTip: "古楼与湖心寺塔同框晨景。",
    },
    noon: {
      mood: "淮扬正午",
      narrative: "正午正是品尝蟹黄汤包、软兜长鱼的最佳时段，百年酒楼人声鼎沸，淮扬风味正浓。",
      visitTip: "午餐高峰需排队，建议 11:00 开门即入。",
      photoTip: "美食特写与临窗运河景致。",
    },
    evening: {
      mood: "夕照文楼",
      narrative: "傍晚临窗席位可赏运河夕阳，淮扬晚宴在暮色中更显江南食府韵味。",
      visitTip: "晚餐建议提前预订临窗座位。",
      photoTip: "窗内美食与窗外夕照组合。",
    },
    night: {
      mood: "夜宵文楼",
      narrative: "夜间古文楼灯火通明，淮扬夜宵与古塔夜色相伴，是河下夜生活的重要一站。",
      visitTip: "夜宵时段可品尝汤包与淮扬小点，约 21:00 前。",
      photoTip: "酒楼灯火与运河夜景。",
    },
  },
  caoyun: {
    morning: {
      mood: "晨探漕运",
      narrative: "清晨博物馆游人稀少，可静心了解大运河漕运千年脉络与河下因运而兴的历史。",
      visitTip: "08:30 开园即到，参观约 50 分钟。",
      photoTip: "博物馆外观与漕运广场晨景。",
    },
    noon: {
      mood: "漕运正午",
      narrative: "正午互动展陈与多媒体演示光线充足，适合系统了解盐运、漕运与河下古镇关系。",
      visitTip: "可结合有轨电车 1 号线规划动线。",
      photoTip: "展陈模型与历史地图细节。",
    },
    evening: {
      mood: "斜阳漕运",
      narrative: "傍晚博物馆广场斜阳，古运河水面映光，历史与现实在暮色中交汇。",
      visitTip: "闭园 17:30，建议 16:00 前入馆。",
      photoTip: "博物馆与运河水面夕照。",
    },
    night: {
      mood: "夜运河韵",
      narrative: "博物馆夜间闭馆，可沿古运河夜游，感受漕运千年后的运河静谧夜色。",
      visitTip: "夜游运河免费，注意安全结伴而行。",
      photoTip: "运河码头夜景与水面倒影。",
    },
  },
};

const ALL_SPOT_TIME: Record<TownSlug, SpotTimeMap> = {
  zhouzhuang,
  wuzhen,
  hexia,
};

export const getSpotTimeContent = (
  townSlug: TownSlug,
  spotId: string,
  period: TimePeriod,
): SpotTimeContent => {
  const spot = ALL_SPOT_TIME[townSlug]?.[spotId]?.[period];
  if (spot) return spot;

  const defaults = periodDefaults[period];
  return {
    mood: defaults.visitTip.slice(0, 8),
    narrative: defaults.narrative,
    visitTip: defaults.visitTip,
    photoTip: defaults.photoTip,
  };
};
