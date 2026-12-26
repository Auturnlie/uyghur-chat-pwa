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

  // Whole-word spelling preferences (default "bek" natural chat style).
  const WORD_PREFS_BEK = {
    bek: 'bek',
    bék: 'bek',
    ber: 'ber', // avoid colliding with bar ("go")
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
    déme: 'dema',
    deme: 'dema',
    set: 'sat'
  };

  // Strong pinyin style converts e->a aggressively.
  const WORD_PREFS_STRONG = {
    xosh: 'hox',
    xeyr: 'hayir',
    néme: 'nima',
    neme: 'nima',
    yéme: 'yema',
    déme: 'dema',
    set: 'sat'
  };

  // Standard-leaning style keeps e while still normalizing Uyghur-only letters.
  const WORD_PREFS_STANDARD = {
    xosh: 'hosh',
    xeyr: 'heyr'
  };

  // Single-pass maps to prevent chaining collisions (e.g. sh->x then x->h).
  const MAP_PINYIN_A = {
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

  const MAP_STANDARD_E = {
    ch: 'q',
    sh: 'x',
    gh: 'g',
    q: 'k',
    x: 'h',
    é: 'e',
    ö: 'o',
    ü: 'u'
  };

  function ulyToPinyinChat(input, opts) {
    if (!input) return '';
    const style = (opts && opts.style) || 'bek';
    const map = style === 'standard' ? MAP_STANDARD_E : MAP_PINYIN_A;
    const defaultPrefs = style === 'strong'
      ? WORD_PREFS_STRONG
      : (style === 'standard' ? WORD_PREFS_STANDARD : WORD_PREFS_BEK);
    const keepEWords = (opts && opts.wordPrefs) ? opts.wordPrefs : defaultPrefs;
    let s = String(input).trim().toLowerCase();

    for (const [re, rep] of CONTRACTIONS) {
      s = s.replace(re, rep);
    }

    return s.replace(/[a-zA-ZéöüÉÖÜ'-]+/g, (token) => {
      const bare = token.replace(/^-+|-+$/g, '');
      if (keepEWords[bare]) {
        return token.replace(bare, keepEWords[bare]);
      }
      // Keep "e" in prefix when verb stem explicitly opts in (e.g. v_give: "ber-")
      if (opts && opts.keepPrefixE && bare.startsWith(opts.keepPrefixE)) {
        const rest = bare.slice(opts.keepPrefixE.length);
        const mappedRest = rest.replace(/ch|sh|gh|q|x|é|ö|ü|e/g, (m) => map[m] || m);
        return token.replace(bare, opts.keepPrefixE + mappedRest);
      }
      return token.replace(/ch|sh|gh|q|x|é|ö|ü|e/g, (m) => map[m] || m);
    });
  }

  function formatPhraseForStyle(phrase, style) {
    if (!phrase) return '';
    if (!style || style === 'bek') return phrase.chat || '';
    if (phrase.source === 'user' || phrase.isOverridden) return phrase.chat || '';
    if (style === 'strong') {
      return (phrase.chat || '').replace(/\bbek\b/g, 'bak').replace(/\bber/g, 'bar');
    }
    if (style === 'standard' && phrase.ulyHidden) {
      return ulyToPinyinChat(phrase.ulyHidden, { style: 'standard' });
    }
    return phrase.chat || '';
  }

  function normalizeForSearch(input) {
    if (!input) return '';
    return String(input)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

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
    WORD_PREFS: WORD_PREFS_BEK,
    ULY_TO_PINYIN_MAP: MAP_PINYIN_A,
    ulyToPinyinChat,
    formatPhraseForStyle,
    normalizeForSearch,
    normalizeSoft
  };
})(typeof window !== 'undefined' ? window : globalThis);
