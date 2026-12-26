(function (global) {
  'use strict';

  const seed = global.SEED_DATA;
  if (!seed) return;

  // Insert 4 new scene categories before "我的自建" and add "收藏" right after "全部"
  const newCategories = [
    { id: 'fav', zh: '收藏' },
    { id: 'gaming', zh: '开黑游戏' },
    { id: 'hangout', zh: '约玩出门' },
    { id: 'schoolwork', zh: '学习搬砖' },
    { id: 'festival', zh: '祝福暖心' }
  ];

  const allIdx = seed.categories.findIndex((c) => c.id === 'all');
  if (allIdx >= 0 && !seed.categories.some((c) => c.id === 'fav')) {
    seed.categories.splice(allIdx + 1, 0, newCategories[0]);
  }
  const userIdx = seed.categories.findIndex((c) => c.id === 'user');
  const sceneCats = newCategories.slice(1).filter((nc) => !seed.categories.some((c) => c.id === nc.id));
  if (userIdx >= 0) {
    seed.categories.splice(userIdx, 0, ...sceneCats);
  } else {
    seed.categories.push(...sceneCats);
  }

  // Fix minor typo in p_e21 while keeping old spelling searchable as variant
  const pe21 = seed.phrases.find((p) => p.id === 'p_e21');
  if (pe21) {
    pe21.chatVariants = Array.from(new Set([...(pe21.chatVariants || []), pe21.chat, 'yéyish bolup dey', 'yep bolup dey']));
    pe21.chat = 'yep bolup dey';
    pe21.homophone = '耶普 波卢普 德伊';
    pe21.ulyHidden = 'yep bolup dey';
  }

  const extraPhrases = [
    // ==================== 开黑游戏 (18) ====================
    {
      id: 'p_gm01', category: 'gaming', register: 'daily',
      zh: '上线没？ / 在线吗', zhAliases: ['在游戏里吗', '上号了吗'],
      literal: '你上线了吗', chat: 'oyunga kirdingmu', chatVariants: ['kirdingmu', 'oyunga kirtingmu'],
      homophone: '奥云-加 基尔丁-木',
      replies: [
        { chat: 'hazir kiriman', zh: '马上上号', homophone: '哈兹尔 基里曼' },
        { chat: 'kirdim, kutwatiman', zh: '上了，正等你呢', homophone: '基尔迪姆，库特瓦提曼' }
      ],
      ulyHidden: 'oyungha kirdingmu', ueyHidden: 'ئويۇنغا كىردىڭمۇ'
    },
    {
      id: 'p_gm02', category: 'gaming', register: 'daily',
      zh: '来一把不 / 开一局', zhAliases: ['打一把', '再来一局', '开黑'],
      literal: '打一盘吧', chat: 'bir oynaylimu', chatVariants: ['bir oynaqaylimu', 'yana bir oynayli'],
      homophone: '比尔 奥伊纳伊利-木',
      replies: [
        { chat: 'bolidu, baxla!', zh: '行啊，开！', homophone: '波里度，巴什拉' },
        { chat: 'azrak kut, kirdim', zh: '等会儿我这就上', homophone: '阿兹拉克 库特，基尔迪姆' }
      ],
      ulyHidden: 'bir oynaylimu', ueyHidden: 'بىر ئوينايمىزمۇ'
    },
    {
      id: 'p_gm03', category: 'gaming', register: 'daily',
      zh: '我赢了！', zhAliases: ['赢啦', '拿下'],
      literal: '我赢了', chat: 'man uttum', chatVariants: ['men uttum', 'uttum', 'uttuk'],
      homophone: '曼 乌图姆',
      note: '“我们赢了”把尾巴换成 uttuk',
      replies: [
        { chat: 'bek balen! zur', zh: '太强了！牛哇', homophone: '贝克 巴伦！祖尔' },
        { chat: 'yana bir!', zh: '再来一把！', homophone: '亚纳 比尔' }
      ],
      ulyHidden: 'men uttum', ueyHidden: 'مەن ئۇتتۇم'
    },
    {
      id: 'p_gm04', category: 'gaming', register: 'daily',
      zh: '输惨了 / 我输了', zhAliases: ['输啦', '翻车了', '跪了'],
      literal: '我输了', chat: 'utturup koydum', chatVariants: ['man utturdum', 'utturduk'],
      homophone: '乌图鲁普 科伊杜姆',
      replies: [
        { chat: 'heq nima amas, kanki utimiz', zh: '没事下把赢回来', homophone: '黑奇 尼马 艾迈斯，康基 乌提米兹' },
        { chat: 'yana bir oynaylimu?', zh: '再来一把找场子？', homophone: '亚纳 比尔 奥伊纳伊利-木' }
      ],
      ulyHidden: 'utturup qoydum', ueyHidden: 'ئۇتتۇرۇپ قويدۇم'
    },
    {
      id: 'p_gm05', category: 'gaming', register: 'daily',
      zh: '好卡 / 网卡死了', zhAliases: ['卡顿', '延迟高', '掉帧'],
      literal: '卡住了', chat: 'tor bek katti', chatVariants: ['bek qatti', 'qetip kaldi', 'katip kaldi'],
      homophone: '托尔 贝克 卡提',
      replies: [
        { chat: 'manmuki bek asta', zh: '我这边也卡', homophone: '曼木基 贝克 阿斯塔' },
        { chat: 'wifi kiyin bolwatidu', zh: 'WiFi 不行了', homophone: 'WiFi 基音 波尔瓦提度' }
      ],
      ulyHidden: 'tor bek qétiwatidu', ueyHidden: 'تور بەك قېتىۋاتىدۇ'
    },
    {
      id: 'p_gm06', category: 'gaming', register: 'daily',
      zh: '掉线了 / 断网了', zhAliases: ['断线', '被踢出来了'],
      literal: '网断了', chat: 'tor uzulup kaldi', chatVariants: ['uzuldi', 'tor yok boldi'],
      homophone: '托尔 乌祖卢普 卡尔迪',
      replies: [
        { chat: 'teiz kaytip kir', zh: '快重连回来', homophone: '特伊兹 卡伊提普 基尔' }
      ],
      ulyHidden: 'tor üzülüp qaldi', ueyHidden: 'تور ئۈزۈلۈپ قالدى'
    },
    {
      id: 'p_gm07', category: 'gaming', register: 'daily',
      zh: '开语音吗 / 开麦', zhAliases: ['连麦', '听得到吗'],
      literal: '用声音聊吗', chat: 'awaz acaylimu', chatVariants: ['awaz achaylimu', 'awazim anglanwatimu'],
      homophone: '阿瓦兹 阿恰伊利-木',
      note: '“能听见我说话吗”可以说 awazim anglinwatimu',
      replies: [
        { chat: 'bolidu, aqtym', zh: '行，我开了', homophone: '波里度，阿奇提姆' },
        { chat: 'hazir bolmaydu', zh: '这会儿不太方便开麦', homophone: '哈兹尔 波尔迈度' }
      ],
      ulyHidden: 'awaz achaylimu', ueyHidden: 'ئاۋاز ئاچايلىمۇ'
    },
    {
      id: 'p_gm08', category: 'gaming', register: 'daily',
      zh: '先开始吧 / 开吧', zhAliases: ['直接开', '别等了开'],
      literal: '开始', chat: 'baxla', chatVariants: ['bashla', 'baxlayli'],
      homophone: '巴什拉',
      note: '“咱们开吧”说 baxlayli',
      ulyHidden: 'bashla', ueyHidden: 'باشلا'
    },
    {
      id: 'p_gm09', category: 'gaming', register: 'daily',
      zh: '等我一下别开', zhAliases: ['先别开', '等我两分钟'],
      literal: '别开始等我', chat: 'baxlama, mani kut', chatVariants: ['bashlama meni küt', 'azrak kut'],
      homophone: '巴什拉马，曼尼 库特',
      ulyHidden: 'bashlama, meni küt', ueyHidden: 'باشلىما، مېنى كۈت'
    },
    {
      id: 'p_gm10', category: 'gaming', register: 'teasing',
      zh: '太菜了吧 / 别坑我', zhAliases: ['坑货', '手残', '真菜'],
      literal: '不太会玩', chat: 'bek najar oyniding', chatVariants: ['nahayiti nachar', 'najar', 'xum'],
      homophone: '贝克 纳恰尔 奥伊尼丁',
      note: '损友互怼用，语气带哈哈',
      replies: [
        { chat: 'san ozing!', zh: '你自己才菜！', homophone: '三 奥津' },
        { chat: 'tor katti haha', zh: '刚才网卡了哈哈', homophone: '托尔 卡提 哈哈' }
      ],
      ulyHidden: 'bek nachar oyniding', ueyHidden: 'بەك ناچار ئوينىدىڭ'
    },
    {
      id: 'p_gm11', category: 'gaming', register: 'daily',
      zh: '掩护我 / 帮我', zhAliases: ['拉我一下', '救命', '快来帮'],
      literal: '快帮我', chat: 'teiz yardam qil', chatVariants: ['yardem qil', 'mang yardam qil'],
      homophone: '特伊兹 亚尔达姆 基尔',
      ulyHidden: 'téz yardem qil', ueyHidden: 'تېز ياردەم قىل'
    },
    {
      id: 'p_gm12', category: 'gaming', register: 'daily',
      zh: '快跑 / 撤退！', zhAliases: ['溜了', '快撤', '别打了跑'],
      literal: '快逃/跑', chat: 'teiz kaq', chatVariants: ['tez qach', 'kaq!', 'qachayli'],
      homophone: '特伊兹 卡奇',
      note: '“快跑”喊 kaq!，“一起撤”喊 kaqayli',
      ulyHidden: 'téz qach', ueyHidden: 'تېز قاچ'
    },
    {
      id: 'p_gm13', category: 'gaming', register: 'daily',
      zh: '跟我来 / 走这边', zhAliases: ['跟紧我', '上啊'],
      literal: '跟着我来', chat: 'maning bilen kal', chatVariants: ['mangin ardimdin', 'bilen yur'],
      homophone: '曼宁 比伦 卡勒',
      ulyHidden: 'méning bilen kel', ueyHidden: 'مېنىڭ بىلەن كەل'
    },
    {
      id: 'p_gm14', category: 'gaming', register: 'daily',
      zh: '小心后面！', zhAliases: ['背后有人', '当心', '小心'],
      literal: '背后小心', chat: 'artingdin ehdiyat bol', chatVariants: ['ehdiyat bol', 'extiyat bol', 'arkada'],
      homophone: '阿尔廷丁 埃赫蒂亚特 波尔',
      ulyHidden: 'artingdin éhtiyat bol', ueyHidden: 'ئارتىڭدىن ئېھتىيات بول'
    },
    {
      id: 'p_gm15', category: 'gaming', register: 'daily',
      zh: '手机没电了', zhAliases: ['快关机了', '没电啦'],
      literal: '电没了', chat: 'tok tukidi', chatVariants: ['tok tugidi', 'zaryad tukidi', 'telefonim oqti'],
      homophone: '托克 图吉迪',
      replies: [{ chat: 'teiz tokka sal', zh: '快去插充电器', homophone: '特伊兹 托克卡 萨尔' }],
      ulyHidden: 'tok tügidi', ueyHidden: 'توك تۈگىدى'
    },
    {
      id: 'p_gm16', category: 'gaming', register: 'daily',
      zh: '最后一把了', zhAliases: ['最后一局', '打完睡了'],
      literal: '最后一次', chat: 'ahirki bir', chatVariants: ['axirqi bir', 'bu ahirki oyun'],
      homophone: '阿希尔基 比尔',
      replies: [{ chat: 'bolidu, bu oyunni utup uxlayli', zh: '行，赢完这把就睡', homophone: '波里度' }],
      ulyHidden: 'axirqi bir', ueyHidden: 'ئاخىرقى بىر'
    },
    {
      id: 'p_gm17', category: 'gaming', register: 'daily',
      zh: '好险 / 差点没了', zhAliases: ['吓死我了', '丝血反杀', '险胜'],
      literal: '差一点', chat: 'az kaldi!', chatVariants: ['az qaldi', 'bek qorktum'],
      homophone: '阿兹 卡尔迪',
      ulyHidden: 'az qaldi', ueyHidden: 'ئاز قالدى'
    },
    {
      id: 'p_gm18', category: 'gaming', register: 'daily',
      zh: '我下线了 / 不玩了', zhAliases: ['退了', '不打了', '下了'],
      literal: '我退出了', chat: 'man qiktim', chatVariants: ['chiqtim', 'oyundin qiktim'],
      homophone: '曼 奇克提姆',
      replies: [{ chat: 'hox, kanki oynayli', zh: '拜拜，下次再玩', homophone: '霍什，康基 奥伊纳伊利' }],
      ulyHidden: 'men chiqtim', ueyHidden: 'مەن چىقتىم'
    },

    // ==================== 约玩出门 (18) ====================
    {
      id: 'p_ho01', category: 'hangout', register: 'daily',
      zh: '出去玩吗 / 出来逛逛', zhAliases: ['出来吗', '约吗', '出门吗'],
      literal: '出来玩吗', chat: 'sirtka qikaylimu', chatVariants: ['chiqaylimu', 'qikaylimu', 'aylinip kilaylimu'],
      homophone: '西尔特-卡 奇卡伊利-木',
      replies: [
        { chat: 'bolidu, kayaqka?', zh: '走啊，去哪？', homophone: '波里度，卡亚克-卡' },
        { chat: 'bugun oyde bolay', zh: '今天先宅家吧', homophone: '布滚 奥伊代 波莱' }
      ],
      ulyHidden: 'sirtqa chiqaylimu', ueyHidden: 'سىرتقا چىقايلىمۇ'
    },
    {
      id: 'p_ho02', category: 'hangout', register: 'daily',
      zh: '去哪儿玩？', zhAliases: ['去哪', '哪儿见'],
      literal: '去哪里', chat: 'kayaqka barimiz', chatVariants: ['qeyerge barimiz', 'kayar'],
      homophone: '卡亚克-卡 巴里米兹',
      note: '自带疑问词 kayaqka，不加 -mu',
      ulyHidden: 'qeyerge barimiz', ueyHidden: 'قەيەرگە بارىمىز'
    },
    {
      id: 'p_ho03', category: 'hangout', register: 'daily',
      zh: '几点见面？', zhAliases: ['啥时候见', '几点出发'],
      literal: '什么时候见', chat: 'saat kanqida koriximiz', chatVariants: ['kaqan koriximiz', 'saat nechchide'],
      homophone: '萨阿特 坎奇达 科里西米兹',
      replies: [{ chat: 'saat altide', zh: '六点吧', homophone: '萨阿特 阿尔提代' }],
      ulyHidden: 'saet qanchide körüshimiz', ueyHidden: 'سائەت قانچىدە كۆرۈشىمىز'
    },
    {
      id: 'p_ho04', category: 'hangout', register: 'daily',
      zh: '我出门啦 / 出发了', zhAliases: ['刚出门', '出发'],
      literal: '我出发了', chat: 'yolga qiktim', chatVariants: ['oydin qiktim', 'chiqtim'],
      homophone: '约尔-加 奇克提姆',
      replies: [{ chat: 'yoldin ehdiyat bol', zh: '路上小心点', homophone: '约尔丁 埃赫蒂亚特 波尔' }],
      ulyHidden: 'yolgha chiqtim', ueyHidden: 'يولغا چىقتىم'
    },
    {
      id: 'p_ho05', category: 'hangout', register: 'daily',
      zh: '我看电影去 / 看电影吗', zhAliases: ['约电影', '看片'],
      literal: '看电影吧', chat: 'kino koraylimu', chatVariants: ['kino köreylimu', 'kino korayli'],
      homophone: '基诺 科莱利-木',
      ulyHidden: 'kino köreylimu', ueyHidden: 'كىنو كۆرەيلىمۇ'
    },
    {
      id: 'p_ho06', category: 'hangout', register: 'daily',
      zh: '逛街去 / 散散步', zhAliases: ['压马路', '遛弯', '逛逛'],
      literal: '散步/逛一下', chat: 'aylinip kilayli', chatVariants: ['bazar aylayli', 'piyade mangayli'],
      homophone: '艾伊利尼普 基莱利',
      ulyHidden: 'aylinip kéleyli', ueyHidden: 'ئايلىنىپ كېلەيلى'
    },
    {
      id: 'p_ho07', category: 'hangout', register: 'daily',
      zh: '堵车了', zhAliases: ['路好堵', '堵死在路上'],
      literal: '路堵住了', chat: 'yol kisilip kaldi', chatVariants: ['mashina bek kop', 'yol togti'],
      homophone: '约尔 基西利普 卡尔迪',
      replies: [{ chat: 'aldirama, kutiman', zh: '不急我等你', homophone: '阿尔迪拉马，库提曼' }],
      ulyHidden: 'yol qisildi', ueyHidden: 'يول قىسىلدى'
    },
    {
      id: 'p_ho08', category: 'hangout', register: 'daily',
      zh: '我迷路了', zhAliases: ['找不到路', '走错路了'],
      literal: '我走丢/迷失路了', chat: 'yoldin axtip kaldim', chatVariants: ['yolni tapalmidim', 'adixip kaldim'],
      homophone: '约尔丁 阿什提普 卡尔迪姆',
      note: '口语说 adixip kaldim（我走迷糊了）也非常地道',
      ulyHidden: 'ézip qaldim', ueyHidden: 'ئېزىپ قالدىم'
    },
    {
      id: 'p_ho09', category: 'hangout', register: 'daily',
      zh: '下雨了', zhAliases: ['下大雨', '阴天了'],
      literal: '雨正在下', chat: 'yamgur yegwatidu', chatVariants: ['yamghur yaghiwatidu', 'yamgur yagdi'],
      homophone: '亚姆古尔 耶瓦提度',
      replies: [{ chat: 'kuntu alip qik', zh: '出门记得带伞', homophone: '昆图 阿里普 奇克' }],
      ulyHidden: 'yamghur yéghiwatidu', ueyHidden: 'يامغۇر يېغىۋاتىدۇ'
    },
    {
      id: 'p_ho10', category: 'hangout', register: 'daily',
      zh: '下雪啦！', zhAliases: ['飘雪了', '好大雪'],
      literal: '雪正在下', chat: 'kar yegwatidu', chatVariants: ['qar yaghiwatidu', 'qar yagdi'],
      homophone: '卡尔 耶瓦提度',
      replies: [{ chat: 'bek qiraylik!', zh: '真好看！', homophone: '贝克 奇莱利克' }],
      ulyHidden: 'qar yéghiwatidu', ueyHidden: 'قار يېغىۋاتىدۇ'
    },
    {
      id: 'p_ho11', category: 'hangout', register: 'daily',
      zh: '今天天气真好', zhAliases: ['天气不错', '大晴天'],
      literal: '天气很好', chat: 'hawa bek yahxi', chatVariants: ['hawa yaxshi', 'bugun issik'],
      homophone: '哈瓦 贝克 亚赫西',
      ulyHidden: 'hawa bek yaxshi', ueyHidden: 'ھاۋا بەك ياخشى'
    },
    {
      id: 'p_ho12', category: 'hangout', register: 'daily',
      zh: '风好大', zhAliases: ['刮大风', '被吹乱了'],
      literal: '风很大', chat: 'xamal bek katta', chatVariants: ['shamal', 'xamal qikwatidu'],
      homophone: '夏马尔 贝克 卡塔',
      ulyHidden: 'shamal bek chong', ueyHidden: 'شامال بەك چوڭ'
    },
    {
      id: 'p_ho13', category: 'hangout', register: 'daily',
      zh: '到家了吗？', zhAliases: ['平安到了没', '回家了吗'],
      literal: '到家了吗', chat: 'oyga yettingmu', chatVariants: ['oyge yettingmu', 'oyga kaldingmu'],
      homophone: '奥伊-加 耶丁-木',
      replies: [{ chat: 'he, yettim', zh: '到了到了', homophone: '黑，耶提姆' }],
      ulyHidden: 'öyge yettingmu', ueyHidden: 'ئۆيگە يەتتىڭمۇ'
    },
    {
      id: 'p_ho14', category: 'hangout', register: 'warm',
      zh: '路上小心 / 一路顺风', zhAliases: ['慢点走', '注意安全'],
      literal: '路吉祥/小心', chat: 'yolung ak bolsun', chatVariants: ['yolda ehdiyat bol', 'yahxi bar'],
      homophone: '约伦 阿克 波尔松',
      note: '维语里很温暖的祝福“愿你的路洁白顺遂”',
      ulyHidden: 'yolung aq bolsun', ueyHidden: 'يولۇڭ ئاق بولسۇن'
    },
    {
      id: 'p_ho15', category: 'hangout', register: 'daily',
      zh: '打车 / 坐地铁', zhAliases: ['打个车', '坐公交'],
      literal: '坐车吧', chat: 'maxiniga olturayli', chatVariants: ['taksi tosayli', 'metroga minayli'],
      homophone: '玛希尼-加 奥尔图莱利',
      ulyHidden: 'taksi tosayli', ueyHidden: 'تاكسى توسايلى'
    },
    {
      id: 'p_ho16', category: 'hangout', register: 'daily',
      zh: '拍张照给我看', zhAliases: ['发照片', '看看', '拍个图'],
      literal: '拍照发一下', chat: 'rasim tartip awat', chatVariants: ['resim ewet', 'korset mang'],
      homophone: '拉西姆 塔尔提普 阿瓦特',
      ulyHidden: 'resim tartip ewet', ueyHidden: 'رەسىم تارتىپ ئەۋەت'
    },
    {
      id: 'p_ho17', category: 'hangout', register: 'daily',
      zh: '下次再约', zhAliases: ['改天聚', '下次一定'],
      literal: '下次见面', chat: 'kanki bir korixayli', chatVariants: ['kinki', 'yana korixayli'],
      homophone: '康基 比尔 科里夏伊利',
      ulyHidden: 'kénki bir körüsheyli', ueyHidden: 'كېنكى بىر كۆرۈشەيلى'
    },
    {
      id: 'p_ho18', category: 'hangout', register: 'daily',
      zh: '买杯咖啡/奶茶', zhAliases: ['喝咖啡吗', '喝奶茶去'],
      literal: '买咖啡吧', chat: 'kahwa alaylimu', chatVariants: ['qehwe', 'sutluk qay alayli'],
      homophone: '卡赫瓦 阿拉伊利-木',
      note: '新疆特色咸奶茶/奶茶叫 sutluk qay',
      ulyHidden: 'qehwe alaylimu', ueyHidden: 'قەھۋە ئالايلىمۇ'
    },

    // ==================== 学习搬砖 (14) ====================
    {
      id: 'p_sw01', category: 'schoolwork', register: 'daily',
      zh: '我在上课', zhAliases: ['上课中', '老师来了'],
      literal: '我在课上', chat: 'daristaman', chatVariants: ['deristimen', 'daris okwatiman'],
      homophone: '达里斯-塔-曼',
      replies: [{ chat: 'yahxi angla, keyin parang kilayli', zh: '好好听课，下课聊', homophone: '亚赫西 昂拉' }],
      ulyHidden: 'derstimen', ueyHidden: 'دەرستىمەن'
    },
    {
      id: 'p_sw02', category: 'schoolwork', register: 'daily',
      zh: '下课了！', zhAliases: ['放学了', '终于下课'],
      literal: '课结束了', chat: 'daris tugidi', chatVariants: ['ders tügidi', 'daristin qiktim'],
      homophone: '达里斯 图吉迪',
      ulyHidden: 'ders tügidi', ueyHidden: 'دەرس تۈگىدى'
    },
    {
      id: 'p_sw03', category: 'schoolwork', register: 'daily',
      zh: '我在写作业', zhAliases: ['赶作业', '做作业中'],
      literal: '作业正在做', chat: 'tapxuruk ixlewatiman', chatVariants: ['tapshuruq', 'waziypa kilwatiman'],
      homophone: '塔普舒鲁克 伊什莱瓦提曼',
      ulyHidden: 'tapshuruq ishlewatimen', ueyHidden: 'تاپشۇرۇق ئىشلەۋاتىمەن'
    },
    {
      id: 'p_sw04', category: 'schoolwork', register: 'daily',
      zh: '快考试了', zhAliases: ['要考试了', '复习', '期末了'],
      literal: '考试来了', chat: 'imtihan keldi', chatVariants: ['imtihan az kaldi', 'imtihanga tayyarlanwatiman'],
      homophone: '伊姆提汗 卡勒迪',
      replies: [{ chat: 'gixt bolma, ottisiz!', zh: '别慌肯定过！', homophone: '基什提 波尔马' }],
      ulyHidden: 'imtihan keldi', ueyHidden: 'ئىمتىھان كەلدى'
    },
    {
      id: 'p_sw05', category: 'schoolwork', register: 'daily',
      zh: '我在图书馆', zhAliases: ['去图书馆', '自习室'],
      literal: '我在书馆里', chat: 'kutubhanidaman', chatVariants: ['kutubxana', 'kitaphana'],
      homophone: '库图布哈尼-达-曼',
      ulyHidden: 'kutupxanidimen', ueyHidden: 'كۇتۇپخانىدىمەن'
    },
    {
      id: 'p_sw06', category: 'schoolwork', register: 'daily',
      zh: '放假了！', zhAliases: ['终于放假', '寒假暑假'],
      literal: '假期到了', chat: 'tatil baxlandi', chatVariants: ['tetil', 'tatilga qiktim'],
      homophone: '塔提尔 巴什兰迪',
      replies: [{ chat: 'bek yahxi, dam al!', zh: '爽！好好歇歇', homophone: '贝克 亚赫西，达姆 阿尔' }],
      ulyHidden: 'tetil bashlandi', ueyHidden: 'تەتىل باشلاندى'
    },
    {
      id: 'p_sw07', category: 'schoolwork', register: 'daily',
      zh: '搞定了 / 做完了', zhAliases: ['弄完了', '完成了', '收工'],
      literal: '我完成了', chat: 'püttürdüm', chatVariants: ['putturdum', 'tugittim', 'bolup kaldi'],
      homophone: '普图尔-杜姆',
      note: '网聊直接打 putturdum 或 tugittim 都行',
      ulyHidden: 'püttürdüm', ueyHidden: 'پۈتتۈردۈم'
    },
    {
      id: 'p_sw08', category: 'schoolwork', register: 'daily',
      zh: '我在开会', zhAliases: ['开会中', '一会回你'],
      literal: '我在会议里', chat: 'yigindaman', chatVariants: ['yighin', 'yigin bar'],
      homophone: '伊金-达-曼',
      ulyHidden: 'yighindimen', ueyHidden: 'يىغىندىمەن'
    },
    {
      id: 'p_sw09', category: 'schoolwork', register: 'daily',
      zh: '忙着上班 / 加班呢', zhAliases: ['打工', '在干活', '加班'],
      literal: '我在工作', chat: 'ixlewatiman', chatVariants: ['ishlewatimen', 'ixta'],
      homophone: '伊什莱瓦提曼',
      ulyHidden: 'ishlewatimen', ueyHidden: 'ئىشلەۋاتىمەن'
    },
    {
      id: 'p_sw10', category: 'schoolwork', register: 'daily',
      zh: '周末快乐！', zhAliases: ['周五了', '周末去哪'],
      literal: '休息日好', chat: 'dam elix kuning yahxi otsun', chatVariants: ['dam elix', 'hapta ahiri yahxi'],
      homophone: '达姆 埃利什 库宁 亚赫西 奥村',
      ulyHidden: 'dem élish küning yaxshi ötsun', ueyHidden: 'دەم ئېلىش كۈنىڭ ياخشى ئۆتسۇن'
    },
    {
      id: 'p_sw11', category: 'schoolwork', register: 'daily',
      zh: '晚点回你', zhAliases: ['回头找你', '等会聊'],
      literal: '一会儿我写', chat: 'keyin yazay', chatVariants: ['biraqdin yazay', 'hazir aldirax'],
      homophone: '科音 亚宰',
      ulyHidden: 'kéyin yazay', ueyHidden: 'كېيىن يازاي'
    },
    {
      id: 'p_sw12', category: 'schoolwork', register: 'daily',
      zh: '刚才没看手机', zhAliases: ['没看到消息', '回晚了'],
      literal: '没看见消息', chat: 'uqurni kormidim', chatVariants: ['telefon kormidim', 'kequr, hazir kordum'],
      homophone: '乌曲尔尼 科尔米迪姆',
      ulyHidden: 'uchurni körmidim', ueyHidden: 'ئۇچۇرنى كۆرمىدىم'
    },
    {
      id: 'p_sw13', category: 'schoolwork', register: 'daily',
      zh: '发个文件给我', zhAliases: ['发链接', '传一下'],
      literal: '给我发一下', chat: 'mang awatip ber', chatVariants: ['ewetip ber', 'manga ewet'],
      homophone: '忙 阿瓦提普 贝尔',
      ulyHidden: 'manga ewetip ber', ueyHidden: 'ماڭا ئەۋەتىپ بەر'
    },
    {
      id: 'p_sw14', category: 'schoolwork', register: 'daily',
      zh: '明天见', zhAliases: ['明儿见', '明天再说'],
      literal: '明天见面', chat: 'ata korixayli', chatVariants: ['ete körüsheyli', 'erte korixayli'],
      homophone: '艾塔 科里夏伊利',
      ulyHidden: 'ete körüsheyli', ueyHidden: 'ئەتە كۆرۈشەيلى'
    },

    // ==================== 祝福暖心 (14) ====================
    {
      id: 'p_fs01', category: 'festival', register: 'warm',
      zh: '生日快乐！', zhAliases: ['生快', '祝你生日快乐'],
      literal: '生日吉祥', chat: 'tugulgan kuningga mubarak', chatVariants: ['tughulghan küningge mubarek', 'tugulgan kun mubarak'],
      homophone: '图古尔干 库宁-加 穆巴拉克',
      replies: [{ chat: 'katta rahmat!', zh: '太谢谢啦！', homophone: '卡塔 拉赫玛特' }],
      ulyHidden: 'tughulghan küningge mubarek', ueyHidden: 'تۇغۇلغان كۈنىڭگە مۇبارەك'
    },
    {
      id: 'p_fs02', category: 'festival', register: 'warm',
      zh: '恭喜你 / 祝贺！', zhAliases: ['贺喜', '真为你高兴'],
      literal: '吉祥祝贺', chat: 'mubarak bolsun', chatVariants: ['mubarek bolsun', 'tabriklayman'],
      homophone: '穆巴拉克 波尔松',
      ulyHidden: 'mubarek bolsun', ueyHidden: 'مۇبارەك بولسۇن'
    },
    {
      id: 'p_fs03', category: 'festival', register: 'warm',
      zh: '新年快乐！', zhAliases: ['元旦快乐', '过年好'],
      literal: '新年吉祥', chat: 'yengi yilingga mubarak', chatVariants: ['yéngi yil mubarek', 'yengi yil'],
      homophone: '耶恩吉 伊灵-加 穆巴拉克',
      ulyHidden: 'yéngi yilinggha mubarek', ueyHidden: 'يېڭى يىلىڭغا مۇبارەك'
    },
    {
      id: 'p_fs04', category: 'festival', register: 'warm',
      zh: '节日快乐！', zhAliases: ['古尔邦节快乐', '肉孜节快乐', '过节好'],
      literal: '节日吉祥', chat: 'hayting mubarak bolsun', chatVariants: ['héyt', 'bayram mubarak'],
      homophone: '海伊廷 穆巴拉克 波尔松',
      note: '传统节日常用 hayting mubarak，通用节日也说 bayram mubarak',
      ulyHidden: 'héyting mubarek bolsun', ueyHidden: 'ھېيتىڭ مۇبارەك بولسۇن'
    },
    {
      id: 'p_fs05', category: 'festival', register: 'warm',
      zh: '加油！你可以的', zhAliases: ['冲鸭', '加油啊', '奥利给'],
      literal: '加把劲', chat: 'gayret qil', chatVariants: ['gheyret qil', 'alga', 'gayret'],
      homophone: '盖雷特 基尔',
      note: '“冲呀/往前冲”也可以直接发 alga',
      ulyHidden: 'gheyret qil', ueyHidden: 'غەيرەت قىل'
    },
    {
      id: 'p_fs06', category: 'festival', register: 'warm',
      zh: '多喝热水 / 喝点水', zhAliases: ['多喝水', '喝水'],
      literal: '水多喝点', chat: 'su koprak iq', chatVariants: ['issik su iq', 'kop su iq'],
      homophone: '苏 科普拉克 伊奇',
      ulyHidden: 'su köprek ich', ueyHidden: 'سۇ كۆپرەك ئىچ'
    },
    {
      id: 'p_fs07', category: 'festival', register: 'warm',
      zh: '照顾好自己 / 保重', zhAliases: ['保重身体', '注意身体'],
      literal: '好好照看自己', chat: 'ozingni asra', chatVariants: ['ozingni yahxi asra', 'salamet bol'],
      homophone: '奥津尼 阿斯拉',
      ulyHidden: 'özingni asra', ueyHidden: 'ئۆزۈڭنى ئاسرا'
    },
    {
      id: 'p_fs08', category: 'festival', register: 'warm',
      zh: '早日康复 / 快点好起来', zhAliases: ['好点没', '快好起来'],
      literal: '尽快痊愈', chat: 'teiz sakiip ket', chatVariants: ['saqiyip ket', 'teiz yahxi bol'],
      homophone: '特伊兹 萨基普 凯特',
      ulyHidden: 'téz saqiyip ket', ueyHidden: 'تېز ساقىيىپ كەت'
    },
    {
      id: 'p_fs09', category: 'festival', register: 'warm',
      zh: '别熬夜了 / 早点睡', zhAliases: ['别太晚睡', '早睡'],
      literal: '别太晚睡', chat: 'keq uhlama', chatVariants: ['baldur uhla', 'kech uxlima'],
      homophone: '凯奇 乌赫拉马',
      ulyHidden: 'kech uxlima', ueyHidden: 'كەچ ئۇخلىما'
    },
    {
      id: 'p_fs10', category: 'festival', register: 'warm',
      zh: '别太累了 / 多歇歇', zhAliases: ['注意休息', '歇会儿'],
      literal: '好好休息', chat: 'yahxi dam al', chatVariants: ['bek harip kalma', 'dam algin'],
      homophone: '亚赫西 达姆 阿尔',
      ulyHidden: 'yaxshi dem al', ueyHidden: 'ياخشى دەم ئال'
    },
    {
      id: 'p_fs11', category: 'festival', register: 'warm',
      zh: '一切顺利 / 万事如意', zhAliases: ['好运', '祝顺利'],
      literal: '祝你顺顺利利', chat: 'ixlaring ugurluk bolsun', chatVariants: ['ameting kelishsun', 'omad', 'utuqluk bolsun'],
      homophone: '伊什拉灵 乌古尔卢克 波尔松',
      ulyHidden: 'ishliring utuqluq bolsun', ueyHidden: 'ئىشلىرىڭ ئۇتۇقلۇق بولسۇن'
    },
    {
      id: 'p_fs12', category: 'festival', register: 'warm',
      zh: '非常感谢你', zhAliases: ['太感谢了', '大恩不言谢'],
      literal: '大大的谢谢', chat: 'katta rahmat', chatVariants: ['kop rahmat', 'chong rahmat'],
      homophone: '卡塔 拉赫玛特',
      note: 'kop rahmat（多谢）也很高频',
      ulyHidden: 'chong rexmet', ueyHidden: 'چوڭ رەھمەت'
    },
    {
      id: 'p_fs13', category: 'festival', register: 'warm',
      zh: '有我在呢', zhAliases: ['别怕有我', '我陪着你'],
      literal: '我在这里有', chat: 'man bar', chatVariants: ['gamsiz bol man bar', 'man barmen'],
      homophone: '曼 巴尔',
      ulyHidden: 'men bar', ueyHidden: 'مەن بار'
    },
    {
      id: 'p_fs14', category: 'festival', register: 'warm',
      zh: '天天开心', zhAliases: ['开心点', '快乐每一天'],
      literal: '愿你开心', chat: 'har kuning huxal otsun', chatVariants: ['har kining huxal otsun', 'xuxal bol', 'huxal bol'],
      homophone: '哈尔 库宁 胡夏尔 奥村',
      ulyHidden: 'her küning xushal ötsun', ueyHidden: 'ھەر كۈنىڭ خۇشال ئۆتسۇن'
    },

    // ==================== 扩充现有 7 大场景 ====================
    // greeting +8
    {
      id: 'p_g16', category: 'greeting', register: 'daily',
      zh: '哥们 / 兄弟', zhAliases: ['老铁', '好哥们'],
      literal: '朋友/兄弟', chat: 'agina', chatVariants: ['aghina', 'dostum', 'aka'],
      homophone: '阿吉纳',
      note: '同龄好朋友互叫 agina（哥们/死党）或 dostum（朋友）超亲切',
      ulyHidden: 'aghina', ueyHidden: 'ئاغىنە'
    },
    {
      id: 'p_g17', category: 'greeting', register: 'daily',
      zh: '姐妹 / 闺蜜', zhAliases: ['宝子', '亲爱的'],
      literal: '好姐妹/朋友', chat: 'dugix', chatVariants: ['dugish', 'dostum'],
      homophone: '杜吉什',
      note: '女生好朋友间常叫 dugix',
      ulyHidden: 'doghush', ueyHidden: 'دوستۇم'
    },
    {
      id: 'p_g18', category: 'greeting', register: 'daily',
      zh: '在吗？ / 忙不忙', zhAliases: ['有空吗', '方便聊吗'],
      literal: '你现在有空吗', chat: 'wakting barmu', chatVariants: ['waqting barmu', 'boshmu san'],
      homophone: '瓦克廷 巴尔-木',
      ulyHidden: 'waqting barmu', ueyHidden: 'ۋاقتىڭ بارمۇ'
    },
    {
      id: 'p_g19', category: 'greeting', register: 'daily',
      zh: '我回来了！', zhAliases: ['到家啦', '回来了'],
      literal: '我返回来了', chat: 'kaytip kaldim', chatVariants: ['qaytip keldim', 'keldim'],
      homophone: '卡伊提普 卡尔迪姆',
      ulyHidden: 'qaytip keldim', ueyHidden: 'قايتىپ كەلدىم'
    },
    {
      id: 'p_g20', category: 'greeting', register: 'daily',
      zh: '欢迎 / 快来坐', zhAliases: ['欢迎来玩', '请进'],
      literal: '好来啊', chat: 'hux kalding', chatVariants: ['xush kelding', 'kel oltur'],
      homophone: '胡什 卡尔丁',
      ulyHidden: 'xush kelding', ueyHidden: 'خۇش كەلدىڭ'
    },
    {
      id: 'p_g21', category: 'greeting', register: 'daily',
      zh: '怎么不说话了', zhAliases: ['人呢', '掉线了没'],
      literal: '为什么不说', chat: 'nimixka jim boldung', chatVariants: ['karda kalding', 'jim boldungmu'],
      homophone: '尼米什-卡 吉姆 波尔敦',
      ulyHidden: 'némishqa jim boldung', ueyHidden: 'نېمىشقا جىم بولدۇڭ'
    },
    {
      id: 'p_g22', category: 'greeting', register: 'daily',
      zh: '我刚回来', zhAliases: ['才到家'],
      literal: '现在就回来', chat: 'hazirla kaytip kaldim', chatVariants: ['hazirla keldim'],
      homophone: '哈兹尔-拉 卡伊提普 卡尔迪姆',
      ulyHidden: 'hazirla qaytip keldim', ueyHidden: 'ھازىرلا قايتىپ كەلدىم'
    },
    {
      id: 'p_g23', category: 'greeting', register: 'daily',
      zh: '记得常联系', zhAliases: ['别失联', '常聊聊'],
      literal: '发消息保持', chat: 'paranglixip turayli', chatVariants: ['alaqiliship turayli', 'uqur yezip tur'],
      homophone: '帕朗利希普 图莱利',
      ulyHidden: 'parangliship turayli', ueyHidden: 'پاراڭلىشىپ تۇرايلى'
    },

    // eating +10
    {
      id: 'p_e22', category: 'eating', register: 'daily',
      zh: '烤包子', zhAliases: ['新疆烤包子'],
      literal: '烤包子', chat: 'samsa', chatVariants: ['somsa'],
      homophone: '萨姆萨',
      ulyHidden: 'samsa', ueyHidden: 'سامسا'
    },
    {
      id: 'p_e23', category: 'eating', register: 'daily',
      zh: '馕', zhAliases: ['新疆馕', '烤馕'],
      literal: '馕饼', chat: 'nan', chatVariants: ['nang'],
      homophone: '南',
      ulyHidden: 'nan', ueyHidden: 'نان'
    },
    {
      id: 'p_e24', category: 'eating', register: 'daily',
      zh: '薄皮包子', zhAliases: ['维吾尔包子', '蒸包子'],
      literal: '薄皮包子', chat: 'manta', chatVariants: ['piter manta'],
      homophone: '曼塔',
      ulyHidden: 'manta', ueyHidden: 'مانتا'
    },
    {
      id: 'p_e25', category: 'eating', register: 'daily',
      zh: '肉汤 / 汤面', zhAliases: ['喝点汤', '羊肉汤'],
      literal: '汤', chat: 'xorpa', chatVariants: ['shorpa', 'shorwa'],
      homophone: '肖尔帕',
      ulyHidden: 'shorpa', ueyHidden: 'شورپا'
    },
    {
      id: 'p_e26', category: 'eating', register: 'daily',
      zh: '酸奶 / 酸奶粽子', zhAliases: ['新疆酸奶'],
      literal: '酸奶', chat: 'ketik', chatVariants: ['qétiq', 'qetik'],
      homophone: '克提克',
      ulyHidden: 'qétiq', ueyHidden: 'قېتىق'
    },
    {
      id: 'p_e27', category: 'eating', register: 'daily',
      zh: '哈密瓜 / 瓜', zhAliases: ['甜瓜', '水果'],
      literal: '瓜', chat: 'kogun', chatVariants: ['qoghun', 'qogun'],
      homophone: '科滚',
      note: '西瓜叫 tawuz，哈密瓜叫 kogun',
      ulyHidden: 'qoghun', ueyHidden: 'قوغۇن'
    },
    {
      id: 'p_e28', category: 'eating', register: 'daily',
      zh: '太咸了', zhAliases: ['好咸', '盐放多了'],
      literal: '盐很多', chat: 'bek xortang', chatVariants: ['bek tuzluk', 'tuzi kop'],
      homophone: '贝克 肖尔唐',
      ulyHidden: 'bek tuzluq', ueyHidden: 'بەك تۇزلۇق'
    },
    {
      id: 'p_e29', category: 'eating', register: 'daily',
      zh: '我点外卖了', zhAliases: ['叫外卖', '等外卖'],
      literal: '订了饭', chat: 'tamak buyurdum', chatVariants: ['waimai buyurdum', 'tamak zakaz kildim'],
      homophone: '塔马-克 布尤尔杜姆',
      ulyHidden: 'tamaq buyurdum', ueyHidden: 'تاماق بۇيۇردۇم'
    },
    {
      id: 'p_e30', category: 'eating', register: 'daily',
      zh: '你想喝点什么？', zhAliases: ['喝啥', '点啥喝'],
      literal: '喝什么想', chat: 'nima iqking bar', chatVariants: ['nima ichking bar', 'nima iqisan'],
      homophone: '尼马 伊奇金 巴尔',
      ulyHidden: 'néme ichking bar', ueyHidden: 'نېمە ئىچكىڭ بار'
    },
    {
      id: 'p_e31', category: 'eating', register: 'daily',
      zh: '我们AA吧', zhAliases: ['各付各的', '我转你'],
      literal: '分开付', chat: 'bolup tolayli', chatVariants: ['ayrim tolayli', 'aa qilayli'],
      homophone: '波卢普 托莱利',
      ulyHidden: 'bölüp töleyli', ueyHidden: 'بۆلۈپ تۆلەيلى'
    },

    // sleep +6
    {
      id: 'p_s15', category: 'sleep', register: 'daily',
      zh: '我躺床上了', zhAliases: ['躺平', '上床了'],
      literal: '我躺下了', chat: 'yatip kaldim', chatVariants: ['ornumda yatwatiman', 'yattim'],
      homophone: '亚提普 卡尔迪姆',
      ulyHidden: 'yétip qaldim', ueyHidden: 'يېتىپ قالدىم'
    },
    {
      id: 'p_s16', category: 'sleep', register: 'daily',
      zh: '闹钟没响 / 睡过头了', zhAliases: ['起晚了', '睡过了'],
      literal: '我睡过头了', chat: 'uhlup keptiman', chatVariants: ['uxlap qaptimen', 'keg oygandim'],
      homophone: '乌赫卢普 凯普提曼',
      ulyHidden: 'uxlap qaptimen', ueyHidden: 'ئۇخلاپ قاپتىمەن'
    },
    {
      id: 'p_s17', category: 'sleep', register: 'daily',
      zh: '叫我起床', zhAliases: ['喊我一下', '明天叫醒我'],
      literal: '把我叫醒', chat: 'mani oygitip koy', chatVariants: ['meni oyghitip qoy', 'oygat'],
      homophone: '曼尼 奥伊吉提普 科伊',
      ulyHidden: 'méni oyghitip qoy', ueyHidden: 'مېنى ئويغىتىپ قوي'
    },
    {
      id: 'p_s18', category: 'sleep', register: 'daily',
      zh: '眯一会儿就起', zhAliases: ['再睡五分钟', '赖床'],
      literal: '再五分钟睡', chat: 'yana bax minut uhlay', chatVariants: ['besh minut', 'yana azrak'],
      homophone: '亚纳 拜什 米努特 乌赫莱',
      ulyHidden: 'yene besh minut uxlay', ueyHidden: 'يەنە بەش مىنۇت ئۇخلاي'
    },
    {
      id: 'p_s19', category: 'sleep', register: 'daily',
      zh: '做个好梦', zhAliases: ['好梦', '甜甜睡'],
      literal: '好梦看', chat: 'yahxi qux kor', chatVariants: ['yaxshi chüsh kör', 'tatlik qux'],
      homophone: '亚赫西 曲什 科尔',
      ulyHidden: 'yaxshi chüsh kör', ueyHidden: 'ياخشى چۈش كۆر'
    },
    {
      id: 'p_s20', category: 'sleep', register: 'daily',
      zh: '眼睛睁不开了', zhAliases: ['困到睁不开眼', '眼皮打架'],
      literal: '我眼睛闭上了', chat: 'kozum yumulwatidu', chatVariants: ['bek uyqum keldi', 'közüm'],
      homophone: '科祖姆 尤穆尔瓦提度',
      ulyHidden: 'közüm yumulwatidu', ueyHidden: 'كۆزۈم يۇمۇلۋاتىدۇ'
    },

    // daily +10
    {
      id: 'p_d21', category: 'daily', register: 'daily',
      zh: '你忙吧不打扰了', zhAliases: ['你先忙', '不打扰啦'],
      literal: '好好忙吧', chat: 'ixlap tur', chatVariants: ['aldirama ixla', 'yahxi ixla'],
      homophone: '伊什拉普 图尔',
      ulyHidden: 'yaxshi ishle', ueyHidden: 'ياخشى ئىشلە'
    },
    {
      id: 'p_d22', category: 'daily', register: 'daily',
      zh: '几点了？', zhAliases: ['现在几点', '啥时间了'],
      literal: '时间几点', chat: 'saat kanqa boldi', chatVariants: ['saet qanche', 'saat qancha'],
      homophone: '萨阿特 坎恰 波尔迪',
      ulyHidden: 'saet qanche boldi', ueyHidden: 'سائەت قانچە بولدى'
    },
    {
      id: 'p_d23', category: 'daily', register: 'daily',
      zh: '我没钱了 / 吃土', zhAliases: ['穷了', '钱包空了'],
      literal: '我钱没了', chat: 'pulum yok', chatVariants: ['pulum tugidi', 'man bek kambar'],
      homophone: '普卢姆 约克',
      ulyHidden: 'pulum yoq', ueyHidden: 'پۇلۇم يوق'
    },
    {
      id: 'p_d24', category: 'daily', register: 'daily',
      zh: '发语音吧', zhAliases: ['打字累发语音', '说一下'],
      literal: '发声音吧', chat: 'awaz awat', chatVariants: ['awaz ewet', 'awazlik uqur'],
      homophone: '阿瓦兹 阿瓦特',
      ulyHidden: 'awaz ewet', ueyHidden: 'ئاۋاز ئەۋەت'
    },
    {
      id: 'p_d25', category: 'daily', register: 'daily',
      zh: '我听听歌', zhAliases: ['放首歌', '听音乐'],
      literal: '听歌', chat: 'naxxa anglawatiman', chatVariants: ['naxsha', 'muzik anglawatiman'],
      homophone: '纳赫夏 昂拉瓦提曼',
      ulyHidden: 'naxsha angliwatimen', ueyHidden: 'ناخشا ئاڭلاۋاتىمەن'
    },
    {
      id: 'p_d26', category: 'daily', register: 'daily',
      zh: '等我洗个澡', zhAliases: ['洗澡去', '先去洗澡'],
      literal: '我洗完澡', chat: 'yuyunup qikay', chatVariants: ['yuyunwatiman', 'yuyunay'],
      homophone: '尤尤努普 奇凯',
      ulyHidden: 'yuyunup chiqay', ueyHidden: 'يۇيۇنۇپ چىقاي'
    },
    {
      id: 'p_d27', category: 'daily', register: 'daily',
      zh: '太贵了', zhAliases: ['好贵', '买不起'],
      literal: '很贵', chat: 'bek kimmat', chatVariants: ['bek qimmet', 'kimmat'],
      homophone: '贝克 金玛特',
      ulyHidden: 'bek qimmet', ueyHidden: 'بەك قىممەت'
    },
    {
      id: 'p_d28', category: 'daily', register: 'daily',
      zh: '很便宜 / 划算', zhAliases: ['挺值', '真便宜'],
      literal: '便宜', chat: 'arzan', chatVariants: ['bek arzan'],
      homophone: '阿尔赞',
      ulyHidden: 'arzan', ueyHidden: 'ئەرزان'
    },
    {
      id: 'p_d29', category: 'daily', register: 'daily',
      zh: '说慢点', zhAliases: ['慢点说', '再说一遍'],
      literal: '慢慢地说', chat: 'asta dey', chatVariants: ['yana bir dey', 'qayta dey'],
      homophone: '阿斯塔 德伊',
      note: '“再说一遍”直接发 yana bir dey',
      ulyHidden: 'asta dey', ueyHidden: 'ئاستا دە'
    },
    {
      id: 'p_d30', category: 'daily', register: 'daily',
      zh: '帮我看一下', zhAliases: ['瞅一眼', '检查一下'],
      literal: '给我看一下', chat: 'karap ber', chatVariants: ['qarap ber', 'bir kara'],
      homophone: '卡拉普 贝尔',
      ulyHidden: 'qarap ber', ueyHidden: 'قاراپ بەر'
    },

    // praise +8
    {
      id: 'p_p16', category: 'praise', register: 'warm',
      zh: '你声音真好听', zhAliases: ['好听', '声控'],
      literal: '声音很美', chat: 'awazing bek yahxi', chatVariants: ['awazing qiraylik', 'awazing tatlik'],
      homophone: '阿瓦津 贝克 亚赫西',
      ulyHidden: 'awazing bek yaxshi', ueyHidden: 'ئاۋازىڭ بەك ياخشى'
    },
    {
      id: 'p_p17', category: 'praise', register: 'daily',
      zh: '你穿啥都好看', zhAliases: ['真会穿', '衣品好'],
      literal: '什么都衬你', chat: 'nimila kiysang yarixidu', chatVariants: ['bek yaraxti', 'sanga yaraxti'],
      homophone: '尼米-拉 基伊桑 亚里西度',
      ulyHidden: 'némila kiyseng yarishidu', ueyHidden: 'نېمىلا كىيسەڭ يارىشىدۇ'
    },
    {
      id: 'p_p18', category: 'praise', register: 'warm',
      zh: '有你真好', zhAliases: ['幸好有你', '太贴心了'],
      literal: '幸亏你有', chat: 'yahximu san bar', chatVariants: ['yaxshimu sen bar', 'yahxi sen'],
      homophone: '亚赫西-木 三 巴尔',
      ulyHidden: 'yaxshimu sen bar', ueyHidden: 'ياخشىمۇ سەن بار'
    },
    {
      id: 'p_p19', category: 'praise', register: 'daily',
      zh: '你太靠谱了', zhAliases: ['稳', '靠得住'],
      literal: '很可靠', chat: 'bek ixanqlik', chatVariants: ['ishenchlik', 'zur san'],
      homophone: '贝克 伊宣奇利克',
      ulyHidden: 'bek ishenchlik', ueyHidden: 'بەك ئىشەنچلىك'
    },
    {
      id: 'p_p20', category: 'praise', register: 'daily',
      zh: '你做饭真好吃', zhAliases: ['大厨', '厨艺绝了'],
      literal: '你做的饭真香', chat: 'tamaking bek mazilik', chatVariants: ['qoling bek mazilik', 'qoling yahxi'],
      homophone: '塔马金 贝克 玛兹利克',
      ulyHidden: 'tamiqing bek mezilik', ueyHidden: 'تامىقىڭ بەك مەزىلىك'
    },
    {
      id: 'p_p21', category: 'praise', register: 'daily',
      zh: '真贴心 / 太暖了', zhAliases: ['好温暖', '温柔'],
      literal: '心很好', chat: 'konglung bek yahxi', chatVariants: ['bek mehriban', 'koyung yahxi'],
      homophone: '科恩隆 贝克 亚赫西',
      ulyHidden: 'könglüng bek yaxshi', ueyHidden: 'كۆڭلۈڭ بەك ياخشى'
    },
    {
      id: 'p_p22', category: 'praise', register: 'daily',
      zh: '你是天才吧', zhAliases: ['大神', '大佬', '佩服'],
      literal: '真聪明真强', chat: 'bek usta san', chatVariants: ['usta', 'san bek akillik'],
      homophone: '贝克 乌斯塔 三',
      ulyHidden: 'bek usta sen', ueyHidden: 'بەك ئۇستا سەن'
    },
    {
      id: 'p_p23', category: 'praise', register: 'warm',
      zh: '我也想你', zhAliases: ['同想', '互相想'],
      literal: '我也想你了', chat: 'manmu sani segindim', chatVariants: ['menmu séni ségindim'],
      homophone: '曼-木 萨尼 塞金迪姆',
      ulyHidden: 'menmu séni ségindim', ueyHidden: 'مەنمۇ سېنى سېغىندىم'
    },

    // teasing +8
    {
      id: 'p_t21', category: 'teasing', register: 'teasing',
      zh: '少来这套 / 得了吧', zhAliases: ['别装了', '拉倒吧'],
      literal: '别那样', chat: 'unday kilma', chatVariants: ['qoyay', 'koygin'],
      homophone: '翁代 基尔马',
      ulyHidden: 'undaq qilma', ueyHidden: 'ئۇنداق قىلما'
    },
    {
      id: 'p_t22', category: 'teasing', register: 'teasing',
      zh: '你就吹吧', zhAliases: ['吹牛', '信你才怪'],
      literal: '别说大话', chat: 'katta sozlima', chatVariants: ['loqma', 'chong sozlima'],
      homophone: '卡塔 索兹利马',
      ulyHidden: 'chong sözlime', ueyHidden: 'چوڭ سۆزلىمە'
    },
    {
      id: 'p_t23', category: 'teasing', register: 'teasing',
      zh: '睡神 / 大睡虫', zhAliases: ['爱睡觉', '天天睡'],
      literal: '睡鬼/爱睡', chat: 'uykuxi', chatVariants: ['uyquchi', 'bek uhlaysan'],
      homophone: '乌伊库希',
      ulyHidden: 'uyquchi', ueyHidden: 'ئۇيقۇچى'
    },
    {
      id: 'p_t24', category: 'teasing', register: 'teasing',
      zh: '小气鬼 / 别抠搜', zhAliases: ['舍不得', '铁公鸡'],
      literal: '别小气', chat: 'bexillik kilma', chatVariants: ['bexil', 'bek bexil'],
      homophone: '贝希尔利克 基尔马',
      ulyHidden: 'béxilliq qilma', ueyHidden: 'بېخىللىق قىلما'
    },
    {
      id: 'p_t25', category: 'teasing', register: 'teasing',
      zh: '脸皮真厚（玩笑）', zhAliases: ['没羞没臊', '真敢说'],
      literal: '厚脸皮', chat: 'yuzung bek kalin', chatVariants: ['utmaydigan', 'qilin'],
      homophone: '尤祖恩 贝克 卡林',
      ulyHidden: 'yüzüng bek qélin', ueyHidden: 'يۈزۈڭ بەك قېلىن'
    },
    {
      id: 'p_t26', category: 'teasing', register: 'teasing',
      zh: '算你狠', zhAliases: ['服了你', '行你牛'],
      literal: '好吧你赢了', chat: 'bolidu san uttung', chatVariants: ['mayli san balen'],
      homophone: '波里度 三 乌图恩',
      ulyHidden: 'bolidu sen uttung', ueyHidden: 'بولىدۇ سەن ئۇتتۇڭ'
    },
    {
      id: 'p_t27', category: 'teasing', register: 'teasing',
      zh: '你是不是傻', zhAliases: ['傻乎乎', '呆瓜'],
      literal: '你傻了吗', chat: 'ahmak bolungmu', chatVariants: ['sara boldungmu', 'kulgilik san'],
      homophone: '阿赫马克 波尔敦-木',
      ulyHidden: 'axmaq boldungmu', ueyHidden: 'ئەخمەق بولدۇڭمۇ'
    },
    {
      id: 'p_t28', category: 'teasing', register: 'vulgar_friends_only',
      zh: '别放屁了 / 瞎扯（粗口·熟人）', zhAliases: ['胡说八道', '放屁'],
      literal: '别说臭话', chat: 'pok yema', chatVariants: ['boq yema', 'yalgan'],
      homophone: '波克 耶马',
      note: '非常铁的损友之间用来呛对方“别瞎扯”，切勿发给不熟的人',
      ulyHidden: 'poq yéme', ueyHidden: 'پوق يېمە'
    },

    // emotion +10
    {
      id: 'p_m23', category: 'emotion', register: 'daily',
      zh: '吓死我了', zhAliases: ['吓一跳', '差点吓哭'],
      literal: '我吓到了', chat: 'qorkup kettim', chatVariants: ['qorqup kettim', 'korktum'],
      homophone: '科尔库普 凯提姆',
      ulyHidden: 'qorqup kettim', ueyHidden: 'قورقۇپ كەتتىم'
    },
    {
      id: 'p_m24', category: 'emotion', register: 'daily',
      zh: '好开心 / 爽歪歪', zhAliases: ['超高兴', '美滋滋'],
      literal: '我很开心', chat: 'bek huxal boldum', chatVariants: ['hushal', 'hux boldum'],
      homophone: '贝克 胡夏尔 波尔杜姆',
      ulyHidden: 'bek xushal boldum', ueyHidden: 'بەك خۇشال بولدۇم'
    },
    {
      id: 'p_m25', category: 'emotion', register: 'daily',
      zh: '笑死我了', zhAliases: ['哈哈哈哈', '笑裂了'],
      literal: '笑得不行', chat: 'kulup oldum', chatVariants: ['kulgidin oldum', 'bek kulkilik'],
      homophone: '库卢普 奥尔杜姆',
      ulyHidden: 'külüp öldüm', ueyHidden: 'كۈلۈپ ئۆلدۈم'
    },
    {
      id: 'p_m26', category: 'emotion', register: 'daily',
      zh: '天哪 / 真的假的', zhAliases: ['卧槽', '我的天', '离谱'],
      literal: '哎呀/天啊', chat: 'way toba', chatVariants: ['way alla', 'toba', 'woy'],
      homophone: '瓦伊 托巴',
      ulyHidden: 'way towa', ueyHidden: 'ۋاي توۋا'
    },
    {
      id: 'p_m27', category: 'emotion', register: 'daily',
      zh: '随便 / 都行', zhAliases: ['看你', '无所谓'],
      literal: '随便怎么都行', chat: 'kantak bolsimu bolidu', chatVariants: ['nimila bolidu', 'parqi yok'],
      homophone: '坎塔克 波尔西木 波里度',
      note: '“无所谓”直接发 parqi yok 超地道',
      ulyHidden: 'qandaq bolsimu bolidu', ueyHidden: 'قانداق بولسىمۇ بولىدۇ'
    },
    {
      id: 'p_m28', category: 'emotion', register: 'daily',
      zh: '无所谓 / 没差', zhAliases: ['不在乎', '都一样'],
      literal: '没有差别', chat: 'parki yok', chatVariants: ['perqi yoq', 'birxil'],
      homophone: '帕尔基 约克',
      ulyHidden: 'perqi yoq', ueyHidden: 'پەرقى يوق'
    },
    {
      id: 'p_m29', category: 'emotion', register: 'daily',
      zh: '太惨了 / 心疼', zhAliases: ['好可怜', '霉运'],
      literal: '太遗憾/可怜', chat: 'bek apsus', chatVariants: ['epsus', 'biqara'],
      homophone: '贝克 阿普苏斯',
      ulyHidden: 'bek epsus', ueyHidden: 'بەك ئەپسۇس'
    },
    {
      id: 'p_m30', category: 'emotion', register: 'daily',
      zh: '别慌 / 冷静', zhAliases: ['淡定', '别急'],
      literal: '别慌张', chat: 'sabr qil', chatVariants: ['tinch bol', 'aldirama'],
      homophone: '萨布尔 基尔',
      ulyHidden: 'sabr qil', ueyHidden: 'سەۋر قىل'
    },
    {
      id: 'p_m31', category: 'emotion', register: 'daily',
      zh: '当然啦！', zhAliases: ['必须的', '那可不'],
      literal: '当然', chat: 'albatta', chatVariants: ['elbette', 'rast'],
      homophone: '阿尔巴塔',
      ulyHidden: 'elbette', ueyHidden: 'ئەلۋەتتە'
    },
    {
      id: 'p_m32', category: 'emotion', register: 'daily',
      zh: '可能吧 / 也许', zhAliases: ['说不定', '大概吧'],
      literal: '大概/也许', chat: 'balkim', chatVariants: ['belkim', 'boluxi mumkin'],
      homophone: '巴尔金',
      ulyHidden: 'belkim', ueyHidden: 'بەلكىم'
    }
  ];

  const existingPhraseIds = new Set(seed.phrases.map((p) => p.id));
  for (const p of extraPhrases) {
    if (!existingPhraseIds.has(p.id)) {
      seed.phrases.push(p);
      existingPhraseIds.add(p.id);
    }
  }

  // +10 high-frequency everyday verbs (total 40)
  const extraVerbs = [
    { id: 'v_look', zh: '瞅 / 看一眼', stemUly: 'qara', homophoneStem: '卡拉', harmonyHint: 'back', register: 'daily', defaultObjectIds: ['o_photo', 'o_phone'] },
    { id: 'v_open', zh: '打开', stemUly: 'ach', homophoneStem: '阿奇', harmonyHint: 'back', register: 'daily', defaultObjectIds: ['o_door', 'o_phone'] },
    { id: 'v_close', zh: '关上', stemUly: 'yap', homophoneStem: '亚普', harmonyHint: 'back', register: 'daily', defaultObjectIds: ['o_door'] },
    { id: 'v_return', zh: '回来 / 回去', stemUly: 'qayt', homophoneStem: '卡伊特', harmonyHint: 'back', register: 'daily', defaultObjectIds: [] },
    { id: 'v_stop', zh: '停下', stemUly: 'toxta', homophoneStem: '托赫塔', harmonyHint: 'back', register: 'daily', defaultObjectIds: [] },
    { id: 'v_start', zh: '开始', stemUly: 'bashla', homophoneStem: '巴什拉', harmonyHint: 'back', register: 'daily', defaultObjectIds: ['o_game', 'o_work'] },
    { id: 'v_think', zh: '想 / 觉得', stemUly: 'oyla', homophoneStem: '奥伊拉', harmonyHint: 'back', register: 'daily', defaultObjectIds: ['o_what'] },
    { id: 'v_forget', zh: '忘记', stemUly: 'untu', homophoneStem: '翁图', harmonyHint: 'back', register: 'daily', defaultObjectIds: ['o_homework'] },
    { id: 'v_find', zh: '找到', stemUly: 'tap', homophoneStem: '塔普', harmonyHint: 'back', register: 'daily', defaultObjectIds: ['o_phone'] },
    { id: 'v_chat', zh: '说话 / 聊', stemUly: 'sözle', homophoneStem: '索兹莱', harmonyHint: 'front', register: 'daily', defaultObjectIds: [] }
  ];

  const existingVerbIds = new Set(seed.verbs.map((v) => v.id));
  for (const v of extraVerbs) {
    if (!existingVerbIds.has(v.id)) {
      seed.verbs.push(v);
      existingVerbIds.add(v.id);
    }
  }

  // +8 common objects (total 20)
  const extraObjects = [
    { id: 'o_phone', zh: '手机', chat: 'telefon', homophone: '特莱丰', ulyHidden: 'téléfon' },
    { id: 'o_door', zh: '门', chat: 'ixik', homophone: '伊希克', ulyHidden: 'ishik' },
    { id: 'o_photo', zh: '照片', chat: 'rasim', homophone: '拉西姆', ulyHidden: 'resim' },
    { id: 'o_homework', zh: '作业', chat: 'tapxuruk', homophone: '塔普舒鲁克', ulyHidden: 'tapshuruq' },
    { id: 'o_coffee', zh: '咖啡', chat: 'kahwa', homophone: '卡赫瓦', ulyHidden: 'qehwe' },
    { id: 'o_naan', zh: '馕', chat: 'nan', homophone: '南', ulyHidden: 'nan' },
    { id: 'o_meat', zh: '烤肉', chat: 'kawap', homophone: '卡瓦普', ulyHidden: 'kawap' },
    { id: 'o_where', zh: '哪儿（自动消-mu）', chat: 'karda', homophone: '卡尔达', ulyHidden: 'qerde' }
  ];

  const existingObjIds = new Set(seed.objects.map((o) => o.id));
  for (const o of extraObjects) {
    if (!existingObjIds.has(o.id)) {
      seed.objects.push(o);
      existingObjIds.add(o.id);
    }
  }

  // +4 high-frequency suffixes (total 12)
  const extraSuffixes = [
    {
      id: 'sf_wat', chatForm: '-wat', zhName: '正在……',
      explain: '看到 -watiman / -watisan 就是“正在做某事”，网聊里常省略前面的 i。',
      ruleTip: '接上人称尾巴：-man(我) / -san(你) / -du(他) / -miz(我们)。',
      examples: [
        { chat: 'tamak yewatiman', zh: '我正在吃饭', homophone: '塔马-克 耶瓦提曼' },
        { chat: 'nima kilwatisan', zh: '你在干嘛呢', homophone: '尼马 基尔瓦提三' }
      ]
    },
    {
      id: 'sf_dim', chatForm: '-dim / -tim', zhName: '已经……了（我）',
      explain: '表示“我已经干完某事”，清辅音后常变 -tim/-tum，圆唇音后变 -dum/-tum。',
      ruleTip: '换成 -ding/-ting 就是“你已经……了吗”。',
      examples: [
        { chat: 'oygandim', zh: '我醒了', homophone: '奥伊干迪姆' },
        { chat: 'uttum', zh: '我赢了', homophone: '乌图姆' }
      ]
    },
    {
      id: 'sf_lik', chatForm: '-lik / -liq', zhName: '……味的 / 带有……',
      explain: '把名词变成形容词，点菜、夸人超常用。',
      ruleTip: '比如 maza(香) → mazilik(好吃)；kulk(笑) → kulkilik(搞笑)。',
      examples: [
        { chat: 'bek mazilik', zh: '太好吃了', homophone: '贝克 玛兹利克' },
        { chat: 'bek akillik', zh: '真聪明', homophone: '贝克 阿基尔利克' }
      ]
    },
    {
      id: 'sf_ga', chatForm: '-ga / -ka', zhName: '去…… / 给……',
      explain: '表示方向（去哪儿）或对象（给谁），和“在(-da)”是一对好搭档。',
      ruleTip: '比如 oy(家) → oyga(回家/去家)；man(我) → mang(给我)。',
      examples: [
        { chat: 'yolga qiktim', zh: '我出发了', homophone: '约尔-加 奇克提姆' },
        { chat: 'oyunga kirdingmu', zh: '上游戏了吗', homophone: '奥云-加 基尔丁-木' }
      ]
    }
  ];

  const existingSfIds = new Set(seed.suffixes.map((s) => s.id));
  for (const s of extraSuffixes) {
    if (!existingSfIds.has(s.id)) {
      seed.suffixes.push(s);
      existingSfIds.add(s.id);
    }
  }

  // +9 ambiguities (total 24)
  const extraAmbiguities = [
    {
      input: 'hox',
      candidates: [
        { zh: '拜拜 / 回见', chatHint: 'xosh', homophone: '霍什', context: '聊完天告别时最常见' },
        { zh: '开心 / 愿意', chatHint: 'xush', homophone: '胡什', context: '如 hux kalding = 欢迎，huxal = 开心' }
      ]
    },
    {
      input: 'az',
      candidates: [
        { zh: '少 / 一点点', chatHint: 'az', homophone: '阿兹', context: '如 az kaldi = 还差一点 / 快到了' },
        { zh: '迷路 / 偏离', chatHint: 'az-', homophone: '阿兹', context: '常接词尾构成 yoldin az- 迷路' }
      ]
    },
    {
      input: 'at',
      candidates: [
        { zh: '名字', chatHint: 'at', homophone: '阿特', context: '如 ating nima = 你叫啥名字' },
        { zh: '马', chatHint: 'at', homophone: '阿特', context: '聊草原/骑马时出现' }
      ]
    },
    {
      input: 'kun',
      candidates: [
        { zh: '天 / 日子', chatHint: 'kün', homophone: '昆', context: '如 tugulgan kun = 生日' },
        { zh: '太阳 / 白天', chatHint: 'kün', homophone: '昆', context: '聊天气/晒太阳时出现' }
      ]
    },
    {
      input: 'yol',
      candidates: [
        { zh: '路 / 途中', chatHint: 'yol', homophone: '约尔', context: '如 yolda = 在路上' },
        { zh: '办法 / 门路', chatHint: 'yol', homophone: '约尔', context: '如 bir yol tap = 想个办法' }
      ]
    },
    {
      input: 'katti',
      candidates: [
        { zh: '卡住了（游戏/网络）', chatHint: 'qatti / qéti', homophone: '卡提', context: '如 tor bek katti = 网卡死了' },
        { zh: '变硬了 / 冻住了', chatHint: 'qatti', homophone: '卡提', context: '聊食物或天气时出现' }
      ]
    },
    {
      input: 'baxla',
      candidates: [
        { zh: '开始吧！', chatHint: 'bashla', homophone: '巴什拉', context: '游戏开局/干活常用' },
        { zh: '别看错了（误拼）', chatHint: 'bashqa', homophone: '巴什卡', context: '若是“其他的”通常拼 baxka' }
      ]
    },
    {
      input: 'barma',
      candidates: [
        { zh: '别去！', chatHint: 'barma', homophone: '巴尔马', context: '动词 bar(去) + -ma(别)' },
        { zh: '有吗？（误拼少 u）', chatHint: 'barmu', homophone: '巴尔-木', context: '如 wakting barmu = 有空吗' }
      ]
    },
    {
      input: 'katta',
      candidates: [
        { zh: '大 / 很（形容）', chatHint: 'katta / chong', homophone: '卡塔', context: '如 katta rahmat = 非常感谢' },
        { zh: '在哪里（口误/拼错）', chatHint: 'qerde / karda', homophone: '卡尔达', context: '如果是问位置，通常是 karda' }
      ]
    }
  ];

  const existingAmbInputs = new Set(seed.ambiguities.map((a) => a.input));
  for (const a of extraAmbiguities) {
    if (!existingAmbInputs.has(a.input)) {
      seed.ambiguities.push(a);
      existingAmbInputs.add(a.input);
    }
  }

  seed.version = '2.0.0';
})(typeof window !== 'undefined' ? window : globalThis);
