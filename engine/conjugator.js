(function (global) {
  'use strict';

  const translit = global.UyghurTranslit;

  const PERSONS = [
    { code: '1s', zh: '我', pronounUly: 'men', pronounChat: 'man', pronounHomo: '曼', core: true },
    { code: '2s', zh: '你', pronounUly: 'sen', pronounChat: 'san', pronounHomo: '三', core: true },
    { code: '3s', zh: '他/她', pronounUly: 'u', pronounChat: 'u', pronounHomo: '乌', core: true },
    { code: '1p', zh: '我们', pronounUly: 'biz', pronounChat: 'biz', pronounHomo: '比兹', core: true },
    { code: '2p', zh: '你们', pronounUly: 'siler', pronounChat: 'sila', pronounHomo: '西拉', core: false },
    { code: '2s_polite', zh: '您', pronounUly: 'siz', pronounChat: 'siz', pronounHomo: '西兹', core: false },
    { code: '3p', zh: '他们', pronounUly: 'ular', pronounChat: 'ula', pronounHomo: '乌拉', core: false }
  ];

  const TENSES = [
    { code: 'present_future', zh: '平时 / 将要', shortZh: '平时/会' },
    { code: 'continuous', zh: '正在做', shortZh: '正在' },
    { code: 'past', zh: '已经做了', shortZh: '已经' },
    { code: 'cohortative', zh: '我先 / 一起 / 快去', shortZh: '祈使/一起' }
  ];

  const PERSON_MAP = Object.fromEntries(PERSONS.map((p) => [p.code, p]));

  const VOWELS = new Set(['a', 'e', 'é', 'i', 'o', 'u', 'ö', 'ü']);
  const FRONT_VOWELS = new Set(['e', 'é', 'ö', 'ü']);
  const BACK_VOWELS = new Set(['a', 'o', 'u']);
  const ROUNDED_BACK = new Set(['o', 'u']);
  const ROUNDED_FRONT = new Set(['ö', 'ü']);
  const VOICELESS_ENDINGS = ['ch', 'sh', 'p', 't', 'k', 'q', 's', 'x', 'h', 'f'];

  const WH_WORDS = ['nima', 'néme', 'neme', 'qachan', 'kaqan', 'qerde', 'karda', 'kim', 'nimishqa', 'nimixka'];

  function analyzeStem(stemUly, harmonyHint) {
    const s = String(stemUly || '').toLowerCase().trim();
    const lastChar = s[s.length - 1] || '';
    const endsWithVowel = VOWELS.has(lastChar);

    let endsWithVoiceless = false;
    if (!endsWithVowel) {
      for (const ending of VOICELESS_ENDINGS) {
        if (s.endsWith(ending)) {
          endsWithVoiceless = true;
          break;
        }
      }
    }

    // Extract vowels in stem
    const vowels = [];
    for (let i = 0; i < s.length; i++) {
      if (VOWELS.has(s[i])) vowels.push(s[i]);
    }
    const lastVowel = vowels.length ? vowels[vowels.length - 1] : '';

    // Determine back/front harmony (skip neutral 'i' when looking backward)
    let isFront = harmonyHint === 'front';
    if (!harmonyHint) {
      isFront = false;
      for (let i = vowels.length - 1; i >= 0; i--) {
        if (FRONT_VOWELS.has(vowels[i])) {
          isFront = true;
          break;
        }
        if (BACK_VOWELS.has(vowels[i])) {
          isFront = false;
          break;
        }
      }
    }

    // Labial harmony for past tense depends on the stem's final vowel being rounded
    const isRoundedBack = ROUNDED_BACK.has(lastVowel);
    const isRoundedFront = ROUNDED_FRONT.has(lastVowel);

    return {
      stem: s,
      endsWithVowel,
      endsWithVoiceless,
      lastChar,
      lastVowel,
      isFront,
      isRoundedBack,
      isRoundedFront,
      isOpenAE: lastChar === 'a' || lastChar === 'e'
    };
  }

  // Open-syllable a/e raising before consonant-initial suffixes (-d-, -ma/-me, -p, etc.)
  function raiseFinalAE(stem, target) {
    if (stem.endsWith('a')) {
      return stem.slice(0, -1) + (target || 'i');
    }
    if (stem.endsWith('e')) {
      // Single-syllable "ye-" raises to "yé-" before -d- / -m- / -w-
      if (stem === 'ye') return 'yé';
      return stem.slice(0, -1) + (target || 'i');
    }
    return stem;
  }

  // Monosyllabic CVC stems with a/e before single liquid/nasal/fricative raise before -iwat- in standard ULY
  function stemForContinuous(info, verb) {
    if (verb && verb.continuousStemUly) return verb.continuousStemUly;
    const s = info.stem;
    if (s === 'ye') return 'yé';
    if (s === 'de') return 'dé';
    if (info.endsWithVowel) return s; // uxla -> uxlawatimen, oyna -> oynawatimen
    return s + 'i';
  }

  function stemForNeg(info, verb) {
    if (verb && verb.negStemUly) return verb.negStemUly;
    if (info.isOpenAE) return raiseFinalAE(info.stem, info.stem === 'ye' ? 'é' : 'i');
    return info.stem;
  }

  function pastSuffix(personCode, info, negated) {
    const dental = !negated && info.endsWithVoiceless ? 't' : 'd';
    let v = 'i';
    let kq = info.isFront ? 'k' : 'q';

    if (!negated && personCode !== '3s' && personCode !== '3p') {
      if (info.isRoundedBack) {
        v = 'u';
        kq = 'q';
      } else if (info.isRoundedFront) {
        v = 'ü';
        kq = 'k';
      }
    }

    switch (personCode) {
      case '1s': return `${dental}${v}m`;
      case '2s': return `${dental}${v}ng`;
      case '2s_polite': return `${dental}${v}ngiz`;
      case '3s': return `${dental}i`;
      case '1p':
        if (negated) return info.isFront ? 'dük' : 'duq';
        if (info.isRoundedFront) return `${dental}ük`;
        if (info.isRoundedBack) return `${dental}uq`;
        return info.isFront ? `${dental}ük` : `${dental}uq`;
      case '2p': return `${dental}${v}nglar`;
      case '3p': return `${dental}i`;
      default: return `${dental}${v}m`;
    }
  }

  function presentPersonSuffix(personCode, isFront) {
    const e = isFront ? 'e' : 'e'; // standard ULY uses e in -imen/-isen/-isiz/-imiz/-isiler
    switch (personCode) {
      case '1s': return `im${e}n`;
      case '2s': return `is${e}n`;
      case '2s_polite': return 'isiz';
      case '3s': return 'idu';
      case '1p': return 'imiz';
      case '2p': return `isil${e}r`;
      case '3p': return 'idu';
      default: return `im${e}n`;
    }
  }

  function buildSuffixHomo(tense, personCode, negated, question, info) {
    const negPart = negated ? (tense === 'past' ? '米' : '马') : '';
    let tail = '';

    if (tense === 'present_future') {
      if (negated) {
        tail = '迈' + ({
          '1s': '曼', '2s': '三', '2s_polite': '西兹', '3s': '度', '1p': '米兹', '2p': '西拉', '3p': '度'
        }[personCode] || '曼');
      } else if (info.endsWithVowel) {
        tail = '伊-' + ({
          '1s': '曼', '2s': '三', '2s_polite': '西兹', '3s': '度', '1p': '米兹', '2p': '西拉', '3p': '度'
        }[personCode] || '曼');
      } else {
        tail = ({
          '1s': '伊曼',
          '2s': '伊三',
          '2s_polite': '伊西兹',
          '3s': '伊度',
          '1p': '伊米兹',
          '2p': '伊西拉',
          '3p': '伊度'
        }[personCode] || '伊曼');
      }
    } else if (tense === 'continuous') {
      const prefix = negated ? '买瓦' : '瓦';
      const end = {
        '1s': '提曼', '2s': '提三', '2s_polite': '提西兹', '3s': '提度', '1p': '提米兹', '2p': '提西拉', '3p': '提度'
      }[personCode] || '提曼';
      tail = prefix + end;
    } else if (tense === 'past') {
      const dental = !negated && info.endsWithVoiceless ? '提' : '迪';
      const rounded = !negated && (info.isRoundedBack || info.isRoundedFront);
      const base = rounded ? (!negated && info.endsWithVoiceless ? '图' : '杜') : dental;
      if (personCode === '3s' || personCode === '3p') {
        tail = negPart + dental;
      } else {
        const end = {
          '1s': base + '姆',
          '2s': rounded ? (!negated && info.endsWithVoiceless ? '通' : '敦') : (!negated && info.endsWithVoiceless ? '听' : '丁'),
          '2s_polite': rounded ? (!negated && info.endsWithVoiceless ? '通吉兹' : '敦吉兹') : (!negated && info.endsWithVoiceless ? '听吉兹' : '丁吉兹'),
          '1p': (!negated && info.endsWithVoiceless ? '图克' : '杜克'),
          '2p': rounded ? (!negated && info.endsWithVoiceless ? '通拉' : '敦拉') : (!negated && info.endsWithVoiceless ? '听拉' : '丁拉')
        }[personCode] || (base + '姆');
        tail = negPart + end;
      }
    } else if (tense === 'cohortative') {
      if (personCode === '1s') tail = negated ? '迈艾' : '艾';
      else if (personCode === '1p') tail = negated ? '迈艾利' : '艾利';
      else if (personCode === '2s') tail = negated ? '马' : '';
      else if (personCode === '2s_polite' || personCode === '2p') tail = negated ? '忙' : '英';
      else tail = negated ? '米松' : '松';
    }

    if (question) tail += '木';
    return tail;
  }

  function buildZhSentence(verb, person, tense, opts) {
    const neg = !!opts.negative;
    const q = !!opts.question;
    const obj = opts.objectObj || null;
    const act = obj ? (verb.zhWithObj ? verb.zhWithObj.replace('{obj}', obj.zh) : `${verb.zh}${obj.zh}`) : verb.zh;
    const pZh = person.zh === '他/她' ? '他' : person.zh;
    const qTail = q ? '吗？' : '';

    if (tense === 'cohortative') {
      if (person.code === '1s') return neg ? `我先不${act}了` : `我先${act}吧`;
      if (person.code === '1p') return neg ? `我们别${act}了` : `我们一起${act}吧`;
      if (person.code === '2s') return neg ? `别${act}！` : `快${act}吧 / ${act}吧！`;
      if (person.code === '2s_polite') return neg ? `您别${act}` : `请您${act}`;
      if (person.code === '2p') return neg ? `你们别${act}` : `你们${act}吧`;
      return neg ? `别让${pZh}${act}` : `让${pZh}${act}吧`;
    }

    if (tense === 'present_future') {
      return `${pZh}${neg ? '不' : '要/会'}${act}${qTail}`;
    }
    if (tense === 'continuous') {
      return `${pZh}${neg ? '没在' : '正在'}${act}${qTail}`;
    }
    if (tense === 'past') {
      return `${pZh}${neg ? '没' : '已经'}${act}${neg ? '' : '了'}${qTail}`;
    }
    return `${pZh}${act}${qTail}`;
  }

  function conjugate(verb, personCode, tense, opts) {
    const options = opts || {};
    const negative = !!options.negative;
    const questionRequested = !!options.question;
    const objectObj = options.objectObj || null;
    const person = PERSON_MAP[personCode] || PERSON_MAP['1s'];
    const info = analyzeStem(verb.stemUly, verb.harmonyHint);

    let verbUly = '';
    const notes = [];

    // Check explicit overrides first (for very common colloquial contractions)
    const overrideKey = `${tense}_${personCode}_${negative ? 'neg' : 'pos'}`;
    if (verb.overrides && verb.overrides[overrideKey]) {
      verbUly = verb.overrides[overrideKey];
    } else if (tense === 'present_future') {
      if (negative) {
        const negStem = stemForNeg(info, verb);
        const ma = info.isFront ? 'me' : 'ma';
        verbUly = negStem + ma + 'y' + presentPersonSuffix(personCode, info.isFront).slice(1);
        if (info.isOpenAE) notes.push('词尾元音接否定时会轻化衔接');
      } else if (info.endsWithVowel) {
        const base = info.stem === 'ye' ? 'ye' : info.stem;
        verbUly = base + 'y' + presentPersonSuffix(personCode, info.isFront).slice(1);
        notes.push('元音结尾词根，自动加 y 过渡');
      } else {
        verbUly = info.stem + presentPersonSuffix(personCode, info.isFront);
      }
    } else if (tense === 'continuous') {
      if (negative) {
        const negStem = stemForNeg(info, verb);
        const ma = info.isFront ? 'me' : 'ma';
        // Colloquial chat prefers -maywat- / -miwat-
        verbUly = negStem + ma + 'ywat' + presentPersonSuffix(personCode, info.isFront);
        notes.push('正在否定口语常省掉中间的 y，说成 -mwat-/-miwat-');
      } else {
        const cStem = stemForContinuous(info, verb);
        verbUly = cStem + 'wat' + presentPersonSuffix(personCode, info.isFront);
      }
    } else if (tense === 'past') {
      if (negative) {
        const negStem = stemForNeg(info, verb);
        verbUly = negStem + 'mi' + pastSuffix(personCode, info, true);
        notes.push('否定过去式固定用 -midi/-midim，不再随前字圆唇变 u');
      } else {
        const pStem = info.isOpenAE ? raiseFinalAE(info.stem, info.stem === 'ye' ? 'é' : 'i') : info.stem;
        verbUly = pStem + pastSuffix(personCode, info, false);
        if (info.endsWithVoiceless) notes.push('清辅音结尾，过去式 d 变 t，读起来更干脆');
        if ((info.isRoundedBack || info.isRoundedFront) && personCode !== '3s' && personCode !== '3p') {
          notes.push('带圆唇音词根，过去式非第三人称自动带 u/ü 圆唇感');
        }
        if (info.isOpenAE && info.stem !== 'ye') notes.push('开音节结尾的 a/e 接过去式轻化为 i');
      }
    } else if (tense === 'cohortative') {
      if (personCode === '1s') {
        if (negative) {
          verbUly = stemForNeg(info, verb) + (info.isFront ? 'mey' : 'may');
        } else {
          verbUly = info.endsWithVowel
            ? info.stem + 'y'
            : info.stem + (info.isFront ? 'ey' : 'ay');
        }
      } else if (personCode === '1p') {
        if (negative) {
          verbUly = stemForNeg(info, verb) + (info.isFront ? 'meyli' : 'mayli');
        } else {
          verbUly = info.endsWithVowel
            ? info.stem + 'yli'
            : info.stem + (info.isFront ? 'eyli' : 'ayli');
        }
      } else if (personCode === '2s') {
        if (negative) {
          verbUly = stemForNeg(info, verb) + (info.isFront ? 'me' : 'ma');
        } else {
          verbUly = info.stem;
        }
      } else if (personCode === '2s_polite' || personCode === '2p') {
        if (negative) {
          verbUly = stemForNeg(info, verb) + (info.isFront ? 'meng' : 'mang');
        } else {
          verbUly = info.endsWithVowel ? info.stem + 'ng' : info.stem + (info.isRoundedBack || info.isRoundedFront ? 'ung' : 'ing');
        }
      } else {
        if (negative) {
          verbUly = stemForNeg(info, verb) + 'misun';
        } else {
          verbUly = info.stem + 'sun';
        }
      }
    }

    // Check WH-word conflict before adding -mu
    let hasWh = false;
    const objChat = objectObj ? objectObj.chat : '';
    if (objChat) {
      for (const w of WH_WORDS) {
        if (objChat.toLowerCase().includes(w)) {
          hasWh = true;
          break;
        }
      }
    }

    const questionApplied = questionRequested && !hasWh && tense !== 'cohortative';
    if (questionRequested && hasWh) {
      notes.push('句中已经有疑问词，维语不用在句尾再加 -mu');
    } else if (questionRequested && tense === 'cohortative') {
      notes.push('祈使/一起吧语气通常不叠加 -mu，如需商量可改用“平时/将要 + 疑问”');
    }

    if (questionApplied) {
      verbUly += 'mu';
    }

    const includePronoun = options.includePronoun !== undefined
      ? options.includePronoun
      : (tense !== 'cohortative' || personCode === '1s' || personCode === '1p');

    const fullUlyParts = [];
    if (includePronoun && !(tense === 'cohortative' && personCode === '2s')) {
      fullUlyParts.push(person.pronounUly);
    }
    if (objectObj) {
      fullUlyParts.push(objectObj.ulyHidden || objectObj.chat);
    }
    fullUlyParts.push(verbUly);

    const fullUly = fullUlyParts.join(' ');
    const verbChat = translit.ulyToPinyinChat(verbUly);

    const chatParts = [];
    if (includePronoun && !(tense === 'cohortative' && personCode === '2s')) {
      chatParts.push(person.pronounChat);
    }
    if (objectObj) {
      chatParts.push(objectObj.chat);
    }
    chatParts.push(verbChat);

    const chat = chatParts.join(' ');

    // Build simple Chinese homophone
    const homoParts = [];
    if (includePronoun && !(tense === 'cohortative' && personCode === '2s')) {
      homoParts.push(person.pronounHomo);
    }
    if (objectObj) {
      homoParts.push(objectObj.homophone);
    }
    const verbTailHomo = buildSuffixHomo(tense, personCode, negative, questionApplied, info);
    homoParts.push(verbTailHomo ? `${verb.homophoneStem}-${verbTailHomo}` : verb.homophoneStem);

    const zh = buildZhSentence(verb, person, tense, {
      negative,
      question: questionApplied,
      objectObj
    });

    if (objectObj) {
      notes.unshift('维语习惯把动作放在最后：谁 + 什么 + 动词');
    }

    return {
      chat,
      verbChat,
      ulyHidden: fullUly,
      homophone: homoParts.join(' '),
      zh,
      notes,
      questionApplied
    };
  }

  global.UyghurConjugator = {
    PERSONS,
    TENSES,
    analyzeStem,
    conjugate
  };
})(typeof window !== 'undefined' ? window : globalThis);
