(function (global) {
  'use strict';

  const translit = global.UyghurTranslit;

  // Symmetric low-cost confusion pairs for Pinyin-style Uyghur chat decoding.
  // Normal edit cost = 1.0; expected chat substitution = 0.15.
  const SINGLE_CONFUSION_PAIRS = [
    ['q', 'k'],
    ['x', 'h'],
    ['e', 'a'],
    ['é', 'e'],
    ['é', 'i'],
    ['ö', 'o'],
    ['ü', 'u'],
    ['ü', 'v'],
    ['g', 'k'], // mild typo/devoicing
    ['o', 'u']
  ];

  // Digraph-to-single low-cost substitutions (checked during weighted edit distance)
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
  // Slightly cheaper i/r elision in spoken chat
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

        // Digraph equivalences (e.g. ch <-> q, sh <-> x, gh <-> g, iwat <-> wat)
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

      // Weighted whole-phrase similarity
      const dist = weightedDistance(qSoft, cSoft);
      const maxLen = Math.max(qSoft.length, cSoft.length, 1);
      const sim = Math.max(0, 1 - dist / maxLen);
      if (sim >= 0.52) {
        bestScore = Math.max(bestScore, sim * 96);
      }

      // Token-level containment bonus (helps when user types 1 keyword from a phrase)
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
    { suffix: 'mu', meaning: '疑问（…吗？）' },
    { suffix: 'chu', meaning: '反问（那…呢？）' },
    { suffix: 'qu', meaning: '反问（那…呢？）' },
    { suffix: 'ma', meaning: '否定祈使（别…）' },
    { suffix: 'me', meaning: '否定祈使（别…）' },
    { suffix: 'la', meaning: '刚刚/就…' }
  ];

  function peelSuffixHint(queryRaw, verbs) {
    const q = translit.normalizeForSearch(queryRaw);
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
      const vChat = translit.ulyToPinyinChat(v.stemUly);
      const candidates = [vChat, v.stemUly];
      for (const c of candidates) {
        const d = weightedDistance(rest, c);
        if (d < bestDist) {
          bestDist = d;
          bestVerb = v;
        }
      }
    }

    const threshold = Math.max(1.0, rest.length * 0.42);
    if (bestVerb && bestDist <= threshold) {
      return {
        input: queryRaw,
        verb: bestVerb,
        stemGuess: rest,
        suffixes: peeled,
        summary: `像是「${bestVerb.zh}」+ ${peeled.map((p) => `${p.suffix}(${p.meaning})`).join(' + ')}`
      };
    }
    return null;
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
    const mode = options.mode || 'auto';

    let filtered = phrases;
    if (category === 'fav') {
      const favSet = new Set(options.favoriteIds || []);
      filtered = phrases.filter((p) => favSet.has(p.id));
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
      ? peelSuffixHint(q, data.verbs)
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
    findAmbiguities
  };
})(typeof window !== 'undefined' ? window : globalThis);
