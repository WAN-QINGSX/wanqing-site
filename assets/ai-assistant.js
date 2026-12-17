/* ============================================================
   AI 小助手 —— 全站共享挂件
   主页 / 学习目录 / 各课程学习中心共用；调用同源 /api/chat 接口
   ============================================================ */
(function () {
  'use strict';
  if (window.__aiAssistantLoaded) return;
  window.__aiAssistantLoaded = true;

  /* ---------------- 基础信息 ---------------- */
  var scriptEl = document.currentScript;
  if (!scriptEl) {
    var allScripts = document.querySelectorAll('script[src*="ai-assistant.js"]');
    scriptEl = allScripts[allScripts.length - 1] || null;
  }
  var ROOT_URL;
  try {
    ROOT_URL = new URL('../', scriptEl ? scriptEl.src : location.href).href;
  } catch (e) {
    ROOT_URL = location.href.replace(/assets\/ai-assistant\.js.*$/, '');
  }
  var KATEX_BASE = ROOT_URL + 'study/gaoshu/assets/katex/';

  var STORE_KEY = 'site.ai.chat.v1';
  var MAX_STORED = 40;
  // GitHub Pages 静态站（wanqing.eu.cc）跨域调用动态部署的 AI 接口；动态站自身走同源
  var REMOTE_API_URL = 'https://37qbboekozkihdj2o25.traesite.cn/api/chat';
  var API_URL = (function () {
    var host = String(location.hostname || '').toLowerCase();
    if (host === 'wanqing.eu.cc' || host === 'www.wanqing.eu.cc' || host === 'wan-qingsx.github.io') return REMOTE_API_URL;
    return '/api/chat';
  })();

  var MODULES = {
    gaoshu: { key: 'gaoshu', name: '高等数学', ns: 'HG' },
    dianlu: { key: 'dianlu', name: '大学电路', ns: 'DL' },
    'c-lang': { key: 'c-lang', name: 'C 语言', ns: 'CL' }
  };
  var TAB_LABELS = { overview: '知识结构', keypoints: '重难点', formulas: '公式速查', exercises: '习题' };

  /* ---------------- 小工具 ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function plain(s) {
    return String(s == null ? '' : s)
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function clip(s, max) {
    s = String(s == null ? '' : s);
    return s.length > max ? s.slice(0, max) + '…' : s;
  }

  function detectModule() {
    var p = location.pathname || '';
    if (p.indexOf('/study/gaoshu/') !== -1) return MODULES.gaoshu;
    if (p.indexOf('/study/dianlu/') !== -1) return MODULES.dianlu;
    if (p.indexOf('/study/c-lang/') !== -1) return MODULES['c-lang'];
    return null;
  }
  function is3DPage() {
    return (location.pathname || '').indexOf('/study/3d-modeling/') !== -1;
  }

  function getChapters(mod) {
    if (!mod) return [];
    var data = window[mod.ns];
    if (data && Array.isArray(data.chapters)) return data.chapters.slice().sort(function (a, b) { return a.num - b.num; });
    return [];
  }

  function currentChapter(mod) {
    if (!mod) return null;
    var m = /^#\/ch\/(\d+)(?:\/([a-z]+))?(?:\/([^/?#]+))?/.exec(location.hash || '');
    if (!m) return null;
    var num = Number(m[1]);
    var tab = m[2] || 'overview';
    var chapters = getChapters(mod);
    var title = '';
    for (var i = 0; i < chapters.length; i++) {
      if (Number(chapters[i].num) === num) { title = chapters[i].title || ''; break; }
    }
    return { num: num, title: title, tab: tab, focus: m[3] ? String(m[3]) : '' };
  }

  /* ---------------- 站内检索（给模型提供上下文） ---------------- */
  var STOP_CHARS = /[的了吗呢吧啊呀么是在有和与及就都也很吗把被这那哪我你他她它们个些一个]/;

  function tokenize(q) {
    var out = [];
    var seen = {};
    function add(t) {
      if (!t || seen[t]) return;
      seen[t] = 1;
      out.push(t);
    }
    var lower = String(q || '').toLowerCase();
    var words = lower.match(/[a-z0-9]+/g) || [];
    words.forEach(function (w) { if (w.length >= 2) add(w); });
    var runs = lower.match(/[\u4e00-\u9fff]+/g) || [];
    runs.forEach(function (run) {
      if (run.length <= 4) add(run);
      for (var i = 0; i < run.length - 1; i++) {
        var bg = run.slice(i, i + 2);
        if (STOP_CHARS.test(bg[0]) && STOP_CHARS.test(bg[1])) continue;
        add(bg);
      }
    });
    return out.slice(0, 48);
  }

  function pickContext(question, mod, chapter) {
    if (!mod) return '';
    var chapters = getChapters(mod);
    if (!chapters.length) return '';
    var tokens = tokenize(question);
    var items = [];
    chapters.forEach(function (c) {
      (c.keypoints || []).forEach(function (k) {
        items.push({
          type: '重难点', chapter: c.num,
          title: k.title || '',
          text: (plain(k.body || '') + ' ' + plain(k.example || '') + ' ' + plain(k.pitfall || '')).trim()
        });
      });
      (c.formulas || []).forEach(function (f) {
        items.push({
          type: '公式', chapter: c.num,
          title: f.name || '',
          text: (String(f.tex || f.code || '') + ' ' + plain(f.note || '') + ' ' + (f.tags || []).join(' ')).trim()
        });
      });
      (c.sections || []).forEach(function (s) {
        items.push({
          type: '节次', chapter: c.num,
          title: (s.no || '') + ' ' + (s.title || ''),
          text: plain(s.brief || '')
        });
      });
      (c.exercises || []).forEach(function (x) {
        items.push({
          type: '习题', chapter: c.num,
          title: String(x.id || ''),
          text: (plain(x.stem || '') + ' ' + plain(x.solution || '')).trim()
        });
      });
    });
    if (!items.length) return '';

    var curNum = chapter ? Number(chapter.num) : 0;
    var scored = [];
    if (tokens.length) {
      items.forEach(function (it) {
        var ht = it.title.toLowerCase();
        var hx = it.text.toLowerCase();
        var score = 0;
        for (var i = 0; i < tokens.length; i++) {
          var t = tokens[i];
          if (ht.indexOf(t) !== -1) score += 4;
          if (hx.indexOf(t) !== -1) score += 1;
        }
        if (curNum && it.chapter === curNum) score += 1.5;
        if (score >= 3) scored.push({ it: it, score: score });
      });
    }
    scored.sort(function (a, b) { return b.score - a.score || a.it.chapter - b.it.chapter; });

    // 没命中时，退回到当前章节的重点/公式摘要
    var picked = scored.slice(0, 7).map(function (x) { return x.it; });
    if (!picked.length && curNum) {
      picked = items.filter(function (it) {
        return it.chapter === curNum && (it.type === '重难点' || it.type === '公式');
      }).slice(0, 8);
    }
    if (!picked.length) return '';

    var parts = [];
    var total = 0;
    for (var j = 0; j < picked.length; j++) {
      var it = picked[j];
      var line = '[第' + it.chapter + '章 ' + it.type + '] ' + clip(it.title, 60);
      var body = clip(it.text, it.type === '公式' ? 200 : 300);
      if (body) line += '\n' + body;
      if (total + line.length > 3600) break;
      total += line.length;
      parts.push(line);
    }
    return parts.join('\n\n');
  }

  /* ---------------- 当前页面内容采集（让模型看到用户正在浏览的内容） ---------------- */
  function exerciseTypeLabel(type) {
    return type === 'fill' ? '填空题' : (type === 'judge' ? '判断题' : '选择题');
  }

  function collectPageContent(mod, ch) {
    if (mod && ch) {
      var chapters = getChapters(mod);
      var c = null;
      for (var i = 0; i < chapters.length; i++) {
        if (Number(chapters[i].num) === Number(ch.num)) { c = chapters[i]; break; }
      }
      if (c) {
        var parts = ['用户当前正在浏览：第 ' + c.num + ' 章《' + (c.title || '') + '》· ' + (TAB_LABELS[ch.tab] || '知识结构') + '页'];
        if (ch.tab === 'exercises') {
          var list = c.exercises || [];
          var focusId = ch.focus || '';
          if (!focusId) {
            try {
              var fCard = document.querySelector('#exList .ex-card.focus');
              if (fCard) focusId = String(fCard.getAttribute('data-exid') || '');
            } catch (e) { /* 忽略 */ }
          }
          // 页面筛选后实际显示的题号
          var shownIds = null;
          try {
            var cards = Array.prototype.slice.call(document.querySelectorAll('#exList .ex-card'));
            if (cards.length) {
              shownIds = [];
              cards.forEach(function (card) {
                if (card.style.display === 'none') return;
                var id = String(card.getAttribute('data-exid') || '');
                if (id) shownIds.push(id);
              });
            }
          } catch (e) { shownIds = null; }
          var ordered = [];
          var seen = {};
          function pushEx(x, focused) {
            if (!x) return;
            var id = String(x.id || '');
            if (seen[id]) {
              if (focused) {
                for (var k = 0; k < ordered.length; k++) {
                  if (String(ordered[k].ex.id) === id) ordered[k].focused = true;
                }
              }
              return;
            }
            seen[id] = 1;
            ordered.push({ ex: x, focused: !!focused });
          }
          if (focusId) {
            for (var fi = 0; fi < list.length; fi++) {
              if (String(list[fi].id) === focusId) { pushEx(list[fi], true); break; }
            }
          }
          var useIds = shownIds && shownIds.length ? shownIds : list.map(function (x) { return String(x.id || ''); });
          useIds.forEach(function (id) {
            for (var j = 0; j < list.length; j++) {
              if (String(list[j].id) === id) { pushEx(list[j], String(list[j].id) === focusId); break; }
            }
          });
          if (!ordered.length) {
            list.forEach(function (x) { pushEx(x, String(x.id) === focusId); });
          }
          var lines = [];
          var total = 0;
          ordered.forEach(function (item) {
            var x = item.ex;
            var type = x.type === 'fill' ? 'fill' : (x.type === 'judge' ? 'judge' : 'choice');
            var line = '[' + (item.focused ? '当前聚焦题目 ' : '') + '第 ' + x.id + ' 题 · ' + exerciseTypeLabel(type) + ']' + (x.tag ? '（' + x.tag + '）' : '');
            var stem = plain(x.stem || '');
            if (stem) line += '\n题干：' + clip(stem, 220);
            var opts = type === 'judge' ? ['正确', '错误'] : (x.options || []);
            if (type !== 'fill' && opts.length) {
              line += '\n选项：' + opts.map(function (o, idx) {
                return type === 'judge' ? o : (String.fromCharCode(65 + idx) + '. ' + plain(o));
              }).join('　');
            }
            var ans;
            if (type === 'judge') ans = x.answer === true ? '正确' : '错误';
            else if (type === 'fill') ans = (Array.isArray(x.answer) ? x.answer : [x.answer]).map(function (a) { return String(a); }).join(' 或 ');
            else ans = String.fromCharCode(65 + Number(x.answer)) + '. ' + plain((x.options || [])[Number(x.answer)] || '');
            line += '\n参考答案：' + clip(ans, 60);
            var sol = plain(x.solution || '');
            if (sol) line += '\n解析：' + clip(sol, item.focused ? 360 : 180);
            if (total + line.length > 4800) return;
            total += line.length;
            lines.push(line);
          });
          if (lines.length) {
            parts.push('当前页面习题列表（共 ' + lines.length + ' 题，按页面顺序）：\n' + lines.join('\n\n'));
          }
        } else if (ch.tab === 'keypoints') {
          var kpLines = [];
          var kpTotal = 0;
          (c.keypoints || []).forEach(function (k) {
            var line = '[' + (k.level === '难点' ? '难点' : '重点') + '] ' + (k.title || '');
            var body = plain(k.body || '');
            if (body) line += '\n' + clip(body, 220);
            if (k.pitfall) line += '\n易错：' + clip(plain(k.pitfall), 100);
            if (kpTotal + line.length > 4200) return;
            kpTotal += line.length;
            kpLines.push(line);
          });
          if (kpLines.length) parts.push('当前页面重难点：\n' + kpLines.join('\n\n'));
        } else if (ch.tab === 'formulas') {
          var fLines = [];
          var fTotal = 0;
          (c.formulas || []).forEach(function (f) {
            var line = (f.name || '') + '：' + String(f.tex || f.code || '');
            if (f.note) line += '　' + clip(plain(f.note), 120);
            if (fTotal + line.length > 4200) return;
            fTotal += line.length;
            fLines.push(line);
          });
          if (fLines.length) {
            parts.push('当前页面' + (mod.key === 'c-lang' ? '语法' : '公式') + '：\n' + fLines.join('\n'));
          }
        } else if (ch.tab === 'overview') {
          var sLines = [];
          (c.sections || []).forEach(function (s) {
            sLines.push((s.no || '') + ' ' + (s.title || '') + (s.brief ? '：' + clip(plain(s.brief), 120) : ''));
          });
          if (sLines.length) parts.push('当前页面章节导航：\n' + sLines.join('\n'));
        }
        if (parts.length > 1) return parts.join('\n\n').slice(0, 5200);
      }
    }
    // 非课程页或未进入具体章节：取页面主体可见文字
    try {
      var root = document.querySelector('#main') || document.querySelector('main');
      if (root) {
        var txt = String(root.innerText || '').replace(/\n{2,}/g, '\n').trim();
        if (txt) return '用户当前页面可见内容：\n' + clip(txt, 1800);
      }
    } catch (e) { /* 忽略 */ }
    return '';
  }

  /* ---------------- Markdown 渲染（安全转义） ---------------- */
  function inlineMd(escaped) {
    var s = escaped.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');
    return s;
  }
  function renderMarkdown(src) {
    var lines = String(src || '').replace(/\r\n?/g, '\n').split('\n');
    var html = [];
    var para = [];
    var i = 0;
    function flushPara() {
      if (!para.length) return;
      html.push('<p>' + inlineMd(para.map(esc).join('<br>')) + '</p>');
      para = [];
    }
    while (i < lines.length) {
      var line = lines[i];
      var fence = /^\s*```([a-zA-Z0-9_+-]*)\s*$/.exec(line);
      if (fence) {
        flushPara();
        var lang = fence[1] || '';
        var code = [];
        i += 1;
        while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) { code.push(lines[i]); i += 1; }
        i += 1;
        html.push('<pre class="ai-code"><code' + (lang ? ' data-lang="' + esc(lang) + '"' : '') + '>' + esc(code.join('\n')) + '</code></pre>');
        continue;
      }
      var head = /^(#{1,4})\s+(.*)$/.exec(line);
      if (head) {
        flushPara();
        html.push('<div class="ai-h">' + inlineMd(esc(head[2])) + '</div>');
        i += 1;
        continue;
      }
      if (/^\s*[-*•]\s+/.test(line)) {
        flushPara();
        var uitems = [];
        while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) {
          uitems.push('<li>' + inlineMd(esc(lines[i].replace(/^\s*[-*•]\s+/, ''))) + '</li>');
          i += 1;
        }
        html.push('<ul>' + uitems.join('') + '</ul>');
        continue;
      }
      if (/^\s*\d+(?:[.)]\s+|[、]\s*)/.test(line)) {
        flushPara();
        var oitems = [];
        while (i < lines.length && /^\s*\d+(?:[.)]\s+|[、]\s*)/.test(lines[i])) {
          oitems.push('<li>' + inlineMd(esc(lines[i].replace(/^\s*\d+(?:[.)]\s+|[、]\s*)/, ''))) + '</li>');
          i += 1;
        }
        html.push('<ol>' + oitems.join('') + '</ol>');
        continue;
      }
      if (!line.trim()) { flushPara(); i += 1; continue; }
      para.push(line);
      i += 1;
    }
    flushPara();
    return html.join('');
  }

  /* ---------------- KaTeX 公式渲染 ---------------- */
  var katexPromise = null;
  var KATEX_OPTS = {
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
  function ensureKatex(cb) {
    if (typeof window.renderMathInElement === 'function') { cb(); return; }
    if (!katexPromise) {
      katexPromise = new Promise(function (resolve) {
        try {
          if (!document.querySelector('link[data-ai-katex]')) {
            var link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = KATEX_BASE + 'katex.min.css';
            link.setAttribute('data-ai-katex', '1');
            document.head.appendChild(link);
          }
          var srcs = [KATEX_BASE + 'katex.min.js', KATEX_BASE + 'auto-render.min.js'];
          (function loadNext() {
            if (!srcs.length) { resolve(); return; }
            var sc = document.createElement('script');
            sc.src = srcs.shift();
            sc.async = false;
            sc.onload = loadNext;
            sc.onerror = loadNext;
            document.head.appendChild(sc);
          })();
        } catch (e) { resolve(); }
      });
    }
    katexPromise.then(function () { cb(); });
  }
  function typeset(el) {
    if (!el) return;
    ensureKatex(function () {
      if (!el.isConnected || typeof window.renderMathInElement !== 'function') return;
      try { window.renderMathInElement(el, KATEX_OPTS); } catch (e) { /* 忽略单条公式错误 */ }
    });
  }

  /* ---------------- 状态与存储 ---------------- */
  var history = loadHistory();
  var busy = false;

  function loadHistory() {
    try {
      var raw = sessionStorage.getItem(STORE_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (m) {
        return m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim();
      }).slice(-MAX_STORED);
    } catch (e) { return []; }
  }
  function saveHistory() {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify(history.slice(-MAX_STORED))); } catch (e) { /* 忽略隐私模式/容量错误 */ }
  }

  /* ---------------- 界面构建 ---------------- */
  var els = {};
  var WELCOME = '你好，我是本站的 AI 小助手 ✦\n可以问我课程概念、公式理解、题目思路，也可以问这个网站怎么用。';

  function buildUI() {
    var fab = document.createElement('button');
    fab.className = 'ai-fab';
    fab.id = 'aiFab';
    fab.type = 'button';
    fab.setAttribute('aria-label', '打开 AI 小助手');
    fab.setAttribute('aria-expanded', 'false');
    fab.innerHTML = '<span class="ai-fab-ico" aria-hidden="true">✦</span><span class="ai-fab-txt">AI 小助手</span>';

    var panel = document.createElement('section');
    panel.className = 'ai-panel';
    panel.id = 'aiPanel';
    panel.setAttribute('aria-label', 'AI 小助手');
    panel.hidden = true;
    panel.innerHTML = '' +
      '<header class="ai-head">' +
        '<span class="ai-avatar" aria-hidden="true">✦</span>' +
        '<span class="ai-head-txt"><strong>AI 小助手</strong><small>课程答疑 · 学习规划 · 站点使用</small></span>' +
        '<button class="ai-mini-btn" id="aiClear" type="button" title="清空当前对话">清空</button>' +
        '<button class="ai-mini-btn ai-close" id="aiClose" type="button" aria-label="关闭 AI 小助手" title="关闭">✕</button>' +
      '</header>' +
      '<div class="ai-msgs" id="aiMsgs" aria-live="polite"></div>' +
      '<div class="ai-sugs" id="aiSugs"></div>' +
      '<form class="ai-form" id="aiForm" autocomplete="off">' +
        '<textarea class="ai-input" id="aiInput" rows="1" maxlength="2000" placeholder="问我：公式怎么理解、这题怎么做、网站怎么用…" aria-label="输入你的问题"></textarea>' +
        '<button class="ai-send" id="aiSend" type="submit" aria-label="发送" title="发送">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4.5 12 20 4.8l-4.6 7.2L20 19.2 4.5 12Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>' +
        '</button>' +
      '</form>' +
      '<div class="ai-note">AI 生成内容仅供参考，学习请以教材为准</div>';

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    els.fab = fab;
    els.panel = panel;
    els.msgs = panel.querySelector('#aiMsgs');
    els.sugs = panel.querySelector('#aiSugs');
    els.form = panel.querySelector('#aiForm');
    els.input = panel.querySelector('#aiInput');
    els.send = panel.querySelector('#aiSend');
    els.clear = panel.querySelector('#aiClear');
    els.close = panel.querySelector('#aiClose');

    fab.addEventListener('click', function () { togglePanel(); });
    els.close.addEventListener('click', function () { closePanel(); });
    els.clear.addEventListener('click', function () {
      if (busy) return;
      history = [];
      saveHistory();
      renderAll();
      els.input.focus();
    });
    els.form.addEventListener('submit', function (e) {
      e.preventDefault();
      submitInput();
    });
    els.input.addEventListener('input', function () { autoGrow(); });
    els.input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        submitInput();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) closePanel();
    });
  }

  function autoGrow() {
    var ta = els.input;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
  }

  function togglePanel() {
    if (els.panel.hidden) openPanel(); else closePanel();
  }
  function openPanel() {
    els.panel.hidden = false;
    els.fab.setAttribute('aria-expanded', 'true');
    ensureKatex(function () { });
    scrollToBottom();
    setTimeout(function () { try { els.input.focus(); } catch (e) { } }, 30);
  }
  function closePanel() {
    els.panel.hidden = true;
    els.fab.setAttribute('aria-expanded', 'false');
  }

  function scrollToBottom() {
    if (els.msgs) els.msgs.scrollTop = els.msgs.scrollHeight;
  }

  /* ---------------- 消息渲染 ---------------- */
  function appendUserBubble(text) {
    var row = document.createElement('div');
    row.className = 'ai-msg user';
    var b = document.createElement('div');
    b.className = 'ai-bubble';
    b.innerHTML = esc(text).replace(/\n/g, '<br>');
    row.appendChild(b);
    els.msgs.appendChild(row);
    scrollToBottom();
  }
  function appendBotBubble(text, isError) {
    var row = document.createElement('div');
    row.className = 'ai-msg bot' + (isError ? ' error' : '');
    row.innerHTML = '<span class="ai-msg-ava" aria-hidden="true">✦</span><div class="ai-bubble"></div>';
    var bubble = row.querySelector('.ai-bubble');
    if (text == null) {
      bubble.innerHTML = '<span class="ai-typing" aria-label="正在思考"><i></i><i></i><i></i></span>';
    } else {
      bubble.innerHTML = renderMarkdown(text);
    }
    els.msgs.appendChild(row);
    scrollToBottom();
    return { row: row, bubble: bubble };
  }

  function renderAll() {
    els.msgs.innerHTML = '';
    if (!history.length) {
      appendBotBubble(WELCOME, false);
      typeset(els.msgs.lastChild);
    } else {
      history.forEach(function (m) {
        if (m.role === 'user') appendUserBubble(m.content);
        else {
          appendBotBubble(m.content, false);
          typeset(els.msgs.lastChild);
        }
      });
    }
    renderSuggestions();
    scrollToBottom();
  }

  function renderSuggestions() {
    var sets = {
      home: ['这个网站有哪些学习内容？', '高等数学学习中心怎么用？', '3D 建模场景怎么玩？', '学习进度保存在哪里？'],
      study: ['有哪些课程可以学？', '各门课的习题怎么判分？', '错题本在哪里看？', '怎么切换深色模式？'],
      gaoshu: ['等价无穷小替换什么时候能用？', '泰勒公式怎么记？', '帮我梳理这一章的知识结构', '怎么查看学习进度？'],
      dianlu: ['节点电压法和网孔电流法怎么选？', '戴维南定理怎么用？', '帮我梳理这一章的重点', '错题本怎么用？'],
      'c-lang': ['指针和数组有什么区别？', '帮我梳理这一章的重点', 'C 语言常见易错点有哪些？', '函数参数是怎么传递的？'],
      '3d': ['这两个 3D 场景怎么操作？', '哪个场景支持漂移竞速？', '这个网站还有哪些学习内容？', '学习进度保存在哪里？']
    };
    var mod = detectModule();
    var list;
    if (mod) list = sets[mod.key];
    else if (is3DPage()) list = sets['3d'];
    else if ((location.pathname || '').indexOf('/study/') !== -1) list = sets.study;
    else list = sets.home;

    var hasUser = history.some(function (m) { return m.role === 'user'; });
    els.sugs.innerHTML = '';
    if (hasUser) { els.sugs.hidden = true; return; }
    els.sugs.hidden = false;
    list.forEach(function (q) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ai-sug';
      btn.textContent = q;
      btn.addEventListener('click', function () {
        if (busy) return;
        sendMessage(q);
      });
      els.sugs.appendChild(btn);
    });
  }

  /* ---------------- 发送与流式接收 ---------------- */
  function submitInput() {
    if (busy) return;
    var text = (els.input.value || '').trim();
    if (!text) { els.input.focus(); return; }
    sendMessage(text);
  }

  function buildPageInfo(mod, ch) {
    return {
      title: clip(document.title || '', 100),
      path: clip(location.pathname || '', 160),
      hash: clip(location.hash || '', 80),
      module: mod ? mod.name : '',
      chapter: ch ? ch.num : 0,
      chapterTitle: ch ? ch.title : '',
      tabLabel: ch ? (TAB_LABELS[ch.tab] || '') : ''
    };
  }

  function sendMessage(text) {
    text = String(text || '').trim();
    if (!text || busy) return;
    busy = true;
    els.input.value = '';
    autoGrow();
    els.send.disabled = true;
    if (history.length === 0) {
      // 首次提问：清掉欢迎语，只保留对话
      els.msgs.innerHTML = '';
    }

    history.push({ role: 'user', content: text });
    saveHistory();
    renderSuggestions();
    appendUserBubble(text);

    var placeholder = appendBotBubble(null, false);
    var reply = '';
    var errorMsg = '';
    var renderTimer = null;
    var lastRender = 0;

    function paint() {
      if (renderTimer) { clearTimeout(renderTimer); renderTimer = null; }
      placeholder.bubble.innerHTML = renderMarkdown(reply);
      scrollToBottom();
    }
    function schedulePaint() {
      var now = Date.now();
      if (now - lastRender > 90) { lastRender = now; paint(); }
      else if (!renderTimer) {
        renderTimer = setTimeout(function () { renderTimer = null; lastRender = Date.now(); paint(); }, 90);
      }
    }
    function finish() {
      busy = false;
      els.send.disabled = false;
      if (renderTimer) { clearTimeout(renderTimer); renderTimer = null; }
      reply = reply.replace(/\s+$/, '');
      if (reply) {
        placeholder.bubble.innerHTML = renderMarkdown(reply);
        typeset(placeholder.bubble);
        history.push({ role: 'assistant', content: reply });
        saveHistory();
        scrollToBottom();
      } else {
        if (placeholder.row.parentNode) placeholder.row.parentNode.removeChild(placeholder.row);
        var msg = errorMsg || 'AI 没有返回内容，请稍后再试。';
        appendBotBubble(msg, true);
      }
      if (document.activeElement === document.body) {
        try { els.input.focus(); } catch (e) { }
      }
    }

    if (location.protocol === 'file:') {
      errorMsg = '当前是本地离线打开页面，AI 小助手需要部署后的在线地址才能使用。';
      finish();
      return;
    }

    var mod = detectModule();
    var ch = currentChapter(mod);
    var pageContent = collectPageContent(mod, ch);
    var retrieved = pickContext(text, mod, ch);
    var contextParts = [];
    if (pageContent) contextParts.push(pageContent);
    if (retrieved) contextParts.push('【站内检索片段】\n' + retrieved);
    var payload = {
      messages: history.slice(0, -1).slice(-10).concat([{ role: 'user', content: text }]),
      page: buildPageInfo(mod, ch),
      context: contextParts.join('\n\n').slice(0, 8000)
    };

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (resp) {
      var ctype = (resp.headers.get('content-type') || '').toLowerCase();
      if (!resp.ok) {
        return resp.json().catch(function () { return null; }).then(function (data) {
          errorMsg = (data && data.message) || 'AI 服务暂时不可用，请稍后再试。';
        });
      }
      if (!resp.body || ctype.indexOf('text/event-stream') === -1) {
        return resp.json().then(function (data) {
          if (data && typeof data.reply === 'string') reply = data.reply;
          else if (data && typeof data.content === 'string') reply = data.content;
          else errorMsg = (data && data.message) || 'AI 没有返回内容，请稍后再试。';
        }).catch(function () { errorMsg = 'AI 返回格式异常，请稍后再试。'; });
      }
      var reader = resp.body.getReader();
      var decoder = new TextDecoder();
      var buffer = '';
      function consume() {
        return reader.read().then(function (res) {
          if (res.done) return;
          buffer += decoder.decode(res.value, { stream: true });
          var idx;
          while ((idx = buffer.indexOf('\n')) >= 0) {
            var line = buffer.slice(0, idx).trim();
            buffer = buffer.slice(idx + 1);
            if (line.indexOf('data:') !== 0) continue;
            var data = line.slice(5).trim();
            if (!data || data === '[DONE]') continue;
            var json;
            try { json = JSON.parse(data); } catch (e) { continue; }
            if (json && typeof json.delta === 'string' && json.delta) {
              reply += json.delta;
              schedulePaint();
            } else if (json && json.error) {
              errorMsg = json.message || 'AI 回复中断，请重试。';
            }
          }
          return consume();
        });
      }
      return consume();
    }).catch(function (err) {
      if (!errorMsg) errorMsg = '网络连接失败，请检查网络后重试。';
    }).then(function () {
      finish();
    });
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    if (!document.body) return;
    buildUI();
    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
