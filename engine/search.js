(function (global) {
  'use strict';

  const translit = global.UyghurTranslit;

  const SINGLE_CONFUSION_PAIRS = [
    ['q', 'k'],
    ['x', 'h'],
    ['e', 'a'],
    ['é', 'e'],
    ['é', 'i'],
    ['ö', 'o'],
    ['ü', 'u'],
    ['ü', 'v'],
    ['g', 'k'],
    ['o', 'u']
  ];

  const DIGRAPH_MAP = [
    ['ch', 'q', 0.15],
    ['sh', 'x', 0.15],
    ['gh', 'g', 0.15],
    ['kh', 'h', 0.15],
    ['kh', 'x', 0.15],
    ['zh', 'j', 0.2],
    ['ng', 'n', 0.35],
    ['iwat', 'wat', 0.2]
  ];

  const SINGLE_COST = new Map();
  for (const [a, b] of SINGLE_CONFUSION_PAIRS) {
    SINGLE_COST.set(`${a}|${b}`, 0.15);
    SINGLE_COST.set(`${b}|${a}`, 0.15);
  }

  function delCost(ch, idx, len) {
    if (ch === 'i' && idx > 0 && idx < len - 1) return 0.3;
    if (ch === 'r' && idx === len - 1) return 0.35;
    if (ch === 'h' && idx > 0) return 0.6;
    return 1.0;
  }

  function subCost(a, b) {
    if (a === b) return 0;
    const key = `${a}|${b}`;
    if (SINGLE_COST.has(key)) return SINGLE_COST.get(key);
    return 1.0;
  }

  function weightedDistance(rawA, rawB) {
    const a = String(rawA || '').toLowerCase().trim();
    const b = String(rawB || '').toLowerCase().trim();
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;

    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Float64Array(n + 1));

    for (let i = 1; i <= m; i++) dp[i][0] = dp[i - 1][0] + delCost(a[i - 1], i - 1, m);
    for (let j = 1; j <= n; j++) dp[0][j] = dp[0][j - 1] + delCost(b[j - 1], j - 1, n);

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        let best = Math.min(
          dp[i - 1][j] + delCost(a[i - 1], i - 1, m),
          dp[i][j - 1] + delCost(b[j - 1], j - 1, n),
          dp[i - 1][j - 1] + subCost(a[i - 1], b[j - 1])
        );

        for (const [d1, d2, cost] of DIGRAPH_MAP) {
          if (i >= d1.length && j >= d2.length && a.slice(i - d1.length, i) === d1 && b.slice(j - d2.length, j) === d2) {
            best = Math.min(best, dp[i - d1.length][j - d2.length] + cost);
          }
          if (i >= d2.length && j >= d1.length && a.slice(i - d2.length, i) === d2 && b.slice(j - d1.length, j) === d1) {
            best = Math.min(best, dp[i - d2.length][j - d1.length] + cost);
          }
        }

        dp[i][j] = best;
      }
    }
    return dp[m][n];
  }

  function hasCJK(str) {
    return /[\u4e00-\u9fff]/.test(str);
  }

  function bigramScore(query, target) {
    if (!query || !target) return 0;
    if (query.length === 1) return target.includes(query) ? 25 : 0;
    const qSet = new Set();
    for (let i = 0; i < query.length - 1; i++) qSet.add(query.slice(i, i + 2));
    let hit = 0;
    for (const bg of qSet) {
      if (target.includes(bg)) hit++;
    }
    return qSet.size ? (hit / qSet.size) * 35 : 0;
  }

  function scoreChinese(query, phrase) {
    const q = query.trim().toLowerCase();
    const zh = (phrase.zh || '').toLowerCase();
    const aliases = (phrase.zhAliases || []).map((x) => x.toLowerCase());
    const literal = (phrase.literal || '').toLowerCase();
    const homo = (phrase.homophone || '').replace(/[-\s]/g, '').toLowerCase();
    const qCompact = q.replace(/[-\s]/g, '');
    const note = (phrase.note || '').toLowerCase();

    if (zh === q) return 100;
    if (aliases.some((a) => a === q)) return 92;
    if (zh.includes(q)) return 75 + Math.min(15, (q.length / Math.max(1, zh.length)) * 15);
    if (aliases.some((a) => a.includes(q))) return 65;
    if (qCompact.length >= 2 && homo.includes(qCompact)) return 52;
    if (literal.includes(q)) return 45;
    if (note.includes(q)) return 32;

    let bestBg = bigramScore(q, zh);
    for (const a of aliases) {
      bestBg = Math.max(bestBg, bigramScore(q, a));
    }
    return bestBg >= 12 ? bestBg : 0;
  }

  function scoreLatin(queryRaw, phrase) {
    const qSoft = translit.normalizeSoft(queryRaw);
    const qPlain = translit.normalizeForSearch(queryRaw);
    if (!qPlain) return 0;

    const candidates = [
      phrase.chat,
      ...(phrase.chatVariants || []),
      phrase.ulyHidden || ''
    ].filter(Boolean);

    let bestScore = 0;

    for (const c of candidates) {
      const cSoft = translit.normalizeSoft(c);
      const cPlain = translit.normalizeForSearch(c);

      if (qPlain === cPlain || qSoft === cSoft) {
        return 100;
      }

      const dist = weightedDistance(qSoft, cSoft);
      const maxLen = Math.max(qSoft.length, cSoft.length, 1);
      const sim = Math.max(0, 1 - dist / maxLen);
      if (sim >= 0.52) {
        bestScore = Math.max(bestScore, sim * 96);
      }

      const qTokens = qPlain.split(' ').filter(Boolean);
      const cTokens = cSoft.split(' ').filter(Boolean);
      if (qTokens.length <= cTokens.length && qTokens.length > 0) {
        let tokenSum = 0;
        for (const qt of qTokens) {
          let tBest = 0;
          for (const ct of cTokens) {
            const td = weightedDistance(qt, ct);
            const tSim = Math.max(0, 1 - td / Math.max(qt.length, ct.length, 1));
            if (tSim > tBest) tBest = tSim;
          }
          tokenSum += tBest;
        }
        const avgTok = tokenSum / qTokens.length;
        if (avgTok >= 0.72) {
          bestScore = Math.max(bestScore, avgTok * 84);
        }
      }
    }

    return bestScore;
  }

  const SUFFIX_RULES = [
    { suffix: 'watiman', meaning: '我正在…' },
    { suffix: 'watisan', meaning: '你正在…' },
    { suffix: 'watidu', meaning: '他正在…' },
    { suffix: 'watimiz', meaning: '我们正在…' },
    { suffix: 'midim', meaning: '我没…' },
    { suffix: 'miding', meaning: '你没…' },
    { suffix: 'midi', meaning: '他没…' },
    { suffix: 'iman', meaning: '我平时/将要…' },
    { suffix: 'isan', meaning: '你平时/将要…' },
    { suffix: 'yman', meaning: '我平时/将要…' },
    { suffix: 'ysan', meaning: '你平时/将要…' },
    { suffix: 'dim', meaning: '我已经…了' },
    { suffix: 'tim', meaning: '我已经…了' },
    { suffix: 'dum', meaning: '我已经…了' },
    { suffix: 'tum', meaning: '我已经…了' },
    { suffix: 'ding', meaning: '你已经…了' },
    { suffix: 'ting', meaning: '你已经…了' },
    { suffix: 'dung', meaning: '你已经…了' },
    { suffix: 'tung', meaning: '你已经…了' },
    { suffix: 'duk', meaning: '我们已经…了' },
    { suffix: 'tuk', meaning: '我们已经…了' },
    { suffix: 'mu', meaning: '吗/也' },
    { suffix: 'chu', meaning: '那…呢' },
    { suffix: 'qu', meaning: '那…呢' },
    { suffix: 'ma', meaning: '别…' },
    { suffix: 'me', meaning: '别…' },
    { suffix: 'la', meaning: '刚/就' }
  ];

  // Compact dictionary of ultra-common standalone tokens for multi-word sentence decoding
  const COMMON_TOKENS = [
    { keys: ['man', 'men'], zh: '我' },
    { keys: ['san', 'sen'], zh: '你' },
    { keys: ['u'], zh: '他/她' },
    { keys: ['biz'], zh: '我们' },
    { keys: ['sila', 'siler'], zh: '你们' },
    { keys: ['siz'], zh: '您' },
    { keys: ['ula', 'ular'], zh: '他们' },
    { keys: ['manmu', 'menmu'], zh: '我也' },
    { keys: ['sanmu', 'senmu'], zh: '你也' },
    { keys: ['sanchu', 'senchu'], zh: '你呢' },
    { keys: ['bek', 'bak'], zh: '很/超级' },
    { keys: ['hazir', 'xazir'], zh: '现在/马上' },
    { keys: ['hazirla'], zh: '刚刚' },
    { keys: ['kaqta', 'kechte'], zh: '晚上' },
    { keys: ['etigen', 'etiganda'], zh: '早上' },
    { keys: ['bugun', 'bügün'], zh: '今天' },
    { keys: ['ata', 'ete'], zh: '明天' },
    { keys: ['tonugun', 'tünügün'], zh: '昨天' },
    { keys: ['nima', 'neme', 'néme'], zh: '什么' },
    { keys: ['karda', 'qerde'], zh: '哪儿' },
    { keys: ['kaqan', 'qachan'], zh: '什么时候' },
    { keys: ['kim'], zh: '谁' },
    { keys: ['nimixka', 'némishqa'], zh: '为什么' },
    { keys: ['nimda'], zh: '怎么这么…' },
    { keys: ['yahxi', 'yaxshi', 'yaxxi'], zh: '好' },
    { keys: ['yok', 'yoq'], zh: '没有/不是' },
    { keys: ['bar'], zh: '有/在' },
    { keys: ['amas', 'emes'], zh: '不是' },
    { keys: ['he'], zh: '是的/嗯' },
    { keys: ['tehi', 'texi', 'téxi'], zh: '还(没)' },
    { keys: ['az', 'azrak', 'azraq'], zh: '一点点' },
    { keys: ['teiz', 'tez'], zh: '快' },
    { keys: ['oyda', 'öyde'], zh: '在家' },
    { keys: ['yolda'], zh: '在路上' },
    { keys: ['birge'], zh: '一起' },
    { keys: ['rast'], zh: '真的' },
    { keys: ['rastmu'], zh: '真的吗' },
    { keys: ['bolidu'], zh: '行/可以' },
    { keys: ['bolmaydu'], zh: '不行' },
    { keys: ['hiqnima', 'heqnima'], zh: '啥也没有' }
  ];

  function peelSingleToken(tokenRaw, verbs) {
    const q = translit.normalizeForSearch(tokenRaw);
    if (!q || q.includes(' ')) return null;

    const peeled = [];
    let rest = q;
    for (let round = 0; round < 2; round++) {
      let matched = false;
      for (const r of SUFFIX_RULES) {
        if (rest.length > r.suffix.length + 1 && rest.endsWith(r.suffix)) {
          peeled.unshift(r);
          rest = rest.slice(0, -r.suffix.length);
          matched = true;
          break;
        }
      }
      if (!matched) break;
    }

    if (!peeled.length) return null;

    let bestVerb = null;
    let bestDist = Infinity;
    for (const v of verbs || []) {
      const vChat = translit.ulyToPinyinChat(v.stemUly, v.id === 'v_give' ? { keepPrefixE: 'ber' } : undefined);
      for (const c of [vChat, v.stemUly]) {
        const d = weightedDistance(rest, c);
        if (d < bestDist) {
          bestDist = d;
          bestVerb = v;
        }
      }
    }

    const threshold = Math.max(0.85, rest.length * 0.42);
    if (bestVerb && bestDist <= threshold) {
      return {
        input: tokenRaw,
        verb: bestVerb,
        stemGuess: rest,
        suffixes: peeled,
        meaning: `${bestVerb.zh}(${peeled.map((p) => p.meaning).join('+')})`,
        summary: `像是「${bestVerb.zh}」+ ${peeled.map((p) => `${p.suffix}(${p.meaning})`).join(' + ')}`
      };
    }
    return null;
  }

  function decodeToken(tokenRaw, data) {
    const q = translit.normalizeForSearch(tokenRaw);
    if (!q) return null;

    // 1. Common standalone words
    for (const entry of COMMON_TOKENS) {
      for (const k of entry.keys) {
        if (weightedDistance(q, k) <= (k.length <= 2 ? 0.15 : 0.35)) {
          return { token: tokenRaw, meaning: entry.zh, kind: 'word' };
        }
      }
    }

    // 2. Objects
    for (const obj of (data && data.objects) || []) {
      if (weightedDistance(q, obj.chat) <= 0.35 || (obj.ulyHidden && weightedDistance(q, obj.ulyHidden) <= 0.35)) {
        return { token: tokenRaw, meaning: obj.zh, kind: 'obj' };
      }
    }

    // 3. Verb + suffix peel
    const peeled = peelSingleToken(tokenRaw, (data && data.verbs) || []);
    if (peeled) {
      return {
        token: tokenRaw,
        meaning: peeled.meaning,
        kind: 'verb',
        verb: peeled.verb
      };
    }

    // 4. Exact short verb stem (imperative)
    for (const v of (data && data.verbs) || []) {
      const vc = translit.ulyToPinyinChat(v.stemUly);
      if (q.length >= 2 && (weightedDistance(q, vc) <= 0.25 || weightedDistance(q, v.stemUly) <= 0.25)) {
        return { token: tokenRaw, meaning: v.zh, kind: 'verb', verb: v };
      }
    }

    // 5. Fallback to single-word phrase hit
    let bestPhrase = null;
    let bestDist = Infinity;
    for (const p of (data && data.phrases) || []) {
      if (!p.chat || p.chat.includes(' ')) continue;
      const d = weightedDistance(q, p.chat);
      if (d < bestDist && d <= Math.max(0.5, q.length * 0.22)) {
        bestDist = d;
        bestPhrase = p;
      }
    }
    if (bestPhrase) {
      return { token: tokenRaw, meaning: bestPhrase.zh.split('/')[0].trim(), kind: 'phrase' };
    }

    return null;
  }

  function decodeSentenceHint(queryRaw, data) {
    const clean = translit.normalizeForSearch(queryRaw);
    if (!clean) return null;
    const tokens = clean.split(' ').filter(Boolean);
    if (tokens.length === 1) {
      return peelSingleToken(tokens[0], data.verbs);
    }
    if (tokens.length > 8) return null;

    const decoded = tokens.map((t) => decodeToken(t, data) || { token: t, meaning: '?', kind: 'unknown' });
    const hits = decoded.filter((d) => d.kind !== 'unknown');
    if (hits.length < Math.max(2, Math.ceil(tokens.length * 0.5))) return null;

    const verbItem = decoded.find((d) => d.verb);
    return {
      input: queryRaw,
      isSentence: true,
      tokens: decoded,
      verb: verbItem ? verbItem.verb : null,
      summary: decoded.map((d) => `${d.token}=${d.meaning}`).join('  ·  ')
    };
  }

  function peelSuffixHint(queryRaw, verbs) {
    return peelSingleToken(queryRaw, verbs);
  }

  function findAmbiguities(queryRaw, ambiguities) {
    const q = translit.normalizeForSearch(queryRaw);
    if (!q) return [];
    const hits = [];
    for (const amb of ambiguities || []) {
      const target = translit.normalizeForSearch(amb.input);
      if (q === target) {
        hits.push(amb);
      } else {
        const d = weightedDistance(q, target);
        if (d <= 0.35 && q.length >= 2) hits.push(amb);
      }
    }
    return hits;
  }

  function search(queryRaw, data, opts) {
    const options = opts || {};
    const q = String(queryRaw || '').trim();
    const phrases = data.phrases || [];
    const category = options.category || 'all';
    const favoriteSet = new Set(options.favoriteIds || []);
    const mode = options.mode || 'auto';

    let filtered = phrases;
    if (category === 'fav') {
      filtered = phrases.filter((p) => favoriteSet.has(p.id));
    } else if (category === 'user') {
      filtered = phrases.filter((p) => p.source === 'user' || p.isOverridden);
    } else if (category !== 'all') {
      filtered = phrases.filter((p) => p.category === category);
    }

    if (!q) {
      return {
        mode: 'browse',
        results: filtered.map((p) => ({ phrase: p, score: 100 })),
        ambiguities: [],
        peelHint: null
      };
    }

    const detectedMode = mode === 'auto' ? (hasCJK(q) ? 'zh' : 'chat') : mode;
    const scored = [];

    for (const phrase of filtered) {
      let score = 0;
      if (detectedMode === 'zh') {
        score = scoreChinese(q, phrase);
        if (score === 0 && !hasCJK(q)) score = scoreLatin(q, phrase);
      } else {
        score = scoreLatin(q, phrase);
        if (score < 40 && hasCJK(q)) score = Math.max(score, scoreChinese(q, phrase));
      }
      if (score >= 28) {
        scored.push({ phrase, score });
      }
    }

    scored.sort((a, b) => b.score - a.score);

    const ambiguities = detectedMode === 'chat' ? findAmbiguities(q, data.ambiguities) : [];
    const peelHint = (detectedMode === 'chat' && (!scored.length || scored[0].score < 82))
      ? decodeSentenceHint(q, data)
      : null;

    return {
      mode: detectedMode,
      results: scored,
      ambiguities,
      peelHint
    };
  }

  global.UyghurSearch = {
    weightedDistance,
    search,
    peelSuffixHint,
    decodeSentenceHint,
    findAmbiguities
  };
})(typeof window !== 'undefined' ? window : globalThis);
