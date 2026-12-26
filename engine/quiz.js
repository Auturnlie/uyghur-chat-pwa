(function (global) {
  'use strict';

  function todayKey(d) {
    const dt = d || new Date();
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const day = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function hashString(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rand) {
    const out = arr.slice();
    const rng = rand || Math.random;
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function pickDailyBox(phrases, dateStr, offset, count) {
    const n = count || 5;
    const key = `${dateStr || todayKey()}#${offset || 0}`;
    const rng = mulberry32(hashString(key));
    const safePool = (phrases || []).filter((p) => p.register !== 'vulgar_friends_only');
    const pool = safePool.length >= n ? safePool : (phrases || []).slice();
    const mixed = shuffle(pool, rng);

    const chosen = [];
    const seenCats = new Set();
    // Pass 1: maximize scene diversity
    for (const p of mixed) {
      if (chosen.length >= n) break;
      if (!seenCats.has(p.category)) {
        chosen.push(p);
        seenCats.add(p.category);
      }
    }
    // Pass 2: top up if fewer categories than count
    for (const p of mixed) {
      if (chosen.length >= n) break;
      if (!chosen.some((c) => c.id === p.id)) {
        chosen.push(p);
      }
    }
    return chosen;
  }

  function buildQuizQuestion(allPhrases, opts) {
    const options = opts || {};
    const scope = options.scope || 'all';
    const directionMode = options.direction || 'mixed';
    const mistakeSet = new Set(options.mistakeIds || []);
    const favSet = new Set(options.favoriteIds || []);
    const excludeId = options.excludeId || '';
    const rng = options.rng || Math.random;

    let pool = (allPhrases || []).slice();
    if (scope === 'mistakes') {
      pool = pool.filter((p) => mistakeSet.has(p.id));
    } else if (scope === 'fav') {
      pool = pool.filter((p) => favSet.has(p.id));
    } else if (scope !== 'all') {
      pool = pool.filter((p) => p.category === scope);
    }

    if (!pool.length) return null;

    // Avoid repeating the exact same card twice in a row when pool >= 2
    let candidates = pool;
    if (excludeId && pool.length >= 2) {
      candidates = pool.filter((p) => p.id !== excludeId);
    }
    const target = candidates[Math.floor(rng() * candidates.length)];

    const direction = directionMode === 'mixed'
      ? (rng() < 0.5 ? 'chat_to_zh' : 'zh_to_chat')
      : directionMode;

    // Pick 3 distractors: prioritize same category, avoid duplicate display label
    const seenLabels = new Set([direction === 'chat_to_zh' ? target.zh : target.chat.toLowerCase()]);
    const distractors = [];

    const sameCat = shuffle((allPhrases || []).filter((p) => p.id !== target.id && p.category === target.category), rng);
    const otherCat = shuffle((allPhrases || []).filter((p) => p.id !== target.id && p.category !== target.category), rng);

    for (const p of [...sameCat, ...otherCat]) {
      if (distractors.length >= 3) break;
      const lbl = direction === 'chat_to_zh' ? p.zh : p.chat.toLowerCase();
      if (seenLabels.has(lbl)) continue;
      seenLabels.add(lbl);
      distractors.push(p);
    }

    const choices = shuffle([target, ...distractors], rng).map((p) => ({
      id: p.id,
      label: direction === 'chat_to_zh' ? p.zh : p.chat,
      sub: direction === 'chat_to_zh' ? '' : (p.homophone || ''),
      isCorrect: p.id === target.id
    }));

    return {
      phrase: target,
      direction,
      prompt: direction === 'chat_to_zh' ? target.chat : target.zh,
      promptHint: direction === 'chat_to_zh' ? `读：${target.homophone}` : (target.literal ? `直译：“${target.literal}”` : ''),
      promptLabel: direction === 'chat_to_zh' ? '朋友发来这句网聊体，意思是？' : '想发这句话，选哪个网聊体？',
      options: choices,
      correctId: target.id
    };
  }

  global.UyghurQuiz = {
    todayKey,
    hashString,
    mulberry32,
    pickDailyBox,
    buildQuizQuestion
  };
})(typeof window !== 'undefined' ? window : globalThis);
