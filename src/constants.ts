import { Element, Question } from './types';

export const QUESTIONS: Question[] = [
  // 第一部分：基础五行能量场 (1-12题)
  {
    id: 1,
    text: "早上起床，你更偏爱哪种天气？",
    options: [
      { text: "阳光明媚，晒醒最好", element: Element.Fire, impact: 1 },
      { text: "阴雨绵绵，适合睡觉", element: Element.Water, impact: 1 },
      { text: "风清气爽，有点凉风", element: Element.Metal, impact: 1 },
      { text: "大雾弥漫，看不清窗外", element: Element.Earth, impact: 1 },
      { text: "春暖花开，万物生长", element: Element.Wood, impact: 1 },
    ]
  },
  {
    id: 2,
    text: "你的身材或体型偏向于？",
    options: [
      { text: "骨架偏大，壮实", element: Element.Earth, impact: 1 },
      { text: "纤细修长，手指好看", element: Element.Wood, impact: 1 },
      { text: "骨架小，但肉紧实", element: Element.Metal, impact: 1 },
      { text: "容易水肿，圆润", element: Element.Water, impact: 1 },
      { text: "面色红润，易出汗", element: Element.Fire, impact: 1 },
    ]
  },
  {
    id: 3,
    text: "你最喜欢什么色调的穿搭？",
    options: [
      { text: "黑白灰，性冷淡风", element: Element.Metal, impact: 1 },
      { text: "青绿色，森系/文艺风", element: Element.Wood, impact: 1 },
      { text: "蓝色/紫色/黑色，神秘风", element: Element.Water, impact: 1 },
      { text: "红色/橙色/亮色，辣妹/潮人风", element: Element.Fire, impact: 1 },
      { text: "黄色/棕色/大地色，慵懒风", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 4,
    text: "你在团队中通常是什么角色？",
    options: [
      { text: "纪律委员，规则制定者", element: Element.Metal, impact: 1 },
      { text: "创意担当，脑洞大开", element: Element.Wood, impact: 1 },
      { text: "和事佬，调节气氛", element: Element.Water, impact: 1 },
      { text: "领导者，核心人物", element: Element.Fire, impact: 1 },
      { text: "后勤保障，坚实后盾", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 5,
    text: "最近工作压力大，你最想吃什么？",
    options: [
      { text: "烤肉/火锅/辛辣", element: Element.Fire, impact: 1 },
      { text: "生鱼片/海鲜/清淡", element: Element.Water, impact: 1 },
      { text: "坚果/卤味/嚼着吃的", element: Element.Metal, impact: 1 },
      { text: "沙拉/水果/轻食", element: Element.Wood, impact: 1 },
      { text: "甜品/奶茶/碳水炸弹", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 6,
    text: "你觉得自己性格中最大的缺点是？",
    options: [
      { text: "急躁冲动，三分钟热度", element: Element.Water, impact: 1 }, // 缺补水
      { text: "优柔寡断，懒散拖延", element: Element.Wood, impact: 1 }, // 缺补木
      { text: "固执见，不懂变通", element: Element.Fire, impact: 1 }, // 缺补火
      { text: "敏感多疑，情绪内耗", element: Element.Earth, impact: 1 }, // 缺补土
      { text: "冷漠疏离，不合群", element: Element.Metal, impact: 1 }, // 缺补金
    ]
  },
  {
    id: 7,
    text: "旅行时，你对住宿最看重什么？",
    options: [
      { text: "床硬一点，枕头要高", element: Element.Metal, impact: 1 },
      { text: "窗外要有树或花园", element: Element.Wood, impact: 1 },
      { text: "浴室要大，水压要足", element: Element.Water, impact: 1 },
      { text: "采光好，能晒太阳", element: Element.Fire, impact: 1 },
      { text: "房间宽敞，能摊开箱子", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 8,
    text: "你更害怕哪种鬼怪？",
    options: [
      { text: "金属兵器杀戮的武士鬼魂", element: Element.Metal, impact: 1 },
      { text: "会缠人的树妖/藤蔓", element: Element.Wood, impact: 1 },
      { text: "变化多端的狐妖/水鬼", element: Element.Water, impact: 1 },
      { text: "穿红衣的女鬼/厉鬼", element: Element.Fire, impact: 1 },
      { text: "僵硬跳动的僵尸", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 9,
    text: "最近财运不佳，你觉得是什么原因？",
    options: [
      { text: "太清高，不屑于搞钱", element: Element.Metal, impact: 1 },
      { text: "太爱乱投资，被套牢", element: Element.Wood, impact: 1 },
      { text: "太保守了，错过风口", element: Element.Water, impact: 1 },
      { text: "太冲动了，钱不知道怎么花的", element: Element.Fire, impact: 1 },
      { text: "太懒了，不想动", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 10,
    text: "你的皮肤通常是什么状态？",
    options: [
      { text: "干燥，容易起皮", element: Element.Water, impact: 1 }, // 缺补水
      { text: "敏感，容易泛红", element: Element.Wood, impact: 1 }, // 金克木，补木
      { text: "中性，非常健康", element: Element.Metal, impact: 1 }, // 均衡，给金
      { text: "出油，容易长痘", element: Element.Fire, impact: 1 }, // 火旺，给火
      { text: "暗沉，黄气重", element: Element.Earth, impact: 1 }, // 土湿
    ]
  },
  {
    id: 11,
    text: "你最喜欢的运动方式是？",
    options: [
      { text: "健身房撸铁/器械", element: Element.Metal, impact: 1 },
      { text: "瑜伽/普拉提/拉伸", element: Element.Wood, impact: 1 },
      { text: "游泳/潜水/漂流", element: Element.Water, impact: 1 },
      { text: "搏击/HIIT/剧烈燃脂", element: Element.Fire, impact: 1 },
      { text: "爬山/徒步/长跑", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 12,
    text: "你觉得自己像哪一种动物？",
    options: [
      { text: "老虎/鹰", element: Element.Metal, impact: 1 },
      { text: "鹿/兔子", element: Element.Wood, impact: 1 },
      { text: "鱼/海豚", element: Element.Water, impact: 1 },
      { text: "马/孔雀", element: Element.Fire, impact: 1 },
      { text: "牛/熊猫", element: Element.Earth, impact: 1 },
    ]
  },
  // 第二部分：城市生活性格侧写 (13-24题)
  {
    id: 13,
    text: "周末的下午，你最理想的场景是？",
    options: [
      { text: "在市中心最火的咖啡馆打卡，看人来人往", element: Element.Fire, impact: 1 },
      { text: "在图书馆或书店呆一下午，安静看书", element: Element.Wood, impact: 1 },
      { text: "在公园草坪上躺着晒太阳发呆", element: Element.Earth, impact: 1 },
      { text: "在家打游戏追剧点外卖", element: Element.Water, impact: 1 },
      { text: "去逛博物馆或艺术展", element: Element.Metal, impact: 1 },
    ]
  },
  {
    id: 14,
    text: "你受不了一座城市什么？",
    options: [
      { text: "晚上10点后点不到外卖，没夜生活", element: Element.Fire, impact: 1 },
      { text: "方言太难懂，排外", element: Element.Earth, impact: 1 },
      { text: "灰尘大，绿化少，灰蒙蒙", element: Element.Wood, impact: 1 },
      { text: "太潮湿，衣服晾不干", element: Element.Water, impact: 1 },
      { text: "去哪都要打车，没有地铁，交通不便", element: Element.Metal, impact: 1 },
    ]
  },
  {
    id: 15,
    text: "给你一笔钱去创业，你会开什么店？",
    options: [
      { text: "科技公司/金融工作室", element: Element.Metal, impact: 1 },
      { text: "花店/书店/茶馆", element: Element.Wood, impact: 1 },
      { text: "奶茶店/咖啡馆/清吧", element: Element.Water, impact: 1 },
      { text: "火锅店/烧烤店/酒吧", element: Element.Fire, impact: 1 },
      { text: "民宿/房地产中介", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 16,
    text: "你对职场的期待是？",
    options: [
      { text: "钱多，规则明确，赏罚分明", element: Element.Metal, impact: 1 },
      { text: "成长空间大，能学到新东西", element: Element.Wood, impact: 1 },
      { text: "氛围好，同事像家人", element: Element.Water, impact: 1 },
      { text: "有激情，有挑战，能出风头", element: Element.Fire, impact: 1 },
      { text: "稳定，不裁员，福利好", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 17,
    text: "你更喜欢哪种自然景观？",
    options: [
      { text: "戈壁沙漠，雪山", element: Element.Metal, impact: 1 },
      { text: "森林竹海", element: Element.Wood, impact: 1 },
      { text: "江河湖海，瀑布", element: Element.Water, impact: 1 },
      { text: "日出日落，丹霞地貌", element: Element.Fire, impact: 1 },
      { text: "梯田，平原", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 18,
    text: "你的消费观念是？",
    options: [
      { text: "只买贵的，不买对的，一分钱一分货", element: Element.Metal, impact: 1 },
      { text: "注重设计感，小众品牌", element: Element.Wood, impact: 1 },
      { text: "凭感觉，喜欢就买", element: Element.Water, impact: 1 },
      { text: "冲动消费，开心就买", element: Element.Fire, impact: 1 },
      { text: "精打细算，攒钱第一", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 19,
    text: "你觉得自己的桃花运通常败在哪儿？",
    options: [
      { text: "太忙了，根本没时间谈", element: Element.Metal, impact: 1 },
      { text: "太挑剔，看不上俗人", element: Element.Wood, impact: 1 },
      { text: "太被动，等着别人追", element: Element.Water, impact: 1 },
      { text: "脾气太大，容易吵架", element: Element.Fire, impact: 1 },
      { text: "太宅了，圈子太小", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 20,
    text: "你人生信条更贴近哪句话？",
    options: [
      { text: "只要功夫深，铁杵磨成针", element: Element.Metal, impact: 1 },
      { text: "随遇而安，顺其自然", element: Element.Wood, impact: 1 },
      { text: "上善若水，水利万物而不争", element: Element.Water, impact: 1 },
      { text: "我命由我不由天", element: Element.Fire, impact: 1 },
      { text: "厚德载物，踏实做人", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 21,
    text: "你平时关注哪类新闻更多？",
    options: [
      { text: "财经/科技/政策", element: Element.Metal, impact: 1 },
      { text: "文娱/教育/文化", element: Element.Wood, impact: 1 },
      { text: "民生/社会/八卦", element: Element.Water, impact: 1 },
      { text: "体育/电竞/竞赛", element: Element.Fire, impact: 1 },
      { text: "房地产/本地生活", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 22,
    text: "如果你去一个城市旅游，你最愿意花钱在哪？",
    options: [
      { text: "体验顶级酒店和餐厅", element: Element.Metal, impact: 1 },
      { text: "爬山/去森林公园", element: Element.Wood, impact: 1 },
      { text: "坐船夜游/泡温泉", element: Element.Water, impact: 1 },
      { text: "看实景演出/听相声/看话剧", element: Element.Fire, impact: 1 },
      { text: "逛菜市场/老城区", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 23,
    text: "你认为自己是个“卷王”吗？",
    options: [
      { text: "是的，不卷活不下去", element: Element.Metal, impact: 1 },
      { text: "看情况，为了喜欢的事可以卷", element: Element.Wood, impact: 1 },
      { text: "卷不动，也躺不平", element: Element.Water, impact: 1 },
      { text: "不是，只想躺平", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 24,
    text: "你最喜欢哪句诗词的意境？",
    options: [
      { text: "大漠孤烟直，长河落日圆", element: Element.Metal, impact: 1 },
      { text: "春风又绿江南岸", element: Element.Wood, impact: 1 },
      { text: "春水碧于天，画船听雨眠", element: Element.Water, impact: 1 },
      { text: "日出江花红胜火", element: Element.Fire, impact: 1 },
      { text: "采菊东篱下，悠然见南山", element: Element.Earth, impact: 1 },
    ]
  },
  // 第三部分：潜意识抉择 (25-30题)
  {
    id: 25,
    text: "凭直觉选一个最喜欢的物品：",
    options: [
      { text: "金条/戒指", element: Element.Metal, impact: 1 },
      { text: "盆栽/木头梳子", element: Element.Wood, impact: 1 },
      { text: "水晶/矿泉水瓶", element: Element.Water, impact: 1 },
      { text: "打火机/蜡烛", element: Element.Fire, impact: 1 },
      { text: "陶瓷碗/石头", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 26,
    text: "这四个颜色，哪个让你最舒服？",
    options: [
      { text: "金色/银色", element: Element.Metal, impact: 1 },
      { text: "绿色", element: Element.Wood, impact: 1 },
      { text: "蓝色/黑色", element: Element.Water, impact: 1 },
      { text: "红色/紫色", element: Element.Fire, impact: 1 },
      { text: "黄色/棕色", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 27,
    text: "做梦梦到自己在一个地方，你觉得是哪里？",
    options: [
      { text: "高楼林立的金融中心", element: Element.Metal, impact: 1 },
      { text: "森林深处的木屋", element: Element.Wood, impact: 1 },
      { text: "海边或湖边的别墅", element: Element.Water, impact: 1 },
      { text: "繁华热闹的步行街", element: Element.Fire, impact: 1 },
      { text: "儿时的老家院子", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 28,
    text: "你觉得哪种声音最悦耳？",
    options: [
      { text: "硬币掉落的声音/键盘敲击声", element: Element.Metal, impact: 1 },
      { text: "风吹树叶的沙沙声", element: Element.Wood, impact: 1 },
      { text: "海浪声/雨滴声", element: Element.Water, impact: 1 },
      { text: "火焰燃烧的噼啪声/演唱会欢呼声", element: Element.Fire, impact: 1 },
      { text: "脚踩在雪地/土地上的声音", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 29,
    text: "你目前的感情状态像什么？",
    options: [
      { text: "单身的利刃，等待出鞘", element: Element.Metal, impact: 1 },
      { text: "萌芽的树苗，需要呵护", element: Element.Wood, impact: 1 },
      { text: "流动的河水，随缘聚散", element: Element.Water, impact: 1 },
      { text: "燃烧的烈火，轰轰烈烈", element: Element.Fire, impact: 1 },
      { text: "稳定的磐石，坚固不移", element: Element.Earth, impact: 1 },
    ]
  },
  {
    id: 30,
    text: "做完这套题，你的心情是？",
    options: [
      { text: "想要分享给朋友看看", element: Element.Metal, impact: 1 },
      { text: "有点迷茫，想看看答案", element: Element.Wood, impact: 1 },
      { text: "随便测测，娱乐一下", element: Element.Water, impact: 1 },
      { text: "很期待结果，相信自己判断", element: Element.Fire, impact: 1 },
      { text: "觉得题目有点难选", element: Element.Earth, impact: 1 },
    ]
  }
];
