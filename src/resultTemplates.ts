import { Element, CityRecommendation } from './types';

export interface ResultTemplate {
  title: string;
  elementAnalysis: string;
  personalityAnalysis: string;
  recommendations: CityRecommendation[];
}

export const RESULT_TEMPLATES: Record<string, ResultTemplate> = {
  // 金旺系列
  '金旺木缺': {
    title: '你是一把出鞘的利剑，但别忘了给生活留片绿荫 🌲',
    elementAnalysis: '金气旺盛，代表你果敢、决断、有原则，做事雷厉风行，是典型的“执行力王者”。但木气缺失，导致你缺乏柔韧性和生长力，容易陷入固执、紧绷的状态，生活里少了一点灵动和放松。',
    personalityAnalysis: '职场上的卷王，生活中的直男/直女，对目标执着，但有时显得不近人情。你需要学会“弯曲”，才能走得更远。',
    recommendations: [
      { type: 'primary', name: '杭州', reason: '这座木属性的城市自带仙气，西湖的柔美、龙井的茶香能“以木耗金”，让你紧绷的神经松弛下来，同时激发你的艺术灵感，适合搞创作或互联网的你。' },
      { type: 'secondary', name: '深圳', reason: '金气旺盛的科技新城，能放大你的执行力优势，搞钱速度起飞。但记得周末多去梧桐山爬山，补补木。' },
      { type: 'alternative', name: '成都', reason: '看似火/金混杂，但成都的悠闲能中和你的锐气，茶馆文化让你学会慢下来，在快节奏和慢生活之间找到平衡点。' }
    ]
  },
  '金旺火缺': {
    title: '冷面判官，需要一把火点燃你的热情 🔥',
    elementAnalysis: '金旺让你冷静理智，但也容易显得冷漠、疏离。火气缺失，意味着你缺乏热情、表现力和社交冲动，可能给人“生人勿近”的印象。',
    personalityAnalysis: '你像一台精准的机器，做事靠谱但不爱出风头，私下里其实渴望被关注，却总是迈不出那一步。火是你的“用神”，能让你的人生亮起来。',
    recommendations: [
      { type: 'primary', name: '重庆', reason: '火炉城市，地形魔幻，火锅热辣，能瞬间点燃你的激情。在这里你会不自觉地变得外向，学会“燥起来”。' },
      { type: 'secondary', name: '西安', reason: '古城金气厚重，适合做文化、旅游、硬科技，但建议多去大唐不夜城感受灯火辉煌，补补火。' },
      { type: 'alternative', name: '长沙', reason: '娱乐之都，火气也旺，生活氛围轻松，既能发挥你的金性执行力，又能被当地的烟火气感染。' }
    ]
  },
  '金旺土缺': {
    title: '翱翔的鹰，也需要落地的那份踏实 🏞️',
    elementAnalysis: '金旺者目标高远，但土缺意味着根基不稳，容易“飘”，想法很多却难以落地，或者缺乏耐心处理琐事。',
    personalityAnalysis: '你是个有理想的策划者，但常常眼高手低，需要有人帮你夯实基础。土能生金，补土能让你走得更稳。',
    recommendations: [
      { type: 'primary', name: '北京', reason: '土属性帝都，厚重的历史感和体制文化能给你带来稳定感和贵人运，适合搞事业、求发展。' },
      { type: 'secondary', name: '沈阳', reason: '老工业基地，金气纯粹，适合制造业、机械类工作，但需要融入当地生活，接地气。' },
      { type: 'alternative', name: '郑州', reason: '中原土城，交通枢纽，生活节奏适中，能让你既有发展空间，又不失烟火气。' }
    ]
  },
  '金旺水缺': {
    title: '锋芒太露，缺一点水的圆融与智慧 💧',
    elementAnalysis: '金旺主刚强，水缺则缺少柔韧和变通，容易“刚过易折”，在人际关系中容易得罪人，或者理财方面缺乏规划。',
    personalityAnalysis: '你是个正直的狠人，但有时说话太直，不懂迂回。水主智慧和财富，补水能让你变得“润”起来。',
    recommendations: [
      { type: 'primary', name: '上海', reason: '黄浦江畔，水气充沛，金融中心，能助你财运，同时海派文化教你学会圆融和精致。' },
      { type: 'secondary', name: '成都', reason: '虽然属金/火，但都江堰水利工程加持，水气也不弱，适合搞技术的同时提升情商。' },
      { type: 'alternative', name: '青岛', reason: '海滨城市，水气足，气候宜人，既能发挥你的金性（港口贸易），又能滋养你的心性。' }
    ]
  },

  // 木旺系列
  '木旺金缺': {
    title: '文艺青年，你的软肋是缺乏杀伐果断 🗡️',
    elementAnalysis: '木旺代表你有创意、有爱心、生长力强，但金缺意味着决断力不足，容易优柔寡断，不敢争取自己的利益。',
    personalityAnalysis: '你是团队里的“小太阳”，温暖但不够锋利，容易被别人牵着走。金能克木，补金能让你长出牙齿。',
    recommendations: [
      { type: 'primary', name: '深圳', reason: '金属性科技之城，规则明确，竞争激烈，能逼你学会做决定、搞事业。' },
      { type: 'secondary', name: '杭州', reason: '继续发挥你的创意天赋，但在互联网大厂里也要学点“狼性”。' },
      { type: 'alternative', name: '苏州', reason: '木属性园林城市，但工业园区也有金性，古典与现代结合，适合你慢慢修炼。' }
    ]
  },
  '木旺火缺': {
    title: '含苞待放的花，需要阳光才能盛开 🌞',
    elementAnalysis: '木旺有潜力，但火缺代表缺乏表现力和热情，容易“怀才不遇”，想法很多却不敢展示。',
    personalityAnalysis: '你是个有内涵的人，但太内敛，需要舞台和聚光灯。火能泄木，让你发光发热。',
    recommendations: [
      { type: 'primary', name: '长沙', reason: '娱乐之都，火气冲天，适合做媒体、演艺、直播，让你大胆秀自己。' },
      { type: 'secondary', name: '南京', reason: '木属性古都，文化底蕴深厚，但要去1912酒吧街感受下夜生活。' },
      { type: 'alternative', name: '昆明', reason: '四季如春，木火平衡，既能滋养你的才华，又能给你温和的阳光。' }
    ]
  },
  '木旺土缺': {
    title: '拼命生长的树，需要脚下的土壤扎深根 🌱',
    elementAnalysis: '木旺生长过快，土缺则根基不稳，容易浮躁，做事三分钟热度，难以持久。',
    personalityAnalysis: '你是个梦想家，但不是实干家，需要把想法落地。土能培木，让你脚踏实地。',
    recommendations: [
      { type: 'primary', name: '北京', reason: '土性帝都，机会多但竞争大，能逼你沉下心来积累资源。' },
      { type: 'secondary', name: '杭州', reason: '继续在互联网行业拼搏，但建议多接触线下实体，比如搞点副业。' },
      { type: 'alternative', name: '成都', reason: '天府之国，土气也足，生活安逸，适合边创业边享受。' }
    ]
  },
  '木旺水缺': {
    title: '树大招风，缺水的滋养你会干枯 💧',
    elementAnalysis: '木旺需要水来生，水缺意味着动力不足，容易疲劳、缺乏灵感，或者人际关系冷漠。',
    personalityAnalysis: '你是个努力的人，但常常感到力不从心，需要补充情感和智慧的养分。',
    recommendations: [
      { type: 'primary', name: '广州', reason: '水乡泽国，珠江水系发达，贸易之都，能给你带来财源和人际。' },
      { type: 'secondary', name: '苏州', reason: '园林水乡，木水相生，适合搞设计、文化，生活滋润。' },
      { type: 'alternative', name: '武汉', reason: '江城，水气重，九省通衢，发展机会多，能让你如鱼得水。' }
    ]
  },

  // 水旺系列
  '水旺金缺': {
    title: '随波逐流的船，需要一副铁舵掌方向 ⚓',
    elementAnalysis: '水旺者聪明、灵活、善变，但金缺意味着缺乏原则和定力，容易随大流，做事不够果断。',
    personalityAnalysis: '你是个社交达人，但有时显得“墙头草”，需要建立自己的底线。金能生水，让你既有智慧又有骨气。',
    recommendations: [
      { type: 'primary', name: '深圳', reason: '金属性城市，规则清晰，能帮你建立框架，在金融、科技领域发挥水的灵动。' },
      { type: 'secondary', name: '上海', reason: '继续在水性环境中如鱼得水，但也要学点金融圈的“金性”思维。' },
      { type: 'alternative', name: '青岛', reason: '海滨城市，水金相生（港口+贸易），适合做物流、外贸。' }
    ]
  },
  '水旺木缺': {
    title: '水漫金山，却没有树木来涵养水源 🌊',
    elementAnalysis: '水旺容易泛滥，木缺则缺少疏通渠道，情绪容易波动，想法太多却难以条理化。',
    personalityAnalysis: '你情感丰富，但容易内耗，需要把能量转化为创造力。木能泄水，让你变得有条理。',
    recommendations: [
      { type: 'primary', name: '杭州', reason: '木属性城市，西湖美景能疏导你的情绪，适合做创意、策划类工作。' },
      { type: 'secondary', name: '广州', reason: '继续发挥你的社交优势，但要多去植物园、白云山补补木。' },
      { type: 'alternative', name: '厦门', reason: '海滨城市，绿化也好，木水相生，适合文艺青年定居。' }
    ]
  },
  '水旺火缺': {
    title: '冰山美人，需要一把火融化你的高冷 ❄️🔥',
    elementAnalysis: '水旺主寒，火缺则缺乏热情和活力，容易给人冷漠、疏离感，社交被动。',
    personalityAnalysis: '你内心丰富但不爱表达，需要有人点燃你. 火能暖水，让你变得开朗。',
    recommendations: [
      { type: 'primary', name: '重庆', reason: '火炉城市，火锅江湖，能把你从“冷冰冰”里拽出来，变得热辣。' },
      { type: 'secondary', name: '青岛', reason: '海滨城市，但冬天较冷，建议多参加啤酒节等火热活动。' },
      { type: 'alternative', name: '长沙', reason: '娱乐之都，火气旺，能让你释放天性，快乐生活。' }
    ]
  },
  '水旺土缺': {
    title: '四处流淌的水，需要堤坝才能汇聚成海 🏞️',
    elementAnalysis: '水旺易泛滥，土缺则没有约束，容易散漫、缺乏责任感，或者理财无度。',
    personalityAnalysis: '你自由洒脱，但有时缺乏规划，需要建立规则。土能克水，让你收心。',
    recommendations: [
      { type: 'primary', name: '北京', reason: '土性帝都，体制内机会多，能给你带来稳定感和约束力。' },
      { type: 'secondary', name: '上海', reason: '继续在金融圈扑腾，但建议买套房，用“不动产”来稳住自己。' },
      { type: 'alternative', name: '西安', reason: '土金之城，历史厚重，能让你浮躁的心沉下来。' }
    ]
  },

  // 火旺系列
  '火旺金缺': {
    title: '燃烧的火焰，需要金属才能铸成器 🔥⚙️',
    elementAnalysis: '火旺代表热情、冲动，但金缺意味着缺乏自制力和逻辑，容易三分钟热度，做事虎头蛇尾。',
    personalityAnalysis: '你是团队里的气氛组，但常常“雷声大雨点小”，需要学会沉淀。金能耗火，让你变得理性。',
    recommendations: [
      { type: 'primary', name: '西安', reason: '金属性古城，历史底蕴能让你静下心来，适合做文化、教育类工作。' },
      { type: 'secondary', name: '重庆', reason: '继续发挥你的热情，但在金融、科技领域要补补金。' },
      { type: 'alternative', name: '成都', reason: '火金平衡，既有火锅的热辣，又有现代产业的理性。' }
    ]
  },
  '火旺木缺': {
    title: '熊熊大火，却没有木柴持续供给 🔥🌲',
    elementAnalysis: '火旺但无木生，容易“昙花一现”，缺乏后劲，容易透支自己。',
    personalityAnalysis: '你是个急性子，做什么都很快，但持久力差，需要补充木的能量来续航。',
    recommendations: [
      { type: 'primary', name: '杭州', reason: '木属性城市，能给你持续的生长力，让热情变成事业。' },
      { type: 'secondary', name: '长沙', reason: '继续在娱乐行业发光，但要多去岳麓山吸吸木气。' },
      { type: 'alternative', name: '南京', reason: '木火相生，历史文化名城，适合搞文创、教育。' }
    ]
  },
  '火旺水缺': {
    title: '烈日当空，缺一场甘霖来降温 ☀️💧',
    elementAnalysis: '火旺则燥，水缺则容易焦虑、脾气暴躁，人际关系紧张，需要水的滋润。',
    personalityAnalysis: '你是个暴脾气，但内心善良，需要学会冷静。水能克火，让你变得平和。',
    recommendations: [
      { type: 'primary', name: '广州', reason: '水乡城市，气候湿润，能降你的火气，适合做贸易、沟通类工作。' },
      { type: 'secondary', name: '武汉', reason: '江城有长江，水火既济，能让你既有激情又不失理智。' },
      { type: 'alternative', name: '厦门', reason: '海滨城市，风景宜人，能让你放松心情。' }
    ]
  },
  '火旺土缺': {
    title: '野火燎原，却没有土壤来承载 🌋',
    elementAnalysis: '火旺土缺，意味着你想法很多但难以落地，容易飘在空中，缺乏实际行动。',
    personalityAnalysis: '你是个理想主义者，但需要把理想变成现实。土能泄火，让你踏实。',
    recommendations: [
      { type: 'primary', name: '北京', reason: '土性帝都，机会多但也现实，能逼你落地。' },
      { type: 'secondary', name: '重庆', reason: '继续燃烧激情，但建议做点实体产业，比如餐饮。' },
      { type: 'alternative', name: '郑州', reason: '中原土城，生活节奏稳，适合创业打基础。' }
    ]
  },

  // 土旺系列
  '土旺金缺': {
    title: '厚重大地，需要金属来挖掘宝藏 ⛰️🔑',
    elementAnalysis: '土旺主稳重、包容，但金缺意味着缺乏决断力和创新能力，容易保守、迟钝。',
    personalityAnalysis: '你是个靠谱的老实人，但有时过于保守，需要突破。金能泄土，让你变得锋利。',
    recommendations: [
      { type: 'primary', name: '深圳', reason: '金属性创新之城，能激发你的冲劲，适合搞科技、创业。' },
      { type: 'secondary', name: '北京', reason: '继续在体制内或房地产深耕，但也要学点新思维。' },
      { type: 'alternative', name: '西安', reason: '土金相生，历史+科技，适合稳中求进。' }
    ]
  },
  '土旺木缺': {
    title: '黄土高原，缺一片森林来涵养水源 🏜️🌳',
    elementAnalysis: '土旺木缺，容易固执、缺乏弹性，生活单调，需要木的生发来增加活力。',
    personalityAnalysis: '你是个踏实的人，但有时显得无趣，需要培养点爱好。木能克土，让你变灵活。',
    recommendations: [
      { type: 'primary', name: '杭州', reason: '木属性城市，风景如画，能让你的人生变得丰富多彩。' },
      { type: 'secondary', name: '郑州', reason: '继续在中原发展，但要多去公园、绿化带走走。' },
      { type: 'alternative', name: '成都', reason: '土木平衡，既有天府之国的富饶，又有青城山的灵气。' }
    ]
  },
  '土旺水缺': {
    title: '干涸的土地，需要一场雨来滋润 🌧️',
    elementAnalysis: '土旺水缺，容易干燥、缺乏财运和情感流动，人际关系可能较僵。',
    personalityAnalysis: '你是个实干家，但不太懂人情世故，需要水的智慧来润滑。',
    recommendations: [
      { type: 'primary', name: '广州', reason: '水乡城市，商业氛围浓厚，能给你带来财运和人际。' },
      { type: 'secondary', name: '北京', reason: '继续搞事业，但要多喝水、多游泳，补水。' },
      { type: 'alternative', name: '武汉', reason: '江城，水气足，适合做物流、贸易。' }
    ]
  },
  '土旺火缺': {
    title: '沉睡的土地，需要阳光来唤醒生机 🌞',
    elementAnalysis: '土旺火缺，容易缺乏热情和动力，生活沉闷，需要火来点燃活力。',
    personalityAnalysis: '你是个慢性子，做事不温不火，需要一点激情。火能生土，让你更有动力。',
    recommendations: [
      { type: 'primary', name: '重庆', reason: '火炉城市，能点燃你的热情，适合做餐饮、娱乐。' },
      { type: 'secondary', name: '西安', reason: '土金之城，但也要去大唐不夜城感受灯火。' },
      { type: 'alternative', name: '长沙', reason: '娱乐之都，火气旺，能让你快乐起来。' }
    ]
  },

  // 特殊结果
  '五行均衡': {
    title: '天生锦鲤体质，哪里都是你的主场 🏆',
    elementAnalysis: '恭喜你！你的五行能量分布非常均衡，几乎没有短板。你适应力强，性格圆融，既能冲锋陷阵，也能安稳守成。',
    personalityAnalysis: '你是个六边形战士，无论到哪里都能混得开，但有时也因为太均衡而缺乏特点。你需要选择一个能激发你某一特长的城市。',
    recommendations: [
      { type: 'primary', name: '上海', reason: '国际化大都市，五行兼备，能给你无限可能。' },
      { type: 'secondary', name: '杭州', reason: '风景与科技并存，生活工作两不误。' },
      { type: 'alternative', name: '成都', reason: '慢生活与快节奏结合，想卷就卷，想躺就躺。' }
    ]
  }
};
