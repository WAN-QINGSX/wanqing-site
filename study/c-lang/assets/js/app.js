/* ============================================================
   C 语言 · 学习中心  —  应用逻辑
   苏小红 主编《C语言大学实用教程》（第 6 版）配套
   无框架、无构建、可离线打开（file:// 亦可运行）
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- 基础工具 ---------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const plain = (html) => String(html || '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/\\/g, '')
    .replace(/\$+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  // 数学环境里的 `<` 会被浏览器当作标签起始符，插入 DOM 前先转义
  const escapeMathLt = (html) => String(html).replace(/(\$\$[\s\S]*?\$\$|\$[^$\n]*?\$)/g, (m) => m.replace(/</g, '&lt;'));

  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

  const CHAPTERS = (window.CL && Array.isArray(window.CL.chapters)) ? window.CL.chapters.slice().sort((a, b) => a.num - b.num) : [];
  const byNum = new Map(CHAPTERS.map((c) => [Number(c.num), c]));
  const exById = new Map();
  CHAPTERS.forEach((c) => (c.exercises || []).forEach((x) => exById.set(String(x.id), Object.assign({ chapter: c.num }, x))));

  /* ---------------- 本地存储 ---------------- */
  const KEY = 'clang.progress.v1';
  const THEME_KEY = 'hgmath.theme.v1'; // 与站点其他页面共用主题设置
  const blank = () => ({ v: 1, chapters: {}, wrong: {}, last: null, started: Date.now() });

  function loadStore() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      const s = JSON.parse(raw);
      if (!s || typeof s !== 'object') return blank();
      s.chapters = s.chapters || {};
      s.wrong = s.wrong || {};
      return Object.assign(blank(), s);
    } catch (e) {
      return blank();
    }
  }
  let store = loadStore();
  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* 忽略容量/隐私模式错误 */ }
    }, 120);
  }
  function cstate(num, create) {
    const k = 'c' + num;
    if (!store.chapters[k] && create) {
      store.chapters[k] = { visited: false, solved: {}, ts: 0, tab: 'overview' };
    }
    return store.chapters[k] || { visited: false, solved: {}, ts: 0 };
  }

  /* ---------------- 进度计算 ---------------- */
  function chapterStats(c) {
    const s = cstate(c.num);
    const list = c.exercises || [];
    const total = list.length;
    let ok = 0;
    list.forEach((x) => { if (s.solved && s.solved[String(x.id)] === 'ok') ok += 1; });
    const visitW = 0.3, exW = 0.7;
    const pct = Math.round(((s.visited ? visitW : 0) + (total ? exW * ok / total : (s.visited ? exW : 0))) * 100);
    return { total, ok, pct: clamp(pct, 0, 100), visited: !!s.visited, answered: Object.keys(s.solved || {}).length };
  }
  function overallStats() {
    let visited = 0, ok = 0, total = 0, answered = 0;
    CHAPTERS.forEach((c) => {
      const st = chapterStats(c);
      if (st.visited) visited += 1;
      ok += st.ok; total += st.total; answered += st.answered;
    });
    const pct = Math.round((0.3 * (CHAPTERS.length ? visited / CHAPTERS.length : 0) + 0.7 * (total ? ok / total : 0)) * 100);
    return { pct: clamp(pct, 0, 100), visited, ok, total, answered, chapters: CHAPTERS.length };
  }

  /* ---------------- 主题 ---------------- */
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0d0f13' : '#f5f6f8');
    try { localStorage.setItem(THEME_KEY, t); } catch (e) { }
  }
  function initTheme() {
    let t = null;
    try { t = localStorage.getItem(THEME_KEY); } catch (e) { }
    if (!t) t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    applyTheme(t);
  }
  initTheme();

  /* ---------------- 数学渲染 ---------------- */
  const KATEX_OPTS = {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '\\[', right: '\\]', display: true },
      { left: '$', right: '$', display: false },
      { left: '\\(', right: '\\)', display: false }
    ],
    throwOnError: false,
    strict: false,
    ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option']
  };
  function typeset(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    try { window.renderMathInElement(el, KATEX_OPTS); } catch (e) { console.warn('公式渲染失败', e); }
  }

  /* ---------------- 路由 ---------------- */
  const VALID_TABS = ['overview', 'keypoints', 'formulas', 'exercises'];
  const TAB_NAMES = { overview: '知识结构', keypoints: '重难点', formulas: '语法', exercises: '习题' };

  // 小节锚点 id：教材 1.10 → sec-1-10，兼容旧链接
  function secId(no) {
    return 'sec-' + String(no == null ? '' : no).trim()
      .replace(/[.．]/g, '-')
      .replace(/[^0-9A-Za-z\u4e00-\u9fa5-]/g, '');
  }
  function normalizeSecParam(raw) {
    let s = String(raw || '');
    try { s = decodeURIComponent(s); } catch (e) { /* 保留原值 */ }
    s = s.trim();
    if (!s) return { id: null };
    if (/^\d+(?:[.．]\d+)*$/.test(s)) return { id: 'sec-' + s.replace(/[.．]/g, '-') };
    if (/^sec-[0-9A-Za-z\u4e00-\u9fa5-]+$/.test(s)) return { id: s };
    return { id: null, invalid: s };
  }

  function parseHash() {
    const raw = (location.hash || '#/').replace(/^#\/?/, '');
    const parts = raw.split('/').filter(Boolean).map((p) => {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    if (!parts.length) return { name: 'home' };

    if (parts[0] === 'ch') {
      if (!parts[1]) return { name: 'home', warn: '链接缺少章号，已返回首页。', clean: '#/' };
      const num = Number(parts[1]);
      if (!Number.isInteger(num) || !byNum.has(num)) {
        return { name: 'home', warn: '未找到第 ' + parts[1] + ' 章，已返回首页。', clean: '#/' };
      }
      let tab = parts[2] || 'overview';
      let warn = '';
      if (parts[2] && !VALID_TABS.includes(parts[2])) {
        warn = '未知的内容分区「' + parts[2] + '」，已切换到「知识结构」。';
        tab = 'overview';
      }
      let sec = null;
      if (parts[3]) {
        const n = normalizeSecParam(parts[3]);
        if (n.invalid) {
          warn = '小节地址「' + n.invalid + '」无法识别，已打开本章知识结构。';
        } else {
          sec = n.id;
          if (tab !== 'overview' && tab !== 'exercises') {
            tab = 'overview';
            warn = '小节定位只在「知识结构」中可用，已切换到该页。';
          }
        }
      }
      return { name: 'chapter', num, tab, sec, warn, clean: '#/ch/' + num + '/' + tab + (sec ? '/' + sec : '') };
    }
    if (parts[0] === 'progress') return { name: 'progress' };
    if (parts[0] === 'wrong') return { name: 'wrong' };
    if (parts[0] === 'formulas') return { name: 'formulas' };
    if (parts[0] === 'help') return { name: 'help' };
    return { name: 'home', warn: '未知页面地址「' + parts[0] + '」，已返回首页。', clean: '#/' };
  }
  function go(hash) { location.hash = hash; }

  /* ---------------- 图标与小组件 ---------------- */
  const ringInner = (pct, size, stroke) => {
    const s = stroke || 3;
    const r = size / 2 - s - 0.5;
    const c = 2 * Math.PI * r;
    const off = c * (1 - clamp(pct, 0, 100) / 100);
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="${s}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--accent)" stroke-width="${s}"
        stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"
        transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
  };

  function tabLink(num, tab, label, count, current) {
    return `<a class="tab ${current === tab ? 'active' : ''}" href="#/ch/${num}/${tab}">${label}${count != null ? `<span class="tcount">${count}</span>` : ''}</a>`;
  }

  /* ---------------- 侧边栏 ---------------- */
  const openGroups = new Set();
  const NAV_OPEN_KEY = 'clang.navOpen.v1';
  function loadOpenGroups() {
    try {
      const raw = localStorage.getItem(NAV_OPEN_KEY);
      if (raw) JSON.parse(raw).forEach((n) => { const v = Number(n); if (!Number.isNaN(v)) openGroups.add(v); });
    } catch (e) { /* 忽略 */ }
  }
  function persistOpenGroups() {
    try { localStorage.setItem(NAV_OPEN_KEY, JSON.stringify(Array.from(openGroups))); } catch (e) { /* 忽略 */ }
  }
  const CARET = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function renderSidebar(route) {
    const nav = $('#chapterNav');
    if (!nav) return;
    if (!CHAPTERS.length) {
      nav.innerHTML = '<p class="small muted" style="padding:8px">章节数据未载入，请检查 data/ 目录。</p>';
      return;
    }
    const active = route.name === 'chapter' ? route.num : -1;
    const activeSec = route.sec || null;
    nav.innerHTML = CHAPTERS.map((c) => {
      const st = chapterStats(c);
      const isOpen = active === c.num || openGroups.has(c.num);
      const secs = (c.sections || []).map((s) => {
        if (!s || !s.no) return '';
        const id = secId(s.no);
        const cur = active === c.num && activeSec === id;
        return `<a href="#/ch/${c.num}/overview/${id}" data-sec="${id}"${cur ? ' class="active" aria-current="true"' : ''}>
          <span class="ns-no">${esc(s.no)}</span><span class="ns-title">${esc(s.title)}</span>
        </a>`;
      }).join('');
      return `<div class="nav-group ${isOpen ? 'open' : ''}" data-ch="${c.num}">
        <div class="nav-row">
          <a class="nav-item ${active === c.num ? 'active' : ''} ${st.pct >= 100 ? 'done' : ''}" href="#/ch/${c.num}/overview"${active === c.num ? ' aria-current="page"' : ''}>
            <span class="nav-num">${String(c.num).padStart(2, '0')}</span>
            <span class="nav-label">${esc(c.title)}</span>
            <span class="nav-meta">${st.pct}%</span>
          </a>
          <button class="nav-toggle" type="button" data-toggle="${c.num}" aria-expanded="${isOpen ? 'true' : 'false'}"
            aria-controls="nav-sub-${c.num}" aria-label="${isOpen ? '收起' : '展开'}第 ${c.num} 章节次">${CARET}</button>
        </div>
        <div class="nav-sub" id="nav-sub-${c.num}">${secs || '<span class="ns-empty">本章暂无节次</span>'}</div>
      </div>`;
    }).join('');
    updateChrome();
  }

  function updateChrome() {
    const o = overallStats();
    const fill = $('#ppFill'); if (fill) fill.style.width = o.pct + '%';
    const txt = $('#ppText'); if (txt) txt.textContent = o.pct + '%';
    const wc = Object.keys(store.wrong || {}).length;
    const wel = $('#wrongCount');
    if (wel) { wel.textContent = wc; wel.dataset.zero = wc ? '0' : '1'; }
    $$('.nav-group').forEach((g) => {
      const c = byNum.get(Number(g.dataset.ch));
      if (!c) return;
      const st = chapterStats(c);
      const meta = $('.nav-meta', g); if (meta) meta.textContent = st.pct + '%';
      g.classList.toggle('done', st.pct >= 100);
    });
  }

  /* ---------------- 首页 ---------------- */
  function viewHome() {
    const o = overallStats();
    const last = store.last && byNum.get(Number(store.last.ch));
    const lastTab = last && store.last.tab && VALID_TABS.includes(store.last.tab) ? store.last.tab : 'overview';
    const secCount = CHAPTERS.reduce((a, c) => a + (c.sections || []).length, 0);
    const fCount = CHAPTERS.reduce((a, c) => a + (c.formulas || []).length, 0);
    const eCount = CHAPTERS.reduce((a, c) => a + (c.exercises || []).length, 0);
    const kCount = CHAPTERS.reduce((a, c) => a + (c.keypoints || []).length, 0);

    const resume = last ? `<div class="resume-card">
      <div class="rc-body">
        <strong>继续学习 · 第 ${last.num} 章 ${esc(last.title)}</strong>
        <span>上次停留在「${tabName(lastTab)}」，已掌握 ${chapterStats(last).ok}/${chapterStats(last).total} 题</span>
      </div>
      <a class="btn btn-primary btn-sm" href="#/ch/${last.num}/${lastTab}">继续</a>
    </div>` : '';

    return `<div class="hero">
      <div class="hero-kicker">苏小红 主编《C语言大学实用教程》第 6 版配套</div>
      <h1>把<em>C 语言</em><br>拆成看得懂的一章一节。</h1>
      <p class="hero-sub">每章先给一张知识结构图，再讲清重点与难点，把语法与代码片段集中成可检索的卡片，最后用习题和逐步解析检验。学习进度自动记录在本机，随时接着上次的地方继续。</p>
      <div class="hero-meta">
        <span class="chip chip-key">${CHAPTERS.length} 章完整体系</span>
        <span class="chip">知识结构图</span>
        <span class="chip">重难点精讲</span>
        <span class="chip">语法速查</span>
        <span class="chip">即时反馈习题</span>
      </div>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#/ch/1/overview">从第 1 章开始</a>
        <a class="btn" href="#/formulas">语法速查</a>
        <a class="btn btn-ghost" href="#/progress">查看学习进度</a>
      </div>
    </div>

    <div class="stats">
      <div class="stat"><div class="stat-num">${CHAPTERS.length}</div><div class="stat-label">章 · 完整教材体系</div></div>
      <div class="stat"><div class="stat-num">${secCount}</div><div class="stat-label">节 · 章节目录导航</div></div>
      <div class="stat"><div class="stat-num">${fCount}</div><div class="stat-label">条语法 · 可检索</div></div>
      <div class="stat"><div class="stat-num">${eCount}</div><div class="stat-label">道习题 · ${kCount} 处重难点</div></div>
    </div>

    ${resume}

    <div class="section-head">
      <h2>章节目录</h2>
      <span class="hint">按教材顺序排列 · 点击进入</span>
    </div>
    <div class="grid-chapters">
      ${CHAPTERS.map((c) => {
        const st = chapterStats(c);
        return `<a class="ch-card" href="#/ch/${c.num}/overview">
          <div class="ch-top">
            <div class="ch-no">${String(c.num).padStart(2, '0')}<small>章</small></div>
            <span title="完成度 ${st.pct}%">${ringInner(st.pct, 30, 2.4)}</span>
          </div>
          <div class="ch-title">${esc(c.title)}</div>
          <div class="ch-desc">${esc(c.brief || '')}</div>
          <div class="ch-foot">
            <span>${(c.sections || []).length} 节 · ${(c.formulas || []).length} 语法 · ${st.total} 题</span>
            <span>${st.pct}%</span>
          </div>
        </a>`;
      }).join('')}
    </div>

    <div class="section-head"><h2>怎么用这个站点</h2></div>
    <div class="card" style="padding:18px 20px">
      <ol style="margin:0;padding-left:1.2em;color:var(--text-2);font-size:14px">
        <li><b>先看结构</b>：进入一章后先读「知识结构」，知道这一章由哪几块组成、彼此怎么衔接。</li>
        <li><b>再攻重难点</b>：重点用蓝色标注、难点用橙色标注，每条都配例题与易错提醒。</li>
        <li><b>语法成卡</b>：每章语法与代码片段集中成卡片，可搜索、可一键复制；全站还有统一「语法速查」。</li>
        <li><b>做题检验</b>：选择 / 填空 / 判断三种题型，提交后立即判定，解析分步给出；做错的题自动进错题本。</li>
        <li><b>看进度</b>：侧边栏与顶栏实时显示完成度，进度页给出每章对比。</li>
      </ol>
    </div>
    <p class="small muted" style="margin-top:22px">说明：本站为课程学习辅助材料，章节结构对应教材第 1—11 章，讲解、语法卡片与习题为配套整理，不替代教材原文。</p>`;
  }
  function tabName(t) {
    return { overview: '知识结构', keypoints: '重难点', formulas: '语法速查', exercises: '习题' }[t] || '知识结构';
  }
  const SITE = 'C 语言 · 学习中心';
  function setDocumentTitle(route) {
    let t = SITE;
    if (route.name === 'chapter') {
      const c = byNum.get(route.num);
      if (c) t = `第 ${c.num} 章 ${c.title} · ${tabName(route.tab)} | ${SITE}`;
    } else if (route.name === 'progress') t = `学习进度 | ${SITE}`;
    else if (route.name === 'wrong') t = `错题本 | ${SITE}`;
    else if (route.name === 'formulas') t = `语法速查 | ${SITE}`;
    else if (route.name === 'help') t = `使用与扩展 | ${SITE}`;
    else t = `${SITE}｜苏小红主编《C语言大学实用教程》第 6 版配套`;
    if (document.title !== t) document.title = t;
  }

  /* ---------------- 章节页 ---------------- */
  function viewChapter(route) {
    const c = byNum.get(route.num);
    if (!c) return viewHome();
    const st = chapterStats(c);
    const tabs = `<nav class="tabs" aria-label="章节内容切换">
      ${tabLink(c.num, 'overview', '知识结构', null, route.tab)}
      ${tabLink(c.num, 'keypoints', '重难点', (c.keypoints || []).length, route.tab)}
      ${tabLink(c.num, 'formulas', '语法', (c.formulas || []).length, route.tab)}
      ${tabLink(c.num, 'exercises', '习题', (c.exercises || []).length, route.tab)}
    </nav>`;

    let body = '';
    if (route.tab === 'overview') body = viewOverview(c);
    else if (route.tab === 'keypoints') body = viewKeypoints(c);
    else if (route.tab === 'formulas') body = viewFormulas(c);
    else body = viewExercises(c);

    return `<div class="ch-hero">
      <div class="ch-hero-main">
        <div class="crumb"><a href="#/">首页</a><span>/</span><span>第 ${c.num} 章</span></div>
        <div class="ch-eyebrow"><span class="ch-bigno">Chapter ${String(c.num).padStart(2, '0')}</span></div>
        <h1 class="ch-name">${esc(c.title)}</h1>
        <p class="ch-intro">${c.intro || ''}</p>
        <div class="ch-meta">
          <span class="chip">${(c.sections || []).length} 节</span>
          <span class="chip">${(c.keypoints || []).length} 处重难点</span>
          <span class="chip">${(c.formulas || []).length} 条语法</span>
          <span class="chip">${st.total} 道习题</span>
          ${c.hours ? `<span class="chip">建议 ${c.hours} 学时</span>` : ''}
          ${st.pct >= 100 ? '<span class="chip chip-easy">已掌握</span>' : ''}
        </div>
      </div>
      <div class="ch-hero-ring" id="chRing" data-size="76" data-pct="${st.pct}" title="本章完成度 ${st.pct}%">
        ${ringInner(st.pct, 76, 4)}
        <div class="chr-txt">${st.pct}%</div>
      </div>
    </div>
    ${tabs}
    <div id="tabBody">${body}</div>`;
  }

  /* --- 知识结构 --- */
  function viewOverview(c) {
    const s = c.structure || {};
    const tree = `<div class="tree">
      <div class="tree-root">${esc(s.title || c.title)}</div>
      <div class="tree-branches">
        ${(s.branches || []).map((b) => `<div class="tree-branch">
          <div class="tree-node"><span class="dot"></span>${esc(b.title)}</div>
          ${(b.leaves || []).length ? `<div class="tree-leaves">${b.leaves.map((l) => `<span class="tree-leaf">${esc(l)}</span>`).join('')}</div>` : ''}
        </div>`).join('')}
      </div>
      ${s.note ? `<div class="tree-note">${s.note}</div>` : ''}
    </div>`;

    return `<section class="block">
      <div class="block-title">本章知识结构</div>
      <p class="muted small" style="margin-top:-4px">先建立整体框架，再进入细节。图中每一分支对应教材的一节或若干节。</p>
      <div class="tree-wrap">${tree}</div>
    </section>

    <section class="block">
      <div class="block-title">节次导航</div>
      <div class="sec-list">
        ${(c.sections || []).map((sec) => {
          const id = secId(sec.no);
          const hash = '#/ch/' + c.num + '/overview/' + id;
          return `<div class="sec-row" id="${id}">
            <div class="sec-no">${esc(sec.no)}</div>
            <div class="sec-main">
              <div class="sec-title">${esc(sec.title)}<button class="sec-anchor" type="button" data-act="copy-link"
                data-hash="${hash}" title="复制本节链接" aria-label="复制 ${esc(sec.no)} 的链接">#</button></div>
              <div class="sec-brief">${sec.brief || ''}</div>
            </div>
            <div class="sec-links">
              <a class="btn btn-sm btn-ghost" href="#/ch/${c.num}/keypoints">讲解</a>
              <a class="btn btn-sm btn-ghost" href="#/ch/${c.num}/exercises">练习</a>
            </div>
          </div>`;
        }).join('')}
      </div>
    </section>

    <section class="block">
      <div class="block-title">学习建议</div>
      <div class="card" style="padding:16px 18px;font-size:14px;color:var(--text-2)">
        <p>${c.advice || '先对照结构图梳理概念，再逐节阅读重难点，最后用习题检验。遇到卡壳的题先看解析的第一步，再自己往下推。'}</p>
        <div class="hero-actions" style="margin-top:10px">
          <a class="btn btn-primary btn-sm" href="#/ch/${c.num}/keypoints">进入重难点</a>
          <a class="btn btn-sm" href="#/ch/${c.num}/exercises">直接做题</a>
        </div>
      </div>
    </section>`;
  }

  /* --- 重难点 --- */
  function viewKeypoints(c) {
    const list = c.keypoints || [];
    if (!list.length) return emptyBlock('本章暂未录入重难点');
    return `<section class="block">
      <div class="block-title">重点与难点精讲</div>
      <p class="muted small" style="margin-top:-4px">蓝色为<b>重点</b>（必须掌握、常考），橙色为<b>难点</b>（理解门槛高、易出错）。</p>
      ${list.map((k, i) => {
        const hard = k.level === '难点';
        return `<article class="kp-card ${hard ? 'hard' : ''}">
          <div class="kp-head">
            <span class="kp-idx">${i + 1}</span>
            <h3>${esc(k.title)}</h3>
            <span class="chip ${hard ? 'chip-hard' : 'chip-key'}">${hard ? '难点' : '重点'}</span>
          </div>
          <div class="kp-body">${k.body || ''}</div>
          ${k.example ? `<div class="kp-ex"><span class="kp-ex-label">例</span>${k.example}</div>` : ''}
          ${k.pitfall ? `<div class="pitfall"><b>易错</b><span>${k.pitfall}</span></div>` : ''}
        </article>`;
      }).join('')}
      <div class="card" style="padding:15px 18px;margin-top:16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <span style="flex:1;min-width:180px;font-size:13.5px;color:var(--text-2)">看完讲解，趁热做几道题检验一下理解。</span>
        <a class="btn btn-primary btn-sm" href="#/ch/${c.num}/exercises">去做本章习题</a>
      </div>
    </section>`;
  }

  /* --- 语法速查卡 --- */
  function formulaCard(f, chNum) {
    const raw = f.code != null ? f.code : (f.tex || '');
    const body = f.code != null
      ? `<pre class="code-block f-code">${esc(f.code)}</pre>`
      : `<div class="f-tex">$$${f.tex}$$</div>`;
    return `<article class="f-card" data-tex="${esc(raw)}">
      <div class="f-head">
        <span class="f-name">${esc(f.name)}</span>
        <button class="f-copy" data-act="copy-tex" data-tex="${esc(raw)}" title="复制代码">复制</button>
      </div>
      ${body}
      ${f.note ? `<div class="f-note">${f.note}</div>` : ''}
      ${(f.tags || []).length ? `<div class="f-tags">${f.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>` : ''}
      ${chNum ? `<div class="f-ch">第 ${chNum} 章</div>` : ''}
    </article>`;
  }
  function viewFormulas(c) {
    const list = c.formulas || [];
    if (!list.length) return emptyBlock('本章暂未录入语法卡片');
    return `<section class="block">
      <div class="block-title">语法与代码速查</div>
      <div class="formula-tools">
        <input class="formula-search" type="search" placeholder="在本章语法中筛选，如：for、指针、scanf、struct" data-role="formula-filter" aria-label="筛选本章语法">
        <span class="small muted" id="formulaCount">共 ${list.length} 条</span>
        <button class="btn btn-sm btn-ghost" data-act="print">打印本章</button>
      </div>
      <div class="formula-grid" id="formulaGrid">
        ${list.map((f) => formulaCard(f, 0)).join('')}
      </div>
    </section>`;
  }

  /* --- 习题 --- */
  function exerciseCard(ex, c) {
    const s = cstate(c.num);
    const prev = s.solved && s.solved[String(ex.id)];
    const type = ex.type === 'fill' ? 'fill' : (ex.type === 'judge' ? 'judge' : 'choice');
    const label = { choice: '选择题', fill: '填空题', judge: '判断题' }[type];
    const opts = type === 'judge' ? ['正确', '错误'] : (ex.options || []);
    const ansIdx = type === 'judge' ? (ex.answer === true ? 0 : 1) : Number(ex.answer);

    const inputHtml = type === 'fill' ? `<div class="answer-row">
        <input class="fill-input" type="text" placeholder="在此填写答案" aria-label="第 ${ex.id} 题答案" data-role="fill" autocomplete="off" spellcheck="false">
        <button class="btn btn-primary btn-sm" data-act="submit">提交</button>
        <span class="answer-hint">${ex.hint ? esc(ex.hint) : '可输入数值、分数或表达式，如 1/2、0.5、-3'}</span>
      </div>` : `<div class="opts">
        ${opts.map((o, i) => `<button class="opt" data-act="opt" data-opt="${i}" type="button">
          <span class="opt-key">${type === 'judge' ? (i === 0 ? '√' : '×') : String.fromCharCode(65 + i)}</span>
          <span class="opt-text">${o}</span>
        </button>`).join('')}
      </div>
      <div class="answer-row" style="margin-top:11px">
        <button class="btn btn-primary btn-sm" data-act="submit" disabled>提交答案</button>
      </div>`;

    return `<article class="ex-card ${prev === 'ok' ? 'correct' : (prev === 'no' ? 'wrong' : '')}" data-exid="${esc(ex.id)}" data-ch="${c.num}" data-type="${type}" data-ans="${ansIdx}" data-prev="${prev || ''}">
      <div class="ex-head">
        <span class="ex-no">${esc(ex.id)}</span>
        <span class="chip chip-ex">${label}</span>
        ${ex.tag ? `<span class="chip">${esc(ex.tag)}</span>` : ''}
        <span class="ex-state ${prev === 'ok' ? 'ok' : (prev === 'no' ? 'no' : '')}">${prev === 'ok' ? '✓ 已掌握' : (prev === 'no' ? '✗ 待订正' : '')}</span>
      </div>
      <div class="ex-stem">${ex.stem}</div>
      ${inputHtml}
      <div class="ex-actions">
        <button class="btn btn-sm btn-ghost" data-act="reveal">${prev ? '重看解析' : '不会，看解析'}</button>
        <button class="btn btn-sm btn-ghost" data-act="redo" ${prev ? '' : 'hidden'}>重做</button>
      </div>
      <div class="ex-feedback" hidden></div>
      <div class="solution" hidden><span class="sol-label">解析</span>${ex.solution || ''}</div>
    </article>`;
  }

  function viewExercises(c) {
    const list = c.exercises || [];
    if (!list.length) return emptyBlock('本章暂未录入习题');
    const s = cstate(c.num);
    let ok = 0; list.forEach((x) => { if (s.solved[String(x.id)] === 'ok') ok += 1; });
    return `<section class="block">
      <div class="block-title">本章习题</div>
      <div class="ex-toolbar">
        <div class="seg" id="exFilter">
          <button data-f="all" class="on">全部</button>
          <button data-f="todo">未做</button>
          <button data-f="no">做错</button>
          <button data-f="ok">已掌握</button>
        </div>
        <span class="spacer"></span>
        <span class="small muted" id="exStat">已答 ${Object.keys(s.solved).length}/${list.length} · 掌握 ${ok}</span>
        <button class="btn btn-sm btn-ghost" data-act="reset-ch" data-ch="${c.num}">重置本章</button>
      </div>
      <div id="exList">${list.map((x) => exerciseCard(x, c)).join('')}</div>
      <div class="empty" id="exEmpty" hidden><strong>这个筛选下没有题目</strong>换一个筛选条件试试。</div>
    </section>`;
  }

  function emptyBlock(msg) {
    return `<div class="empty"><strong>内容建设中</strong>${esc(msg)}</div>`;
  }

  /* ---------------- 进度页 ---------------- */
  function viewProgress() {
    const o = overallStats();
    const answeredRate = o.answered ? Math.round(o.ok / o.answered * 100) : 0;
    return `<div class="crumb"><a href="#/">首页</a><span>/</span><span>学习进度</span></div>
    <h1 style="font-size:26px;margin-bottom:6px">学习进度</h1>
    <p class="muted small">进度保存在当前浏览器（localStorage）。完成度 = 30% 章节浏览 + 70% 习题掌握。</p>

    <div class="card progress-hero" style="margin-top:16px">
      <div class="big-ring">
        <div id="bigRing">${ringInner(o.pct, 118, 8)}</div>
        <div class="ring-txt">${o.pct}%<small>总完成度</small></div>
      </div>
      <div class="progress-lines">
        <div class="pline"><span class="pl-name">章节浏览</span><span class="pl-bar"><i style="width:${Math.round(o.visited / o.chapters * 100)}%"></i></span><span class="pl-val">${o.visited}/${o.chapters}</span></div>
        <div class="pline"><span class="pl-name">习题掌握</span><span class="pl-bar"><i style="width:${o.total ? Math.round(o.ok / o.total * 100) : 0}%;background:var(--teal)"></i></span><span class="pl-val">${o.ok}/${o.total}</span></div>
        <div class="pline"><span class="pl-name">答题正确率</span><span class="pl-bar"><i style="width:${answeredRate}%;background:var(--amber)"></i></span><span class="pl-val">${answeredRate}%</span></div>
        <div class="pline"><span class="pl-name">错题本</span><span class="pl-bar"><i style="width:${o.total ? Math.round(Object.keys(store.wrong).length / o.total * 100) : 0}%;background:var(--rose)"></i></span><span class="pl-val">${Object.keys(store.wrong).length} 题</span></div>
      </div>
    </div>

    <div class="section-head"><h2>各章完成情况</h2><span class="hint">点击可跳到该章</span></div>
    <div class="ch-prog-list">
      ${CHAPTERS.map((c) => {
        const st = chapterStats(c);
        return `<a class="ch-prog" href="#/ch/${c.num}/overview">
          <span class="cp-no">${String(c.num).padStart(2, '0')}</span>
          <span class="cp-main">
            <span class="cp-title">${esc(c.title)}</span>
            <span class="cp-sub">${(c.sections || []).length} 节 · 已掌握 ${st.ok}/${st.total} 题${st.visited ? '' : ' · 尚未开始'}</span>
          </span>
          <span class="cp-bar"><i style="width:${st.pct}%"></i></span>
          <span class="cp-pct">${st.pct}%</span>
        </a>`;
      }).join('')}
    </div>

    <div class="section-head"><h2>数据管理</h2></div>
    <div class="card" style="padding:16px 18px;display:flex;gap:12px;flex-wrap:wrap;align-items:center">
      <span class="small muted" style="flex:1;min-width:200px">进度只存于本机浏览器，清除浏览器数据会一并清除。换设备学习时进度不互通。</span>
      <button class="btn btn-sm" data-act="export-progress">导出进度</button>
      <button class="btn btn-sm" data-act="reset-all" style="color:var(--rose);border-color:color-mix(in srgb, var(--rose) 35%, transparent)">清空全部进度</button>
    </div>`;
  }

  /* ---------------- 错题本 ---------------- */
  function viewWrong() {
    const ids = Object.keys(store.wrong || {});
    if (!ids.length) {
      return `<div class="crumb"><a href="#/">首页</a><span>/</span><span>错题本</span></div>
      <h1 style="font-size:26px;margin-bottom:6px">错题本</h1>
      <div class="empty" style="margin-top:20px"><strong>还没有错题</strong>做错的习题会自动收进这里；答对后自动移出。<a href="#/ch/1/exercises">从第 1 章开始练习 →</a></div>`;
    }
    const rows = ids.map((id) => {
      const ex = exById.get(id);
      if (!ex) return '';
      const c = byNum.get(Number(ex.chapter));
      const w = store.wrong[id] || {};
      return `<div class="wrong-row">
        <div class="wr-head">
          <span class="ex-no">${esc(ex.id)}</span>
          <a class="chip" href="#/ch/${c.num}/exercises">第 ${c.num} 章 · ${esc(c.title)}</a>
          <span class="small muted" style="margin-left:auto">错 ${w.times || 1} 次</span>
        </div>
        <div class="ex-stem">${ex.stem}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
          <a class="btn btn-sm" href="#/ch/${c.num}/exercises">回去重做</a>
          <button class="btn btn-sm btn-ghost" data-act="remove-wrong" data-exid="${esc(ex.id)}">移出错题本</button>
        </div>
      </div>`;
    }).join('');
    return `<div class="crumb"><a href="#/">首页</a><span>/</span><span>错题本</span></div>
    <h1 style="font-size:26px;margin-bottom:6px">错题本</h1>
    <p class="muted small">共 ${ids.length} 题待订正。答对后会自动移出；也可手动移除。</p>
    <div class="wrong-list">${rows}</div>`;
  }

  /* ---------------- 全站公式速查 ---------------- */
  let formulaFilter = { ch: 'all', q: '' };
  function viewAllFormulas() {
    return `<div class="crumb"><a href="#/">首页</a><span>/</span><span>语法速查</span></div>
    <h1 style="font-size:26px;margin-bottom:6px">语法速查</h1>
    <p class="muted small">全站 ${CHAPTERS.reduce((a, c) => a + (c.formulas || []).length, 0)} 条语法与代码片段，按章筛选或输入关键词（支持函数名、关键字、代码）。</p>
    <div class="formula-tools" style="margin-top:16px">
      <select class="formula-search" id="fChSel" style="flex:0 0 150px" aria-label="选择章节">
        <option value="all">全部章节</option>
        ${CHAPTERS.map((c) => `<option value="${c.num}">第 ${c.num} 章 ${esc(c.title)}</option>`).join('')}
      </select>
      <input class="formula-search" type="search" id="fGlobalQ" placeholder="如：for、指针、scanf、struct、malloc" aria-label="搜索语法">
      <span class="small muted" id="fGlobalCount"></span>
    </div>
    <div class="formula-grid" id="fGlobalGrid"></div>`;
  }
  function renderAllFormulas() {
    const grid = $('#fGlobalGrid');
    if (!grid) return;
    const q = (formulaFilter.q || '').trim().toLowerCase();
    const rows = [];
    CHAPTERS.forEach((c) => {
      if (formulaFilter.ch !== 'all' && String(c.num) !== String(formulaFilter.ch)) return;
      (c.formulas || []).forEach((f) => {
        const hay = (f.name + ' ' + (f.note || '') + ' ' + (f.code != null ? f.code : (f.tex || '')) + ' ' + (f.tags || []).join(' ')).toLowerCase();
        if (q && !q.split(/\s+/).every((t) => hay.includes(t))) return;
        rows.push(formulaCard(f, c.num));
      });
    });
    grid.innerHTML = escapeMathLt(rows.length ? rows.join('') : `<div class="empty" style="grid-column:1/-1"><strong>没有匹配的语法</strong>试试更短的关键词，或切换章节。</div>`);
    const cnt = $('#fGlobalCount'); if (cnt) cnt.textContent = rows.length + ' 条';
    typeset(grid);
  }

  /* ---------------- 帮助 ---------------- */
  function viewHelp() {
    return `<div class="crumb"><a href="#/">首页</a><span>/</span><span>使用与扩展</span></div>
    <h1 style="font-size:26px;margin-bottom:8px">使用与扩展</h1>
    <div class="prose">
      <h2>一、这个站点包含什么</h2>
      <p>按教材（苏小红 主编《C语言大学实用教程》第 6 版）第 1—11 章的体系组织，每章包含四块内容：</p>
      <ul>
        <li><b>知识结构</b>：一张树状结构图，把本章的概念与方法串成骨架；下方是按节次的导航与学习建议。</li>
        <li><b>重难点</b>：蓝色「重点」与橙色「难点」，每条含正文讲解、代码示例与易错提醒。</li>
        <li><b>语法</b>：本章语法与代码片段卡片，支持章内筛选与一键复制；全站「语法速查」可跨章检索。</li>
        <li><b>习题</b>：选择 / 填空 / 判断，提交即判分，解析分步展开，错题自动进入错题本。</li>
      </ul>

      <h2>二、快捷键与交互</h2>
      <ul>
        <li><kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>K</kbd>：随时打开全站搜索（语法 / 知识点 / 习题）。</li>
        <li><kbd>Esc</kbd>：关闭搜索面板。</li>
        <li>顶栏右侧按钮切换深色 / 浅色主题；侧边栏显示每章完成度。</li>
        <li>手机端左上角按钮打开章节目录；切换章节后自动收起。</li>
      </ul>

      <h2>三、如何新增一章</h2>
      <p>所有内容与页面解耦：<b>新增章节只需增加一个数据文件并在 index.html 中引入一行脚本</b>，无需改动任何逻辑代码。</p>
      <pre class="code-block">// data/ch12.js
(window.CL = window.CL || { chapters: [] }).chapters.push({
  num: 12,
  title: '新章标题',
  brief: '一句话概述，显示在首页卡片上',
  intro: '章首导语',
  hours: 12,
  sections: [ { no: '12.1', title: '第一节', brief: '本节要点' } ],
  structure: { title: '本章标题', branches: [ { title: '分支', leaves: ['叶节点'] } ], note: '补充说明' },
  keypoints: [ { title: '重点标题', level: '重点', body: '讲解（支持 HTML 与 &lt;pre class="code-block"&gt;代码）',
                 example: '示例', pitfall: '易错提醒' } ],
  formulas: [ { name: '语法名', code: 'for (i = 0; i &lt; n; i++) { ... }', note: '说明', tags: ['循环'] } ],
  exercises: [ { id: '12-1', type: 'choice', stem: '题干', options: ['A','B','C','D'],
                 answer: 1, solution: '详细解析' } ]
});</pre>
      <p>然后在 <code>index.html</code> 里加一行：</p>
      <pre class="code-block">&lt;script src="data/ch12.js"&gt;&lt;/script&gt;</pre>
      <div class="callout">章节编号、导航、搜索索引、进度统计都是根据数据自动生成的，新增章会自动出现在侧边栏与首页。</div>

      <h2>四、数据字段速查</h2>
      <ul>
        <li><code>num</code> 章号（数字，决定排序）｜<code>title</code> 章名｜<code>brief</code> 首页一句话｜<code>intro</code> 章首导语｜<code>advice</code> 学习建议</li>
        <li><code>sections[]</code>：<code>no</code> 节号、<code>title</code> 节名、<code>brief</code> 要点</li>
        <li><code>structure</code>：<code>title</code> 根节点、<code>branches[{title, leaves[]}]</code>、<code>note</code></li>
        <li><code>keypoints[]</code>：<code>title</code>、<code>level</code>（重点/难点）、<code>body</code>、<code>example</code>、<code>pitfall</code></li>
        <li><code>formulas[]</code>：<code>name</code>、<code>code</code>（代码片段，按原样显示并可复制）、<code>note</code>、<code>tags[]</code>；也可用 <code>tex</code> 字段写数学表达式</li>
        <li><code>exercises[]</code>：<code>id</code>（唯一，如 12-1）、<code>type</code>（choice/fill/judge）、<code>stem</code>、<code>options[]</code>、<code>answer</code>、<code>solution</code>、<code>hint</code>、<code>tag</code></li>
        <li>选择题 <code>answer</code> 为选项下标（从 0 开始）；判断题 <code>answer</code> 为 <code>true</code> / <code>false</code>；填空题 <code>answer</code> 可为字符串或备选答案数组。</li>
        <li>代码里的 <code>&lt;</code> 与 <code>&gt;</code> 请写成 <code>&amp;lt;</code> 与 <code>&amp;gt;</code>，否则会被浏览器当作标签。</li>
      </ul>

      <h2>五、离线与部署</h2>
      <p>站点没有任何构建步骤与外部依赖：KaTeX 已随包放在 <code>assets/katex/</code>，直接双击 <code>index.html</code> 即可离线使用；把整个目录上传到任意静态服务器（或对象存储）也能直接访问。</p>
      <p class="small muted">进度使用浏览器 localStorage 保存，键名 <code>clang.progress.v1</code>；清除站点数据会重置进度，可在「学习进度」页导出备份。</p>
    </div>`;
  }

  /* ---------------- 主渲染 ---------------- */
  function render() {
    const route = parseHash();
    clearNotice();
    teardownScrollSpy();
    renderSidebar(route);
    const main = $('#main');
    if (main) main.style.paddingBottom = '';
    let html = '';
    if (route.name === 'chapter') {
      const c = byNum.get(route.num);
      if (c) {
        const s = cstate(route.num, true);
        const first = !s.visited;
        s.visited = true;
        s.ts = Date.now();
        s.tab = route.tab;
        store.last = { ch: route.num, tab: route.tab, ts: Date.now() };
        if (first) { save(); }
        else { save(); }
      }
      html = viewChapter(route);
    } else if (route.name === 'progress') {
      html = viewProgress();
    } else if (route.name === 'wrong') {
      html = viewWrong();
    } else if (route.name === 'formulas') {
      html = viewAllFormulas();
    } else if (route.name === 'help') {
      html = viewHelp();
    } else {
      html = viewHome();
    }
    main.innerHTML = escapeMathLt(html);
    typeset(main);
    if (route.name === 'formulas') {
      formulaFilter = { ch: 'all', q: '' };
      renderAllFormulas();
    }
    updateChrome();
    updateActiveNav(route);
    setDocumentTitle(route);

    if (route.warn) {
      showNotice(route.warn);
      if (route.clean && location.hash !== route.clean) {
        try { history.replaceState(null, '', route.clean); } catch (e) { /* 忽略 */ }
      }
    }
    focusRoute(route);
    if (route.name === 'chapter' && route.tab === 'overview') setupScrollSpy();
    closeDrawer();
  }

  /* ---- 锚点定位与反馈 ---- */
  function headerOffset() {
    const tb = $('.topbar');
    const tabs = $('.tabs');
    return (tb ? tb.getBoundingClientRect().height : 60) + (tabs ? tabs.getBoundingClientRect().height : 0) + 16;
  }
  function desiredTop() { return headerOffset() + 16; }
  function scrollToTarget(el, smooth) {
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.pageYOffset - desiredTop();
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(0, y), behavior: smooth && !reduce ? 'smooth' : 'auto' });
  }
  // 目标无法到达目标线时（靠近页尾），按需临时补足滚动空间
  function alignTarget(el) {
    if (!el) return;
    scrollToTarget(el);
    for (let pass = 0; pass < 3; pass++) {
      const gap = el.getBoundingClientRect().top - desiredTop();
      if (gap <= 2) return;
      const main = $('#main');
      if (!main) return;
      const cur = parseFloat(getComputedStyle(main).paddingBottom) || 0;
      main.style.paddingBottom = (cur + gap + 24) + 'px';
      scrollToTarget(el);
    }
  }
  function highlightTarget(el) {
    el.classList.remove('is-target');
    void el.offsetWidth;
    el.classList.add('is-target');
    setTimeout(() => el.classList.remove('is-target'), 2200);
  }
  let spyHandler = null;
  let spyTick = false;
  function teardownScrollSpy() {
    if (spyHandler) { window.removeEventListener('scroll', spyHandler); spyHandler = null; }
  }
  function setupScrollSpy() {
    teardownScrollSpy();
    const rows = $$('.sec-row');
    if (!rows.length) return;
    spyHandler = function () {
      if (spyTick) return;
      spyTick = true;
      requestAnimationFrame(() => {
        spyTick = false;
        const line = headerOffset() + 40;
        let current = null;
        for (const r of rows) {
          if (r.getBoundingClientRect().top <= line) current = r; else break;
        }
        if (!current) {
          if (!location.hash.split('/')[3]) {
            $$('.nav-sub a.active').forEach((a) => { a.classList.remove('active'); a.removeAttribute('aria-current'); });
          }
          return;
        }
        const id = current.id;
        $$('.nav-sub a').forEach((a) => {
          const on = a.dataset.sec === id;
          a.classList.toggle('active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    };
    window.addEventListener('scroll', spyHandler, { passive: true });
    spyHandler();
  }
  function focusRoute(route) {
    if (route.name !== 'chapter') { window.scrollTo({ top: 0, behavior: 'auto' }); return; }
    if (!route.sec) { window.scrollTo({ top: 0, behavior: 'auto' }); return; }

    if (route.tab === 'exercises') {
      const card = document.querySelector('.ex-card[data-exid="' + route.sec.replace(/["\\]/g, '') + '"]');
      if (card) { card.classList.add('focus'); alignTarget(card); return; }
      showNotice('未找到题号「' + route.sec + '」，已显示本章习题列表。');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const el = document.getElementById(route.sec);
    if (!el) {
      const label = route.sec.replace(/^sec-/, '').replace(/-/g, '.');
      showNotice('未找到小节 ' + label + '，链接可能已过期；已回到本章开头。');
      try { history.replaceState(null, '', '#/ch/' + route.num + '/' + route.tab); } catch (e) { /* 忽略 */ }
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    highlightTarget(el);
    alignTarget(el);
    requestAnimationFrame(() => alignTarget(el));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => alignTarget(el)).catch(() => { });
    }
    setTimeout(() => alignTarget(el), 120);
  }
  let noticeTimer = null;
  function showNotice(msg) {
    const box = $('#routeNotice');
    const txt = $('#routeNoticeText');
    if (!box || !txt) { toast(msg); return; }
    txt.textContent = msg;
    box.hidden = false;
    box.classList.remove('in');
    void box.offsetWidth;
    box.classList.add('in');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(hideNotice, 7000);
  }
  function hideNotice() {
    const box = $('#routeNotice');
    if (!box) return;
    box.classList.remove('in');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { box.hidden = true; }, 200);
  }
  function clearNotice() {
    const box = $('#routeNotice');
    if (!box) return;
    clearTimeout(noticeTimer);
    box.classList.remove('in');
    box.hidden = true;
  }

  function updateActiveNav(route) {
    $$('.nav-group').forEach((g) => {
      const num = Number(g.dataset.ch);
      const on = route.name === 'chapter' && num === route.num;
      const open = on || openGroups.has(num);
      g.classList.toggle('open', open);
      const item = $('.nav-item', g);
      if (item) {
        item.classList.toggle('active', on);
        if (on) item.setAttribute('aria-current', 'page'); else item.removeAttribute('aria-current');
      }
      const btn = $('.nav-toggle', g);
      if (btn) {
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.setAttribute('aria-label', (open ? '收起' : '展开') + '第 ' + num + ' 章节次');
      }
      $$('.nav-sub a', g).forEach((a) => {
        const cur = on && route.sec && a.dataset.sec === route.sec;
        a.classList.toggle('active', !!cur);
        if (cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
    $$('.sidebar-foot a').forEach((a) => {
      const nav = a.dataset.nav;
      a.style.color = (nav === route.name) ? 'var(--accent)' : '';
    });
  }

  /* ---------------- 交互：主区域点击 ---------------- */
  function findCard(el) { return el.closest('.ex-card'); }

  function markAnswer(card, ex, correct, chosenText) {
    const c = byNum.get(Number(card.dataset.ch));
    const s = cstate(c.num, true);
    const id = String(ex.id);

    // 选项 / 输入框的视觉状态
    if (ex.type === 'fill') {
      const input = $('[data-role="fill"]', card);
      if (input) { input.classList.add(correct ? 'correct' : 'wrong'); input.disabled = true; }
    } else {
      const ansIdx = Number(card.dataset.ans);
      $$('.opt', card).forEach((b) => {
        const i = Number(b.dataset.opt);
        b.disabled = true;
        if (i === ansIdx) b.classList.add('correct');
        if (!correct && i === Number(card.dataset.sel)) b.classList.add('wrong');
      });
    }

    // 反馈
    const fb = $('.ex-feedback', card);
    if (fb) {
      fb.hidden = false;
      fb.className = 'ex-feedback ' + (correct ? 'ok' : 'no');
      const right = answerText(ex);
      fb.innerHTML = escapeMathLt(correct
        ? `<strong>✓ 答对了</strong><p>已记入本章进度${s.solved[id] === 'no' ? '，并从错题本移出' : ''}。</p>`
        : `<strong>✗ 答案不正确</strong><p>正确答案：<b>${right}</b>。${chosenText ? '你选择的是：' + esc(chosenText) + '。' : ''}下面逐步看一遍解析，再点「重做」自测。</p>`);
      typeset(fb);
    }
    // 解析展开
    const sol = $('.solution', card);
    if (sol) { sol.hidden = false; typeset(sol); }

    // 状态
    s.solved[id] = correct ? 'ok' : 'no';
    if (correct) {
      delete store.wrong[id];
      card.classList.add('correct'); card.classList.remove('wrong');
    } else {
      card.classList.add('wrong'); card.classList.remove('correct');
      const prev = store.wrong[id] || { ch: c.num, times: 0 };
      store.wrong[id] = { ch: c.num, times: (prev.times || 0) + 1, ts: Date.now() };
    }
    const st = $('.ex-state', card);
    if (st) { st.className = 'ex-state ' + (correct ? 'ok' : 'no'); st.textContent = correct ? '✓ 已掌握' : '✗ 待订正'; }
    const redo = $('[data-act="redo"]', card); if (redo) redo.hidden = false;
    const submit = $('[data-act="submit"]', card);
    if (submit) {
      if (ex.type === 'fill') { submit.disabled = true; submit.textContent = '已提交'; }
      else { submit.hidden = true; }
    }

    save();
    updateChrome();
    updateExStat(c.num);
    updateChapterRing(c.num);
    if (correct) toast('已掌握 +1');
  }

  function answerText(ex) {
    if (ex.type === 'judge') return ex.answer === true ? '正确' : '错误';
    if (ex.type === 'fill') {
      const a = Array.isArray(ex.answer) ? ex.answer : [ex.answer];
      return a.map((x) => `<span class="mono">${esc(x)}</span>`).join(' 或 ');
    }
    const opts = ex.options || [];
    const i = Number(ex.answer);
    return `${String.fromCharCode(65 + i)}. ${opts[i] != null ? opts[i] : ''}`;
  }

  function updateExStat(chNum) {
    const el = $('#exStat'); if (!el) return;
    const c = byNum.get(chNum); if (!c) return;
    const s = cstate(chNum);
    const total = (c.exercises || []).length;
    let ok = 0; (c.exercises || []).forEach((x) => { if (s.solved[String(x.id)] === 'ok') ok += 1; });
    el.textContent = `已答 ${Object.keys(s.solved || {}).length}/${total} · 掌握 ${ok}`;
  }
  function updateChapterRing(chNum) {
    const r = $('#chRing'); if (!r) return;
    const c = byNum.get(chNum); if (!c) return;
    const st = chapterStats(c);
    r.dataset.pct = st.pct;
    r.innerHTML = ringInner(st.pct, Number(r.dataset.size || 76), 4) + `<div class="chr-txt">${st.pct}%</div>`;
  }

  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;

    // 侧边栏：展开/收起章节目录（不跳转）
    const navToggle = t.closest('.nav-toggle');
    if (navToggle) {
      const g = navToggle.closest('.nav-group');
      const num = Number(navToggle.dataset.toggle);
      if (!g || Number.isNaN(num)) return;
      const next = !g.classList.contains('open');
      g.classList.toggle('open', next);
      navToggle.setAttribute('aria-expanded', next ? 'true' : 'false');
      navToggle.setAttribute('aria-label', (next ? '收起' : '展开') + '第 ' + num + ' 章节次');
      if (next) openGroups.add(num); else openGroups.delete(num);
      persistOpenGroups();
      return;
    }

    // 侧边栏：节次链接（同址点击也能重新定位）
    const subLink = t.closest('.nav-sub a');
    if (subLink) {
      const href = subLink.getAttribute('href');
      closeDrawer();
      if (href && location.hash === href) {
        e.preventDefault();
        const route = parseHash();
        $$('.nav-sub a').forEach((a) => a.classList.toggle('active', a === subLink));
        subLink.setAttribute('aria-current', 'true');
        focusRoute(route);
      }
      return;
    }

    const actEl = t.closest('[data-act]');
    if (!actEl) {
      const navItem = t.closest('.nav-item');
      if (navItem) closeDrawer();
      return;
    }
    const act = actEl.dataset.act;

    if (act === 'copy-link') {
      e.preventDefault();
      const hash = actEl.dataset.hash || '';
      const url = location.href.split('#')[0] + hash;
      copyText(url).then((ok) => toast(ok ? '本节链接已复制' : '复制失败，请手动复制'))
        .catch(() => toast('复制失败，请手动复制'));
      return;
    }

    if (act === 'close-notice') { hideNotice(); return; }

    if (act === 'opt') {
      const card = findCard(actEl); if (!card) return;
      $$('.opt', card).forEach((b) => b.classList.remove('selected'));
      actEl.classList.add('selected');
      card.dataset.sel = actEl.dataset.opt;
      const btn = $('[data-act="submit"]', card); if (btn) btn.disabled = false;
      return;
    }

    if (act === 'submit') {
      const card = findCard(actEl); if (!card) return;
      const ex = exById.get(card.dataset.exid); if (!ex) return;
      const type = card.dataset.type;
      let correct = false, chosen = '';
      if (type === 'fill') {
        const input = $('[data-role="fill"]', card);
        const v = input ? input.value : '';
        if (!v.trim()) { toast('先填写答案'); return; }
        correct = matchFill(ex, v);
        chosen = v;
      } else {
        if (card.dataset.sel == null) { toast('先选择一个选项'); return; }
        const sel = Number(card.dataset.sel);
        correct = sel === Number(card.dataset.ans);
        const opts = type === 'judge' ? ['正确', '错误'] : (ex.options || []);
        chosen = (type === 'judge' ? '' : String.fromCharCode(65 + sel) + '. ') + (opts[sel] || '');
      }
      markAnswer(card, ex, correct, chosen);
      return;
    }

    if (act === 'reveal') {
      const card = findCard(actEl); if (!card) return;
      const sol = $('.solution', card);
      if (sol) { sol.hidden = false; typeset(sol); }
      return;
    }

    if (act === 'redo') {
      const card = findCard(actEl); if (!card) return;
      resetCard(card);
      return;
    }

    if (act === 'copy-tex') {
      const tex = actEl.dataset.tex || '';
      copyText(tex).then((ok) => toast(ok ? '代码已复制' : '复制失败，请手动选择'))
        .catch(() => toast('复制失败，请手动选择'));
      return;
    }

    if (act === 'print') { window.print(); return; }

    if (act === 'reset-ch') {
      const num = Number(actEl.dataset.ch);
      const c = byNum.get(num); if (!c) return;
      if (!confirm(`确定重置「第 ${num} 章 ${c.title}」的答题记录？`)) return;
      const s = cstate(num, true);
      s.solved = {};
      Object.keys(store.wrong).forEach((id) => { if (store.wrong[id].ch === num) delete store.wrong[id]; });
      save();
      render();
      toast('本章记录已重置');
      return;
    }

    if (act === 'reset-all') {
      if (!confirm('确定清空全部学习进度与错题本？该操作不可撤销。')) return;
      const theme = document.documentElement.dataset.theme;
      store = blank();
      try { localStorage.removeItem(KEY); } catch (e) { }
      applyTheme(theme);
      save();
      render();
      toast('已清空全部进度');
      return;
    }

    if (act === 'export-progress') {
      const data = JSON.stringify(store, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'clang-progress-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 3000);
      toast('进度已导出');
      return;
    }

    if (act === 'remove-wrong') {
      const id = actEl.dataset.exid;
      delete store.wrong[id]; save(); render(); toast('已移出错题本');
      return;
    }
  });

  function resetCard(card) {
    const ex = exById.get(card.dataset.exid);
    card.classList.remove('correct', 'wrong');
    card.dataset.sel = '';
    $$('.opt', card).forEach((b) => { b.disabled = false; b.classList.remove('selected', 'correct', 'wrong'); });
    const input = $('[data-role="fill"]', card);
    if (input) { input.disabled = false; input.value = ''; input.classList.remove('correct', 'wrong'); input.focus(); }
    const fb = $('.ex-feedback', card); if (fb) { fb.hidden = true; fb.innerHTML = ''; }
    const sol = $('.solution', card); if (sol) sol.hidden = true;
    const st = $('.ex-state', card);
    const c = byNum.get(Number(card.dataset.ch));
    const s = c ? cstate(c.num) : null;
    const prev = s && s.solved ? s.solved[String(card.dataset.exid)] : null;
    if (st) { st.className = 'ex-state ' + (prev === 'ok' ? 'ok' : (prev === 'no' ? 'no' : '')); st.textContent = prev === 'ok' ? '✓ 已掌握' : (prev === 'no' ? '✗ 待订正' : ''); }
    const submit = $('[data-act="submit"]', card); if (submit) { submit.disabled = true; submit.hidden = false; submit.textContent = '提交答案'; }
    const redo = $('[data-act="redo"]', card); if (redo) redo.hidden = true;
    if (ex && ex.type !== 'fill') {
      const rv = $('[data-act="reveal"]', card); if (rv) rv.textContent = '不会，看解析';
    }
  }

  /* ---------- 填空题判定 ---------- */
  function norm(s) {
    return String(s == null ? '' : s)
      .replace(/\s+/g, '')
      .replace(/[，。；：、,.;:'"“”‘’]/g, '')
      .replace(/[−–—]/g, '-')
      .replace(/π/g, 'pi')
      .replace(/√/g, 'sqrt')
      .toLowerCase();
  }
  function toNum(s) {
    s = s.replace(/\s/g, '');
    if (/^[-+]?\d+(\.\d+)?\/[-+]?\d+(\.\d+)?$/.test(s)) {
      const p = s.split('/');
      const d = parseFloat(p[1]);
      if (d === 0) return null;
      return parseFloat(p[0]) / d;
    }
    if (/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s)) return parseFloat(s);
    return null;
  }
  function matchFill(ex, val) {
    const list = Array.isArray(ex.answer) ? ex.answer : [ex.answer];
    const nv = norm(val);
    if (!nv) return false;
    const nvn = toNum(nv);
    return list.some((a) => {
      const na = norm(a);
      if (!na) return false;
      if (nv === na) return true;
      const nan = toNum(na);
      if (nvn != null && nan != null && Math.abs(nvn - nan) < 1e-9) return true;
      return false;
    });
  }

  /* ---------- 输入事件 ---------- */
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;

    if (t.dataset.role === 'formula-filter') {
      const q = t.value.trim().toLowerCase();
      const grid = $('#formulaGrid');
      if (!grid) return;
      let shown = 0;
      $$('.f-card', grid).forEach((card) => {
        const hay = card.textContent.toLowerCase() + ' ' + (card.dataset.tex || '').toLowerCase();
        const hit = !q || q.split(/\s+/).every((x) => hay.includes(x));
        card.style.display = hit ? '' : 'none';
        if (hit) shown += 1;
      });
      const cnt = $('#formulaCount'); if (cnt) cnt.textContent = `共 ${shown} 条`;
      return;
    }

    if (t.id === 'fGlobalQ') {
      formulaFilter.q = t.value;
      renderAllFormulas();
      return;
    }

    if (t.dataset.role === 'fill') {
      const card = findCard(t);
      const btn = card && $('[data-act="submit"]', card);
      if (btn) btn.disabled = !t.value.trim();
      return;
    }

    if (t.id === 'searchInput') {
      renderSearch(t.value);
      return;
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t && t.id === 'fChSel') {
      formulaFilter.ch = t.value;
      renderAllFormulas();
    }
  });

  // 习题筛选
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const btn = t.closest('#exFilter button');
    if (!btn) return;
    const f = btn.dataset.f;
    $$('#exFilter button').forEach((b) => b.classList.toggle('on', b === btn));
    $$('#exList .ex-card').forEach((card) => {
      const prev = card.dataset.prev || '';
      const solvedNow = card.classList.contains('correct') ? 'ok' : (card.classList.contains('wrong') ? 'no' : prev);
      let show = true;
      if (f === 'todo') show = !solvedNow;
      else if (f === 'no') show = solvedNow === 'no';
      else if (f === 'ok') show = solvedNow === 'ok';
      card.style.display = show ? '' : 'none';
    });
    const empty = $('#exEmpty');
    if (empty) empty.hidden = $$('#exList .ex-card').some((c) => c.style.display !== 'none');
  });

  /* ---------------- 搜索 ---------------- */
  // 把 LaTeX 片段转成可读纯文本（用于搜索结果摘要）
  const MATH_SYM = {
    to: '→', times: '×', cdot: '·', pm: '±', infty: '∞', pi: 'π', alpha: 'α', beta: 'β',
    gamma: 'γ', theta: 'θ', varphi: 'φ', phi: 'φ', varepsilon: 'ε', delta: 'δ', lambda: 'λ',
    xi: 'ξ', eta: 'η', mu: 'μ', rho: 'ρ', sigma: 'σ', omega: 'ω', Delta: 'Δ',
    sum: 'Σ', int: '∫', iint: '∬', iiint: '∭', oint: '∮', partial: '∂', nabla: '∇',
    le: '≤', ge: '≥', ne: '≠', approx: '≈', equiv: '≡', sim: '∼', Rightarrow: '⇒',
    leftarrow: '←', cdots: '⋯', ldots: '…', quad: ' ', qquad: '　', limits: '', left: '', right: '',
    mathrm: '', text: '', operatorname: '', begin: '', end: '', displaystyle: ''
  };
  function mathToText(src) {
    let s = String(src || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '');
    s = s.replace(/\$\$?/g, '').replace(/\\[()[\]]/g, '');
    const grab = (str, i) => {
      let depth = 0, out = '';
      for (let j = i; j < str.length; j++) {
        const ch = str[j];
        if (ch === '{') { depth++; if (depth > 1) out += ch; }
        else if (ch === '}') { depth--; if (depth > 0) out += ch; else return { out, end: j }; }
        else out += ch;
      }
      return { out, end: str.length - 1 };
    };
    const conv = (str) => {
      let out = '';
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        if (ch === '\\') {
          const m = /^\\([a-zA-Z]+|.)/.exec(str.slice(i));
          if (!m) { out += ch; continue; }
          const cmd = m[1];
          i += m[0].length - 1;
          if (/^(d?frac|tfrac)$/.test(cmd)) {
            let a = '', b = '';
            if (str[i + 1] === '{') { const r = grab(str, i + 1); a = conv(r.out); i = r.end; }
            else if (i + 1 < str.length) { a = conv(str[i + 1]); i += 1; }
            if (str[i + 1] === '{') { const r = grab(str, i + 1); b = conv(r.out); i = r.end; }
            else if (i + 1 < str.length) { b = conv(str[i + 1]); i += 1; }
            out += '(' + a + ')/(' + b + ')';
          } else if (cmd === 'sqrt') {
            if (str[i + 1] === '{') { const r = grab(str, i + 1); out += '√(' + conv(r.out) + ')'; i = r.end; }
          } else if (MATH_SYM[cmd] !== undefined) {
            out += MATH_SYM[cmd];
          } else if (/^(sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|ln|log|lim|max|min|exp)$/.test(cmd)) {
            out += cmd + ' ';
          } else {
            out += cmd;
          }
        } else if (ch === '{' || ch === '}') {
          continue;
        } else if (ch === '^' || ch === '_') {
          if (str[i + 1] === '{') { const r = grab(str, i + 1); out += (ch === '^' ? '^' : '_') + conv(r.out); i = r.end; }
          else { out += ch; }
        } else {
          out += ch;
        }
      }
      return out;
    };
    return conv(s).replace(/\s+/g, ' ').trim();
  }

  let INDEX = null;
  let searchType = '全部';
  function buildIndex() {
    const items = [];
    CHAPTERS.forEach((c) => {
      (c.sections || []).forEach((s) => items.push({
        type: '节次', ch: c.num, title: `${s.no} ${s.title}`,
        text: mathToText(s.brief || ''),
        raw: `${s.title} ${s.brief || ''}`,
        hash: `#/ch/${c.num}/overview`
      }));
      (c.keypoints || []).forEach((k) => items.push({
        type: '重难点', ch: c.num, title: k.title,
        text: mathToText(`${k.body || ''} ${k.pitfall || ''}`),
        raw: `${k.title} ${k.body || ''} ${k.example || ''} ${k.pitfall || ''}`,
        hash: `#/ch/${c.num}/keypoints`
      }));
      (c.formulas || []).forEach((f) => items.push({
        type: '语法', ch: c.num, title: f.name,
        text: mathToText(f.note || '') + ((f.tags || []).length ? ' · ' + f.tags.join(' / ') : ''),
        raw: `${f.name} ${f.code != null ? f.code : (f.tex || '')} ${f.note || ''} ${(f.tags || []).join(' ')}`,
        hash: `#/ch/${c.num}/formulas`
      }));
      (c.exercises || []).forEach((x) => {
        const kind = x.type === 'fill' ? '填空题' : (x.type === 'judge' ? '判断题' : '选择题');
        items.push({
          type: '习题', ch: c.num,
          title: `${x.id} · ${kind}${x.tag ? ' · ' + x.tag : ''}`,
          text: mathToText(x.stem).slice(0, 64),
          raw: `${x.id} ${x.stem} ${x.solution || ''} ${x.tag || ''}`,
          hash: `#/ch/${c.num}/exercises/${x.id}`
        });
      });
    });
    INDEX = items;
  }
  function search(q) {
    if (!INDEX) buildIndex();
    const query = (q || '').trim().toLowerCase();
    if (!query) return [];
    const terms = query.split(/\s+/).filter(Boolean);
    const out = [];
    INDEX.forEach((it) => {
      if (searchType !== '全部' && it.type !== searchType) return;
      const hay = (it.title + ' ' + it.text + ' ' + (it.raw || '') + ' 第' + it.ch + '章 ' + byNum.get(it.ch).title).toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return;
      let score = 0;
      terms.forEach((t) => {
        if (it.title.toLowerCase().includes(t)) score += 6;
        if (it.text.toLowerCase().includes(t)) score += 2;
      });
      if (it.type === '语法') score += 1;
      out.push({ it, score });
    });
    out.sort((a, b) => b.score - a.score || a.it.ch - b.it.ch);
    return out.slice(0, 40).map((x) => x.it);
  }
  function highlight(text, q) {
    let html = esc(text);
    const terms = (q || '').trim().split(/\s+/).filter(Boolean).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!terms.length) return html;
    try {
      const re = new RegExp('(' + terms.join('|') + ')', 'gi');
      html = html.replace(re, '<mark>$1</mark>');
    } catch (e) { }
    return html;
  }
  function renderSearch(q) {
    const box = $('#searchResults');
    if (!box) return;
    // 结果标题可能含 LaTeX（如公式名），渲染后再交给 KaTeX 处理
    const query = (q || '').trim();
    if (!query) {
      box.innerHTML = `<div class="sm-empty">
        <p class="small muted" style="margin-bottom:10px">输入关键词开始搜索，或试试：</p>
        <div class="sm-sugs">
          ${['指针', '数组', '函数', '结构体', '文件操作', '循环', '数据类型', '递归'].map((k) => `<button class="chip" data-sug="${k}">${k}</button>`).join('')}
        </div>
      </div>`;
      return;
    }
    const hits = search(query);
    if (!hits.length) {
      box.innerHTML = `<div class="sm-empty"><p class="small muted">没有找到「${esc(query)}」相关的内容。试试更短的关键词，或换个说法。</p></div>`;
      return;
    }
    box.innerHTML = escapeMathLt(hits.map((h, i) => `<a class="sm-hit ${i === 0 ? 'sel' : ''}" data-type="${h.type}" href="${h.hash}" data-close-search>
      <span class="hit-badge">${h.type}</span>
      <span class="hit-body">
        <span class="hit-title">${highlight(h.title, query)}</span>
        <span class="hit-desc">第 ${h.ch} 章 · ${esc(byNum.get(h.ch).title)}${h.text ? ' · ' + highlight(h.text.slice(0, 70), query) : ''}</span>
      </span>
    </a>`).join(''));
    typeset(box);
  }
  function openSearch(prefill) {
    const modal = $('#searchModal');
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const input = $('#searchInput');
    if (input) { input.value = prefill || ''; input.focus(); input.select(); }
    renderSearch(prefill || '');
    $$('#searchFilters button').forEach((b) => b.classList.toggle('on', b.dataset.t === searchType));
  }
  function closeSearch() {
    const modal = $('#searchModal');
    if (modal) modal.hidden = true;
    document.body.style.overflow = '';
  }
  function initSearchUI() {
    const filters = $('#searchFilters');
    if (filters) {
      filters.innerHTML = ['全部', '节次', '重难点', '语法', '习题'].map((t) => `<button data-t="${t}" class="${t === '全部' ? 'on' : ''}">${t}</button>`).join('');
      filters.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-t]');
        if (!b) return;
        searchType = b.dataset.t;
        $$('#searchFilters button').forEach((x) => x.classList.toggle('on', x === b));
        renderSearch($('#searchInput').value);
      });
    }
    const modal = $('#searchModal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target.closest('[data-close-search]')) closeSearch();
        const sug = e.target.closest('[data-sug]');
        if (sug) {
          const input = $('#searchInput');
          input.value = sug.dataset.sug;
          renderSearch(sug.dataset.sug);
          input.focus();
        }
      });
    }
  }

  /* ---------------- 抽屉 ---------------- */
  function openDrawer() {
    const sb = $('#sidebar'); const sc = $('#scrim');
    if (sb) sb.classList.add('open');
    if (sc) sc.classList.add('show');
    const btn = $('#menuBtn'); if (btn) btn.setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    const sb = $('#sidebar'); const sc = $('#scrim');
    if (sb) sb.classList.remove('open');
    if (sc) sc.classList.remove('show');
    const btn = $('#menuBtn'); if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  /* ---------------- toast ---------------- */
  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 1700);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((res, rej) => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        ok ? res(true) : rej(new Error('execCommand failed'));
      } catch (e) { rej(e); }
    });
  }

  /* ---------------- 全局绑定 ---------------- */
  function bindGlobal() {
    const menuBtn = $('#menuBtn');
    if (menuBtn) menuBtn.addEventListener('click', openDrawer);
    const closeBtn = $('#closeMenuBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    const scrim = $('#scrim');
    if (scrim) scrim.addEventListener('click', closeDrawer);

    const themeBtn = $('#themeBtn');
    if (themeBtn) themeBtn.addEventListener('click', () => {
      applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    });

    const st = $('#searchTrigger');
    if (st) st.addEventListener('click', () => openSearch(''));

    document.addEventListener('keydown', (e) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch($('#searchInput').value || ''); }
      if (e.key === 'Escape') {
        if (!$('#searchModal').hidden) closeSearch();
        closeDrawer();
      }
    });

    window.addEventListener('hashchange', render);
    window.addEventListener('resize', () => { if (window.innerWidth > 900) closeDrawer(); });
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    if (!CHAPTERS.length) {
      $('#main').innerHTML = `<div class="empty" style="margin-top:40px"><strong>章节数据未加载</strong>请确认 data/ch01.js ~ ch11.js 已随页面一同引入。</div>`;
      return;
    }
    loadOpenGroups();
    initSearchUI();
    bindGlobal();
    render();
    // 侧面高亮当前页
    const o = overallStats();
    if (o.pct === 0 && !store.last) { /* 首次访问，保持首页 */ }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

})();
