(function (global) {
  'use strict';

  const STORAGE_KEY = 'uyghur_chat_user_v1';
  const MAX_RECENT = 10;

  function defaultQuizState() {
    return {
      streak: 0,
      bestStreak: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      mistakeIds: [],
      dailyDate: null,
      dailyCheckedIds: [],
      dailyOffset: 0
    };
  }

  function defaultStore() {
    return {
      schemaVersion: 3,
      customPhrases: [],
      phraseOverrides: {},
      deletedSeedIds: [],
      favoriteIds: [],
      recentCopies: [],
      spellStyle: 'bek',
      quizIncludeVulgar: false,
      quiz: defaultQuizState(),
      showDevFields: false,
      lastBackupAt: null
    };
  }

  function loadStore() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      const parsed = JSON.parse(raw);
      const base = defaultStore();
      return Object.assign(base, parsed, {
        schemaVersion: 3,
        favoriteIds: Array.isArray(parsed.favoriteIds) ? parsed.favoriteIds : [],
        recentCopies: Array.isArray(parsed.recentCopies) ? parsed.recentCopies : [],
        spellStyle: ['bek', 'strong', 'standard'].includes(parsed.spellStyle) ? parsed.spellStyle : 'bek',
        quizIncludeVulgar: !!parsed.quizIncludeVulgar,
        quiz: Object.assign(defaultQuizState(), parsed.quiz || {})
      });
    } catch (e) {
      return defaultStore();
    }
  }

  function saveStore(store) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getMergedPhrases(seedPhrases, store) {
    const deleted = new Set(store.deletedSeedIds || []);
    const overrides = store.phraseOverrides || {};
    const merged = [];

    for (const p of seedPhrases || []) {
      if (deleted.has(p.id)) continue;
      if (overrides[p.id]) {
        merged.push(Object.assign({}, p, overrides[p.id], { isOverridden: true, source: 'seed' }));
      } else {
        merged.push(Object.assign({}, p, { isOverridden: false, source: 'seed' }));
      }
    }

    for (const u of store.customPhrases || []) {
      merged.unshift(Object.assign({}, u, { source: 'user' }));
    }

    return merged;
  }

  function upsertCustomPhrase(store, phrase) {
    const next = Object.assign({}, phrase, {
      id: phrase.id || `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      source: 'user',
      updatedAt: Date.now()
    });
    const list = (store.customPhrases || []).slice();
    const idx = list.findIndex((p) => p.id === next.id);
    if (idx >= 0) list[idx] = next;
    else list.unshift(next);
    store.customPhrases = list;
    saveStore(store);
    return next;
  }

  function deleteCustomPhrase(store, id) {
    store.customPhrases = (store.customPhrases || []).filter((p) => p.id !== id);
    saveStore(store);
  }

  function setSeedOverride(store, seedId, patch) {
    store.phraseOverrides = Object.assign({}, store.phraseOverrides);
    store.phraseOverrides[seedId] = Object.assign({}, store.phraseOverrides[seedId], patch, {
      updatedAt: Date.now()
    });
    saveStore(store);
  }

  function resetSeedOverride(store, seedId) {
    if (!store.phraseOverrides) return;
    delete store.phraseOverrides[seedId];
    saveStore(store);
  }

  function toggleFavorite(store, phraseId) {
    const set = new Set(store.favoriteIds || []);
    let added = false;
    if (set.has(phraseId)) set.delete(phraseId);
    else {
      set.add(phraseId);
      added = true;
    }
    store.favoriteIds = Array.from(set);
    saveStore(store);
    return added;
  }

  function isFavorite(store, phraseId) {
    return (store.favoriteIds || []).includes(phraseId);
  }

  function recordRecentCopy(store, chat, label) {
    const text = String(chat || '').trim();
    if (!text) return;
    const list = (store.recentCopies || []).filter((item) => item.chat !== text);
    list.unshift({ chat: text, zh: label || '', ts: Date.now() });
    store.recentCopies = list.slice(0, MAX_RECENT);
    saveStore(store);
  }

  function clearRecentCopies(store) {
    store.recentCopies = [];
    saveStore(store);
  }

  function recordQuizResult(store, phraseId, isCorrect) {
    const q = Object.assign(defaultQuizState(), store.quiz || {});
    q.totalAnswered += 1;
    const mistakes = new Set(q.mistakeIds || []);
    if (isCorrect) {
      q.totalCorrect += 1;
      q.streak += 1;
      if (q.streak > q.bestStreak) q.bestStreak = q.streak;
      mistakes.delete(phraseId);
    } else {
      q.streak = 0;
      mistakes.add(phraseId);
    }
    q.mistakeIds = Array.from(mistakes);
    store.quiz = q;
    saveStore(store);
    return q;
  }

  function resetQuizStats(store) {
    const old = store.quiz || {};
    store.quiz = Object.assign(defaultQuizState(), {
      dailyDate: old.dailyDate || null,
      dailyCheckedIds: old.dailyCheckedIds || [],
      dailyOffset: old.dailyOffset || 0
    });
    saveStore(store);
    return store.quiz;
  }

  function removeMistake(store, phraseId) {
    const q = Object.assign(defaultQuizState(), store.quiz || {});
    q.mistakeIds = (q.mistakeIds || []).filter((id) => id !== phraseId);
    store.quiz = q;
    saveStore(store);
    return q;
  }

  function markDailyChecked(store, dateStr, phraseId, known) {
    const q = Object.assign(defaultQuizState(), store.quiz || {});
    if (q.dailyDate !== dateStr) {
      q.dailyDate = dateStr;
      q.dailyCheckedIds = [];
    }
    const checked = new Set(q.dailyCheckedIds || []);
    checked.add(phraseId);
    q.dailyCheckedIds = Array.from(checked);
    const mistakes = new Set(q.mistakeIds || []);
    if (known) mistakes.delete(phraseId);
    else mistakes.add(phraseId);
    q.mistakeIds = Array.from(mistakes);
    store.quiz = q;
    saveStore(store);
    return q;
  }

  function refreshDailyBox(store, dateStr) {
    const q = Object.assign(defaultQuizState(), store.quiz || {});
    if (q.dailyDate !== dateStr) {
      q.dailyDate = dateStr;
      q.dailyOffset = 0;
    } else {
      q.dailyOffset = (q.dailyOffset || 0) + 1;
    }
    q.dailyCheckedIds = [];
    store.quiz = q;
    saveStore(store);
    return q;
  }

  function exportBackup(store) {
    store.lastBackupAt = new Date().toISOString();
    saveStore(store);
    return JSON.stringify({
      app: 'uyghur-chat-pwa',
      exportedAt: store.lastBackupAt,
      data: store
    }, null, 2);
  }

  function importBackup(store, jsonText, mode) {
    const parsed = JSON.parse(jsonText);
    const incoming = parsed && parsed.data ? parsed.data : parsed;
    if (!incoming || typeof incoming !== 'object') {
      throw new Error('备份文件格式不对');
    }

    if (mode === 'replace') {
      const next = Object.assign(defaultStore(), incoming, {
        schemaVersion: 3,
        favoriteIds: Array.isArray(incoming.favoriteIds) ? incoming.favoriteIds : [],
        recentCopies: Array.isArray(incoming.recentCopies) ? incoming.recentCopies : [],
        spellStyle: ['bek', 'strong', 'standard'].includes(incoming.spellStyle) ? incoming.spellStyle : 'bek',
        quizIncludeVulgar: !!incoming.quizIncludeVulgar,
        quiz: Object.assign(defaultQuizState(), incoming.quiz || {})
      });
      saveStore(next);
      return {
        store: next,
        summary: {
          custom: next.customPhrases.length,
          overrides: Object.keys(next.phraseOverrides || {}).length,
          favorites: next.favoriteIds.length
        }
      };
    }

    const mergedCustomMap = new Map();
    for (const p of store.customPhrases || []) mergedCustomMap.set(p.id, p);
    for (const p of incoming.customPhrases || []) mergedCustomMap.set(p.id, p);

    const curQuiz = Object.assign(defaultQuizState(), store.quiz || {});
    const incQuiz = Object.assign(defaultQuizState(), incoming.quiz || {});
    const mergedQuiz = Object.assign({}, curQuiz, {
      bestStreak: Math.max(curQuiz.bestStreak || 0, incQuiz.bestStreak || 0),
      mistakeIds: Array.from(new Set([...(curQuiz.mistakeIds || []), ...(incQuiz.mistakeIds || [])]))
    });

    const next = Object.assign({}, store, {
      schemaVersion: 3,
      customPhrases: Array.from(mergedCustomMap.values()),
      phraseOverrides: Object.assign({}, store.phraseOverrides, incoming.phraseOverrides || {}),
      deletedSeedIds: Array.from(new Set([...(store.deletedSeedIds || []), ...(incoming.deletedSeedIds || [])])),
      favoriteIds: Array.from(new Set([...(store.favoriteIds || []), ...(incoming.favoriteIds || [])])),
      quiz: mergedQuiz
    });
    saveStore(next);
    return {
      store: next,
      summary: {
        custom: next.customPhrases.length,
        overrides: Object.keys(next.phraseOverrides || {}).length,
        favorites: next.favoriteIds.length
      }
    };
  }

  global.UyghurStorage = {
    STORAGE_KEY,
    defaultStore,
    defaultQuizState,
    loadStore,
    saveStore,
    getMergedPhrases,
    upsertCustomPhrase,
    deleteCustomPhrase,
    setSeedOverride,
    resetSeedOverride,
    toggleFavorite,
    isFavorite,
    recordRecentCopy,
    clearRecentCopies,
    recordQuizResult,
    resetQuizStats,
    removeMistake,
    markDailyChecked,
    refreshDailyBox,
    exportBackup,
    importBackup
  };
})(typeof window !== 'undefined' ? window : globalThis);
