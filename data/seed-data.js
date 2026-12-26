(function (global) {
  'use strict';

  const CATEGORIES = [
    { id: 'all', zh: '全部' },
    { id: 'greeting', zh: '打招呼' },
    { id: 'eating', zh: '约饭' },
    { id: 'sleep', zh: '睡觉起床' },
    { id: 'daily', zh: '日常状态' },
    { id: 'praise', zh: '夸人' },
    { id: 'teasing', zh: '损友互怼' },
    { id: 'emotion', zh: '感叹附和' },
    { id: 'user', zh: '我的自建' }
  ];

  const REGISTERS = {
    daily: { zh: '日常', cls: 'tag-daily' },
    warm: { zh: '暖心', cls: 'tag-warm' },
    teasing: { zh: '调侃', cls: 'tag-teasing' },
    vulgar_friends_only: { zh: '粗口·仅熟人', cls: 'tag-vulgar' }
  };

  // Curated friend-chat phrases (user confirmed "bek" spelling preference)
  const phrases = [
    // ==================== 打招呼 ====================
    {
      id: 'p_g01', category: 'greeting', register: 'daily',
      zh: '你好吗 / 最近咋样', zhAliases: ['你好', '最近好吗', '在干嘛呢'],
      literal: '你好吗', chat: 'yahximu', chatVariants: ['yaxshimu', 'yahshimu', 'yakximu', 'yaxximu'],
      homophone: '亚赫西-木', readTip: '中间“赫”带点喉咙气音',
      breakdown: [{ part: 'yahxi', zh: '好' }, { part: 'mu', zh: '吗（疑问尾巴）' }],
      replies: [
        { chat: 'yahxi, sanchu?', zh: '挺好的，你呢？', homophone: '亚赫西，三-楚' },
        { chat: 'bolidu, undak-mundak', zh: '还行，老样子凑合过', homophone: '波里度，翁达克-蒙达克' }
      ],
      note: '熟人之间最常用，简单一句就能开场',
      ulyHidden: 'yaxshimu', ueyHidden: 'ياخشىمۇ'
    },
    {
      id: 'p_g02', category: 'greeting', register: 'daily',
      zh: '你呢？', zhAliases: ['那你呢', '你咋样'],
      literal: '你呢', chat: 'sanchu', chatVariants: ['senchu', 'sanqu', 'senqu'],
      homophone: '三-楚', readTip: '尾音像轻声“出”或“趣”',
      breakdown: [{ part: 'san', zh: '你' }, { part: 'chu', zh: '那……呢' }],
      replies: [
        { chat: 'manmu yahxi', zh: '我也挺好', homophone: '曼-木 亚赫西' },
        { chat: 'man bek harip', zh: '我累死了', homophone: '曼 贝克 哈里普' }
      ],
      note: '顺着朋友话头反问超好用',
      ulyHidden: 'senchu', ueyHidden: 'سەنچۇ'
    },
    {
      id: 'p_g03', category: 'greeting', register: 'daily',
      zh: '你吃饭了吗（打招呼）', zhAliases: ['吃了吗', '吃饭了没'],
      literal: '饭吃了吗', chat: 'tamak yadingmu', chatVariants: ['tamaq yedingmu', 'tamak yedingmu', 'tamak yedigmu'],
      homophone: '塔马-克 亚丁-木',
      breakdown: [{ part: 'tamak', zh: '饭' }, { part: 'yading', zh: '你吃了' }, { part: 'mu', zh: '吗' }],
      replies: [
        { chat: 'he, yadim', zh: '吃了', homophone: '黑，亚迪姆' },
        { chat: 'yok, tehi yamidim', zh: '没呢，还没吃', homophone: '约克，特黑 亚米迪姆' }
      ],
      ulyHidden: 'tamaq yédingmu', ueyHidden: 'تاماق يېدىڭمۇ'
    },
    {
      id: 'p_g04', category: 'greeting', register: 'daily',
      zh: '早安 / 早上好', zhAliases: ['早呀', '早'],
      literal: '早晨吉祥', chat: 'hayirlik sahar', chatVariants: ['xeyrlik seher', 'hayirlik seher'],
      homophone: '哈伊尔利克 萨哈尔',
      breakdown: [{ part: 'hayirlik', zh: '吉祥/好的' }, { part: 'sahar', zh: '早晨' }],
      replies: [
        { chat: 'sangimu hayirlik sahar', zh: '你也早啊', homophone: '三-吉木 哈伊尔利克 萨哈尔' },
        { chat: 'oygandingmu?', zh: '醒了吗？', homophone: '奥伊干丁-木' }
      ],
      note: '更随意的话直接发一句 “oygandingmu?”（醒了没）更像熟人',
      ulyHidden: 'xeyrlik seher', ueyHidden: 'خەيرلىك سەھەر'
    },
    {
      id: 'p_g05', category: 'greeting', register: 'warm',
      zh: '晚安', zhAliases: ['晚安啦', '好梦', '睡个好觉'],
      literal: '夜晚吉祥', chat: 'hayirlik kaq', chatVariants: ['xeyrlik kech', 'hayirlik keq'],
      homophone: '哈伊尔利克 凯奇',
      breakdown: [{ part: 'hayirlik', zh: '吉祥/好的' }, { part: 'kaq', zh: '晚上' }],
      replies: [
        { chat: 'yahxi uxla', zh: '好好睡 / 晚安', homophone: '亚赫西 乌赫拉' },
        { chat: 'sangimu', zh: '你也是', homophone: '三-吉木' }
      ],
      ulyHidden: 'xeyrlik kech', ueyHidden: 'خەيرلىك كەچ'
    },
    {
      id: 'p_g06', category: 'greeting', register: 'daily',
      zh: '好好睡 / 早点睡', zhAliases: ['安心睡', '快睡吧'],
      literal: '好地睡', chat: 'yahxi uhla', chatVariants: ['yaxshi uxla', 'yahxi uxla', 'yaxxi uhla'],
      homophone: '亚赫西 乌赫拉',
      replies: [
        { chat: 'bolidu, sanmu', zh: '好哒，你也是', homophone: '波里度，三-木' },
        { chat: 'hazir uhlayman', zh: '这就睡', homophone: '哈兹尔 乌赫莱曼' }
      ],
      note: '比正式版“晚安”更自然亲切',
      ulyHidden: 'yaxshi uxla', ueyHidden: 'ياخشى ئۇخلا'
    },
    {
      id: 'p_g07', category: 'greeting', register: 'daily',
      zh: '拜拜 / 回见', zhAliases: ['再见', '回头聊', '先走了'],
      literal: '好的/先这样', chat: 'hox', chatVariants: ['xosh', 'hosh', 'hoox'],
      homophone: '霍什',
      replies: [
        { chat: 'hox, keyin korixayli', zh: '拜拜，回头聊/见', homophone: '霍什，科音 科里夏伊利' },
        { chat: 'bolidu', zh: '好嘞', homophone: '波里度' }
      ],
      note: '朋友微信告别最省事就打一个 hox',
      ulyHidden: 'xosh', ueyHidden: 'خوش'
    },
    {
      id: 'p_g08', category: 'greeting', register: 'daily',
      zh: '好久不见', zhAliases: ['好久没联系了', '最近都没见'],
      literal: '长时间没见', chat: 'uzun boldi kormidim', chatVariants: ['uzun boldi kormiduk', 'uzun boldi'],
      homophone: '乌尊 波尔迪 科尔米迪姆',
      replies: [
        { chat: 'bek aldirax boldum', zh: '最近忙翻了', homophone: '贝克 阿尔迪拉什 波尔杜姆' },
        { chat: 'rast, bir korixayli', zh: '是啊，出来见一面', homophone: '拉斯提，比尔 科里夏伊利' }
      ],
      ulyHidden: 'uzun boldi körmidim', ueyHidden: 'ئۇزۇن بولدى كۆرمىدىم'
    },
    {
      id: 'p_g09', category: 'greeting', register: 'daily',
      zh: '你在哪儿呢', zhAliases: ['你在哪里', '到哪了'],
      literal: '你在哪里', chat: 'karda san', chatVariants: ['qerde sen', 'kerda san', 'qayerda sen'],
      homophone: '卡尔达 三',
      replies: [
        { chat: 'oydaman', zh: '我在家呢', homophone: '奥伊达-曼' },
        { chat: 'yolda', zh: '在路上', homophone: '约尔达' }
      ],
      note: '已经有疑问词 karda，不用加 -mu',
      ulyHidden: 'qerde sen', ueyHidden: 'قەردە سەن'
    },
    {
      id: 'p_g10', category: 'greeting', register: 'daily',
      zh: '在干嘛呢', zhAliases: ['你在做什么', '干啥呢', '忙啥呢'],
      literal: '你在做什么', chat: 'nima kilwatisan', chatVariants: ['neme qiliwatisen', 'nima qilwatisan', 'nima kiwatisan'],
      homophone: '尼马 基尔瓦提三',
      replies: [
        { chat: 'hiqnima kilmidim', zh: '啥也没干', homophone: '希奇尼马 基尔米迪姆' },
        { chat: 'oynap turay', zh: '我先瞎玩着呢', homophone: '奥伊纳普 图莱' }
      ],
      note: '高频开场白，口语也常缩成 nima kiwatisan',
      ulyHidden: 'néme qiliwatisen', ueyHidden: 'نېمە قىلىۋاتىسەن'
    },
    {
      id: 'p_g11', category: 'greeting', register: 'daily',
      zh: '我也挺好的', zhAliases: ['我还行', '我也很好'],
      literal: '我也好', chat: 'manmu yahxi', chatVariants: ['menmu yaxshi', 'manmu yaxxi'],
      homophone: '曼-木 亚赫西',
      breakdown: [{ part: 'man', zh: '我' }, { part: 'mu', zh: '也' }, { part: 'yahxi', zh: '好' }],
      replies: [{ chat: 'bolidu', zh: '那就好', homophone: '波里度' }],
      note: 'mu 跟在人称后表示“也”，跟在句尾表示“吗”',
      ulyHidden: 'menmu yaxshi', ueyHidden: 'مەنمۇ ياخشى'
    },
    {
      id: 'p_g12', category: 'greeting', register: 'daily',
      zh: '辛苦了 / 慢走', zhAliases: ['累坏了吧', '早点休息'],
      literal: '别累坏', chat: 'harip kalma', chatVariants: ['herip qalma', 'harip kelma'],
      homophone: '哈里普 卡尔马',
      replies: [{ chat: 'rahmat', zh: '谢谢啦', homophone: '拉赫玛特' }],
      ulyHidden: 'hérip qalma', ueyHidden: 'ھېرىپ قالما'
    },
    {
      id: 'p_g13', category: 'greeting', register: 'daily',
      zh: '到了吗', zhAliases: ['到家了吗', '到了没'],
      literal: '到了吗', chat: 'yettingmu', chatVariants: ['yetingmu', 'keldingmu', 'kaldingmu'],
      homophone: '耶丁-木',
      replies: [
        { chat: 'he, yettim', zh: '到了到了', homophone: '黑，耶提姆' },
        { chat: 'az kaldi', zh: '快到了，还差一点', homophone: '阿兹 卡尔迪' }
      ],
      note: '“到了”常用 yettingmu（已到目的地），“来了吗”用 keldingmu',
      ulyHidden: 'yettingmu', ueyHidden: 'يەتتىڭمۇ'
    },
    {
      id: 'p_g14', category: 'greeting', register: 'daily',
      zh: '等下见 / 回头聊', zhAliases: ['待会见', '一会儿联系'],
      literal: '一会儿见', chat: 'hazir korixayli', chatVariants: ['keyin korixayli', 'biraqdin korixayli'],
      homophone: '哈兹尔 科里夏伊利',
      replies: [{ chat: 'bolidu, kutiman', zh: '行，我等你', homophone: '波里度，库提曼' }],
      ulyHidden: 'hazir körüsheyli', ueyHidden: 'ھازىر كۆرۈشەيلى'
    },
    {
      id: 'p_g15', category: 'greeting', register: 'daily',
      zh: '老样子 / 凑合吧', zhAliases: ['一般般', '马马虎虎'],
      literal: '那样这样', chat: 'undak-mundak', chatVariants: ['undaq-mundaq', 'bolidu'],
      homophone: '翁达克-蒙达克',
      replies: [{ chat: 'ahxam korixaylimu?', zh: '晚上出来聚聚不？', homophone: '阿赫夏姆 科里夏伊利-木' }],
      ulyHidden: 'undaq-mundaq', ueyHidden: 'ئۇنداق-مۇنداق'
    },

    // ==================== 约饭 / 干饭 ====================
    {
      id: 'p_e01', category: 'eating', register: 'daily',
      zh: '我正在吃饭', zhAliases: ['在吃饭', '干饭中', '吃着饭呢'],
      literal: '饭正在吃我', chat: 'tamak yewatiman', chatVariants: ['tamaq yéwatimen', 'tamak yawatiman', 'tamaq yawatiman'],
      homophone: '塔马-克 耶瓦提曼',
      breakdown: [{ part: 'tamak', zh: '饭' }, { part: 'ye-wat-iman', zh: '正在-吃-我' }],
      replies: [
        { chat: 'nima yewatisan?', zh: '吃啥好吃的呢？', homophone: '尼马 耶瓦提三' },
        { chat: 'yahxi ye', zh: '好好吃 / 慢用', homophone: '亚赫西 耶' }
      ],
      note: '网聊里 yewatiman 和 yawatiman 都很常见',
      ulyHidden: 'tamaq yéwatimen', ueyHidden: 'تاماق يېۋاتىمەن'
    },
    {
      id: 'p_e02', category: 'eating', register: 'daily',
      zh: '晚上吃什么？', zhAliases: ['今晚吃啥', '晚上吃点啥'],
      literal: '晚上什么你吃', chat: 'kaqta nima yaysan', chatVariants: ['kechte néme yeysen', 'keqta nima yaysan', 'kaqta nima yeysan'],
      homophone: '凯奇-塔 尼马 亚伊-三',
      breakdown: [{ part: 'kaqta', zh: '晚上' }, { part: 'nima', zh: '什么' }, { part: 'yaysan', zh: '你吃' }],
      replies: [
        { chat: 'bilmayman', zh: '不知道啊', homophone: '比尔迈曼' },
        { chat: 'lagman yayli', zh: '去吃拌面吧', homophone: '拉格曼 亚伊利' }
      ],
      note: '句子里有疑问词 nima，所以句尾不加 -mu',
      ulyHidden: 'kechte néme yeysen', ueyHidden: 'كەچتە نېمە يەيسەن'
    },
    {
      id: 'p_e03', category: 'eating', register: 'daily',
      zh: '别吃饭！ / 别吃！', zhAliases: ['别吃了', '不许吃'],
      literal: '饭别吃', chat: 'tamak yema', chatVariants: ['tamaq yéme', 'tamak yayma', 'tamaq yema'],
      homophone: '塔马-克 耶马',
      breakdown: [{ part: 'tamak', zh: '饭' }, { part: 'ye-ma', zh: '吃-别' }],
      replies: [
        { chat: 'nima boldi?', zh: '咋了为啥不让吃？', homophone: '尼马 波尔迪' },
        { chat: 'man bek aq', zh: '我饿死了不管', homophone: '曼 贝克 阿奇' }
      ],
      ulyHidden: 'tamaq yéme', ueyHidden: 'تاماق يېمە'
    },
    {
      id: 'p_e04', category: 'eating', register: 'daily',
      zh: '我饿了 / 饿死了', zhAliases: ['好饿', '饿扁了'],
      literal: '我饿', chat: 'man bek aq', chatVariants: ['men bek ach', 'man aq', 'korsikim aqti'],
      homophone: '曼 贝克 阿奇',
      replies: [
        { chat: 'tamak yaylimu?', zh: '那一起去吃饭？', homophone: '塔马-克 亚伊利-木' },
        { chat: 'teiz bir nima ye', zh: '快去吃点东西', homophone: '特伊兹 比尔 尼马 耶' }
      ],
      ulyHidden: 'men bek ach', ueyHidden: 'مەن بەك ئاچ'
    },
    {
      id: 'p_e05', category: 'eating', register: 'daily',
      zh: '太好吃了！', zhAliases: ['真香', '好好吃', '味道绝了'],
      literal: '很香/美味', chat: 'bek mazilik', chatVariants: ['bek mezilik', 'mazilik'],
      homophone: '贝克 玛兹-利克',
      replies: [
        { chat: 'rast, bek yahxi', zh: '确实，超好吃', homophone: '拉斯提，贝克 亚赫西' },
        { chat: 'kanki mangimu eber', zh: '下次也带我尝尝', homophone: '康基 曼吉木 埃贝尔' }
      ],
      ulyHidden: 'bek mezilik', ueyHidden: 'بەك مەزىلىك'
    },
    {
      id: 'p_e06', category: 'eating', register: 'daily',
      zh: '我吃饱了', zhAliases: ['饱了', '吃撑了'],
      literal: '我饱了', chat: 'toydum', chatVariants: ['man toydum', 'men toydum'],
      homophone: '托伊-杜姆',
      replies: [
        { chat: 'manmu toydum', zh: '我也吃撑了', homophone: '曼-木 托伊-杜姆' },
        { chat: 'bek az yadinggu', zh: '你吃太少了吧', homophone: '贝克 阿兹 亚丁古' }
      ],
      note: '圆唇动词 toy-，过去式带 u 读“杜姆”',
      ulyHidden: 'toydum', ueyHidden: 'تويدۇم'
    },
    {
      id: 'p_e07', category: 'eating', register: 'daily',
      zh: '一起去吃饭吧', zhAliases: ['约饭', '走吃饭去', '出来吃饭'],
      literal: '去吃晚饭/饭吧', chat: 'tamak yayli', chatVariants: ['tamaq yeyli', 'birge tamak yayli'],
      homophone: '塔马-克 亚伊-利',
      replies: [
        { chat: 'bolidu, kaqan?', zh: '走啊，几点？', homophone: '波里度，卡奇安' },
        { chat: 'bugun bek aldirax', zh: '今天太忙改天吧', homophone: '布滚 贝克 阿尔迪拉什' }
      ],
      ulyHidden: 'tamaq yeyli', ueyHidden: 'تاماق يەيلى'
    },
    {
      id: 'p_e08', category: 'eating', register: 'daily',
      zh: '我请你吃饭', zhAliases: ['这顿我请', '我请客'],
      literal: '我请客', chat: 'man mehman kilay', chatVariants: ['men méhman qilay', 'man tolay'],
      homophone: '曼 梅赫曼 基莱',
      replies: [
        { chat: 'rastmu? rahmat!', zh: '真的假的？谢老板！', homophone: '拉斯提-木？拉赫玛特' },
        { chat: 'yok, kanki man tolay', zh: '别，下次我请', homophone: '约克，康基 曼 托莱' }
      ],
      ulyHidden: 'men méhman qilay', ueyHidden: 'مەن مېھمان قىلاي'
    },
    {
      id: 'p_e09', category: 'eating', register: 'daily',
      zh: '喝奶茶 / 喝茶吧', zhAliases: ['喝点茶', '约奶茶'],
      literal: '喝茶吧', chat: 'qay iqayli', chatVariants: ['chay icheyli', 'qay iqeli'],
      homophone: '恰伊 伊切伊-利',
      replies: [{ chat: 'bolidu, kayar?' , zh: '行啊，去哪家？', homophone: '波里度，卡亚尔' }],
      ulyHidden: 'chay icheyli', ueyHidden: 'چاي ئىچەيلى'
    },
    {
      id: 'p_e10', category: 'eating', register: 'daily',
      zh: '我口渴了', zhAliases: ['好渴', '想喝水'],
      literal: '我渴了', chat: 'ussidim', chatVariants: ['ussudum', 'man ussidim'],
      homophone: '乌西-迪姆',
      replies: [{ chat: 'su iq', zh: '快喝点水', homophone: '苏 伊奇' }],
      ulyHidden: 'ussudum', ueyHidden: 'ئۇسسۇدۇم'
    },
    {
      id: 'p_e11', category: 'eating', register: 'daily',
      zh: '抓饭', zhAliases: ['手抓饭', '吃抓饭'],
      literal: '抓饭', chat: 'polo', chatVariants: ['polu'],
      homophone: '波洛',
      replies: [{ chat: 'polo bek mazilik!', zh: '抓饭太香了！', homophone: '波洛 贝克 玛兹利克' }],
      ulyHidden: 'polo', ueyHidden: 'پولو'
    },
    {
      id: 'p_e12', category: 'eating', register: 'daily',
      zh: '拌面 / 拉条子', zhAliases: ['拉面', '拌面'],
      literal: '拌面', chat: 'lagman', chatVariants: ['leghmen', 'legman'],
      homophone: '拉格曼',
      replies: [{ chat: 'manmu lagman yahxi koriman', zh: '我也超爱吃拌面', homophone: '曼-木 拉格曼 亚赫西 科里曼' }],
      ulyHidden: 'leghmen', ueyHidden: 'لەغمەن'
    },
    {
      id: 'p_e13', category: 'eating', register: 'daily',
      zh: '烤肉串 / 烧烤', zhAliases: ['羊肉串', '撸串'],
      literal: '烤肉', chat: 'kawap', chatVariants: ['kawaplar', 'kawab'],
      homophone: '卡瓦普',
      replies: [{ chat: 'ahxam kawap yayli', zh: '晚上去撸串吧', homophone: '阿赫夏姆 卡瓦普 亚伊利' }],
      ulyHidden: 'kawap', ueyHidden: 'كاۋاپ'
    },
    {
      id: 'p_e14', category: 'eating', register: 'daily',
      zh: '大盘鸡', zhAliases: ['去吃大盘鸡'],
      literal: '大盘鸡', chat: 'dapanji', chatVariants: ['da pan ji'],
      homophone: '大盘鸡',
      note: '维汉混排直接打 dapanji 大家全懂',
      replies: [{ chat: 'bolidu!', zh: '冲！', homophone: '波里度' }],
      ulyHidden: 'dapanji', ueyHidden: 'داپەنجى'
    },
    {
      id: 'p_e15', category: 'eating', register: 'daily',
      zh: '好辣啊', zhAliases: ['太辣了', '辣死了'],
      literal: '很辣', chat: 'bek aqik', chatVariants: ['bek achchiq', 'bek aqqiq'],
      homophone: '贝克 阿奇克',
      replies: [{ chat: 'teiz su iq!', zh: '快喝口水压压', homophone: '特伊兹 苏 伊奇' }],
      ulyHidden: 'bek achchiq', ueyHidden: 'بەك ئاچچىق'
    },
    {
      id: 'p_e16', category: 'eating', register: 'daily',
      zh: '还没吃呢', zhAliases: ['没吃', '没来得及吃'],
      literal: '还，没吃', chat: 'tehi yamidim', chatVariants: ['téxi yémidim', 'tehi yemidim'],
      homophone: '特黑 亚米迪姆',
      replies: [{ chat: 'teiz tamak ye', zh: '赶紧先吃点东西', homophone: '特伊兹 塔马-克 耶' }],
      ulyHidden: 'téxi yémidim', ueyHidden: 'تېخى يېمىدىم'
    },
    {
      id: 'p_e17', category: 'eating', register: 'daily',
      zh: '慢用 / 好好吃', zhAliases: ['多吃点', '吃香点'],
      literal: '好好地吃', chat: 'yahxi ye', chatVariants: ['yaxshi ye', 'mazilik ye'],
      homophone: '亚赫西 耶',
      replies: [{ chat: 'rahmat!', zh: '谢谢！', homophone: '拉赫玛特' }],
      ulyHidden: 'yaxshi ye', ueyHidden: 'ياخشى يە'
    },
    {
      id: 'p_e18', category: 'eating', register: 'daily',
      zh: '你想吃什么？', zhAliases: ['想吃啥', '想点啥'],
      literal: '什么吃你想', chat: 'nima yeging bar', chatVariants: ['nima yégüng bar', 'nima yayging bar'],
      homophone: '尼马 耶京 巴尔',
      replies: [{ chat: 'nimila bolidu', zh: '随便吃啥都行', homophone: '尼米拉 波里度' }],
      ulyHidden: 'néme yégüng bar', ueyHidden: 'نېمە يېگۈڭ بار'
    },
    {
      id: 'p_e19', category: 'eating', register: 'daily',
      zh: '随便 / 啥都行', zhAliases: ['都行', '看你'],
      literal: '什么都行', chat: 'nimila bolidu', chatVariants: ['hamma bolidu', 'ixtiyari'],
      homophone: '尼米拉 波里度',
      replies: [{ chat: 'unda lagman yayli', zh: '那就拌面吧', homophone: '翁达 拉格曼 亚伊利' }],
      ulyHidden: 'némila bolidu', ueyHidden: 'نېمىلا بولىدۇ'
    },
    {
      id: 'p_e20', category: 'eating', register: 'daily',
      zh: '好喝 / 超甜', zhAliases: ['太甜了', '味道不错'],
      literal: '很甜', chat: 'bek tatlik', chatVariants: ['tatliq', 'tatlik'],
      homophone: '贝克 塔特利克',
      replies: [{ chat: 'rastmu?', zh: '真的吗？', homophone: '拉斯提-木' }],
      ulyHidden: 'bek tatliq', ueyHidden: 'بەك تاتلىق'
    },
    {
      id: 'p_e21', category: 'eating', register: 'daily',
      zh: '等我吃完再说', zhAliases: ['我吃完找你'],
      literal: '吃完我联系', chat: 'yap bolup dey', chatVariants: ['yep bolup dey', 'tamak yap bolup'],
      homophone: '亚普 波卢普 德伊',
      replies: [{ chat: 'bolidu, aldirama', zh: '行，不着急', homophone: '波里度，阿尔迪拉马' }],
      ulyHidden: 'yep bolup dey', ueyHidden: 'يەپ بولۇپ دەي'
    },

    // ==================== 睡觉 / 起床 ====================
    {
      id: 'p_s01', category: 'sleep', register: 'daily',
      zh: '我要睡了 / 我睡了', zhAliases: ['我困觉', '去睡了', '先睡啦'],
      literal: '我睡', chat: 'uhlayman', chatVariants: ['uxlaymen', 'uhlaymen', 'uxlayman'],
      homophone: '乌赫莱-曼', readTip: '中间“赫”轻滑过去',
      replies: [
        { chat: 'yahxi uhla', zh: '晚安好好睡', homophone: '亚赫西 乌赫拉' },
        { chat: 'nimda baldur!', zh: '怎么这么早啊！', homophone: '尼姆达 巴尔杜尔' }
      ],
      ulyHidden: 'uxlaymen', ueyHidden: 'ئۇخلايمەن'
    },
    {
      id: 'p_s02', category: 'sleep', register: 'daily',
      zh: '我困了 / 好困', zhAliases: ['困死了', '眼皮打架'],
      literal: '我的睡意来了', chat: 'uykum kaldi', chatVariants: ['uyqum keldi', 'uyqum kaldi', 'uykum keldi'],
      homophone: '乌伊-库姆 卡尔迪',
      breakdown: [{ part: 'uyku-m', zh: '睡意-我的' }, { part: 'kaldi', zh: '来了' }],
      replies: [
        { chat: 'teiz uhla!', zh: '快去睡吧！', homophone: '特伊兹 乌赫拉' },
        { chat: 'manmu', zh: '我也困', homophone: '曼-木' }
      ],
      ulyHidden: 'uyqum keldi', ueyHidden: 'ئۇيقۇم كەلدى'
    },
    {
      id: 'p_s03', category: 'sleep', register: 'daily',
      zh: '我醒了 / 起床了', zhAliases: ['睡醒了', '刚醒'],
      literal: '我醒来了', chat: 'oygandim', chatVariants: ['oyghandim', 'oygandimla'],
      homophone: '奥伊干-迪姆',
      replies: [
        { chat: 'yahxi uhlidingmu?', zh: '睡得香不香？', homophone: '亚赫西 乌赫利丁-木' },
        { chat: 'hazirla oygandingmu?', zh: '这才刚醒啊？', homophone: '哈兹尔拉 奥伊干丁-木' }
      ],
      ulyHidden: 'oyghandim', ueyHidden: 'ئويغاندىم'
    },
    {
      id: 'p_s04', category: 'sleep', register: 'daily',
      zh: '我刚刚醒', zhAliases: ['刚睡醒', '才起床'],
      literal: '刚刚-就 我醒了', chat: 'hazirla oygandim', chatVariants: ['hazirla oyghandim'],
      homophone: '哈兹尔-拉 奥伊干-迪姆',
      breakdown: [{ part: 'hazir', zh: '现在' }, { part: 'la', zh: '刚刚/就' }, { part: 'oygandim', zh: '我醒了' }],
      replies: [{ chat: 'tamak yadingmu?', zh: '吃早饭没？', homophone: '塔马-克 亚丁-木' }],
      ulyHidden: 'hazirla oyghandim', ueyHidden: 'ھازىرلا ئويغاندىم'
    },
    {
      id: 'p_s05', category: 'sleep', register: 'daily',
      zh: '我马上就睡', zhAliases: ['这就去睡', '马上睡'],
      literal: '现在我睡', chat: 'hazir uhlayman', chatVariants: ['hazir uxlaymen'],
      homophone: '哈兹尔 乌赫莱-曼',
      replies: [{ chat: 'rastmu? yalgan deywatisan', zh: '真的假的别又刷手机了', homophone: '拉斯提木？亚尔干 德伊瓦提三' }],
      ulyHidden: 'hazir uxlaymen', ueyHidden: 'ھازىر ئۇخلايمەن'
    },
    {
      id: 'p_s06', category: 'sleep', register: 'daily',
      zh: '你睡了吗', zhAliases: ['睡着了吗', '睡没'],
      literal: '你睡了吗', chat: 'uhlidingmu', chatVariants: ['uxlidingmu', 'uhlap kaldingmu'],
      homophone: '乌赫利-丁-木',
      replies: [
        { chat: 'yok, tehi oygak', zh: '没呢，还醒着', homophone: '约克，特黑 奥伊加克' },
        { chat: 'uhlap kalay didim', zh: '刚迷糊准备睡', homophone: '乌赫拉普 卡莱 迪迪姆' }
      ],
      ulyHidden: 'uxlidingmu', ueyHidden: 'ئۇخلىدىڭمۇ'
    },
    {
      id: 'p_s07', category: 'sleep', register: 'daily',
      zh: '你醒了吗', zhAliases: ['起了吗', '醒了没'],
      literal: '你醒了吗', chat: 'oygandingmu', chatVariants: ['oyghandingmu'],
      homophone: '奥伊干-丁-木',
      replies: [
        { chat: 'he, hazirla oygandim', zh: '刚醒呢', homophone: '黑，哈兹尔拉 奥伊干迪姆' },
        { chat: 'tehi uhlawatiman', zh: '还在赖床呢', homophone: '特黑 乌赫拉瓦提曼' }
      ],
      ulyHidden: 'oyghandingmu', ueyHidden: 'ئويغاندىڭمۇ'
    },
    {
      id: 'p_s08', category: 'sleep', register: 'daily',
      zh: '我睡不着 / 失眠', zhAliases: ['失眠了', '睡不下去'],
      literal: '我的睡意不来', chat: 'uykum kalmidi', chatVariants: ['uyqum kelmidi', 'uhliyalmaywatiman'],
      homophone: '乌伊-库姆 卡尔-米迪',
      replies: [{ chat: 'nimixka?', zh: '咋了想啥呢？', homophone: '尼米什卡' }],
      ulyHidden: 'uyqum kelmidi', ueyHidden: 'ئۇيقۇم كەلمىدى'
    },
    {
      id: 'p_s09', category: 'sleep', register: 'daily',
      zh: '快起床！', zhAliases: ['起来啦', '别睡了'],
      literal: '快起来', chat: 'teiz tur', chatVariants: ['tez tur', 'turung', 'kop tur'],
      homophone: '特伊兹 图尔',
      replies: [{ chat: 'yana bax minut', zh: '再睡五分钟嘛', homophone: '亚纳 巴什 米努特' }],
      ulyHidden: 'tez tur', ueyHidden: 'تېز تۇر'
    },
    {
      id: 'p_s10', category: 'sleep', register: 'daily',
      zh: '我再睡一会儿', zhAliases: ['再躺会儿', '赖会儿床'],
      literal: '再一点我睡', chat: 'yana azrak uhlay', chatVariants: ['yana azraq uxlay'],
      homophone: '亚纳 阿兹拉克 乌赫莱',
      replies: [{ chat: 'keq kalisan!', zh: '要迟到啦！', homophone: '凯奇 卡里三' }],
      ulyHidden: 'yene azraq uxlay', ueyHidden: 'يەنە ئازراق ئۇخلاي'
    },
    {
      id: 'p_s11', category: 'sleep', register: 'daily',
      zh: '熬夜呢', zhAliases: ['没睡', '还没睡'],
      literal: '还没睡我', chat: 'tehi uhlimidim', chatVariants: ['téxi uxlimidim', 'tehi uxlimidim'],
      homophone: '特黑 乌赫利米迪姆',
      replies: [{ chat: 'nimda keq?', zh: '都这么晚了还不睡！', homophone: '尼姆达 凯奇' }],
      ulyHidden: 'téxi uxlimidim', ueyHidden: 'تېخى ئۇخلىمىدىم'
    },
    {
      id: 'p_s12', category: 'sleep', register: 'daily',
      zh: '做梦梦到你了', zhAliases: ['梦见你了'],
      literal: '梦里看到你了', chat: 'quxumda sani kordum', chatVariants: ['chüshümde séni kördüm', 'quxumda sani kordim'],
      homophone: '曲雄达 三尼 科尔杜姆',
      replies: [{ chat: 'yahxi quxmu?', zh: '好梦还是噩梦哈哈？', homophone: '亚赫西 曲什-木' }],
      ulyHidden: 'chüshümde séni kördüm', ueyHidden: 'چۈشۈمدە سېنى كۆردۈم'
    },
    {
      id: 'p_s13', category: 'sleep', register: 'daily',
      zh: '午睡一下', zhAliases: ['眯一会儿', '睡午觉'],
      literal: '一点睡我', chat: 'azrak uhlap alay', chatVariants: ['azraq uxlap alay'],
      homophone: '阿兹拉克 乌赫拉普 阿莱',
      replies: [{ chat: 'bolidu', zh: '去眯会吧', homophone: '波里度' }],
      ulyHidden: 'azraq uxlap alay', ueyHidden: 'ئازراق ئۇخلاپ ئالاي'
    },
    {
      id: 'p_s14', category: 'sleep', register: 'daily',
      zh: '你睡这么早？', zhAliases: ['怎么这么早睡'],
      literal: '怎么这么早', chat: 'nimda baldur uhlaydigan', chatVariants: ['nimda baldur', 'nimida baldur'],
      homophone: '尼姆达 巴尔杜尔 乌赫莱迪干',
      replies: [{ chat: 'bugun bek harip', zh: '今天实在太累了', homophone: '布滚 贝克 哈里普' }],
      ulyHidden: 'némidégen baldur uxlaydighan', ueyHidden: 'نېمىدېگەن بالدۇر ئۇخلايدىغان'
    },

    // ==================== 日常状态 ====================
    {
      id: 'p_d01', category: 'daily', register: 'daily',
      zh: '我先耍起 / 我先自个儿玩着', zhAliases: ['我耍起', '我先玩着', '你忙我先玩'],
      literal: '玩着我先待', chat: 'oynap turay', chatVariants: ['man oynap turay', 'men oynap turay'],
      homophone: '奥伊-纳普 图-莱', readTip: '尾音 r 轻轻弹一下舌',
      breakdown: [{ part: 'oynap', zh: '玩着' }, { part: 'turay', zh: '我先待着/保持' }],
      replies: [
        { chat: 'bolidu', zh: '好嘞', homophone: '波里度' },
        { chat: 'nima oynawatisan?', zh: '玩啥呢？', homophone: '尼马 奥伊纳瓦提三' }
      ],
      ulyHidden: 'men oynap turay', ueyHidden: 'مەن ئويناپ تۇراي'
    },
    {
      id: 'p_d02', category: 'daily', register: 'daily',
      zh: '现在 / 马上', zhAliases: ['立刻', '这会儿'],
      literal: '现在', chat: 'hazir', chatVariants: ['xazir'],
      homophone: '哈-兹尔',
      replies: [{ chat: 'aldirama', zh: '不急慢慢来', homophone: '阿尔迪拉马' }],
      ulyHidden: 'hazir', ueyHidden: 'ھازىر'
    },
    {
      id: 'p_d03', category: 'daily', register: 'daily',
      zh: '我很忙', zhAliases: ['忙死了', '在忙'],
      literal: '我很忙', chat: 'man bek aldirax', chatVariants: ['men bek aldirash', 'aldirax'],
      homophone: '曼 贝克 阿尔迪拉什',
      replies: [
        { chat: 'bolidu, keyin dey', zh: '行你先忙，回头聊', homophone: '波里度，科音 德伊' },
        { chat: 'harip kalma', zh: '辛苦啦别累着', homophone: '哈里普 卡尔马' }
      ],
      ulyHidden: 'men bek aldirash', ueyHidden: 'مەن بەك ئالدىراش'
    },
    {
      id: 'p_d04', category: 'daily', register: 'daily',
      zh: '我累死了', zhAliases: ['好累', '累瘫了'],
      literal: '我很累', chat: 'man bek harip', chatVariants: ['men bek hérdim', 'bek harip'],
      homophone: '曼 贝克 哈里普',
      replies: [
        { chat: 'azrak dam al', zh: '歇一会儿呗', homophone: '阿兹拉克 达姆 阿尔' },
        { chat: 'tamak yadingmu?', zh: '好好吃顿饭补补', homophone: '塔马-克 亚丁-木' }
      ],
      ulyHidden: 'men bek hérdim', ueyHidden: 'مەن بەك ھېردىم'
    },
    {
      id: 'p_d05', category: 'daily', register: 'daily',
      zh: '我在家里', zhAliases: ['在家', '宅家里'],
      literal: '在家里我', chat: 'oydaman', chatVariants: ['öyde men', 'oyda man'],
      homophone: '奥伊达-曼',
      breakdown: [{ part: 'oy-da', zh: '家-在' }, { part: 'man', zh: '我' }],
      replies: [{ chat: 'sirka qikaylimu?', zh: '要不要出门溜达？', homophone: '西尔卡 奇卡伊利-木' }],
      ulyHidden: 'öyde men', ueyHidden: 'ئۆيدە مەن'
    },
    {
      id: 'p_d06', category: 'daily', register: 'daily',
      zh: '在路上呢', zhAliases: ['刚出门', '正在赶路'],
      literal: '在路上', chat: 'yolda', chatVariants: ['yoldaman'],
      homophone: '约尔达',
      replies: [{ chat: 'yahxi mang', zh: '路上小心慢点走', homophone: '亚赫西 忙' }],
      ulyHidden: 'yolda', ueyHidden: 'يولدا'
    },
    {
      id: 'p_d07', category: 'daily', register: 'daily',
      zh: '快了 / 马上好', zhAliases: ['快到了', '剩一点'],
      literal: '少剩下了', chat: 'az kaldi', chatVariants: ['az qaldi'],
      homophone: '阿兹 卡尔迪',
      replies: [{ chat: 'kutwatiman', zh: '我等着你呢', homophone: '库特瓦提曼' }],
      ulyHidden: 'az qaldi', ueyHidden: 'ئاز قالدى'
    },
    {
      id: 'p_d08', category: 'daily', register: 'daily',
      zh: '等我一下', zhAliases: ['稍等', '等一会儿'],
      literal: '等我一会儿', chat: 'azrak kutup tur', chatVariants: ['meni kut', 'mani kut', 'azraq küt'],
      homophone: '阿兹拉克 库图普 图尔',
      replies: [{ chat: 'bolidu, aldirama', zh: '好，慢慢来不急', homophone: '波里度，阿尔迪拉马' }],
      ulyHidden: 'azraq kütüp tur', ueyHidden: 'ئازراق كۈتۈپ تۇر'
    },
    {
      id: 'p_d09', category: 'daily', register: 'daily',
      zh: '不着急 / 慢慢来', zhAliases: ['别急', '慢点'],
      literal: '别慌/急', chat: 'aldirama', chatVariants: ['aldirma'],
      homophone: '阿尔迪拉马',
      replies: [{ chat: 'rahmat!', zh: '好滴谢谢！', homophone: '拉赫玛特' }],
      ulyHidden: 'aldirima', ueyHidden: 'ئالدىرىما'
    },
    {
      id: 'p_d10', category: 'daily', register: 'daily',
      zh: '无聊死了', zhAliases: ['好无聊', '没意思'],
      literal: '我闲/闷坏了', chat: 'man bek zirikip kaldim', chatVariants: ['ziriktim', 'zeriktim'],
      homophone: '曼 贝克 兹里基普 卡尔迪姆',
      replies: [{ chat: 'oyun oynaylimu?', zh: '开一把游戏不？', homophone: '奥云 奥伊纳伊利-木' }],
      ulyHidden: 'men bek zérikip qaldim', ueyHidden: 'مەن بەك زېرىكىپ قالدىم'
    },
    {
      id: 'p_d11', category: 'daily', register: 'daily',
      zh: '玩游戏吗 / 打游戏', zhAliases: ['打一把', '开黑', '上号'],
      literal: '玩游戏吗', chat: 'oyun oynaylimu', chatVariants: ['oyun oynaymu', 'oyun oynawatisanmu'],
      homophone: '奥云 奥伊纳伊利-木',
      replies: [
        { chat: 'bolidu, hazir!', zh: '来啊，马上上号！', homophone: '波里度，哈兹尔' },
        { chat: 'azrakdin', zh: '过会儿打', homophone: '阿兹拉克迪恩' }
      ],
      ulyHidden: 'oyun oynaylimu', ueyHidden: 'ئويۇن ئوينايمىزمۇ'
    },
    {
      id: 'p_d12', category: 'daily', register: 'daily',
      zh: '我忘啦', zhAliases: ['忘了', '忘记了'],
      literal: '我忘了', chat: 'untup kaldim', chatVariants: ['untup qaldim', 'untudum'],
      homophone: '温图普 卡尔迪姆',
      replies: [{ chat: 'heq nima amas', zh: '没事儿小事', homophone: '黑奇 尼马 艾迈斯' }],
      ulyHidden: 'untup qaldim', ueyHidden: 'ئۇنتۇپ قالدىم'
    },
    {
      id: 'p_d13', category: 'daily', register: 'daily',
      zh: '我不知道', zhAliases: ['不知道', '不懂', '不清楚'],
      literal: '我不知道', chat: 'bilmayman', chatVariants: ['bilmeymen', 'bilmimayman', 'bilmadim'],
      homophone: '比尔-迈-曼',
      replies: [{ chat: 'mayli', zh: '没事无所谓', homophone: '迈伊利' }],
      ulyHidden: 'bilmeymen', ueyHidden: 'بىلمەيمەن'
    },
    {
      id: 'p_d14', category: 'daily', register: 'daily',
      zh: '我知道了 / 懂了', zhAliases: ['明白', '知道啦'],
      literal: '我明白了', chat: 'bildim', chatVariants: ['quxandim', 'chüshendim'],
      homophone: '比尔-迪姆',
      note: '“我知道了”用 bildim，“我听懂/理解了”用 quxandim',
      replies: [{ chat: 'bolidu', zh: 'OK', homophone: '波里度' }],
      ulyHidden: 'bildim', ueyHidden: 'بىلدىم'
    },
    {
      id: 'p_d15', category: 'daily', register: 'daily',
      zh: '我没听懂 / 啥意思', zhAliases: ['看不懂', '什么意思'],
      literal: '我没理解', chat: 'quxanmidim', chatVariants: ['chüshenmidim', 'quxunmidim'],
      homophone: '曲鲜-米迪姆',
      replies: [{ chat: 'kayta dey', zh: '我重新说一遍哈', homophone: '凯塔 德伊' }],
      ulyHidden: 'chüshenmidim', ueyHidden: 'چۈشەنمىدىم'
    },
    {
      id: 'p_d16', category: 'daily', register: 'daily',
      zh: '帮我个忙', zhAliases: ['帮一下', '救命帮我'],
      literal: '给帮助吧', chat: 'yardam qil', chatVariants: ['yardem qil', 'yardam kil'],
      homophone: '亚尔达姆 基尔',
      replies: [{ chat: 'nima ix?', zh: '啥事说吧', homophone: '尼马 伊什' }],
      ulyHidden: 'yardem qil', ueyHidden: 'ياردەم قىل'
    },
    {
      id: 'p_d17', category: 'daily', register: 'daily',
      zh: '别担心', zhAliases: ['放心', '不用怕'],
      literal: '别忧虑', chat: 'gam kilma', chatVariants: ['ghem qilma', 'gamsiz bol', 'qorqma'],
      homophone: '加姆 基尔马',
      replies: [{ chat: 'bolidu, rahmat', zh: '好哒谢谢', homophone: '波里度，拉赫玛特' }],
      ulyHidden: 'ghem qilma', ueyHidden: 'غەم قىلما'
    },
    {
      id: 'p_d18', category: 'daily', register: 'daily',
      zh: '冷死了', zhAliases: ['好冷', '降温了'],
      literal: '很冷', chat: 'bek sogak', chatVariants: ['bek soghuq', 'bek soguk'],
      homophone: '贝克 索加克',
      replies: [{ chat: 'qalin kiyim kiy', zh: '多穿点厚衣服', homophone: '卡林 基伊姆 基伊' }],
      ulyHidden: 'bek soghuq', ueyHidden: 'بەك سوغۇق'
    },
    {
      id: 'p_d19', category: 'daily', register: 'daily',
      zh: '热死了', zhAliases: ['好热', '太热了'],
      literal: '很热', chat: 'bek issik', chatVariants: ['bek issiq'],
      homophone: '贝克 伊西克',
      replies: [{ chat: 'marojna yayli', zh: '走吃冰淇淋去', homophone: '马罗伊纳 亚伊利' }],
      ulyHidden: 'bek issiq', ueyHidden: 'بەك ئىسسىق'
    },
    {
      id: 'p_d20', category: 'daily', register: 'daily',
      zh: '休息一下', zhAliases: ['歇会儿', '摸会儿鱼'],
      literal: '呼吸/歇息拿', chat: 'dam al', chatVariants: ['azrak dam al'],
      homophone: '达姆 阿尔',
      replies: [{ chat: 'bolidu, rahmat', zh: '嗯歇会儿', homophone: '波里度，拉赫玛特' }],
      ulyHidden: 'dam al', ueyHidden: 'دەم ئال'
    },

    // ==================== 夸人 / 暖心 ====================
    {
      id: 'p_p01', category: 'praise', register: 'warm',
      zh: '你超级帅', zhAliases: ['你好帅', '太帅气了', '帅哥'],
      literal: '你很合眼/英俊', chat: 'san bek kelixkan', chatVariants: ['sen bek kélishken', 'san bek kelishkan', 'bek kelixkan'],
      homophone: '三 贝克 克诶-力什-坎',
      breakdown: [{ part: 'san', zh: '你' }, { part: 'bek', zh: '很/超级' }, { part: 'kelixkan', zh: '帅气（专夸男生）' }],
      replies: [
        { chat: 'rahmat, biliman haha', zh: '谢谢，我知道哈哈', homophone: '拉赫玛特，比尔伊曼 哈哈' },
        { chat: 'sanmu bek qiraylik!', zh: '你也超好看！', homophone: '三-木 贝克 奇莱利克' },
        { chat: 'rastmu?', zh: '真的假的？', homophone: '拉斯提-木' }
      ],
      note: 'kelixkan 一般专夸男生帅气；夸女生或通用好看用 qiraylik',
      ulyHidden: 'sen bek kélishken', ueyHidden: 'سەن بەك كېلىشكەن'
    },
    {
      id: 'p_p02', category: 'praise', register: 'warm',
      zh: '我超级好看 / 我超美', zhAliases: ['我很美', '我好漂亮', '自夸'],
      literal: '我很漂亮', chat: 'man bek qiraylik', chatVariants: ['men bek chirayliq', 'man bek chiraylik'],
      homophone: '曼 贝克 奇莱-利克',
      replies: [
        { chat: 'he, rast!', zh: '对对对确实！', homophone: '黑，拉斯提' },
        { chat: 'uyalmaysanmu haha', zh: '你害不害臊哈哈', homophone: '乌亚尔迈三木 哈哈' }
      ],
      ulyHidden: 'men bek chirayliq', ueyHidden: 'مەن بەك چىرايلىق'
    },
    {
      id: 'p_p03', category: 'praise', register: 'warm',
      zh: '你好好看 / 超漂亮', zhAliases: ['你好美', '颜值好高', '好看'],
      literal: '你很漂亮', chat: 'san bek qiraylik', chatVariants: ['sen bek chirayliq', 'bek qiraylik'],
      homophone: '三 贝克 奇莱-利克',
      replies: [{ chat: 'rahmat!', zh: '谢谢夸奖！', homophone: '拉赫玛特' }],
      ulyHidden: 'sen bek chirayliq', ueyHidden: 'سەن بەك چىرايلىق'
    },
    {
      id: 'p_p04', category: 'praise', register: 'warm',
      zh: '我很可爱', zhAliases: ['我超可爱', '卖萌'],
      literal: '我可爱', chat: 'man omak', chatVariants: ['men omaq', 'man omaq'],
      homophone: '曼 奥马-克',
      replies: [
        { chat: 'he, san bek omak', zh: '是是是，你超可爱', homophone: '黑，三 贝克 奥马克' },
        { chat: 'san sat haha', zh: '才怪你丑哈哈', homophone: '三 萨特 哈哈' }
      ],
      ulyHidden: 'men omaq', ueyHidden: 'مەن ئوماق'
    },
    {
      id: 'p_p05', category: 'praise', register: 'warm',
      zh: '你超可爱', zhAliases: ['你好可爱', '萌死了'],
      literal: '你很可爱', chat: 'san bek omak', chatVariants: ['sen bek omaq', 'bek omak'],
      homophone: '三 贝克 奥马-克',
      replies: [{ chat: 'rahmat haha', zh: '谢谢哈哈', homophone: '拉赫玛特 哈哈' }],
      ulyHidden: 'sen bek omaq', ueyHidden: 'سەن بەك ئوماق'
    },
    {
      id: 'p_p06', category: 'praise', register: 'warm',
      zh: '你真厉害 / 牛哇', zhAliases: ['太牛了', '真棒', '佩服', '666'],
      literal: '你很厉害/牛', chat: 'san bek balen', chatVariants: ['bek balen', 'yaraysan', 'yaraysiz'],
      homophone: '三 贝克 巴冷',
      replies: [{ chat: 'undak amas', zh: '哪有啦过奖了', homophone: '翁达克 艾迈斯' }],
      note: '单独夸一句“干得漂亮/真棒”也可以直接发 yaraysan',
      ulyHidden: 'sen bek belen', ueyHidden: 'سەن بەك بەلەن'
    },
    {
      id: 'p_p07', category: 'praise', register: 'warm',
      zh: '干得漂亮 / 真棒', zhAliases: ['厉害了', '牛逼', '优秀'],
      literal: '你做得好', chat: 'yaraysan', chatVariants: ['yara!', 'bek yahxi'],
      homophone: '亚莱-三',
      replies: [{ chat: 'rahmat!', zh: '谢啦！', homophone: '拉赫玛特' }],
      ulyHidden: 'yaraysen', ueyHidden: 'يارايسەن'
    },
    {
      id: 'p_p08', category: 'praise', register: 'warm',
      zh: '你人太好了', zhAliases: ['你真好', '好心人', '太暖了'],
      literal: '你很好', chat: 'san bek yahxi', chatVariants: ['sen bek yaxshi'],
      homophone: '三 贝克 亚赫西',
      replies: [{ chat: 'rahmat, sanmu', zh: '谢谢你也是', homophone: '拉赫玛特，三-木' }],
      ulyHidden: 'sen bek yaxshi', ueyHidden: 'سەن بەك ياخشى'
    },
    {
      id: 'p_p09', category: 'praise', register: 'warm',
      zh: '真聪明', zhAliases: ['太机智了', '聪明'],
      literal: '很聪明', chat: 'bek akillik', chatVariants: ['bek eqillik', 'aqillik'],
      homophone: '贝克 阿基勒-利克',
      replies: [{ chat: 'he, tabiy haha', zh: '那当然哈哈', homophone: '黑，塔比伊 哈哈' }],
      ulyHidden: 'bek eqilliq', ueyHidden: 'بەك ئەقىللىق'
    },
    {
      id: 'p_p10', category: 'praise', register: 'warm',
      zh: '你真搞笑 / 幽默', zhAliases: ['太好笑了', '你太逗了'],
      literal: '很好笑/逗', chat: 'bek kulkilik', chatVariants: ['bek külkülik', 'kulkilik'],
      homophone: '贝克 库尔基利克',
      replies: [{ chat: 'kulup tur haha', zh: '开心就好哈哈', homophone: '库卢普 图尔 哈哈' }],
      ulyHidden: 'bek külkülik', ueyHidden: 'بەك كۈلكىلىك'
    },
    {
      id: 'p_p11', category: 'praise', register: 'warm',
      zh: '谢谢 / 多谢啦', zhAliases: ['谢了', '感谢'],
      literal: '谢谢', chat: 'rahmat', chatVariants: ['rexmet', 'rahmat sana', 'kop rahmat'],
      homophone: '拉赫-玛特',
      replies: [{ chat: 'heq nima amas', zh: '不客气 / 小事', homophone: '黑奇 尼马 艾迈斯' }],
      ulyHidden: 'rexmet', ueyHidden: 'رەخمەت'
    },
    {
      id: 'p_p12', category: 'praise', register: 'warm',
      zh: '别客气 / 没关系', zhAliases: ['不客气', '没事', '小事一桩'],
      literal: '不是什么事', chat: 'heq nima amas', chatVariants: ['héchqisi yoq', 'heqnima amas', 'mayli'],
      homophone: '黑奇 尼马 艾迈斯',
      replies: [{ chat: 'bolidu', zh: '好哒', homophone: '波里度' }],
      ulyHidden: 'héchqisi yoq', ueyHidden: 'ھېچقىسى يوق'
    },
    {
      id: 'p_p13', category: 'praise', register: 'warm',
      zh: '你真可怜 / 抱抱', zhAliases: ['好可怜', '惨兮兮', '心疼你'],
      literal: '你很可怜', chat: 'san bek biqara', chatVariants: ['sen bek bichare', 'san bek bichara', 'biqara'],
      homophone: '三 贝克 比-恰-拉',
      replies: [
        { chat: 'kulgima haha', zh: '别笑我啦哈哈', homophone: '库尔吉马 哈哈' },
        { chat: 'rast, bek kiyin', zh: '是啊太难了', homophone: '拉斯提，贝克 基音' }
      ],
      note: '既能真心安慰，也能损友阴阳怪气调侃',
      ulyHidden: 'sen bek bichare', ueyHidden: 'سەن بەك بىچارە'
    },
    {
      id: 'p_p14', category: 'praise', register: 'warm',
      zh: '好想你 / 想你啦', zhAliases: ['想见你', '好久没见想你'],
      literal: '我想你了', chat: 'sani segindim', chatVariants: ['séni séghindim', 'sani segindim'],
      homophone: '三尼 塞金-迪姆',
      replies: [{ chat: 'manmu!', zh: '我也想你！', homophone: '曼-木' }],
      ulyHidden: 'séni séghindim', ueyHidden: 'سېنى سېغىندىم'
    },
    {
      id: 'p_p15', category: 'praise', register: 'warm',
      zh: '这件衣服真好看', zhAliases: ['穿搭好看', '你穿得好好看'],
      literal: '这衣服很合身好看', chat: 'bek yaraxti', chatVariants: ['bek yarashti', 'sanga yaraxti'],
      homophone: '贝克 亚拉什-提',
      replies: [{ chat: 'rahmat haha', zh: '谢谢夸奖哈哈', homophone: '拉赫玛特 哈哈' }],
      ulyHidden: 'bek yarashti', ueyHidden: 'بەك ياراشتى'
    },

    // ==================== 损友互怼 / 调侃 ====================
    {
      id: 'p_t01', category: 'teasing', register: 'teasing',
      zh: '吃货 / 贪吃鬼', zhAliases: ['干饭人', '馋猫', '就知道吃'],
      literal: '饭青蛙', chat: 'axpaka', chatVariants: ['ashpaqa', 'ashpaka', 'axpaqa'],
      homophone: '阿什-帕-卡', readTip: '尾音轻轻卡一下嗓子',
      breakdown: [{ part: 'ax', zh: '饭/美食' }, { part: 'paka', zh: '青蛙（合指吃货）' }],
      replies: [
        { chat: 'sanmu axpaka!', zh: '你也是吃货！', homophone: '三-木 阿什-帕-卡' },
        { chat: 'he, man axpaka', zh: '对，我就是吃货', homophone: '黑，曼 阿什-帕-卡' }
      ],
      ulyHidden: 'ashpaqa', ueyHidden: 'ئاشپاقا'
    },
    {
      id: 'p_t02', category: 'teasing', register: 'teasing',
      zh: '你真丑 / 丑八怪', zhAliases: ['好丑', '丑死了', '损友互怼丑'],
      literal: '你丑', chat: 'san sat', chatVariants: ['sen set', 'san bek sat'],
      homophone: '三 萨特',
      replies: [
        { chat: 'yok, man bek qiraylik', zh: '才不，我超好看', homophone: '约克，曼 贝克 奇莱利克' },
        { chat: 'san ozing sat haha', zh: '你自己才丑哈哈', homophone: '三 奥津 萨特 哈哈' }
      ],
      note: '仅限熟人开玩笑互怼！',
      ulyHidden: 'sen set', ueyHidden: 'سەن سەت'
    },
    {
      id: 'p_t03', category: 'teasing', register: 'vulgar_friends_only',
      zh: '吃屎吧你 / 去死（熟人怼）', zhAliases: ['吃翔', '滚蛋怼人'],
      literal: '吃屎', chat: 'pok ya', chatVariants: ['poq ye', 'pok ye', 'poq ya'],
      homophone: '波克 亚',
      replies: [
        { chat: 'san ozing ya haha', zh: '你自己吃哈哈', homophone: '三 奥津 亚 哈哈' },
        { chat: 'sesik pok', zh: '臭屎！', homophone: '塞西克 波克' }
      ],
      note: '粗口玩笑，只能发给关系非常铁的损友，千万别发错人！',
      ulyHidden: 'poq ye', ueyHidden: 'پوق يە'
    },
    {
      id: 'p_t04', category: 'teasing', register: 'vulgar_friends_only',
      zh: '臭屎（损友梗）', zhAliases: ['你好臭', '臭东西'],
      literal: '发臭的屎', chat: 'sesik pok', chatVariants: ['sésiq poq', 'sesiq pok', 'sesik poq'],
      homophone: '塞西克 波克',
      replies: [{ chat: 'yok, san!', zh: '你才是！', homophone: '约克，三' }],
      note: '仅限熟人互怼玩梗',
      ulyHidden: 'sésiq poq', ueyHidden: 'سېسىق پوق'
    },
    {
      id: 'p_t05', category: 'teasing', register: 'vulgar_friends_only',
      zh: '我也在拉屎（损友梗）', zhAliases: ['拉屎中', '我也在蹲坑'],
      literal: '我也在拉屎', chat: 'manmu qiqwatiman', chatVariants: ['menmu chichiwatimen', 'manmu chichwatiman', 'qiqwatiman'],
      homophone: '曼-木 奇奇瓦提曼',
      breakdown: [{ part: 'man-mu', zh: '我-也' }, { part: 'qiq-wat-iman', zh: '拉屎-正在-我' }],
      replies: [{ chat: 'haha bek yahxi', zh: '哈哈太有画面感了', homophone: '哈哈 贝克 亚赫西' }],
      note: '极度熟络的损友间分享日常',
      ulyHidden: 'menmu chichiwatimen', ueyHidden: 'مەنمۇ چىچىۋاتىمەن'
    },
    {
      id: 'p_t06', category: 'teasing', register: 'teasing',
      zh: '笨蛋 / 傻瓜', zhAliases: ['憨憨', '大傻子', '猪头'],
      literal: '傻瓜', chat: 'ahmak', chatVariants: ['axmaq', 'axmak', 'sara'],
      homophone: '阿赫-马克',
      replies: [{ chat: 'san ozing ahmak haha', zh: '你才是笨蛋哈哈', homophone: '三 奥津 阿赫马克 哈哈' }],
      ulyHidden: 'axmaq', ueyHidden: 'ئاخماق'
    },
    {
      id: 'p_t07', category: 'teasing', register: 'teasing',
      zh: '神经病吧你 / 脑子瓦特了', zhAliases: ['疯了吧', '逗比'],
      literal: '疯子', chat: 'sara', chatVariants: ['sare', 'jinn'],
      homophone: '萨拉',
      replies: [{ chat: 'toba haha', zh: '天哪哈哈', homophone: '托巴 哈哈' }],
      ulyHidden: 'sara', ueyHidden: 'سارا'
    },
    {
      id: 'p_t08', category: 'teasing', register: 'teasing',
      zh: '别吹牛了 / 别瞎说', zhAliases: ['骗人', '忽悠', '放屁'],
      literal: '别说谎', chat: 'yalgan sozlima', chatVariants: ['yalghan sözlime', 'yalgan deyma'],
      homophone: '亚尔干 索兹利马',
      replies: [{ chat: 'wallahi rast!', zh: '发誓是真的！', homophone: '瓦拉希 拉斯提' }],
      ulyHidden: 'yalghan sözlime', ueyHidden: 'يالغان سۆزلىمە'
    },
    {
      id: 'p_t09', category: 'teasing', register: 'teasing',
      zh: '闭嘴 / 少废话', zhAliases: ['别说话', '安静点'],
      literal: '安静下来', chat: 'jim bol', chatVariants: ['awazingni chiqarma', 'gep kilma'],
      homophone: '吉姆 波尔',
      replies: [{ chat: 'bolidu haha', zh: '行我闭嘴哈哈', homophone: '波里度 哈哈' }],
      ulyHidden: 'jim bol', ueyHidden: 'جىم بول'
    },
    {
      id: 'p_t10', category: 'teasing', register: 'teasing',
      zh: '懒虫 / 大懒猪', zhAliases: ['好懒', '懒死了'],
      literal: '懒人', chat: 'horun', chatVariants: ['horon', 'bek horun'],
      homophone: '霍润',
      replies: [{ chat: 'rast, turgim yok', zh: '确实，起不来床', homophone: '拉斯提，图尔京 约克' }],
      ulyHidden: 'horun', ueyHidden: 'ھورۇن'
    },
    {
      id: 'p_t11', category: 'teasing', register: 'teasing',
      zh: '别生气嘛', zhAliases: ['消消气', '别闹别扭'],
      literal: '别不开心', chat: 'hapa bolma', chatVariants: ['xapa bolma', 'achchiqlanma', 'aqiklanma'],
      homophone: '哈帕 波尔马',
      note: '朋友之间劝“别不开心/别生气”最常用 hapa bolma',
      replies: [{ chat: 'hapa bolmidim', zh: '没生气啦', homophone: '哈帕 波尔米迪姆' }],
      ulyHidden: 'xapa bolma', ueyHidden: 'خاپا بولما'
    },
    {
      id: 'p_t12', category: 'teasing', register: 'teasing',
      zh: '别笑我！', zhAliases: ['不许笑', '笑屁啊'],
      literal: '别笑', chat: 'kulgima', chatVariants: ['külme', 'kulma'],
      homophone: '库尔马',
      replies: [{ chat: 'bek kulkilik haha', zh: '实在太好笑了哈哈', homophone: '贝克 库尔基利克 哈哈' }],
      ulyHidden: 'külme', ueyHidden: 'كۈلمە'
    },
    {
      id: 'p_t13', category: 'teasing', register: 'teasing',
      zh: '你好坏 / 蔫坏', zhAliases: ['太损了', '坏死了'],
      literal: '你很坏', chat: 'san bek yaman', chatVariants: ['sen bek yaman', 'yaman'],
      homophone: '三 贝克 亚曼',
      replies: [{ chat: 'he haha', zh: '嘿嘿哈哈', homophone: '黑 哈哈' }],
      ulyHidden: 'sen bek yaman', ueyHidden: 'سەن بەك يامان'
    },
    {
      id: 'p_t14', category: 'teasing', register: 'teasing',
      zh: '肥猪 / 小胖墩（熟人）', zhAliases: ['胖了', '圆滚滚'],
      literal: '很胖', chat: 'bek semiz', chatVariants: ['semirip kalding', 'bek semirip'],
      homophone: '贝克 塞米兹',
      replies: [{ chat: 'tamakni az yayman', zh: '少吃点行了吧', homophone: '塔马-克尼 阿兹 亚伊曼' }],
      note: '熟悉且确定对方不介意体重玩笑再用',
      ulyHidden: 'bek sémiz', ueyHidden: 'بەك سېمىز'
    },
    {
      id: 'p_t15', category: 'teasing', register: 'teasing',
      zh: '没良心 / 小没良心', zhAliases: ['白眼狼', '忘恩负义开玩笑'],
      literal: '没有心', chat: 'wijdansiz', chatVariants: ['wijdansiz'],
      homophone: '维吉丹-西兹',
      replies: [{ chat: 'unda dema!', zh: '哪有这么说我的！', homophone: '翁达 德马' }],
      ulyHidden: 'wijdansiz', ueyHidden: 'ۋىجدانسىز'
    },
    {
      id: 'p_t16', category: 'teasing', register: 'teasing',
      zh: '去你的 / 滚开啦（玩笑）', zhAliases: ['走开', '别烦我'],
      literal: '去边去', chat: 'yoqal', chatVariants: ['yokal', 'ket', 'ketma'],
      homophone: '约卡尔',
      note: '语气重，只能极熟的朋友带哈哈用',
      replies: [{ chat: 'ketmayman haha', zh: '我就不走哈哈', homophone: '科特迈曼 哈哈' }],
      ulyHidden: 'yoqal', ueyHidden: 'يوقىل'
    },
    {
      id: 'p_t17', category: 'teasing', register: 'teasing',
      zh: '胆小鬼 / 怂了', zhAliases: ['怕了吧', '怂包'],
      literal: '胆小/怕', chat: 'korkak', chatVariants: ['qorqchaq', 'korkaq'],
      homophone: '科尔卡克',
      replies: [{ chat: 'korkmidim!', zh: '我才没怕！', homophone: '科尔克米迪姆' }],
      ulyHidden: 'qorqchaq', ueyHidden: 'قورقچاق'
    },
    {
      id: 'p_t18', category: 'teasing', register: 'teasing',
      zh: '抠门鬼 / 小气', zhAliases: ['铁公鸡', '真抠'],
      literal: '吝啬的', chat: 'bek bexil', chatVariants: ['bexil', 'pikir'],
      homophone: '贝克 贝希尔',
      replies: [{ chat: 'kanki man tolay', zh: '行行下次我请', homophone: '康基 曼 托莱' }],
      ulyHidden: 'bek béxil', ueyHidden: 'بەك بېخىل'
    },
    {
      id: 'p_t19', category: 'teasing', register: 'teasing',
      zh: '你自己才是！', zhAliases: ['反弹', '说你自己呢'],
      literal: '你自己', chat: 'san ozing', chatVariants: ['sen özing', 'ozing'],
      homophone: '三 奥津',
      replies: [{ chat: 'haha bolidu', zh: '哈哈算你赢', homophone: '哈哈 波里度' }],
      ulyHidden: 'sen özing', ueyHidden: 'سەن ئۆزۈڭ'
    },
    {
      id: 'p_t20', category: 'teasing', register: 'teasing',
      zh: '哎哟喂 / 我的妈呀（调侃）', zhAliases: ['哇塞', '天哪', '服了你'],
      literal: '天啊/悔过感叹', chat: 'toba', chatVariants: ['toba toba', 'tovbe'],
      homophone: '托巴',
      replies: [{ chat: 'nimda boldi?', zh: '咋啦这么震惊', homophone: '尼姆达 波尔迪' }],
      note: '口语里惊叹、嫌弃、笑哭都能来一句 toba',
      ulyHidden: 'toba', ueyHidden: 'توبا'
    },

    // ==================== 感叹 / 附和 / 万金油 ====================
    {
      id: 'p_m01', category: 'emotion', register: 'daily',
      zh: '怎么这么早啊！', zhAliases: ['好早啊', '太早了吧'],
      literal: '怎么这么早', chat: 'nimda baldur', chatVariants: ['némidégen baldur', 'nimida baldur'],
      homophone: '尼姆达 巴尔杜尔',
      breakdown: [{ part: 'nimda', zh: '怎么这么…（口语缩读）' }, { part: 'baldur', zh: '早' }],
      replies: [
        { chat: 'baldur amas', zh: '一点也不早啦', homophone: '巴尔杜尔 艾迈斯' },
        { chat: 'uykum kaldi', zh: '犯困了嘛', homophone: '乌伊-库姆 卡尔迪' }
      ],
      note: 'nimda 是极常用的口语缩读，后面还能接很多形容词（如 nimda yahxi 真好啊）',
      ulyHidden: 'némidégen baldur', ueyHidden: 'نېمىدېگەن بالدۇر'
    },
    {
      id: 'p_m02', category: 'emotion', register: 'daily',
      zh: '好 / 可以 / 行', zhAliases: ['好的', '没问题', 'OK', '行啊'],
      literal: '成为/可以', chat: 'bolidu', chatVariants: ['boldu', 'bolid'],
      homophone: '波里-度',
      replies: [{ chat: 'rahmat!', zh: '谢啦！', homophone: '拉赫玛特' }],
      note: '微信聊天出镜率最高的万能词',
      ulyHidden: 'bolidu', ueyHidden: 'بولىدۇ'
    },
    {
      id: 'p_m03', category: 'emotion', register: 'daily',
      zh: '不行 / 不可以', zhAliases: ['不能', '算了不行'],
      literal: '不成为', chat: 'bolmaydu', chatVariants: ['bolmayd'],
      homophone: '波尔迈-度',
      replies: [{ chat: 'nimixka?', zh: '为啥呀？', homophone: '尼米什卡' }],
      ulyHidden: 'bolmaydu', ueyHidden: 'بولمايدۇ'
    },
    {
      id: 'p_m04', category: 'emotion', register: 'daily',
      zh: '真的吗？', zhAliases: ['真的假的', '不会吧', '真的？'],
      literal: '真实吗', chat: 'rastmu', chatVariants: ['rastm', 'rasmu'],
      homophone: '拉斯提-木',
      replies: [
        { chat: 'rast!', zh: '真的！', homophone: '拉斯提' },
        { chat: 'qakqak haha', zh: '开玩笑的哈哈', homophone: '恰克恰克 哈哈' }
      ],
      ulyHidden: 'rastmu', ueyHidden: 'راستمۇ'
    },
    {
      id: 'p_m05', category: 'emotion', register: 'daily',
      zh: '真的！/ 确实', zhAliases: ['是啊没错', '真事'],
      literal: '真/对', chat: 'rast', chatVariants: ['he rast'],
      homophone: '拉斯提',
      replies: [{ chat: 'bek yahxi!', zh: '那太棒了！', homophone: '贝克 亚赫西' }],
      ulyHidden: 'rast', ueyHidden: 'راست'
    },
    {
      id: 'p_m06', category: 'emotion', register: 'daily',
      zh: '是的 / 嗯嗯', zhAliases: ['对', '好啊', '嗯'],
      literal: '是', chat: 'he', chatVariants: ['hee', 'shundaq', 'xundak'],
      homophone: '黑（轻短）',
      replies: [{ chat: 'bolidu', zh: '行', homophone: '波里度' }],
      ulyHidden: 'he', ueyHidden: 'ھە'
    },
    {
      id: 'p_m07', category: 'emotion', register: 'daily',
      zh: '不是 / 没有', zhAliases: ['没', '不'],
      literal: '无/没有', chat: 'yok', chatVariants: ['yoq'],
      homophone: '约克',
      note: '回答“有没有/去不去”常用 yok；否定身份“不是…”用 amas',
      replies: [{ chat: 'bolidu', zh: '好吧', homophone: '波里度' }],
      ulyHidden: 'yoq', ueyHidden: 'يوق'
    },
    {
      id: 'p_m08', category: 'emotion', register: 'daily',
      zh: '开玩笑的！', zhAliases: ['逗你玩的', '开个玩笑'],
      literal: '玩笑', chat: 'qakqak', chatVariants: ['chaqchaq', 'qakqak kildim'],
      homophone: '恰克-恰克',
      replies: [{ chat: 'qorqitim haha', zh: '吓我一跳哈哈', homophone: '科尔基蒂姆 哈哈' }],
      ulyHidden: 'chaqchaq', ueyHidden: 'چاقچاق'
    },
    {
      id: 'p_m09', category: 'emotion', register: 'daily',
      zh: '怎么了？/ 咋啦', zhAliases: ['发生什么了', '出啥事了'],
      literal: '什么发生了', chat: 'nima boldi', chatVariants: ['néme boldi', 'nima bold'],
      homophone: '尼马 波尔迪',
      replies: [{ chat: 'heq nima', zh: '没啥事', homophone: '黑奇 尼马' }],
      ulyHidden: 'néme boldi', ueyHidden: 'نېمە بولدى'
    },
    {
      id: 'p_m10', category: 'emotion', register: 'daily',
      zh: '为什么？', zhAliases: ['为啥', '咋这样'],
      literal: '为什么', chat: 'nimixka', chatVariants: ['némishqa', 'nima uqun'],
      homophone: '尼米什-卡',
      replies: [{ chat: 'oynimayman haha', zh: '逗你的哈哈', homophone: '奥伊尼迈曼 哈哈' }],
      ulyHidden: 'némishqa', ueyHidden: 'نېمىشقا'
    },
    {
      id: 'p_m11', category: 'emotion', register: 'daily',
      zh: '算了 / 没事 / 没关系', zhAliases: ['行吧', '随便吧', '好吧'],
      literal: '可以/随它', chat: 'mayli', chatVariants: ['mayli bolidu'],
      homophone: '迈伊-利',
      replies: [{ chat: 'bolidu', zh: '嗯嗯', homophone: '波里度' }],
      ulyHidden: 'meyli', ueyHidden: 'مەيلى'
    },
    {
      id: 'p_m12', category: 'emotion', register: 'daily',
      zh: '太好了 / 真棒', zhAliases: ['耶', 'nice', '舒服了'],
      literal: '很不错', chat: 'bek yahxi', chatVariants: ['bek yaxshi', 'zur'],
      homophone: '贝克 亚赫西',
      note: '也可以直接飙一个词 zur（酷/牛/绝了）',
      replies: [{ chat: 'he!', zh: '是啊！', homophone: '黑' }],
      ulyHidden: 'bek yaxshi', ueyHidden: 'بەك ياخشى'
    },
    {
      id: 'p_m13', category: 'emotion', register: 'daily',
      zh: '对不起 / 不好意思', zhAliases: ['抱歉', '我的锅', '错啦'],
      literal: '原谅我', chat: 'kequr', chatVariants: ['kechür', 'kaxur', 'kechur', 'kaqur'],
      homophone: '克曲尔',
      replies: [{ chat: 'heq nima amas', zh: '没事儿别放心里', homophone: '黑奇 尼马 艾迈斯' }],
      ulyHidden: 'kechür', ueyHidden: 'كەچۈر'
    },
    {
      id: 'p_m14', category: 'emotion', register: 'daily',
      zh: '好羡慕啊', zhAliases: ['慕了', '酸了'],
      literal: '羡慕来了', chat: 'hawas kildim', chatVariants: ['hewes qildim', 'bek havas'],
      homophone: '哈瓦斯 基尔迪姆',
      replies: [{ chat: 'sanmu bol', zh: '你也可以嘛', homophone: '三-木 波尔' }],
      ulyHidden: 'hewes qildim', ueyHidden: 'ھەۋەس قىلدىم'
    },
    {
      id: 'p_m15', category: 'emotion', register: 'daily',
      zh: '太绝了 / 真酷', zhAliases: ['牛', '帅呆了', '真爽'],
      literal: '极好/强', chat: 'zur', chatVariants: ['bek zur', 'zor'],
      homophone: '祖尔',
      replies: [{ chat: 'he haha', zh: '那必须', homophone: '黑 哈哈' }],
      ulyHidden: 'zor', ueyHidden: 'زور'
    },
    {
      id: 'p_m16', category: 'emotion', register: 'daily',
      zh: '我服了 / 真是醉了', zhAliases: ['无语', '好离谱'],
      literal: '惊叹', chat: 'way', chatVariants: ['wayway', 'wah'],
      homophone: '瓦伊',
      replies: [{ chat: 'nima boldi?', zh: '咋啦快说说', homophone: '尼马 波尔迪' }],
      ulyHidden: 'way', ueyHidden: 'ۋاي'
    },
    {
      id: 'p_m17', category: 'emotion', register: 'daily',
      zh: '就是啊 / 确实如此', zhAliases: ['没错', '是那样'],
      literal: '是那样的', chat: 'xundak', chatVariants: ['shundaq', 'shunda'],
      homophone: '熏达克',
      replies: [{ chat: 'he', zh: '嗯对', homophone: '黑' }],
      ulyHidden: 'shundaq', ueyHidden: 'شۇنداق'
    },
    {
      id: 'p_m18', category: 'emotion', register: 'daily',
      zh: '等一等 / 停一下', zhAliases: ['慢着', '先别动'],
      literal: '站着/停', chat: 'tokta', chatVariants: ['toxta', 'tohta'],
      homophone: '托赫-塔',
      replies: [{ chat: 'nima boldi?', zh: '咋了？', homophone: '尼马 波尔迪' }],
      ulyHidden: 'toxta', ueyHidden: 'توختا'
    },
    {
      id: 'p_m19', category: 'emotion', register: 'daily',
      zh: '好烦啊 / 糟心', zhAliases: ['烦死了', '难受', '郁闷'],
      literal: '我不开心/烦了', chat: 'hapa boldum', chatVariants: ['xapa boldum', 'könglüm buzuldi', 'kunglum buzildi'],
      homophone: '哈帕 波尔杜姆',
      note: '朋友吐槽“烦死了/不开心”直接打 hapa boldum 最顺手',
      replies: [{ chat: 'nima boldi, mang dey', zh: '咋了跟我说说', homophone: '尼马 波尔迪，忙 德伊' }],
      ulyHidden: 'xapa boldum', ueyHidden: 'خاپا بولدۇم'
    },
    {
      id: 'p_m20', category: 'emotion', register: 'daily',
      zh: '太难了 / 好不容易', zhAliases: ['好难', '麻烦'],
      literal: '很难', chat: 'bek kiyin', chatVariants: ['bek qiyin', 'bek tas'],
      homophone: '贝克 基音',
      replies: [{ chat: 'gamsiz bol, bolidu', zh: '别慌能搞定', homophone: '加姆西兹 波尔，波里度' }],
      ulyHidden: 'bek qiyin', ueyHidden: 'بەك قىيىن'
    },
    {
      id: 'p_m21', category: 'emotion', register: 'daily',
      zh: '我刚刚才到', zhAliases: ['刚到', '才回来'],
      literal: '现在-就 来了', chat: 'hazirla kaldim', chatVariants: ['hazirla keldim'],
      homophone: '哈兹尔-拉 卡尔迪姆',
      replies: [{ chat: 'azrak dam al', zh: '歇口气', homophone: '阿兹拉克 达姆 阿尔' }],
      ulyHidden: 'hazirla keldim', ueyHidden: 'ھازىرلا كەلدىم'
    },
    {
      id: 'p_m22', category: 'emotion', register: 'daily',
      zh: '快点！', zhAliases: ['赶紧的', '搞快点'],
      literal: '快', chat: 'teiz bol', chatVariants: ['tez bol', 'teiz'],
      homophone: '特伊兹 波尔',
      replies: [{ chat: 'hazir!', zh: '来啦马上！', homophone: '哈兹尔' }],
      ulyHidden: 'tez bol', ueyHidden: 'تېز بول'
    }
  ];

  // 30 High-frequency verbs for the Lego Conjugator
  const verbs = [
    { id: 'v_eat', zh: '吃', stemUly: 'ye', homophoneStem: '耶', harmonyHint: 'front', register: 'daily', defaultObjectIds: ['o_food'] },
    { id: 'v_sleep', zh: '睡觉', stemUly: 'uxla', homophoneStem: '乌赫拉', harmonyHint: 'back', register: 'daily', defaultObjectIds: [] },
    { id: 'v_play', zh: '玩', stemUly: 'oyna', homophoneStem: '奥伊纳', harmonyHint: 'back', register: 'daily', defaultObjectIds: ['o_game'] },
    { id: 'v_drink', zh: '喝', stemUly: 'ich', homophoneStem: '伊奇', harmonyHint: 'front', register: 'daily', defaultObjectIds: ['o_tea', 'o_water'] },
    { id: 'v_come', zh: '来', stemUly: 'kel', homophoneStem: '凯勒', harmonyHint: 'front', register: 'daily', defaultObjectIds: [] },
    { id: 'v_go', zh: '去', stemUly: 'bar', homophoneStem: '巴尔', harmonyHint: 'back', register: 'daily', defaultObjectIds: [] },
    { id: 'v_see', zh: '看 / 见', stemUly: 'kör', homophoneStem: '科尔', harmonyHint: 'front', register: 'daily', defaultObjectIds: ['o_movie'] },
    { id: 'v_wait', zh: '等', stemUly: 'küt', homophoneStem: '库特', harmonyHint: 'front', register: 'daily', defaultObjectIds: [] },
    { id: 'v_stand', zh: '起床 / 待着', stemUly: 'tur', homophoneStem: '图尔', harmonyHint: 'back', register: 'daily', defaultObjectIds: [] },
    { id: 'v_wake', zh: '醒来', stemUly: 'oyghan', homophoneStem: '奥伊干', harmonyHint: 'back', register: 'daily', defaultObjectIds: [] },
    { id: 'v_poop', zh: '拉屎（损友梗）', stemUly: 'chich', homophoneStem: '奇奇', harmonyHint: 'front', register: 'vulgar_friends_only', defaultObjectIds: [] },
    { id: 'v_write', zh: '写 / 发消息', stemUly: 'yaz', homophoneStem: '亚兹', harmonyHint: 'back', register: 'daily', defaultObjectIds: ['o_msg'] },
    { id: 'v_say', zh: '说', stemUly: 'de', homophoneStem: '德', harmonyHint: 'front', register: 'daily', defaultObjectIds: [] },
    { id: 'v_do', zh: '做 / 干', stemUly: 'qil', homophoneStem: '基尔', harmonyHint: 'back', register: 'daily', defaultObjectIds: ['o_work'] },
    { id: 'v_know', zh: '知道', stemUly: 'bil', homophoneStem: '比尔', harmonyHint: 'front', register: 'daily', defaultObjectIds: [] },
    { id: 'v_laugh', zh: '笑', stemUly: 'kül', homophoneStem: '库尔', harmonyHint: 'front', register: 'daily', defaultObjectIds: [] },
    { id: 'v_drop', zh: '下（车/楼）/ 掉', stemUly: 'chüsh', homophoneStem: '曲什', harmonyHint: 'front', register: 'daily', defaultObjectIds: [] },
    { id: 'v_lie', zh: '躺', stemUly: 'yat', homophoneStem: '亚特', harmonyHint: 'back', register: 'daily', defaultObjectIds: [] },
    { id: 'v_buy', zh: '买', stemUly: 'al', homophoneStem: '阿尔', harmonyHint: 'back', register: 'daily', defaultObjectIds: ['o_clothes', 'o_food'] },
    { id: 'v_give', zh: '给', stemUly: 'ber', homophoneStem: '贝尔', harmonyHint: 'front', register: 'daily', defaultObjectIds: ['o_money'] },
    { id: 'v_listen', zh: '听', stemUly: 'angla', homophoneStem: '昂拉', harmonyHint: 'back', register: 'daily', defaultObjectIds: ['o_music'] },
    { id: 'v_study', zh: '学习 / 读', stemUly: 'oqu', homophoneStem: '奥库', harmonyHint: 'back', register: 'daily', defaultObjectIds: ['o_book'] },
    { id: 'v_leave', zh: '走 / 离开', stemUly: 'ket', homophoneStem: '凯特', harmonyHint: 'front', register: 'daily', defaultObjectIds: [] },
    { id: 'v_sit', zh: '坐', stemUly: 'oltur', homophoneStem: '奥尔图尔', harmonyHint: 'back', register: 'daily', defaultObjectIds: [] },
    { id: 'v_work', zh: '干活 / 上班', stemUly: 'ishle', homophoneStem: '伊什拉', harmonyHint: 'front', register: 'daily', defaultObjectIds: [] },
    { id: 'v_enter', zh: '进 / 登录', stemUly: 'kir', homophoneStem: '基尔', harmonyHint: 'front', register: 'daily', defaultObjectIds: [] },
    { id: 'v_exit', zh: '出门 / 出来', stemUly: 'chiq', homophoneStem: '奇克', harmonyHint: 'back', register: 'daily', defaultObjectIds: [] },
    { id: 'v_ask', zh: '问', stemUly: 'sora', homophoneStem: '索拉', harmonyHint: 'back', register: 'daily', defaultObjectIds: [] },
    { id: 'v_cry', zh: '哭', stemUly: 'yighla', homophoneStem: '伊格拉', harmonyHint: 'back', register: 'daily', defaultObjectIds: [] },
    { id: 'v_run', zh: '跑', stemUly: 'yügür', homophoneStem: '尤古尔', harmonyHint: 'front', register: 'daily', defaultObjectIds: [] }
  ];

  // Common objects for SOV building
  const objects = [
    { id: 'o_food', zh: '饭', chat: 'tamak', homophone: '塔马-克', ulyHidden: 'tamaq' },
    { id: 'o_tea', zh: '茶', chat: 'qay', homophone: '恰伊', ulyHidden: 'chay' },
    { id: 'o_water', zh: '水', chat: 'su', homophone: '苏', ulyHidden: 'su' },
    { id: 'o_game', zh: '游戏', chat: 'oyun', homophone: '奥云', ulyHidden: 'oyun' },
    { id: 'o_movie', zh: '电影', chat: 'kino', homophone: '基诺', ulyHidden: 'kino' },
    { id: 'o_msg', zh: '消息', chat: 'uqur', homophone: '乌曲尔', ulyHidden: 'uchur' },
    { id: 'o_work', zh: '活/事', chat: 'ix', homophone: '伊什', ulyHidden: 'ish' },
    { id: 'o_money', zh: '钱', chat: 'pul', homophone: '普尔', ulyHidden: 'pul' },
    { id: 'o_clothes', zh: '衣服', chat: 'kiyim', homophone: '基伊姆', ulyHidden: 'kiyim' },
    { id: 'o_music', zh: '歌', chat: 'naxxa', homophone: '纳赫夏', ulyHidden: 'naxsha' },
    { id: 'o_book', zh: '书', chat: 'kitap', homophone: '基塔普', ulyHidden: 'kitap' },
    { id: 'o_what', zh: '什么（自动消-mu）', chat: 'nima', homophone: '尼马', ulyHidden: 'néme' }
  ];

  // High-frequency suffixes ("小尾巴")
  const suffixes = [
    {
      id: 'sf_mu', chatForm: '-mu', zhName: '吗 / 也',
      explain: '挂在句尾变疑问（“吗”），挂在人称/名词后常表示“也”！',
      ruleTip: '句子里已经有 nima（什么）/ karda（哪儿）等疑问词时，句尾不要再加 -mu。',
      examples: [
        { chat: 'yahximu', zh: '好吗？', homophone: '亚赫西-木' },
        { chat: 'manmu', zh: '我也…', homophone: '曼-木' }
      ]
    },
    {
      id: 'sf_ma', chatForm: '-ma / -me', zhName: '别 / 不',
      explain: '挂在动词后变“别…！”或否定意思。',
      ruleTip: '比如吃是 ye，别吃就是 yema；睡觉是 uhla，别睡是 uhlima。',
      examples: [
        { chat: 'tamak yema', zh: '别吃饭！', homophone: '塔马-克 耶马' },
        { chat: 'aldirama', zh: '别着急', homophone: '阿尔迪拉马' }
      ]
    },
    {
      id: 'sf_chu', chatForm: '-chu / -qu', zhName: '那……呢？',
      explain: '顺着别人话头反问，超级接地气。',
      ruleTip: '网聊里常用 -chu 或 -qu，读起来像轻声“出”。',
      examples: [
        { chat: 'sanchu?', zh: '你呢？', homophone: '三-楚' },
        { chat: 'bugunchu?', zh: '那今天呢？', homophone: '布滚-楚' }
      ]
    },
    {
      id: 'sf_la', chatForm: '-la', zhName: '刚刚 / 就',
      explain: '强调“刚刚才发生”或“就这个”。',
      ruleTip: '放在时间词后面，语气立刻变口语。',
      examples: [
        { chat: 'hazirla oygandim', zh: '我刚刚才醒', homophone: '哈兹尔-拉 奥伊干迪姆' },
        { chat: 'nimila bolidu', zh: '随便啥都行', homophone: '尼米-拉 波里度' }
      ]
    },
    {
      id: 'sf_da', chatForm: '-da / -ta', zhName: '在…… / ……的时候',
      explain: '加在地点后面表示“在”，加在时间词后面表示“在……时候”。',
      ruleTip: '如家 oy → oyda（在家）；晚上 kaq → kaqta（晚上）。',
      examples: [
        { chat: 'oydaman', zh: '我在家呢', homophone: '奥伊达-曼' },
        { chat: 'kaqta nima yaysan', zh: '晚上吃啥', homophone: '凯奇-塔 尼马 亚伊三' }
      ]
    },
    {
      id: 'sf_m', chatForm: '-m', zhName: '我的',
      explain: '接在名词末尾表示“我的”，常常不用再额外说“我”。',
      ruleTip: '例如 uyku（睡意）→ uykum（我的睡意）。',
      examples: [
        { chat: 'uykum kaldi', zh: '我困了（我的睡意来了）', homophone: '乌伊库-姆 卡尔迪' }
      ]
    },
    {
      id: 'sf_ay', chatForm: '-ay / -ayli', zhName: '我先…… / 一起……吧',
      explain: '自己商量说“我先…”用 -ay，拉朋友“咱们一起…”用 -ayli。',
      ruleTip: '微信约饭、道别必备小尾巴。',
      examples: [
        { chat: 'oynap turay', zh: '我先玩着', homophone: '奥伊纳普 图莱' },
        { chat: 'tamak yayli', zh: '一起去吃饭吧', homophone: '塔马-克 亚伊利' }
      ]
    },
    {
      id: 'sf_siz', chatForm: '-siz', zhName: '没有…… / 不带……',
      explain: '挂在名词后相当于汉语的“无…… / 没……”。',
      ruleTip: '常用在调侃和安慰里。',
      examples: [
        { chat: 'gamsiz bol', zh: '别担心（无忧一点）', homophone: '加姆-西兹 波尔' },
        { chat: 'wijdansiz', zh: '没良心（损友）', homophone: '维吉丹-西兹' }
      ]
    }
  ];

  // Real-world Pinyin-chat ambiguity lookup
  const ambiguities = [
    {
      input: 'kaldi',
      candidates: [
        { zh: '来了', chatHint: 'keldi', homophone: '卡勒-迪', context: '如 uykum kaldi = 我困了（睡意来了）' },
        { zh: '留下了 / 剩下了', chatHint: 'qaldi', homophone: '卡勒-迪（偏喉后）', context: '如 az kaldi = 快了 / 只剩一点了' }
      ]
    },
    {
      input: 'sat',
      candidates: [
        { zh: '丑（调侃）', chatHint: 'set', homophone: '萨特', context: '如 san sat = 你真丑（损友玩笑）' },
        { zh: '卖吧（祈使）', chatHint: 'sat', homophone: '萨特', context: '动词 sat- 的原形' }
      ]
    },
    {
      input: 'kol',
      candidates: [
        { zh: '手', chatHint: 'qol', homophone: '科尔（靠喉后）', context: '日常提到身体部位或拿东西' },
        { zh: '湖', chatHint: 'köl', homophone: '科尔（撮圆嘴）', context: '聊旅游/风景时出现' }
      ]
    },
    {
      input: 'bar',
      candidates: [
        { zh: '有 / 在', chatHint: 'bar', homophone: '巴尔', context: '如 pulum bar = 我有钱 / 在场' },
        { zh: '去吧！', chatHint: 'bar!', homophone: '巴尔', context: '动词 bar- 叫别人去某处' }
      ]
    },
    {
      input: 'tamak yayma',
      candidates: [
        { zh: '别吃饭！', chatHint: 'tamaq yéme', homophone: '塔马-克 耶马', context: '朋友打错或习惯把 e 写成 ay' },
        { zh: '我铺开/漏打 n', chatHint: 'yayman', homophone: '亚伊-曼', context: '如果上下文不是聊吃东西，可能是漏打尾字母 n' }
      ]
    },
    {
      input: 'yema',
      candidates: [
        { zh: '别吃！', chatHint: 'yéme', homophone: '耶马', context: '否定祈使，最常见' },
        { zh: '补丁 / 缝补', chatHint: 'yamaq', homophone: '亚马克', context: '极少在聊天单独发，看语境区分' }
      ]
    },
    {
      input: 'man',
      candidates: [
        { zh: '我', chatHint: 'men', homophone: '曼', context: '99% 情况下就是“我”' },
        { zh: '词尾“我”的错拆分', chatHint: '-man', homophone: '曼', context: '如 uhlay man 连起来才是“我睡”' }
      ]
    },
    {
      input: 'kaqta',
      candidates: [
        { zh: '晚上', chatHint: 'kechte', homophone: '凯奇-塔', context: '如 kaqta nima yaysan = 晚上吃啥' },
        { zh: '几点/什么时候（偶尔误打）', chatHint: 'qachan', homophone: '卡奇安', context: '通常“几点”会打 kaqan' }
      ]
    },
    {
      input: 'kordu',
      candidates: [
        { zh: '看见了', chatHint: 'kördi', homophone: '科尔-迪', context: '第三人称过去式' },
        { zh: '漏打 m/k 的“我看见/我们看见”', chatHint: 'kördüm/kördük', homophone: '科尔-杜姆', context: '聊天手滑漏尾字母较常见' }
      ]
    },
    {
      input: 'tur',
      candidates: [
        { zh: '起床 / 站起来', chatHint: 'tur', homophone: '图尔', context: '如 teiz tur = 快起床' },
        { zh: '先待着 / 保持', chatHint: 'tur', homophone: '图尔', context: '跟在其他动词后，如 oynap turay = 我先玩着' }
      ]
    },
    {
      input: 'al',
      candidates: [
        { zh: '拿 / 买', chatHint: 'al', homophone: '阿尔', context: '动词原形，常出现在聊天里叫人帮买/拿' },
        { zh: '前面 / 红色', chatHint: 'al', homophone: '阿尔', context: '较少单独出现' }
      ]
    },
    {
      input: 'aq',
      candidates: [
        { zh: '饿（的）', chatHint: 'ach', homophone: '阿奇', context: '如 man bek aq = 我好饿' },
        { zh: '白色', chatHint: 'aq', homophone: '阿克', context: '聊衣服颜色/外观时出现' }
      ]
    },
    {
      input: 'ot',
      candidates: [
        { zh: '火', chatHint: 'ot', homophone: '奥特', context: '烧烤/做饭聊天' },
        { zh: '草 / 过去', chatHint: 'ot / öt', homophone: '奥特', context: '看是否跟动词连用' }
      ]
    },
    {
      input: 'yaz',
      candidates: [
        { zh: '写 / 发消息', chatHint: 'yaz', homophone: '亚兹', context: '如 uqur yaz = 发个消息' },
        { zh: '夏天', chatHint: 'yaz', homophone: '亚兹', context: '聊天气/季节时出现' }
      ]
    },
    {
      input: 'koy',
      candidates: [
        { zh: '羊', chatHint: 'qoy', homophone: '科伊', context: '聊羊肉/抓饭时出现' },
        { zh: '放着 / 算了', chatHint: 'qoy', homophone: '科伊', context: '如 koyup tur = 先放着吧' }
      ]
    }
  ];

  global.SEED_DATA = {
    version: '1.0.0',
    categories: CATEGORIES,
    registers: REGISTERS,
    phrases,
    verbs,
    objects,
    suffixes,
    ambiguities
  };
})(typeof window !== 'undefined' ? window : globalThis);
