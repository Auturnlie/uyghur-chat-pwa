(function (global) {
  'use strict';

  // Contractions applied before single-pass letter mapping.
  const CONTRACTIONS = [
    [/\bnémidégen\b/gi, 'nimda'],
    [/\bnemidegen\b/gi, 'nimda'],
    [/iwat/g, 'wat'],
    [/dinglar\b/g, 'dingla'],
    [/isiler\b/g, 'isila'],
    [/isilar\b/g, 'isila'],
    [/ler\b/g, 'la']
  ];

  // Whole-word spelling preferences (user confirmed "bek" style).
  const WORD_PREFS = {
    bek: 'bek',
    bék: 'bek',
    hazir: 'hazir',
    hazirla: 'hazirla',
    rastmu: 'rastmu',
    rahmat: 'rahmat',
    rexmet: 'rahmat',
    xosh: 'hox',
    xeyr: 'hayir',
    bichare: 'biqara',
    bichara: 'biqara',
    néme: 'nima',
    neme: 'nima',
    yéme: 'yema',
    yeme: 'yema',
    set: 'sat'
  };

  // Single-pass map to prevent chaining collisions (e.g. sh->x then x->h).
  const ULY_TO_PINYIN_MAP = {
    ch: 'q',
    sh: 'x',
    gh: 'g',
    q: 'k',
    x: 'h',
    é: 'e',
    ö: 'o',
    ü: 'u',
    e: 'a'
  };

  function ulyToPinyinChat(input, opts) {
    if (!input) return '';
    const keepEWords = (opts && opts.wordPrefs) ? opts.wordPrefs : WORD_PREFS;
    let s = String(input).trim().toLowerCase();

    for (const [re, rep] of CONTRACTIONS) {
      s = s.replace(re, rep);
    }

    // Replace word by word so WORD_PREFS can preserve "bek" etc.
    return s.replace(/[a-zA-ZéöüÉÖÜ'-]+/g, (token) => {
      const bare = token.replace(/^-+|-+$/g, '');
      if (keepEWords[bare]) {
        return token.replace(bare, keepEWords[bare]);
      }
      return token.replace(/ch|sh|gh|q|x|é|ö|ü|e/g, (m) => ULY_TO_PINYIN_MAP[m]);
    });
  }

  function normalizeForSearch(input) {
    if (!input) return '';
    return String(input)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // strip accents like é ö ü for exact fallback
      .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Keep diacritics variant for finer weighted comparison when needed
  function normalizeSoft(input) {
    if (!input) return '';
    return String(input)
      .toLowerCase()
      .replace(/[^\p{L}\p{N}éöü\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  global.UyghurTranslit = {
    CONTRACTIONS,
    WORD_PREFS,
    ULY_TO_PINYIN_MAP,
    ulyToPinyinChat,
    normalizeForSearch,
    normalizeSoft
  };
})(typeof window !== 'undefined' ? window : globalThis);
