(function () {
  'use strict';

  const SEED = window.SEED_DATA;
  const Search = window.UyghurSearch;
  const Conj = window.UyghurConjugator;
  const Store = window.UyghurStorage;

  const state = {
    store: Store.loadStore(),
    activeTab: 'search',
    category: 'all',
    query: '',
    expandedIds: new Set(),
    quiz: {
      direction: 'mixed',
      scope: 'all',
      current: null,
      selectedId: null,
      revealedDailyIds: new Set(),
      dailyStatus: {} // id -> 'known' | 'review'
    },
    builder: {
      verbId: 'v_sleep',
      personCode: '1s',
      tense: 'present_future',
      negative: false,
      question: false,
      includePronoun: true,
      objectId: '',
      showAllVerbs: false,
      showAllPersons: false
    }
  };

  function getMergedData() {
    return Object.assign({}, SEED, {
      phrases: Store.getMergedPhrases(SEED.phrases, state.store)
    });
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 1800);
  }

  async function copyText(text) {
    const val = String(text || '');
    if (!val) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(val);
      } else {
        throw new Error('fallback');
      }
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = val;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (_) {
        // ignore
      }
      document.body.removeChild(ta);
    }
    showToast(`已复制：${val}`);
  }

  function registerTag(code) {
    const meta = (SEED.registers && SEED.registers[code]) || { zh: '日常', cls: 'tag-daily' };
    return `<span class="tag ${meta.cls}">${escapeHtml(meta.zh)}</span>`;
  }

  // ==================== Tabs ====================
  function switchTab(tab) {
    state.activeTab = tab;
    document.querySelectorAll('.tab-panel').forEach((p) => {
      const active = p.id === `tab-${tab}`;
      p.hidden = !active;
      p.classList.toggle('is-active', active);
    });
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === tab);
    });
    if (tab === 'search') renderSearchTab();
    if (tab === 'builder') renderBuilderTab();
    if (tab === 'quiz') renderQuizTab();
    if (tab === 'custom') renderCustomTab();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // ==================== Tab 1: Search ====================
  function renderCategoryChips() {
    const wrap = document.getElementById('categoryChips');
    wrap.innerHTML = SEED.categories.map((c) => (
      `<button class="chip ${state.category === c.id ? 'is-active' : ''}" data-cat="${c.id}" type="button">${escapeHtml(c.zh)}</button>`
    )).join('');
  }

  function renderPhraseCard(phrase, opts) {
    const expanded = state.expandedIds.has(phrase.id) || (opts && opts.alwaysExpand);
    const hasDetails = (phrase.replies && phrase.replies.length) ||
      (phrase.breakdown && phrase.breakdown.length) ||
      phrase.note;

    const tipHtml = phrase.readTip
      ? ` <span class="card-tip">（${escapeHtml(phrase.readTip)}）</span>`
      : '';
    const literalHtml = phrase.literal
      ? `<span class="card-literal">· 直译“${escapeHtml(phrase.literal)}”</span>`
      : '';
    const sourceBadge = phrase.source === 'user'
      ? '<span class="tag tag-user">自建</span>'
      : (phrase.isOverridden ? '<span class="tag tag-user">已改写</span>' : '');

    let detailsHtml = '';
    if (expanded) {
      const breakdownHtml = (phrase.breakdown && phrase.breakdown.length)
        ? `<div class="detail-block">
            <div class="detail-title">词块拆分</div>
            <div class="breakdown-row">
              ${phrase.breakdown.map((b) => `<span class="b-pill"><strong>${escapeHtml(b.part)}</strong>${escapeHtml(b.zh)}</span>`).join('')}
            </div>
          </div>`
        : '';

      const repliesHtml = (phrase.replies && phrase.replies.length)
        ? `<div class="detail-block">
            <div class="detail-title">可以这样接话</div>
            <div class="reply-list">
              ${phrase.replies.map((r) => `
                <div class="reply-bubble">
                  <div>
                    <div class="reply-chat">${escapeHtml(r.chat)}</div>
                    <div class="reply-sub">${escapeHtml(r.zh)}${r.homophone ? ` · 读：${escapeHtml(r.homophone)}` : ''}</div>
                  </div>
                  <button class="copy-btn" data-copy="${escapeHtml(r.chat)}" type="button">复制</button>
                </div>
              `).join('')}
            </div>
          </div>`
        : '';

      const noteHtml = phrase.note
        ? `<div class="detail-block"><div class="card-note">${escapeHtml(phrase.note)}</div></div>`
        : '';

      const actionsHtml = `<div class="card-actions">
        <button class="link-btn" data-edit="${escapeHtml(phrase.id)}" type="button">${phrase.source === 'user' ? '编辑' : '改写我习惯的拼法'}</button>
        ${phrase.isOverridden ? `<button class="link-btn" data-reset-override="${escapeHtml(phrase.id)}" type="button">恢复默认</button>` : ''}
        ${phrase.source === 'user' ? `<button class="link-btn link-btn-danger" data-delete="${escapeHtml(phrase.id)}" type="button">删除</button>` : ''}
      </div>`;

      detailsHtml = `<div class="card-details">${repliesHtml}${breakdownHtml}${noteHtml}${actionsHtml}</div>`;
    }

    const devLine = state.store.showDevFields && (phrase.ulyHidden || phrase.ueyHidden)
      ? `<div class="dev-line">ULY: ${escapeHtml(phrase.ulyHidden || '-')} &nbsp;|&nbsp; UEY: ${escapeHtml(phrase.ueyHidden || '-')}</div>`
      : '';

    const faved = Store.isFavorite(state.store, phrase.id);
    return `
      <article class="phrase-card" data-card-id="${escapeHtml(phrase.id)}">
        <div class="card-top">
          <div class="card-chat">${escapeHtml(phrase.chat)}</div>
          <div class="card-top-actions">
            <button class="fav-btn ${faved ? 'is-active' : ''}" data-fav="${escapeHtml(phrase.id)}" type="button" aria-label="${faved ? '取消收藏' : '收藏'}" title="${faved ? '取消收藏' : '收藏'}">${faved ? '★' : '☆'}</button>
            <button class="copy-btn" data-copy="${escapeHtml(phrase.chat)}" type="button">复制</button>
          </div>
        </div>
        <div class="card-homo">读：${escapeHtml(phrase.homophone)}${tipHtml}</div>
        <div class="card-zh-row">
          <span class="card-zh">${escapeHtml(phrase.zh)}</span>
          ${literalHtml}
          ${registerTag(phrase.register)}
          ${sourceBadge}
        </div>
        ${devLine}
        <div class="card-expand-hint">
          <span>${expanded ? '点击收起' : (hasDetails ? '点击查看回复与拆分' : '点击编辑 / 备注')}</span>
          <span>${expanded ? '▲' : '▼'}</span>
        </div>
        ${detailsHtml}
      </article>
    `;
  }

  function renderSearchTab() {
    renderCategoryChips();
    const data = getMergedData();
    const res = Search.search(state.query, data, {
      category: state.category,
      favoriteIds: state.store.favoriteIds || []
    });

    const modeBadge = document.getElementById('modeBadge');
    if (res.mode === 'zh') modeBadge.textContent = '搜中文 → 网聊体';
    else if (res.mode === 'chat') modeBadge.textContent = '破译网聊体 → 中文（容错）';
    else modeBadge.textContent = '自动识别：中文 / 网聊体';

    document.getElementById('resultCount').textContent = `共 ${res.results.length} 条`;

    // Ambiguity alerts
    const ambArea = document.getElementById('ambiguityArea');
    if (res.ambiguities && res.ambiguities.length) {
      ambArea.innerHTML = res.ambiguities.map((amb) => `
        <div class="alert-card">
          <h3>「${escapeHtml(amb.input)}」在网聊里可能有多种意思：</h3>
          ${amb.candidates.map((c) => `
            <div class="amb-item">
              <strong>${escapeHtml(c.zh)}</strong> · 读：${escapeHtml(c.homophone)}<br />
              <span>${escapeHtml(c.context)}</span>
            </div>
          `).join('')}
        </div>
      `).join('');
    } else {
      ambArea.innerHTML = '';
    }

    // Peel hint
    const peelArea = document.getElementById('peelHintArea');
    if (res.peelHint) {
      peelArea.innerHTML = `
        <div class="peel-card">
          <strong>未找到整句，按小尾巴拆解猜测：</strong>${escapeHtml(res.peelHint.summary)}
          <div style="margin-top:6px;">
            <button class="link-btn" data-jump-verb="${escapeHtml(res.peelHint.verb.id)}" type="button">去「积木拼句」里看看这个动作 →</button>
          </div>
        </div>
      `;
    } else {
      peelArea.innerHTML = '';
    }

    const list = document.getElementById('phraseList');
    if (!res.results.length) {
      list.innerHTML = `
        <div class="empty-state">
          没有找到匹配词条。<br />
          你可以换个口语说法，或者直接去「我的词库」把朋友新教的词存进来。
          <div style="margin-top:10px;">
            <button class="btn btn-primary" id="quickAddFromEmptyBtn" type="button">+ 存下这个表达</button>
          </div>
        </div>
      `;
      const qb = document.getElementById('quickAddFromEmptyBtn');
      if (qb) {
        qb.addEventListener('click', () => {
          openPhraseModal(null, {
            zh: /[\u4e00-\u9fff]/.test(state.query) ? state.query : '',
            chat: !/[\u4e00-\u9fff]/.test(state.query) ? state.query : ''
          });
        });
      }
      return;
    }

    list.innerHTML = res.results.map((item) => renderPhraseCard(item.phrase)).join('');
  }

  // ==================== Tab 2: Lego Builder ====================
  function renderBuilderTab() {
    const b = state.builder;
    const verb = SEED.verbs.find((v) => v.id === b.verbId) || SEED.verbs[0];
    const obj = b.objectId ? SEED.objects.find((o) => o.id === b.objectId) : null;

    const out = Conj.conjugate(verb, b.personCode, b.tense, {
      negative: b.negative,
      question: b.question,
      includePronoun: b.includePronoun,
      objectObj: obj
    });

    document.getElementById('builderChatOut').textContent = out.chat;
    document.getElementById('builderHomoOut').textContent = `读：${out.homophone}`;
    document.getElementById('builderZhOut').textContent = out.zh;
    document.getElementById('builderNotes').innerHTML = out.notes.map((n) => `<div>• ${escapeHtml(n)}</div>`).join('');
    document.getElementById('copyBuilderBtn').dataset.copy = out.chat;

    const devOut = document.getElementById('builderDevOut');
    if (state.store.showDevFields) {
      devOut.hidden = false;
      devOut.textContent = `ULY: ${out.ulyHidden}`;
    } else {
      devOut.hidden = true;
    }

    // Verbs
    const visibleVerbs = b.showAllVerbs ? SEED.verbs : SEED.verbs.slice(0, 12);
    document.getElementById('toggleAllVerbsBtn').textContent = b.showAllVerbs ? '收起' : `展开全部 ${SEED.verbs.length} 个`;
    document.getElementById('verbChips').innerHTML = visibleVerbs.map((v) => {
      const vulgarCls = v.register === 'vulgar_friends_only' ? 'is-vulgar' : '';
      return `<button class="chip ${vulgarCls} ${v.id === b.verbId ? 'is-active' : ''}" data-verb="${v.id}" type="button">${escapeHtml(v.zh)}</button>`;
    }).join('');

    // Persons
    const visiblePersons = b.showAllPersons ? Conj.PERSONS : Conj.PERSONS.filter((p) => p.core);
    document.getElementById('toggleAllPersonsBtn').textContent = b.showAllPersons ? '只看常用 4 人' : '更多（你们/您/他们）';
    document.getElementById('personChips').innerHTML = visiblePersons.map((p) => (
      `<button class="chip ${p.code === b.personCode ? 'is-active' : ''}" data-person="${p.code}" type="button">${escapeHtml(p.zh)}</button>`
    )).join('');

    // Tenses
    document.getElementById('tenseChips').innerHTML = Conj.TENSES.map((t) => (
      `<button class="chip ${t.code === b.tense ? 'is-active' : ''}" data-tense="${t.code}" type="button">${escapeHtml(t.zh)}</button>`
    )).join('');

    // Tone buttons
    document.querySelector('[data-tone="pos"]').classList.toggle('is-active', !b.negative);
    document.querySelector('[data-tone="neg"]').classList.toggle('is-active', b.negative);
    document.getElementById('questionToggleBtn').classList.toggle('is-active', b.question);
    document.getElementById('includePronounChk').checked = b.includePronoun;

    // Objects
    document.getElementById('objectChips').innerHTML = [
      `<button class="chip ${!b.objectId ? 'is-active' : ''}" data-obj="" type="button">不接宾语</button>`,
      ...SEED.objects.map((o) => (
        `<button class="chip ${b.objectId === o.id ? 'is-active' : ''}" data-obj="${o.id}" type="button">${escapeHtml(o.zh)}</button>`
      ))
    ].join('');

    // Suffixes
    document.getElementById('suffixList').innerHTML = SEED.suffixes.map((sf) => `
      <div class="suffix-card">
        <div class="suffix-head">
          <span class="suffix-form">${escapeHtml(sf.chatForm)}</span>
          <span class="suffix-name">${escapeHtml(sf.zhName)}</span>
        </div>
        <p class="suffix-desc">${escapeHtml(sf.explain)} ${escapeHtml(sf.ruleTip)}</p>
        <div class="suffix-ex-row">
          ${sf.examples.map((ex) => (
            `<button class="ex-pill" data-copy="${escapeHtml(ex.chat)}" type="button"><strong>${escapeHtml(ex.chat)}</strong> · ${escapeHtml(ex.zh)}</button>`
          )).join('')}
        </div>
      </div>
    `).join('');
  }

  // ==================== Tab 3: Daily Blind Box & Quiz ====================
  const Quiz = window.UyghurQuiz;

  function ensureQuizQuestion(forceNew, specificPhraseId) {
    const data = getMergedData();
    if (specificPhraseId) {
      const target = data.phrases.find((p) => p.id === specificPhraseId);
      if (target) {
        const dir = state.quiz.direction === 'mixed' ? 'chat_to_zh' : state.quiz.direction;
        const others = data.phrases.filter((p) => p.id !== target.id && p.category === target.category);
        const fallback = data.phrases.filter((p) => p.id !== target.id && p.category !== target.category);
        const seen = new Set([dir === 'chat_to_zh' ? target.zh : target.chat.toLowerCase()]);
        const picks = [];
        for (const p of [...others, ...fallback]) {
          if (picks.length >= 3) break;
          const lbl = dir === 'chat_to_zh' ? p.zh : p.chat.toLowerCase();
          if (seen.has(lbl)) continue;
          seen.add(lbl);
          picks.push(p);
        }
        const opts = [target, ...picks].sort(() => Math.random() - 0.5).map((p) => ({
          id: p.id,
          label: dir === 'chat_to_zh' ? p.zh : p.chat,
          sub: dir === 'chat_to_zh' ? '' : (p.homophone || ''),
          isCorrect: p.id === target.id
        }));
        state.quiz.current = {
          phrase: target,
          direction: dir,
          prompt: dir === 'chat_to_zh' ? target.chat : target.zh,
          promptHint: dir === 'chat_to_zh' ? `读：${target.homophone}` : (target.literal ? `直译：“${target.literal}”` : ''),
          promptLabel: dir === 'chat_to_zh' ? '朋友发来这句网聊体，意思是？' : '想发这句话，选哪个网聊体？',
          options: opts,
          correctId: target.id
        };
        state.quiz.selectedId = null;
        return;
      }
    }

    if (!forceNew && state.quiz.current) return;
    const excludeId = state.quiz.current ? state.quiz.current.correctId : '';
    state.quiz.current = Quiz.buildQuizQuestion(data.phrases, {
      scope: state.quiz.scope,
      direction: state.quiz.direction,
      mistakeIds: state.store.quiz.mistakeIds || [],
      favoriteIds: state.store.favoriteIds || [],
      excludeId
    });
    state.quiz.selectedId = null;
  }

  function renderQuizTab() {
    const data = getMergedData();
    const qs = state.store.quiz || Store.defaultQuizState();
    const today = Quiz.todayKey();
    const acc = qs.totalAnswered ? Math.round((qs.totalCorrect / qs.totalAnswered) * 100) : 0;
    const mistakeIds = qs.mistakeIds || [];

    // 1. Stats
    document.getElementById('quizStats').innerHTML = `
      <div class="stat-box"><div class="stat-num">${qs.streak || 0}</div><div class="stat-lbl">当前连击</div></div>
      <div class="stat-box"><div class="stat-num">${qs.bestStreak || 0}</div><div class="stat-lbl">最高连击</div></div>
      <div class="stat-box"><div class="stat-num">${qs.totalAnswered ? `${acc}%` : '—'}</div><div class="stat-lbl">正确率 (${qs.totalCorrect}/${qs.totalAnswered})</div></div>
      <div class="stat-box"><div class="stat-num">${mistakeIds.length}</div><div class="stat-lbl">待练错题</div></div>
    `;

    // 2. Daily 5-word blind box
    const dailyOffset = qs.dailyDate === today ? (qs.dailyOffset || 0) : 0;
    const dailyChecked = new Set(qs.dailyDate === today ? (qs.dailyCheckedIds || []) : []);
    const dailyItems = Quiz.pickDailyBox(data.phrases, today, dailyOffset, 5);
    const doneCount = dailyItems.filter((p) => dailyChecked.has(p.id)).length;

    document.getElementById('dailyProgressText').textContent = `今日进度 ${doneCount}/${dailyItems.length}`;
    document.getElementById('dailyDoneBanner').hidden = !(dailyItems.length > 0 && doneCount >= dailyItems.length);

    document.getElementById('dailyBoxList').innerHTML = dailyItems.map((p) => {
      const revealed = state.quiz.revealedDailyIds.has(p.id) || dailyChecked.has(p.id);
      const localSt = state.quiz.dailyStatus[p.id];
      const cls = localSt === 'known' || (dailyChecked.has(p.id) && !mistakeIds.includes(p.id))
        ? 'is-known'
        : (localSt === 'review' || (dailyChecked.has(p.id) && mistakeIds.includes(p.id)) ? 'is-review' : '');
      const statusBadge = dailyChecked.has(p.id)
        ? `<span class="tag ${mistakeIds.includes(p.id) ? 'tag-teasing' : 'tag-daily'}">${mistakeIds.includes(p.id) ? '已加错题' : '已秒懂'}</span>`
        : '<span class="count-text">点击翻开</span>';

      return `
        <div class="daily-item ${cls}" data-daily-toggle="${escapeHtml(p.id)}">
          <div class="daily-top">
            <div>
              <div class="daily-chat">${escapeHtml(p.chat)}</div>
              <div class="daily-homo">读：${escapeHtml(p.homophone)}</div>
            </div>
            ${statusBadge}
          </div>
          ${revealed ? `
            <div class="daily-reveal">
              <div class="daily-zh">${escapeHtml(p.zh)} ${registerTag(p.register)}</div>
              ${p.note ? `<div class="daily-homo">${escapeHtml(p.note)}</div>` : ''}
              <div class="daily-actions">
                <button class="btn btn-primary" data-daily-mark="known" data-daily-id="${escapeHtml(p.id)}" type="button">秒懂 ✓</button>
                <button class="btn btn-secondary" data-daily-mark="review" data-daily-id="${escapeHtml(p.id)}" type="button">再练 ×</button>
                <button class="copy-btn" data-copy="${escapeHtml(p.chat)}" type="button">复制</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    // 3. Quiz controls
    const dirNames = { mixed: '混合模式', chat_to_zh: '看网聊猜中文', zh_to_chat: '看中文选网聊' };
    document.getElementById('quizScopeBadge').textContent = dirNames[state.quiz.direction] || '混合模式';
    document.querySelectorAll('#quizDirChips [data-qdir]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.qdir === state.quiz.direction);
    });
    document.querySelectorAll('#quizScopeChips [data-qscope]').forEach((btn) => {
      const sc = btn.dataset.qscope;
      btn.classList.toggle('is-active', sc === state.quiz.scope);
      if (sc === 'mistakes') btn.textContent = `只刷错题 (${mistakeIds.length})`;
      if (sc === 'fav') btn.textContent = `只刷收藏 (${(state.store.favoriteIds || []).length})`;
    });

    const catSel = document.getElementById('quizCatSelect');
    const sceneOpts = SEED.categories.filter((c) => c.id !== 'all' && c.id !== 'fav' && c.id !== 'user');
    catSel.innerHTML = `<option value="">按场景筛选…</option>` + sceneOpts.map((c) => (
      `<option value="${c.id}" ${state.quiz.scope === c.id ? 'selected' : ''}>${escapeHtml(c.zh)}</option>`
    )).join('');

    // 4. Question stage
    ensureQuizQuestion(false);
    const stage = document.getElementById('quizStage');
    const cur = state.quiz.current;
    if (!cur) {
      const tip = state.quiz.scope === 'mistakes'
        ? '错题本目前是空的，太强了！先去刷「全部词条」或翻今日盲盒吧。'
        : (state.quiz.scope === 'fav'
          ? '你还没有收藏任何词条。在「查词句」里点卡片右上角的 ☆ 即可收藏！'
          : '这个分类暂时没有足够的词条。');
      stage.innerHTML = `<div class="empty-state" style="border:0;padding:18px 8px;">${tip}</div>`;
    } else {
      const answered = !!state.quiz.selectedId;
      const isRight = answered && state.quiz.selectedId === cur.correctId;
      const optionsHtml = cur.options.map((opt) => {
        let cls = '';
        if (answered) {
          if (opt.isCorrect) cls = 'is-correct';
          else if (opt.id === state.quiz.selectedId) cls = 'is-wrong';
        }
        return `
          <button class="quiz-opt ${cls}" data-qopt="${escapeHtml(opt.id)}" type="button" ${answered ? 'disabled' : ''}>
            <div class="quiz-opt-main">${escapeHtml(opt.label)}</div>
            ${opt.sub ? `<div class="quiz-opt-sub">读：${escapeHtml(opt.sub)}</div>` : ''}
          </button>
        `;
      }).join('');

      const feedbackHtml = answered ? `
        <div class="quiz-feedback">
          <div class="quiz-feedback-title ${isRight ? 'is-ok' : 'is-bad'}">
            ${isRight ? '答对啦！连击 +1' : `差点！正确答案是：${escapeHtml(cur.phrase.chat)} → ${escapeHtml(cur.phrase.zh)}`}
          </div>
          <div class="daily-homo">读：${escapeHtml(cur.phrase.homophone)}${cur.phrase.note ? ` · ${escapeHtml(cur.phrase.note)}` : ''}</div>
          <div class="quiz-feedback-actions">
            <button class="btn btn-primary" id="quizNextBtn" type="button">下一题 →</button>
            <button class="copy-btn" data-copy="${escapeHtml(cur.phrase.chat)}" type="button">复制网聊体</button>
          </div>
        </div>
      ` : '';

      stage.innerHTML = `
        <div class="quiz-prompt-label">${escapeHtml(cur.promptLabel)}</div>
        <div class="quiz-prompt">${escapeHtml(cur.prompt)}</div>
        <div class="quiz-prompt-hint">${escapeHtml(cur.promptHint || '')}</div>
        <div class="quiz-options">${optionsHtml}</div>
        ${feedbackHtml}
      `;
    }

    // 5. Mistake book
    document.getElementById('mistakeCountText').textContent = `${mistakeIds.length} 条`;
    const mWrap = document.getElementById('mistakeList');
    const mistakePhrases = mistakeIds
      .map((id) => data.phrases.find((p) => p.id === id))
      .filter(Boolean);

    if (!mistakePhrases.length) {
      mWrap.innerHTML = `<div class="empty-state" style="padding:18px 12px;">暂时没有错题，保持住！</div>`;
    } else {
      mWrap.innerHTML = mistakePhrases.map((p) => `
        <div class="mistake-row">
          <div>
            <div class="mistake-chat">${escapeHtml(p.chat)}</div>
            <div class="mistake-sub">${escapeHtml(p.zh)} · 读：${escapeHtml(p.homophone)}</div>
          </div>
          <div class="mistake-actions">
            <button class="link-btn" data-practice-id="${escapeHtml(p.id)}" type="button">练这题</button>
            <button class="link-btn" data-clear-mistake="${escapeHtml(p.id)}" type="button">已掌握</button>
            <button class="copy-btn" data-copy="${escapeHtml(p.chat)}" type="button">复制</button>
          </div>
        </div>
      `).join('');
    }
  }

  // ==================== Tab 4: Custom & Backup ====================
  function renderCustomTab() {
    const customList = state.store.customPhrases || [];
    const overrideCount = Object.keys(state.store.phraseOverrides || {}).length;
    const totalCount = Store.getMergedPhrases(SEED.phrases, state.store).length;

    document.getElementById('customStats').innerHTML = `
      <div class="stat-box"><div class="stat-num">${totalCount}</div><div class="stat-lbl">当前总词条</div></div>
      <div class="stat-box"><div class="stat-num">${customList.length}</div><div class="stat-lbl">我新增的</div></div>
      <div class="stat-box"><div class="stat-num">${overrideCount}</div><div class="stat-lbl">我改写拼法</div></div>
    `;

    const mine = Store.getMergedPhrases(SEED.phrases, state.store)
      .filter((p) => p.source === 'user' || p.isOverridden);

    const wrap = document.getElementById('customList');
    if (!mine.length) {
      wrap.innerHTML = `<div class="empty-state">你还没有添加或改写过词条。<br />朋友教了新梗或新口音，随时点上方「+ 添加新表达」记下来！</div>`;
      return;
    }
    wrap.innerHTML = mine.map((p) => renderPhraseCard(p, { alwaysExpand: true })).join('');
  }

  // ==================== Modal: Add / Edit ====================
  function populateCategorySelect() {
    const sel = document.getElementById('formCategory');
    sel.innerHTML = SEED.categories
      .filter((c) => c.id !== 'all' && c.id !== 'fav' && c.id !== 'user')
      .map((c) => `<option value="${c.id}">${escapeHtml(c.zh)}</option>`)
      .join('');
  }

  function openPhraseModal(phrase, preset) {
    populateCategorySelect();
    const isEdit = !!phrase;
    const isSeedOverride = isEdit && phrase.source === 'seed';

    document.getElementById('phraseModalTitle').textContent = isSeedOverride
      ? '改写我习惯的网聊拼法'
      : (isEdit ? '编辑词条' : '添加新表达');

    document.getElementById('formId').value = isEdit ? phrase.id : '';
    document.getElementById('formSource').value = isEdit ? phrase.source : 'user';
    document.getElementById('formZh').value = isEdit ? (phrase.zh || '') : ((preset && preset.zh) || '');
    document.getElementById('formChat').value = isEdit ? (phrase.chat || '') : ((preset && preset.chat) || '');
    document.getElementById('formHomo').value = isEdit ? (phrase.homophone || '') : '';
    document.getElementById('formCategory').value = isEdit ? (phrase.category || 'daily') : 'daily';
    document.getElementById('formRegister').value = isEdit ? (phrase.register || 'daily') : 'daily';
    document.getElementById('formAliases').value = isEdit ? (phrase.zhAliases || []).join(', ') : '';
    document.getElementById('formVariants').value = isEdit ? (phrase.chatVariants || []).join(', ') : '';
    document.getElementById('formLiteral').value = isEdit ? (phrase.literal || '') : '';
    document.getElementById('formNote').value = isEdit ? (phrase.note || '') : '';

    document.getElementById('phraseModal').hidden = false;
  }

  function closePhraseModal() {
    document.getElementById('phraseModal').hidden = true;
  }

  function splitCsv(text) {
    return String(text || '')
      .split(/[,，、;；]/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function handlePhraseSubmit(ev) {
    ev.preventDefault();
    const id = document.getElementById('formId').value.trim();
    const source = document.getElementById('formSource').value;
    const payload = {
      zh: document.getElementById('formZh').value.trim(),
      chat: document.getElementById('formChat').value.trim(),
      homophone: document.getElementById('formHomo').value.trim(),
      category: document.getElementById('formCategory').value,
      register: document.getElementById('formRegister').value,
      zhAliases: splitCsv(document.getElementById('formAliases').value),
      chatVariants: splitCsv(document.getElementById('formVariants').value),
      literal: document.getElementById('formLiteral').value.trim(),
      note: document.getElementById('formNote').value.trim()
    };

    if (!payload.zh || !payload.chat || !payload.homophone) {
      showToast('请填好中文意思、网聊体和中文谐音');
      return;
    }

    if (id && source === 'seed') {
      Store.setSeedOverride(state.store, id, payload);
      showToast('已保存你的习惯拼法');
    } else {
      if (id) payload.id = id;
      Store.upsertCustomPhrase(state.store, payload);
      showToast(id ? '已更新词条' : '已添加到我的词库');
    }

    closePhraseModal();
    if (state.activeTab === 'search') renderSearchTab();
    if (state.activeTab === 'custom') renderCustomTab();
  }

  // ==================== Event Binding ====================
  function bindEvents() {
    // Nav tabs
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Search input
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearSearchBtn');
    searchInput.addEventListener('input', () => {
      state.query = searchInput.value;
      clearBtn.hidden = !state.query;
      renderSearchTab();
    });
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.query = '';
      clearBtn.hidden = true;
      searchInput.focus();
      renderSearchTab();
    });

    // Category chips
    document.getElementById('categoryChips').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-cat]');
      if (!btn) return;
      state.category = btn.dataset.cat;
      renderSearchTab();
    });

    // Global delegated clicks (copy, card expand, edit, delete, jump)
    document.body.addEventListener('click', (ev) => {
      const favBtn = ev.target.closest('[data-fav]');
      if (favBtn) {
        ev.stopPropagation();
        const added = Store.toggleFavorite(state.store, favBtn.dataset.fav);
        showToast(added ? '已加入收藏' : '已取消收藏');
        if (state.activeTab === 'search') renderSearchTab();
        if (state.activeTab === 'custom') renderCustomTab();
        if (state.activeTab === 'quiz') renderQuizTab();
        return;
      }

      const dailyMarkBtn = ev.target.closest('[data-daily-mark]');
      if (dailyMarkBtn) {
        ev.stopPropagation();
        const pid = dailyMarkBtn.dataset.dailyId;
        const known = dailyMarkBtn.dataset.dailyMark === 'known';
        Store.markDailyChecked(state.store, Quiz.todayKey(), pid, known);
        state.quiz.dailyStatus[pid] = known ? 'known' : 'review';
        state.quiz.revealedDailyIds.add(pid);
        showToast(known ? '棒！已标记秒懂' : '已收入错题本，待会再刷');
        renderQuizTab();
        return;
      }

      const dailyCard = ev.target.closest('[data-daily-toggle]');
      if (dailyCard && !ev.target.closest('button')) {
        const pid = dailyCard.dataset.dailyToggle;
        if (state.quiz.revealedDailyIds.has(pid)) state.quiz.revealedDailyIds.delete(pid);
        else state.quiz.revealedDailyIds.add(pid);
        renderQuizTab();
        return;
      }

      const qOptBtn = ev.target.closest('[data-qopt]');
      if (qOptBtn && state.quiz.current && !state.quiz.selectedId) {
        const picked = qOptBtn.dataset.qopt;
        state.quiz.selectedId = picked;
        const ok = picked === state.quiz.current.correctId;
        Store.recordQuizResult(state.store, state.quiz.current.correctId, ok);
        renderQuizTab();
        return;
      }

      if (ev.target.closest('#quizNextBtn')) {
        ensureQuizQuestion(true);
        renderQuizTab();
        return;
      }

      const practiceBtn = ev.target.closest('[data-practice-id]');
      if (practiceBtn) {
        ensureQuizQuestion(true, practiceBtn.dataset.practiceId);
        renderQuizTab();
        document.getElementById('quizStage').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      const clearMistakeBtn = ev.target.closest('[data-clear-mistake]');
      if (clearMistakeBtn) {
        Store.removeMistake(state.store, clearMistakeBtn.dataset.clearMistake);
        showToast('已移出错题本');
        renderQuizTab();
        return;
      }

      const copyBtn = ev.target.closest('[data-copy]');
      if (copyBtn) {
        ev.stopPropagation();
        copyText(copyBtn.dataset.copy);
        return;
      }

      const jumpBtn = ev.target.closest('[data-jump-verb]');
      if (jumpBtn) {
        state.builder.verbId = jumpBtn.dataset.jumpVerb;
        switchTab('builder');
        return;
      }

      const editBtn = ev.target.closest('[data-edit]');
      if (editBtn) {
        ev.stopPropagation();
        const phrase = Store.getMergedPhrases(SEED.phrases, state.store).find((p) => p.id === editBtn.dataset.edit);
        if (phrase) openPhraseModal(phrase);
        return;
      }

      const resetOvBtn = ev.target.closest('[data-reset-override]');
      if (resetOvBtn) {
        ev.stopPropagation();
        Store.resetSeedOverride(state.store, resetOvBtn.dataset.resetOverride);
        showToast('已恢复默认拼法');
        renderSearchTab();
        renderCustomTab();
        return;
      }

      const delBtn = ev.target.closest('[data-delete]');
      if (delBtn) {
        ev.stopPropagation();
        if (confirm('确定删除这条自建词条吗？')) {
          Store.deleteCustomPhrase(state.store, delBtn.dataset.delete);
          showToast('已删除');
          renderSearchTab();
          renderCustomTab();
        }
        return;
      }

      const card = ev.target.closest('.phrase-card');
      if (card && !ev.target.closest('.card-details')) {
        const id = card.dataset.cardId;
        if (state.activeTab === 'custom') return;
        if (state.expandedIds.has(id)) state.expandedIds.delete(id);
        else state.expandedIds.add(id);
        renderSearchTab();
      }
    });

    // Quiz controls
    document.getElementById('refreshDailyBtn').addEventListener('click', () => {
      Store.refreshDailyBox(state.store, Quiz.todayKey());
      state.quiz.revealedDailyIds = new Set();
      state.quiz.dailyStatus = {};
      showToast('已为你换一批 5 词盲盒');
      renderQuizTab();
    });
    document.getElementById('quizDirChips').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-qdir]');
      if (!btn) return;
      state.quiz.direction = btn.dataset.qdir;
      ensureQuizQuestion(true);
      renderQuizTab();
    });
    document.getElementById('quizScopeChips').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-qscope]');
      if (!btn) return;
      state.quiz.scope = btn.dataset.qscope;
      ensureQuizQuestion(true);
      renderQuizTab();
    });
    document.getElementById('quizCatSelect').addEventListener('change', (ev) => {
      state.quiz.scope = ev.target.value || 'all';
      ensureQuizQuestion(true);
      renderQuizTab();
    });

    // Builder controls
    document.getElementById('verbChips').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-verb]');
      if (!btn) return;
      state.builder.verbId = btn.dataset.verb;
      renderBuilderTab();
    });
    document.getElementById('personChips').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-person]');
      if (!btn) return;
      state.builder.personCode = btn.dataset.person;
      renderBuilderTab();
    });
    document.getElementById('tenseChips').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-tense]');
      if (!btn) return;
      state.builder.tense = btn.dataset.tense;
      renderBuilderTab();
    });
    document.getElementById('objectChips').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-obj]');
      if (!btn) return;
      state.builder.objectId = btn.dataset.obj;
      renderBuilderTab();
    });
    document.getElementById('toggleAllVerbsBtn').addEventListener('click', () => {
      state.builder.showAllVerbs = !state.builder.showAllVerbs;
      renderBuilderTab();
    });
    document.getElementById('toggleAllPersonsBtn').addEventListener('click', () => {
      state.builder.showAllPersons = !state.builder.showAllPersons;
      renderBuilderTab();
    });
    document.querySelector('[data-tone="pos"]').addEventListener('click', () => {
      state.builder.negative = false;
      renderBuilderTab();
    });
    document.querySelector('[data-tone="neg"]').addEventListener('click', () => {
      state.builder.negative = true;
      renderBuilderTab();
    });
    document.getElementById('questionToggleBtn').addEventListener('click', () => {
      state.builder.question = !state.builder.question;
      renderBuilderTab();
    });
    document.getElementById('includePronounChk').addEventListener('change', (ev) => {
      state.builder.includePronoun = ev.target.checked;
      renderBuilderTab();
    });

    // Custom tab actions
    document.getElementById('openAddModalBtn').addEventListener('click', () => openPhraseModal(null));
    document.getElementById('closePhraseModalBtn').addEventListener('click', closePhraseModal);
    document.getElementById('cancelPhraseBtn').addEventListener('click', closePhraseModal);
    document.getElementById('phraseForm').addEventListener('submit', handlePhraseSubmit);

    document.getElementById('exportBackupBtn').addEventListener('click', () => {
      const json = Store.exportBackup(state.store);
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `uyghur-chat-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('已导出 JSON 备份文件');
    });

    const fileInput = document.getElementById('importFileInput');
    document.getElementById('importBackupBtn').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const replace = confirm('点「确定」合并到现有词库，点「取消」请先检查备份。\n要继续合并导入吗？');
          if (!replace) return;
          state.store = Store.importBackup(state.store, String(reader.result || ''), 'merge');
          showToast('备份已合并导入');
          renderCustomTab();
          renderSearchTab();
        } catch (err) {
          showToast('导入失败：JSON 文件格式不对');
        } finally {
          fileInput.value = '';
        }
      };
      reader.readAsText(file, 'utf-8');
    });

    // Help / settings modal
    const helpModal = document.getElementById('helpModal');
    const devChk = document.getElementById('devModeChk');
    document.getElementById('openHelpBtn').addEventListener('click', () => {
      devChk.checked = !!state.store.showDevFields;
      helpModal.hidden = false;
    });
    document.getElementById('closeHelpModalBtn').addEventListener('click', () => {
      helpModal.hidden = true;
    });
    helpModal.addEventListener('click', (ev) => {
      if (ev.target === helpModal) helpModal.hidden = true;
    });
    document.getElementById('phraseModal').addEventListener('click', (ev) => {
      if (ev.target === document.getElementById('phraseModal')) closePhraseModal();
    });

    devChk.addEventListener('change', () => {
      state.store.showDevFields = devChk.checked;
      Store.saveStore(state.store);
      renderSearchTab();
      renderBuilderTab();
      showToast(devChk.checked ? '已开启底层拼写显示' : '已隐藏底层拼写');
    });

    document.getElementById('resetAllBtn').addEventListener('click', () => {
      if (!confirm('确定清空所有自建词条和改写，恢复出厂词库吗？')) return;
      state.store = Store.defaultStore();
      Store.saveStore(state.store);
      state.quiz.current = null;
      state.quiz.selectedId = null;
      state.quiz.revealedDailyIds = new Set();
      state.quiz.dailyStatus = {};
      helpModal.hidden = true;
      renderSearchTab();
      renderBuilderTab();
      renderQuizTab();
      renderCustomTab();
      showToast('已恢复出厂词库');
    });
  }

  function registerSW() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  bindEvents();
  renderSearchTab();
  registerSW();
})();
