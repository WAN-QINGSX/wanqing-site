/* ============================================================
   账号登录 / 注册 / 学习进度云端同步 —— 全站共享脚本
   静态站（wanqing.eu.cc）跨域调用动态部署的 /api/*；动态站自身走同源
   ============================================================ */
(function () {
  'use strict';
  if (window.__siteAccountLoaded) return;
  window.__siteAccountLoaded = true;

  var REMOTE_API = 'https://37qbboekozkihdj2o25.traesite.cn';
  var API_BASE = (function () {
    var host = String(location.hostname || '').toLowerCase();
    if (host === 'wanqing.eu.cc' || host === 'www.wanqing.eu.cc' || host === 'wan-qingsx.github.io') return REMOTE_API;
    return '';
  })();

  var TOKEN_KEY = 'site.account.token.v1';
  var EMAIL_KEY = 'site.account.email.v1';
  var MODULE_KEYS = { gaoshu: 'hgmath.progress.v1', dianlu: 'dianlu.progress.v1', 'c-lang': 'clang.progress.v1' };
  var KEY_TO_MODULE = { 'hgmath.progress.v1': 'gaoshu', 'dianlu.progress.v1': 'dianlu', 'clang.progress.v1': 'c-lang' };
  var MODULES = ['gaoshu', 'dianlu', 'c-lang'];
  var PUSH_DEBOUNCE = 2200;
  var POLL_INTERVAL = 15000;

  var state = {
    token: '',
    email: '',
    status: '', // '' | syncing | synced | error
    lastRemoteUpdatedAt: '',
    dirty: {},
    syncing: false,
    pushAgain: false,
    pushTimer: null,
    inflight: null,
    pullBusy: false,
    pollBusy: false,
    suppressDirty: false
  };

  var ui = { mode: 'login' };
  var dom = {};

  /* ---------------- 基础工具 ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 忽略 */ } }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) { /* 忽略 */ } }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function clone(o) { try { return JSON.parse(JSON.stringify(o)); } catch (e) { return null; } }

  // 与键顺序无关的稳定序列化，用于比较两份进度是否一致
  function stable(v) {
    if (v === undefined) return 'null';
    if (v === null || typeof v !== 'object') return JSON.stringify(v);
    if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
    var keys = Object.keys(v).sort();
    return '{' + keys.map(function (k) { return JSON.stringify(k) + ':' + stable(v[k]); }).join(',') + '}';
  }

  function statusText() {
    if (state.status === 'syncing') return '同步中…';
    if (state.status === 'synced') return '已同步';
    if (state.status === 'error') return '同步失败，稍后自动重试';
    return '';
  }

  function currentModuleName() {
    var p = location.pathname || '';
    if (p.indexOf('/study/gaoshu/') !== -1) return 'gaoshu';
    if (p.indexOf('/study/dianlu/') !== -1) return 'dianlu';
    if (p.indexOf('/study/c-lang/') !== -1) return 'c-lang';
    return '';
  }

  /* ---------------- 接口请求 ---------------- */
  function api(method, path, body, useAuth) {
    var headers = {};
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (useAuth && state.token) headers['Authorization'] = 'Bearer ' + state.token;
    return fetch(API_BASE + path, {
      method: method,
      headers: headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: 'no-store'
    }).then(function (res) {
      return res.json().catch(function () { return null; }).then(function (data) {
        return { status: res.status, ok: res.ok, data: data && typeof data === 'object' ? data : {} };
      });
    }).catch(function () {
      throw new Error('网络连接失败，请稍后再试。');
    });
  }

  /* ---------------- 进度读取与合并 ---------------- */
  function filterProgress(raw) {
    var out = {};
    if (!raw || typeof raw !== 'object') return out;
    MODULES.forEach(function (mod) {
      var v = raw[mod];
      if (v && typeof v === 'object' && !Array.isArray(v)) out[mod] = v;
    });
    return out;
  }

  function readLocalProgress() {
    var out = {};
    MODULES.forEach(function (mod) {
      var raw = lsGet(MODULE_KEYS[mod]);
      if (!raw) return;
      try {
        var obj = JSON.parse(raw);
        if (obj && typeof obj === 'object' && !Array.isArray(obj)) out[mod] = obj;
      } catch (e) { /* 忽略损坏数据 */ }
    });
    return out;
  }

  // 合并两份课程进度：章节取并集，已答对的题优先保留，错题本按最新时间与次数合并
  function mergeStore(a, b) {
    if (!a && !b) return null;
    if (!a) return clone(b);
    if (!b) return clone(a);
    var out = { v: 1, chapters: {}, wrong: {}, last: null, started: 0 };
    var starts = [num(a.started), num(b.started)].filter(function (n) { return n > 0; });
    out.started = starts.length ? Math.min.apply(null, starts) : 0;

    var chKeys = {};
    [a.chapters, b.chapters].forEach(function (chs) {
      if (chs && typeof chs === 'object') Object.keys(chs).forEach(function (k) { chKeys[k] = 1; });
    });
    Object.keys(chKeys).forEach(function (k) {
      var ca = (a.chapters && a.chapters[k]) || {};
      var cb = (b.chapters && b.chapters[k]) || {};
      var tsA = num(ca.ts);
      var tsB = num(cb.ts);
      var merged = {
        visited: Boolean(ca.visited || cb.visited),
        solved: {},
        ts: Math.max(tsA, tsB),
        tab: tsA >= tsB ? (ca.tab || cb.tab || 'overview') : (cb.tab || ca.tab || 'overview')
      };
      [ca.solved, cb.solved].forEach(function (s) {
        if (!s || typeof s !== 'object') return;
        Object.keys(s).forEach(function (ex) {
          if (s[ex] === 'ok') merged.solved[ex] = 'ok';
          else if (!merged.solved[ex]) merged.solved[ex] = 'no';
        });
      });
      out.chapters[k] = merged;
    });

    [a.wrong, b.wrong].forEach(function (w) {
      if (!w || typeof w !== 'object') return;
      Object.keys(w).forEach(function (ex) {
        var item = w[ex];
        if (!item || typeof item !== 'object') return;
        var cur = out.wrong[ex];
        var times = Math.max(1, num(item.times) || 1);
        if (!cur) {
          out.wrong[ex] = { ch: item.ch, times: times, ts: num(item.ts) };
          return;
        }
        cur.times = Math.max(cur.times, times);
        if (num(item.ts) > num(cur.ts)) {
          cur.ts = num(item.ts);
          if (item.ch != null) cur.ch = item.ch;
        }
      });
    });
    // 已经答对的题不再留在错题本
    var okSet = {};
    Object.keys(out.chapters).forEach(function (k) {
      var solved = out.chapters[k].solved || {};
      Object.keys(solved).forEach(function (ex) { if (solved[ex] === 'ok') okSet[ex] = 1; });
    });
    Object.keys(out.wrong).forEach(function (ex) { if (okSet[ex]) delete out.wrong[ex]; });

    var la = a.last && typeof a.last === 'object' ? a.last : null;
    var lb = b.last && typeof b.last === 'object' ? b.last : null;
    if (!la) out.last = lb ? clone(lb) : null;
    else if (!lb) out.last = clone(la);
    else out.last = num(la.ts) >= num(lb.ts) ? clone(la) : clone(lb);

    return out;
  }

  function writeLocalModule(mod, data) {
    state.suppressDirty = true;
    try { lsSet(MODULE_KEYS[mod], JSON.stringify(data)); } catch (e) { /* 忽略 */ }
    state.suppressDirty = false;
  }

  /* ---------------- 上传本地进度 ---------------- */
  function schedulePush(ms) {
    if (!state.token) return;
    if (state.pushTimer) clearTimeout(state.pushTimer);
    state.pushTimer = setTimeout(function () {
      state.pushTimer = null;
      doPush();
    }, ms);
  }

  function doPush() {
    if (!state.token) return Promise.resolve();
    if (state.syncing) { state.pushAgain = true; return state.inflight || Promise.resolve(); }
    state.syncing = true;
    state.pushAgain = false;
    state.dirty = {};
    setStatus('syncing');
    var progress = readLocalProgress();
    var snap = stable(progress);
    state.inflight = api('PUT', '/api/progress', { progress: progress }, true).then(function (r) {
      state.syncing = false;
      state.inflight = null;
      if (r.status === 401) { logoutLocal('登录已过期，请重新登录。'); return; }
      if (!r.ok) {
        setStatus('error');
        schedulePush(8000);
        return;
      }
      if (r.data && r.data.updatedAt) state.lastRemoteUpdatedAt = r.data.updatedAt;
      if (state.pushAgain || stable(readLocalProgress()) !== snap) {
        schedulePush(600);
      } else {
        setStatus('synced');
      }
    }).catch(function () {
      state.syncing = false;
      state.inflight = null;
      setStatus('error');
      schedulePush(8000);
    });
    return state.inflight;
  }

  /* ---------------- 登录后 / 页面加载时的拉取合并 ---------------- */
  function pullAndMerge() {
    if (!state.token || state.pullBusy) return Promise.resolve();
    state.pullBusy = true;
    setStatus('syncing');
    return api('GET', '/api/progress', undefined, true).then(function (r) {
      state.pullBusy = false;
      if (r.status === 401) { logoutLocal('登录已过期，请重新登录。'); return; }
      if (!r.ok) { setStatus('error'); return; }
      var remote = filterProgress(r.data && r.data.progress);
      var remoteUpdated = (r.data && r.data.updatedAt) || '';
      var local = readLocalProgress();
      var remoteKeys = Object.keys(remote);

      // 云端还没有进度：把本机进度传上去
      if (!remoteKeys.length) {
        state.lastRemoteUpdatedAt = remoteUpdated;
        if (Object.keys(local).length) {
          return doPush().then(function () { if (state.status !== 'error') toast('学习进度已同步到账号'); });
        }
        setStatus('synced');
        return;
      }

      var merged = {};
      var changedModules = {};
      MODULES.forEach(function (mod) {
        if (local[mod] || remote[mod]) {
          var m = mergeStore(local[mod] || null, remote[mod] || null);
          if (m) {
            merged[mod] = m;
            if (stable(local[mod] || null) !== stable(m)) changedModules[mod] = true;
          }
        }
      });
      Object.keys(changedModules).forEach(function (mod) { writeLocalModule(mod, merged[mod]); });
      state.lastRemoteUpdatedAt = remoteUpdated;

      var cur = currentModuleName();
      var curChanged = Boolean(cur && changedModules[cur]);
      var needPush = stable(merged) !== stable(remote);
      var after = needPush ? doPush() : Promise.resolve();
      return after.then(function () {
        if (state.status !== 'error') setStatus('synced');
        if (curChanged) {
          // 当前课程页的数据被云端进度更新，刷新页面让页面重新读取
          location.reload();
        }
      });
    }).catch(function () {
      state.pullBusy = false;
      setStatus('error');
    });
  }

  /* ---------------- 定时拉取其他设备的更新 ---------------- */
  function pollRemote() {
    if (!state.token || state.pollBusy || state.syncing || state.pushTimer || state.pullBusy) return;
    state.pollBusy = true;
    api('GET', '/api/progress', undefined, true).then(function (r) {
      state.pollBusy = false;
      if (r.status === 401) { logoutLocal('登录已过期，请重新登录。'); return; }
      if (!r.ok) return;
      var remoteUpdated = (r.data && r.data.updatedAt) || '';
      if (remoteUpdated === state.lastRemoteUpdatedAt) return;
      var remote = filterProgress(r.data && r.data.progress);
      var local = readLocalProgress();
      var merged = {};
      var changedModules = {};
      MODULES.forEach(function (mod) {
        if (local[mod] || remote[mod]) {
          var before = local[mod] || null;
          var m = mergeStore(before, remote[mod] || null);
          if (m) {
            merged[mod] = m;
            if (stable(before) !== stable(m)) changedModules[mod] = true;
          }
        }
      });
      state.lastRemoteUpdatedAt = remoteUpdated;
      var needPush = stable(merged) !== stable(remote);
      var changedKeys = Object.keys(changedModules);
      if (changedKeys.length) {
        changedKeys.forEach(function (mod) { writeLocalModule(mod, merged[mod]); });
        if (needPush) schedulePush(300);
        var cur = currentModuleName();
        if (cur && changedModules[cur]) {
          toast('已同步其他设备的进度');
          location.reload();
        }
      } else if (needPush) {
        schedulePush(300);
      }
    }).catch(function () {
      state.pollBusy = false;
    });
  }

  /* ---------------- 监听页面自身写入的进度 ---------------- */
  function onLocalChanged(mod) {
    if (!state.token) return;
    state.dirty[mod] = true;
    if (state.syncing) { state.pushAgain = true; return; }
    setStatus('syncing');
    schedulePush(PUSH_DEBOUNCE);
  }

  function installStorageHook() {
    try {
      var proto = window.Storage && Storage.prototype;
      if (!proto || !proto.setItem || proto.setItem.__wqHooked) return;
      var orig = proto.setItem;
      var hooked = function (key, value) {
        var ret = orig.apply(this, arguments);
        try {
          if (this === window.localStorage && KEY_TO_MODULE[key] && !state.suppressDirty) {
            onLocalChanged(KEY_TO_MODULE[key]);
          }
        } catch (e) { /* 忽略 */ }
        return ret;
      };
      hooked.__wqHooked = true;
      proto.setItem = hooked;
    } catch (e) { /* 忽略 */ }
  }

  /* ---------------- 登录 / 注册 / 退出 ---------------- */
  function afterAuth(token, email, msg) {
    state.token = token;
    state.email = email;
    state.status = 'syncing';
    state.lastRemoteUpdatedAt = '';
    state.dirty = {};
    lsSet(TOKEN_KEY, token);
    lsSet(EMAIL_KEY, email);
    closeModal();
    renderButton();
    toast(msg);
    return pullAndMerge();
  }

  function register(email, password) {
    return api('POST', '/api/auth/register', {
      email: email,
      password: password,
      progress: readLocalProgress()
    }, false).then(function (r) {
      if (!r.ok) throw new Error((r.data && r.data.message) || '注册失败，请稍后再试。');
      return afterAuth(r.data.token, r.data.email || email, '注册成功，已开启进度同步');
    });
  }

  function login(email, password) {
    return api('POST', '/api/auth/login', { email: email, password: password }, false).then(function (r) {
      if (!r.ok) throw new Error((r.data && r.data.message) || '登录失败，请稍后再试。');
      return afterAuth(r.data.token, r.data.email || email, '登录成功，正在同步进度');
    });
  }

  function handleLogout() {
    var pending = Boolean(state.pushTimer || state.syncing);
    if (state.token && pending) {
      if (state.pushTimer) { clearTimeout(state.pushTimer); state.pushTimer = null; }
      setStatus('syncing');
      var progress = readLocalProgress();
      api('PUT', '/api/progress', { progress: progress }, true).catch(function () {}).then(function () {
        logoutLocal('已退出登录');
      });
    } else {
      logoutLocal('已退出登录');
    }
  }

  function logoutLocal(msg) {
    state.token = '';
    state.email = '';
    state.status = '';
    state.dirty = {};
    state.lastRemoteUpdatedAt = '';
    state.pushAgain = false;
    if (state.pushTimer) { clearTimeout(state.pushTimer); state.pushTimer = null; }
    lsDel(TOKEN_KEY);
    lsDel(EMAIL_KEY);
    renderButton();
    closeModal();
    if (msg) toast(msg);
  }

  function syncNow() {
    if (!state.token || state.pullBusy) return;
    pullAndMerge().then(function () {
      if (state.status === 'synced') toast('学习进度已是最新');
    });
  }

  /* ---------------- 界面：顶栏按钮 ---------------- */
  var ICON_USER = '<span class="acct-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.8 19.4c1.3-3.2 4-4.9 7.2-4.9s5.9 1.7 7.2 4.9"/></svg></span>';

  function mountButton() {
    var host = document.querySelector('.site-head .head-nav') || document.querySelector('.topbar .topbar-actions');
    if (!host || document.getElementById('acctBtn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'acctBtn';
    btn.className = 'acct-btn';
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.addEventListener('click', function () {
      if (state.token) openModal('panel');
      else { ui.mode = 'login'; openModal('auth'); }
    });
    var theme = host.querySelector('#themeBtn');
    if (theme && theme.parentNode === host) host.insertBefore(btn, theme);
    else host.appendChild(btn);
    dom.btn = btn;
    renderButton();
  }

  function renderButton() {
    if (!dom.btn) return;
    var on = Boolean(state.token);
    dom.btn.classList.toggle('is-on', on);
    dom.btn.title = on
      ? ('账号：' + (state.email || '已登录') + (statusText() ? ' · ' + statusText() : ''))
      : '登录 / 注册账号，同步学习进度';
    if (!on) {
      dom.btn.innerHTML = ICON_USER + '<span class="acct-txt">登录</span>';
      return;
    }
    var initial = (state.email || '?').charAt(0).toUpperCase();
    var name = (state.email || '').split('@')[0];
    var dotClass = state.status === 'syncing' ? 'is-syncing' : (state.status === 'error' ? 'is-error' : 'is-synced');
    dom.btn.innerHTML =
      '<span class="acct-avatar">' + esc(initial) + '</span>' +
      '<span class="acct-txt">' + esc(name) + '</span>' +
      '<span class="acct-dot ' + dotClass + '" aria-hidden="true"></span>';
  }

  /* ---------------- 界面：弹窗 ---------------- */
  function ensureModal() {
    if (dom.mask) return;
    var mask = document.createElement('div');
    mask.className = 'acct-mask';
    mask.hidden = true;
    mask.innerHTML = [
      '<div class="acct-dialog" role="dialog" aria-modal="true" aria-labelledby="acctTitle">',
      '  <div class="acct-head">',
      '    <h3 class="acct-title" id="acctTitle">登录账号</h3>',
      '    <button type="button" class="acct-close" aria-label="关闭">',
      '      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
      '    </button>',
      '  </div>',
      '  <div class="acct-tabs" role="tablist">',
      '    <button type="button" class="acct-tab is-active" data-mode="login" role="tab">登录</button>',
      '    <button type="button" class="acct-tab" data-mode="register" role="tab">注册</button>',
      '  </div>',
      '  <form class="acct-form" novalidate>',
      '    <label class="acct-field"><span>邮箱</span>',
      '      <input class="acct-input" type="email" name="email" autocomplete="email" inputmode="email" placeholder="you@example.com" maxlength="254" required>',
      '    </label>',
      '    <label class="acct-field"><span>密码</span>',
      '      <input class="acct-input" type="password" name="password" autocomplete="current-password" placeholder="至少 6 位" maxlength="128" required>',
      '    </label>',
      '    <div class="acct-msg" role="alert" hidden></div>',
      '    <button type="submit" class="acct-submit">登录</button>',
      '    <p class="acct-hint"></p>',
      '  </form>',
      '  <div class="acct-panel" hidden>',
      '    <div class="acct-user">',
      '      <span class="acct-avatar acct-avatar-lg" data-role="avatar">W</span>',
      '      <div class="acct-user-txt"><strong data-role="email"></strong><small data-role="status"></small></div>',
      '    </div>',
      '    <div class="acct-actions">',
      '      <button type="button" class="acct-btn2 acct-btn2-primary" data-act="sync">立即同步</button>',
      '      <button type="button" class="acct-btn2" data-act="logout">退出登录</button>',
      '    </div>',
      '    <p class="acct-hint">登录期间，学习进度与错题本会自动同步到账号，可在不同设备间共享。退出后本机仍保留当前学习进度。</p>',
      '  </div>',
      '</div>'
    ].join('\n');
    document.body.appendChild(mask);
    dom.mask = mask;
    dom.dialog = mask.querySelector('.acct-dialog');
    dom.title = mask.querySelector('.acct-title');
    dom.tabs = mask.querySelector('.acct-tabs');
    dom.form = mask.querySelector('.acct-form');
    dom.emailInput = mask.querySelector('input[name="email"]');
    dom.passInput = mask.querySelector('input[name="password"]');
    dom.msg = mask.querySelector('.acct-msg');
    dom.submitBtn = mask.querySelector('.acct-submit');
    dom.hint = mask.querySelector('.acct-form .acct-hint');
    dom.panel = mask.querySelector('.acct-panel');
    dom.panelAvatar = mask.querySelector('[data-role="avatar"]');
    dom.panelEmail = mask.querySelector('[data-role="email"]');
    dom.panelStatus = mask.querySelector('[data-role="status"]');

    mask.addEventListener('click', function (e) {
      if (e.target === mask) { closeModal(); return; }
      var tab = e.target.closest ? e.target.closest('.acct-tab') : null;
      if (tab) { switchMode(tab.getAttribute('data-mode')); return; }
      if (e.target.closest && e.target.closest('.acct-close')) { closeModal(); return; }
      var act = e.target.closest ? e.target.closest('[data-act]') : null;
      if (act) {
        var name = act.getAttribute('data-act');
        if (name === 'sync') syncNow();
        else if (name === 'logout') handleLogout();
      }
    });
    dom.form.addEventListener('submit', onAuthSubmit);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && dom.mask && !dom.mask.hidden) closeModal();
    });
  }

  function switchMode(mode) {
    ui.mode = mode === 'register' ? 'register' : 'login';
    showMsg('');
    renderModal();
  }

  function openModal(view) {
    ensureModal();
    dom.mask.hidden = false;
    document.body.classList.add('acct-modal-open');
    showMsg('');
    if (dom.passInput) dom.passInput.value = '';
    renderModal();
    if (state.token && view === 'panel') {
      var btn = dom.mask.querySelector('[data-act="sync"]');
      if (btn) btn.focus();
    } else {
      dom.emailInput.focus();
    }
  }

  function closeModal() {
    if (!dom.mask) return;
    dom.mask.hidden = true;
    document.body.classList.remove('acct-modal-open');
    showMsg('');
  }

  function renderModal() {
    if (!dom.mask) return;
    var on = Boolean(state.token);
    dom.tabs.hidden = on;
    dom.form.hidden = on;
    dom.panel.hidden = !on;
    if (on) {
      dom.title.textContent = '我的账号';
      dom.panelEmail.textContent = state.email || '';
      dom.panelAvatar.textContent = (state.email || '?').charAt(0).toUpperCase();
      dom.panelStatus.textContent = statusText() || '已登录';
      return;
    }
    dom.title.textContent = ui.mode === 'register' ? '注册账号' : '登录账号';
    var tabs = dom.tabs.querySelectorAll('.acct-tab');
    for (var i = 0; i < tabs.length; i++) {
      var active = tabs[i].getAttribute('data-mode') === ui.mode;
      tabs[i].classList.toggle('is-active', active);
      tabs[i].setAttribute('aria-selected', active ? 'true' : 'false');
    }
    dom.submitBtn.textContent = ui.mode === 'register' ? '注册并同步进度' : '登录';
    dom.passInput.setAttribute('autocomplete', ui.mode === 'register' ? 'new-password' : 'current-password');
    dom.hint.textContent = ui.mode === 'register'
      ? '注册后，本机已有的学习进度与错题本会自动合并到账号；在其他设备登录同一账号即可共享。'
      : '登录后，本机进度会与账号云端进度自动合并，并在不同设备间保持同步。';
  }

  function showMsg(text) {
    if (!dom.msg) return;
    dom.msg.textContent = text || '';
    dom.msg.hidden = !text;
  }

  function setAuthBusy(busy) {
    if (!dom.submitBtn) return;
    dom.submitBtn.disabled = busy;
    dom.emailInput.disabled = busy;
    dom.passInput.disabled = busy;
    if (busy) {
      dom.submitBtn.textContent = ui.mode === 'register' ? '注册中…' : '登录中…';
    } else {
      dom.submitBtn.textContent = ui.mode === 'register' ? '注册并同步进度' : '登录';
    }
  }

  function onAuthSubmit(e) {
    e.preventDefault();
    var email = dom.emailInput.value.trim().toLowerCase();
    var password = dom.passInput.value;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      showMsg('请输入有效的邮箱地址。');
      dom.emailInput.focus();
      return;
    }
    if (password.length < 6) {
      showMsg('密码至少 6 位。');
      dom.passInput.focus();
      return;
    }
    showMsg('');
    setAuthBusy(true);
    var p = ui.mode === 'register' ? register(email, password) : login(email, password);
    p.then(function () {
      setAuthBusy(false);
    }).catch(function (err) {
      setAuthBusy(false);
      showMsg((err && err.message) || '操作失败，请稍后再试。');
      dom.passInput.focus();
    });
  }

  /* ---------------- 轻提示 ---------------- */
  function toast(text) {
    if (!dom.toast) {
      var el = document.createElement('div');
      el.className = 'acct-toast';
      el.setAttribute('role', 'status');
      el.hidden = true;
      document.body.appendChild(el);
      dom.toast = el;
    }
    dom.toast.textContent = text;
    dom.toast.hidden = false;
    clearTimeout(dom.toastTimer);
    dom.toastTimer = setTimeout(function () { dom.toast.hidden = true; }, 2600);
  }

  function setStatus(status) {
    state.status = status;
    renderButton();
    if (dom.mask && !dom.mask.hidden && state.token) renderModal();
  }

  /* ---------------- 初始化 ---------------- */
  function init() {
    state.token = lsGet(TOKEN_KEY) || '';
    state.email = lsGet(EMAIL_KEY) || '';
    installStorageHook();
    mountButton();
    if (state.token) {
      state.status = 'syncing';
      renderButton();
      pullAndMerge();
    }
    setInterval(function () {
      if (document.hidden || !state.token) return;
      pollRemote();
    }, POLL_INTERVAL);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && state.token) pollRemote();
    });
    window.addEventListener('focus', function () {
      if (state.token) pollRemote();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
