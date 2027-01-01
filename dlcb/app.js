/* Đo Lường & Cảm Biến HCMUTE (SEME431744) — Static SPA Quiz App */
(() => {
  const DATA = window.DLCB_DATA;
  const STORE_KEY = "dlcb_ute_quiz_v1";
  const SHARED_PREFS_KEY = "ute_quiz_shared_prefs_v1";
  const LABELS = ["A", "B", "C", "D"];

  // Map topicId -> topic object & questionId -> {q, topicId}
  const TOPIC_MAP = {};
  const Q_MAP = {};
  DATA.topics.forEach(t => {
    TOPIC_MAP[t.id] = t;
    t.questions.forEach(q => { Q_MAP[q.id] = { q, topicId: t.id }; });
  });

  // Persisted state
  const defaultStore = {
    theme: "light",
    stats: {},         // topicId -> { attempts, bestScore, bestTotal, bestPct }
    wrongIds: [],      // unique question IDs answered incorrectly
    savedSessions: {}, // sessionKey -> session snapshot
    builder: {
      count: 20,
      minutes: 30,
      strict: false,
      mix: DATA.topics.filter(t => t.defaultMix).map(t => t.id),
    },
    prefs: {
      grading: "submit",   // "submit" | "instant"
      layout: "list",      // "list" | "single"
      fontScale: "md",     // "sm" | "md" | "lg"
      shuffleQ: false,
      shuffleO: false,
      showOrig: false,
      lockFormulas: null,  // null = default per exam; boolean = user-remembered toggle
    },
  };

  function readSharedPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(SHARED_PREFS_KEY) || "null");
      if (raw && typeof raw === "object") return raw;
    } catch {}
    return null;
  }

  function loadStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (!raw) return structuredClone(defaultStore);
      return {
        ...structuredClone(defaultStore),
        ...raw,
        builder: { ...defaultStore.builder, ...(raw.builder || {}) },
        prefs: { ...defaultStore.prefs, ...(raw.prefs || {}) },
      };
    } catch {
      return structuredClone(defaultStore);
    }
  }
  const store = loadStore();
  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch {}
  }

  function applySharedPrefsToStore(raw) {
    if (!raw || typeof raw !== "object") return false;
    let changed = false;
    if ((raw.theme === "dark" || raw.theme === "light") && raw.theme !== store.theme) { store.theme = raw.theme; changed = true; }
    if ((raw.fontScale === "sm" || raw.fontScale === "md" || raw.fontScale === "lg") && raw.fontScale !== store.prefs.fontScale) { store.prefs.fontScale = raw.fontScale; changed = true; }
    if ((raw.grading === "instant" || raw.grading === "submit") && raw.grading !== store.prefs.grading) { store.prefs.grading = raw.grading; changed = true; }
    if ((raw.layout === "single" || raw.layout === "list") && raw.layout !== store.prefs.layout) { store.prefs.layout = raw.layout; changed = true; }
    if (typeof raw.shuffleQ === "boolean" && raw.shuffleQ !== store.prefs.shuffleQ) { store.prefs.shuffleQ = raw.shuffleQ; changed = true; }
    if (typeof raw.shuffleO === "boolean" && raw.shuffleO !== store.prefs.shuffleO) { store.prefs.shuffleO = raw.shuffleO; changed = true; }
    if (typeof raw.showOrig === "boolean" && raw.showOrig !== store.prefs.showOrig) { store.prefs.showOrig = raw.showOrig; changed = true; }
    return changed;
  }

  function buildSharedSnapshot() {
    return {
      theme: store.theme,
      fontScale: store.prefs.fontScale || "md",
      grading: store.prefs.grading,
      layout: store.prefs.layout,
      shuffleQ: !!store.prefs.shuffleQ,
      shuffleO: !!store.prefs.shuffleO,
      showOrig: !!store.prefs.showOrig,
    };
  }

  function syncFromSharedPrefs(incoming) {
    const raw = incoming || readSharedPrefs();
    const changed = applySharedPrefsToStore(raw);
    if (changed) saveStore();
    return changed;
  }

  function pushSharedPrefs(patch = {}) {
    applySharedPrefsToStore(patch);
    saveStore();
    const cur = readSharedPrefs() || {};
    const merged = { ...cur, ...buildSharedSnapshot(), ...patch };
    try { localStorage.setItem(SHARED_PREFS_KEY, JSON.stringify(merged)); } catch {}
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({ type: "ute-hub-prefs", subject: "dlcb", prefs: merged }, "*");
      } catch {}
    }
  }

  // Hydrate from shared prefs on startup (or seed shared prefs if first visit)
  const _initShared = readSharedPrefs();
  if (_initShared) {
    syncFromSharedPrefs(_initShared);
  } else {
    try { localStorage.setItem(SHARED_PREFS_KEY, JSON.stringify(buildSharedSnapshot())); } catch {}
  }

  // Runtime state
  let view = "home"; // "home" | "exam"
  let session = null;
  let timerHandle = null;
  let drawerTab = "formulas"; // "formulas" | "traps"
  let mobilePaletteOpen = false;
  let filterMode = "all"; // "all" | "flagged" | "wrong"
  let mixExpandedMobile = false;
  let homeScrollY = 0;
  let hintsOpen = {};

  // DOM refs
  const $topbar = document.getElementById("topbar");
  const $app = document.getElementById("app");
  const $popBackdrop = document.getElementById("popoverBackdrop");
  const $popover = document.getElementById("settingsPopover");
  const $drawerBackdrop = document.getElementById("drawerBackdrop");
  const $drawer = document.getElementById("formulaDrawer");
  const $mobileTimer = document.getElementById("mobileTimer");
  const $mobileExamBar = document.getElementById("mobileExamBar");
  const $mobileFab = document.getElementById("mobileFab");
  const $lightbox = document.getElementById("lightbox");
  const $confirmDialog = document.getElementById("confirmDialog");
  const $confirmMsg = document.getElementById("confirmMsg");
  if ($confirmDialog && !("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = $confirmDialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    $confirmDialog.addEventListener("pointerdown", (e) => { pressedOutside = isOutside(e); });
    $confirmDialog.addEventListener("pointerup", (e) => { if (pressedOutside && isOutside(e)) $confirmDialog.close("cancel"); });
  }

  function openLightbox(contentHtml, title = "Phóng to hình minh họa") {
    if (!$lightbox) return;
    $lightbox.innerHTML = `
      <div class="lightbox-bar">
        <span class="lightbox-title">🔍 ${escapeHtml(title)}</span>
        <button class="lightbox-close" id="btnCloseLightbox">✕ Đóng</button>
      </div>
      <div class="lightbox-stage">${contentHtml}</div>
    `;
    $lightbox.classList.remove("hidden");
    const bc = document.getElementById("btnCloseLightbox");
    if (bc) bc.onclick = closeLightbox;
  }
  function closeLightbox() {
    if (!$lightbox) return;
    $lightbox.classList.add("hidden");
    $lightbox.replaceChildren();
  }
  if ($lightbox) {
    $lightbox.addEventListener("click", (e) => {
      if (e.target === $lightbox) closeLightbox();
    });
  }

  // Hub iframe bridge (auto-hide bottom bar in exam mode & sync shared settings)
  if (window.parent && window.parent !== window) {
    document.body.classList.add("in-hub");
  }
  function notifyHub() {
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({ type: "ute-hub-state", subject: "dlcb", view, theme: store.theme }, "*");
      } catch {}
    }
  }
  function goHubHome() {
    if (window.parent && window.parent !== window) {
      try { window.parent.postMessage({ type: "ute-hub-go-home" }, "*"); return; } catch {}
    }
    location.href = "../index.html";
  }
  function handleIncomingPrefs(raw) {
    const changed = syncFromSharedPrefs(raw);
    applyTheme();
    applyFontScale();
    if (changed) {
      if (!$popover.classList.contains("hidden")) renderPopover();
      render();
    }
  }
  window.addEventListener("message", e => {
    if (!e.data) return;
    if (e.data.type === "ute-hub-set-prefs" && e.data.prefs) {
      handleIncomingPrefs(e.data.prefs);
    } else if (e.data.type === "ute-hub-set-theme" && (e.data.theme === "dark" || e.data.theme === "light") && e.data.theme !== store.theme) {
      handleIncomingPrefs({ theme: e.data.theme });
    }
  });
  window.addEventListener("storage", e => {
    if (e.key === SHARED_PREFS_KEY && e.newValue) {
      try { handleIncomingPrefs(JSON.parse(e.newValue)); } catch {}
    }
  });

  // Theme & Font Scale
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", store.theme);
  }
  function applyFontScale() {
    document.documentElement.setAttribute("data-font", store.prefs.fontScale || "md");
  }
  function toggleTheme() {
    store.theme = store.theme === "dark" ? "light" : "dark";
    applyTheme();
    pushSharedPrefs({ theme: store.theme });
    renderTopbar();
    notifyHub();
  }
  applyTheme();
  applyFontScale();

  // Helpers
  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function safeMathHtml(s) {
    return escapeHtml(s)
      .replace(/&lt;(\/?(?:sub|sup|b|strong|em|i))&gt;/gi, "<$1>")
      .replace(/&lt;br\s*\/?&gt;/gi, "<br>")
      .replace(/&lt;span class="(dot|frac)"&gt;/gi, '<span class="$1">')
      .replace(/&lt;span&gt;/gi, "<span>")
      .replace(/&lt;\/span&gt;/gi, "</span>");
  }
  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  function getEffectiveAnswer(q) {
    return (store.prefs.showOrig && typeof q.origAnswer === "number") ? q.origAnswer : q.answer;
  }
  function getOptionText(opt) {
    if (typeof opt === "string") return opt;
    let html = opt.text || "";
    if (opt.imgs && opt.imgs.length) {
      html += opt.imgs.map(src => `<img class="formula-img" src="${src}" alt="Công thức" loading="lazy" />`).join(" ");
    }
    return html;
  }
  function getTip(q) {
    if (q.tip) return q.tip;
    const cid = `c${String(q.ch || 1).padStart(2, "0")}`;
    return DATA.chapterTips[cid] || "";
  }
  function computeAvailablePool(mixIds) {
    let total = 0;
    mixIds.forEach(id => { if (TOPIC_MAP[id]) total += TOPIC_MAP[id].questions.length; });
    return total;
  }

  function hasOrderDependentOptions(q) {
    if (q && q.lockOptions) return true;
    const opts = (q && q.options) || [];
    const clean = opts.map(o => String(typeof o === "string" ? o : (o && o.text) || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
    if (clean.some(t => /^[a-d]\s*[\/\)\.]\s+/i.test(t))) return true;
    const pat = /(tất\s*cả(\s*(các\s*)?(ý|câu|phương\s*án|đáp\s*án|lựa\s*chọn|giá\s*trị|trường\s*hợp|nhận\s*định|phát\s*biểu|điều))?(\s*trên)?\s*(đều\s*)?(đúng|sai)|tất\s*cả\s*(các\s*)?(ý|câu|phương\s*án|đáp\s*án|lựa\s*chọn|giá\s*trị|phát\s*biểu|điều)\s*trên|cả\s*(2|3|4|hai|ba|bốn)(\s*(ý|câu|phương\s*án|đáp\s*án|lựa\s*chọn|mạch|trường\s*hợp))?(\s*trên)?\s*(đều\b|đúng|sai|trên)|cả\s*(câu|ý|đáp\s*án|phương\s*án)?\s*[\(\[]?[a-d][\)\]]?\s*(,|và|&)\s*(câu|ý|đáp\s*án|phương\s*án)?\s*[\(\[]?[a-d][\)\]]?|(câu|đáp\s*án|phương\s*án|ý)\s+[\(\[]?[a-d][\)\]]?\s*(,|và|&)\s*(câu|ý|đáp\s*án|phương\s*án)?\s*[\(\[]?[a-d][\)\]]?|các\s*(ý|câu|phương\s*án|đáp\s*án|lựa\s*chọn|phát\s*biểu|nhận\s*định)\s*trên|không\s*(có\s*)?(câu|ý|đáp\s*án|phương\s*án|lựa\s*chọn|cái)\s*(nào|đúng|sai)|chỉ\s*(có\s*)?(câu|ý|đáp\s*án|phương\s*án)\s*[\(\[]?[a-d][\)\]]?|^[\(\[]?[a-d][\)\]]?\s*(,|và|&)\s*[\(\[]?[a-d][\)\]]?\s*(đều\s*)?(đúng|sai)?\.?$|^(cả\s*)?[\(\[]?[a-d][\)\]]?\s*,\s*[\(\[]?[a-d][\)\]]?\s*(và|,|&)\s*[\(\[]?[a-d][\)\]]?|(đáp\s*án|phương\s*án|kết\s*quả|lựa\s*chọn|ý)\s*khác)/i;
    return clean.some(t => pat.test(t));
  }

  function buildOptOrderForQ(q, shuffleO) {
    const base = [0, 1, 2, 3];
    if (!shuffleO || hasOrderDependentOptions(q)) return base;
    return shuffleArr(base);
  }

  function enforceLockedOptionOrders(sess) {
    if (!sess || !Array.isArray(sess.items)) return;
    sess.items.forEach(it => {
      const entry = Q_MAP[it.id];
      if (entry && hasOrderDependentOptions(entry.q)) {
        it.optOrder = [0, 1, 2, 3];
      }
    });
  }

  // Group-preserving shuffle (keeps calculation clusters contiguous!)
  function buildOrderedItems(questions, shuffleQ, shuffleO) {
    // Group consecutive or matching clusterId questions into blocks
    const blocks = [];
    const clusterBucket = {};
    questions.forEach(q => {
      if (q.clusterId) {
        if (!clusterBucket[q.clusterId]) {
          clusterBucket[q.clusterId] = [];
          blocks.push({ clusterId: q.clusterId, items: clusterBucket[q.clusterId] });
        }
        clusterBucket[q.clusterId].push(q);
      } else {
        blocks.push({ clusterId: null, items: [q] });
      }
    });
    const orderedBlocks = shuffleQ ? shuffleArr(blocks) : blocks;
    const flat = [];
    orderedBlocks.forEach(b => {
      b.items.forEach(q => {
        flat.push({ id: q.id, optOrder: buildOptOrderForQ(q, shuffleO) });
      });
    });
    return flat;
  }

  // ---------- Timer ----------
  function stopTimer() {
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
  }
  function startTimer() {
    stopTimer();
    if (!session || !session.timeLimitSec || session.submitted) {
      $mobileTimer.classList.add("hidden");
      return;
    }
    updateTimerUI();
    timerHandle = setInterval(() => {
      if (!session || session.submitted) { stopTimer(); return; }
      session.remainingSec = Math.max(0, session.remainingSec - 1);
      updateTimerUI();
      if (session.remainingSec <= 0) {
        stopTimer();
        submitExam(true);
      } else if (session.remainingSec % 5 === 0) {
        persistSession();
      }
    }, 1000);
  }
  function updateTimerUI() {
    const topTimer = document.getElementById("topTimer");
    if (!session || !session.timeLimitSec || session.submitted) {
      $mobileTimer.classList.add("hidden");
      if (topTimer) topTimer.classList.add("hidden");
      return;
    }
    const urgent = session.remainingSec <= 300;
    const tStr = fmtTime(session.remainingSec);
    const sbTimer = document.getElementById("sidebarTimer");
    const sbVal = document.getElementById("sidebarTimerVal");
    if (sbTimer && sbVal) {
      sbVal.textContent = tStr;
      sbTimer.classList.toggle("urgent", urgent);
    }
    if (topTimer) {
      topTimer.textContent = `⏳ ${tStr}`;
      topTimer.classList.toggle("urgent", urgent);
      topTimer.classList.remove("hidden");
    }
    $mobileTimer.classList.add("hidden");
  }

  // ---------- Session Lifecycle ----------
  function persistSession() {
    if (!session) return;
    if (session.submitted) {
      delete store.savedSessions[session.key];
    } else {
      store.savedSessions[session.key] = session;
    }
    saveStore();
  }

  function startSession({ key, title, questions, minutes = 0, lockFormulas = false, isOfficialPreset = false }) {
    if (view === "home") homeScrollY = window.scrollY;
    syncFromSharedPrefs();
    applyTheme();
    applyFontScale();
    const effectiveLock = (isOfficialPreset || key === "gk_c78910_mock")
      ? !!lockFormulas
      : (typeof store.prefs.lockFormulas === "boolean" ? store.prefs.lockFormulas : !!lockFormulas);
    const ordered = buildOrderedItems(questions, store.prefs.shuffleQ, store.prefs.shuffleO);
    session = {
      key,
      title,
      items: ordered,
      answers: {},       // qid -> chosen option index (original index)
      flags: {},         // qid -> true
      submitted: false,
      currentIdx: 0,
      timeLimitSec: minutes > 0 ? minutes * 60 : 0,
      remainingSec: minutes > 0 ? minutes * 60 : 0,
      lockFormulas: effectiveLock,
      isOfficialPreset: !!isOfficialPreset,
      startedAt: Date.now(),
    };
    filterMode = "all";
    mobilePaletteOpen = false;
    closeOverlays();
    persistSession();
    view = "exam";
    render();
    startTimer();
    window.scrollTo(0, 0);
  }

  function startTopic(topicId) {
    const t = TOPIC_MAP[topicId];
    if (!t) return;
    const saved = store.savedSessions[topicId];
    if (saved && !saved.submitted) {
      if (view === "home") homeScrollY = window.scrollY;
      syncFromSharedPrefs();
      applyTheme();
      applyFontScale();
      session = saved;
      enforceLockedOptionOrders(session);
      if (typeof store.prefs.lockFormulas === "boolean") session.lockFormulas = store.prefs.lockFormulas;
      filterMode = "all";
      view = "exam";
      render();
      startTimer();
      window.scrollTo(0, 0);
      return;
    }
    startSession({
      key: topicId,
      title: t.title,
      questions: t.questions,
      minutes: t.recommendedMinutes || 0,
      lockFormulas: !!t.lockFormulas,
      isOfficialPreset: topicId === "exam50",
    });
  }

  function startFreshTopic(topicId) {
    delete store.savedSessions[topicId];
    saveStore();
    startTopic(topicId);
  }

  function startRandomExam() {
    const b = store.builder;
    const pool = [];
    b.mix.forEach(id => { if (TOPIC_MAP[id]) pool.push(...TOPIC_MAP[id].questions); });
    if (!pool.length) {
      alert("Vui lòng chọn ít nhất 1 chuyên đề để trộn đề!");
      return;
    }
    // Keep clusters intact when picking random subset
    const blocks = [];
    const seenCl = {};
    pool.forEach(q => {
      if (q.clusterId) {
        if (!seenCl[q.clusterId]) {
          seenCl[q.clusterId] = [];
          blocks.push(seenCl[q.clusterId]);
        }
        seenCl[q.clusterId].push(q);
      } else {
        blocks.push([q]);
      }
    });
    const shuffled = shuffleArr(blocks);
    const chosen = [];
    for (const blk of shuffled) {
      if (chosen.length + blk.length <= b.count || chosen.length === 0) {
        chosen.push(...blk);
      }
      if (chosen.length >= b.count) break;
    }
    startSession({
      key: "random",
      title: `Đề trộn ngẫu nhiên (${chosen.length} câu)`,
      questions: chosen.slice(0, b.count),
      minutes: b.minutes,
      lockFormulas: b.strict,
    });
  }

  function startOfficialPreset() {
    // Authentic SEME431744 matrix: 17 LT_DL + 8 LT_CB + 25 TT (defaulting to official exam50, or mixed when user wants!)
    delete store.savedSessions["exam50"];
    saveStore();
    const t = TOPIC_MAP["exam50"];
    startSession({
      key: "exam50",
      title: "Thi thử chuẩn SEME431744 (50c / 75p)",
      questions: t.questions,
      minutes: 75,
      lockFormulas: true,
      isOfficialPreset: true,
    });
  }

  function startGkHienMock() {
    // Balanced 40-question / 45-min midterm mock strictly from Thầy Hiền's C7-C10 slide pool (C7:6, C8:12, C9:10, C10:12)
    const t = TOPIC_MAP["gk_c78910"];
    if (!t) return;
    delete store.savedSessions["gk_c78910_mock"];
    saveStore();
    const quotas = { 7: 6, 8: 12, 9: 10, 10: 12 };
    const picked = [];
    [7, 8, 9, 10].forEach(ch => {
      const poolCh = shuffleArr(t.questions.filter(q => q.ch === ch));
      picked.push(...poolCh.slice(0, quotas[ch]));
    });
    startSession({
      key: "gk_c78910_mock",
      title: "Thi thử GK C7–C10 Thầy Hiền (40c / 45p)",
      questions: shuffleArr(picked),
      minutes: 45,
      lockFormulas: true,
      isOfficialPreset: true,
    });
  }

  function startWrongReview() {
    const qs = store.wrongIds.map(id => Q_MAP[id]?.q).filter(Boolean);
    if (!qs.length) return;
    startSession({
      key: "wrong_review",
      title: `Ôn lại câu từng sai (${qs.length} câu)`,
      questions: qs,
      minutes: 0,
      lockFormulas: false,
    });
  }

  function resumeRandom() {
    const saved = store.savedSessions["random"];
    if (!saved) return;
    if (view === "home") homeScrollY = window.scrollY;
    syncFromSharedPrefs();
    applyTheme();
    applyFontScale();
    session = saved;
    enforceLockedOptionOrders(session);
    if (typeof store.prefs.lockFormulas === "boolean") session.lockFormulas = store.prefs.lockFormulas;
    filterMode = "all";
    view = "exam";
    render();
    startTimer();
    window.scrollTo(0, 0);
  }

  function goHome() {
    const wasHome = view === "home";
    stopTimer();
    closeOverlays();
    setMobilePalette(false);
    if (session && !session.submitted) persistSession();
    session = null;
    view = "home";
    $mobileTimer.classList.add("hidden");
    $mobileFab.classList.add("hidden");
    render();
    const targetY = wasHome ? 0 : (homeScrollY || 0);
    if (wasHome) homeScrollY = 0;
    requestAnimationFrame(() => window.scrollTo({ top: targetY, behavior: "auto" }));
  }

  function restartCurrent() {
    if (!session) return;
    const key = session.key;
    if (key === "wrong_review") { startWrongReview(); return; }
    if (key === "random") { startRandomExam(); return; }
    if (key === "gk_c78910_mock") { startGkHienMock(); return; }
    startFreshTopic(key);
  }

  function requestSubmitExam() {
    if (!session || session.submitted) return;
    const total = session.items.length;
    const answered = Object.keys(session.answers).length;
    const missing = total - answered;
    if (missing <= 0 || !$confirmDialog || typeof $confirmDialog.showModal !== "function") {
      submitExam(false);
      return;
    }
    if ($confirmMsg) {
      $confirmMsg.textContent = `Bạn mới trả lời ${answered}/${total} câu (còn ${missing} câu chưa chọn). Bạn có chắc muốn nộp bài ngay không?`;
    }
    $confirmDialog.returnValue = "";
    const onClose = () => {
      const val = $confirmDialog.returnValue;
      $confirmDialog.returnValue = "";
      if (val === "confirm") submitExam(false);
    };
    $confirmDialog.addEventListener("close", onClose, { once: true });
    $confirmDialog.showModal();
  }

  function submitExam(auto = false) {
    if (!session || session.submitted) return;
    session.submitted = true;
    stopTimer();

    // Score & update wrong queue + stats
    let correct = 0;
    const total = session.items.length;
    const wrongSet = new Set(store.wrongIds);
    session.items.forEach(item => {
      const q = Q_MAP[item.id].q;
      const ans = session.answers[item.id];
      const eff = getEffectiveAnswer(q);
      if (ans === eff) {
        correct++;
        wrongSet.delete(item.id);
      } else {
        wrongSet.add(item.id);
      }
    });
    store.wrongIds = Array.from(wrongSet);

    // Track per-topic / random stats
    const st = store.stats[session.key] || { attempts: 0, bestScore: 0, bestTotal: total, bestPct: 0 };
    st.attempts += 1;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    if (pct >= st.bestPct) {
      st.bestScore = correct;
      st.bestTotal = total;
      st.bestPct = pct;
    }
    store.stats[session.key] = st;
    delete store.savedSessions[session.key];
    saveStore();

    render();
    if (auto) {
      alert("⏰ Hết giờ! Bài làm của bạn đã được tự động nộp.");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function chooseOption(qid, origOptIdx) {
    if (!session) return;
    if (session.submitted) return;
    if (store.prefs.grading === "instant" && typeof session.answers[qid] === "number") return;
    session.answers[qid] = origOptIdx;

    if (store.prefs.grading === "instant") {
      const q = Q_MAP[qid].q;
      const eff = getEffectiveAnswer(q);
      const wrongSet = new Set(store.wrongIds);
      if (origOptIdx === eff) wrongSet.delete(qid);
      else wrongSet.add(qid);
      store.wrongIds = Array.from(wrongSet);
    }

    persistSession();
    render();
  }

  function toggleFlag(qid) {
    if (!session) return;
    if (session.flags[qid]) delete session.flags[qid];
    else session.flags[qid] = true;
    persistSession();
    render();
  }

  // ---------- Overlays ----------
  function closeOverlays() {
    $popBackdrop.classList.add("hidden");
    $popover.classList.add("hidden");
    $drawerBackdrop.classList.add("hidden");
    $drawer.classList.add("hidden");
  }
  function togglePopover() {
    const isHidden = $popover.classList.contains("hidden");
    closeOverlays();
    if (isHidden) {
      renderPopover();
      $popBackdrop.classList.remove("hidden");
      $popover.classList.remove("hidden");
    }
  }
  function openDrawer(tab = drawerTab) {
    drawerTab = tab;
    closeOverlays();
    renderDrawer();
    $drawerBackdrop.classList.remove("hidden");
    $drawer.classList.remove("hidden");
  }

  function setMobilePalette(open) {
    mobilePaletteOpen = !!open;
    document.body.classList.toggle("palette-open", mobilePaletteOpen);
    $mobileFab.textContent = mobilePaletteOpen ? "✕" : "☰";
    const sb = document.querySelector(".sidebar");
    if (sb) sb.classList.toggle("mobile-open", mobilePaletteOpen);
  }

  $popBackdrop.addEventListener("click", closeOverlays);
  $drawerBackdrop.addEventListener("click", closeOverlays);
  $mobileFab.addEventListener("click", () => setMobilePalette(!mobilePaletteOpen));

  // Keyboard shortcuts in exam mode
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeOverlays(); return; }
    if (view !== "exam" || !session) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    const key = e.key.toLowerCase();
    if (store.prefs.layout === "single") {
      if (key === "arrowright") { moveSingle(1); return; }
      if (key === "arrowleft") { moveSingle(-1); return; }
    }
    const visible = getVisibleIndices();
    const activeIdx = visible.includes(session.currentIdx) ? session.currentIdx : visible[0];
    if (activeIdx === undefined) return;
    const item = session.items[activeIdx];
    if (key === "f") { toggleFlag(item.id); return; }
    const idxMap = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
    if (key in idxMap) {
      const optOrig = item.optOrder[idxMap[key]];
      if (typeof optOrig === "number") chooseOption(item.id, optOrig);
    }
  });

  function moveSingle(delta) {
    const visible = getVisibleIndices();
    if (!visible.length) return;
    let pos = visible.indexOf(session.currentIdx);
    if (pos < 0) pos = 0;
    pos = Math.max(0, Math.min(visible.length - 1, pos + delta));
    session.currentIdx = visible[pos];
    persistSession();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getVisibleIndices() {
    if (!session) return [];
    const indices = [];
    session.items.forEach((it, idx) => {
      if (filterMode === "flagged" && !session.flags[it.id]) return;
      if (filterMode === "wrong") {
        const q = Q_MAP[it.id].q;
        const ans = session.answers[it.id];
        const eff = getEffectiveAnswer(q);
        const canJudge = session.submitted || (store.prefs.grading === "instant" && typeof ans === "number");
        if (!canJudge || ans === eff) return;
      }
      indices.push(idx);
    });
    return indices;
  }

  // ---------- Render Topbar ----------
  function renderTopbar() {
    const themeIcon = store.theme === "dark" ? "☀️" : "🌙";
    if (view === "home") {
      const wrongCount = store.wrongIds.length;
      $topbar.innerHTML = `
        <div class="topbar-inner">
          <button class="btn btn-sm" id="btnHubHome" title="Về trang chủ chọn môn">← Trang chủ</button>
          <div class="top-actions">
            ${wrongCount > 0 ? `<button class="btn btn-sm btn-danger-soft" id="btnWrongTop" title="Ôn lại ${wrongCount} câu sai">✘ <span class="hide-sm">Ôn sai </span>(${wrongCount})</button>` : ""}
            <button class="btn btn-sm" id="btnGuideTop" title="Hướng dẫn sử dụng">Hướng dẫn</button>
            <button class="btn btn-sm" id="btnFormulaTop" title="Mở bảng công thức nhanh">📐 <span class="hide-sm">Công thức</span></button>
            <button class="btn btn-sm" id="btnSettings" title="Tùy chỉnh làm bài">⚙ <span class="hide-sm">Tùy chỉnh</span></button>
            <button class="btn btn-sm" id="btnTheme" title="Đổi giao diện Sáng / Tối">${themeIcon} <span class="hide-sm">${store.theme === "dark" ? "Sáng" : "Tối"}</span></button>
          </div>
        </div>
      `;
      document.getElementById("btnHubHome").onclick = goHubHome;
      document.getElementById("btnGuideTop").onclick = () => { if (window.openAppGuide) window.openAppGuide(0); };
      document.getElementById("btnFormulaTop").onclick = () => openDrawer("formulas");
      document.getElementById("btnSettings").onclick = togglePopover;
      document.getElementById("btnTheme").onclick = toggleTheme;
      const bw = document.getElementById("btnWrongTop");
      if (bw) bw.onclick = startWrongReview;
    } else {
      const answered = Object.keys(session.answers).length;
      const total = session.items.length;
      const pctDone = Math.round(answered / Math.max(1, total) * 100);
      const locked = session.lockFormulas && !session.submitted;
      $topbar.innerHTML = `
        <div class="topbar-inner">
          <div class="exam-top-left">
            <button class="btn btn-sm btn-icon" id="btnBack" title="Về trang chủ">←</button>
            <span class="exam-top-title" title="${escapeHtml(session.title)}">${escapeHtml(session.title)}</span>
            <span class="pill">${answered}/${total}</span>
            ${session.timeLimitSec && !session.submitted ? `<span class="top-timer ${session.remainingSec <= 300 ? "urgent" : ""}" id="topTimer">⏳ ${fmtTime(session.remainingSec)}</span>` : ""}
          </div>
          <div class="top-actions">
            <button class="btn btn-sm hide-exam-mob ${locked ? "btn-locked" : ""}" id="btnFormulaExam" title="${locked ? "Đang khóa trong chế độ thi nghiêm túc không tài liệu" : "Mở bảng công thức nhanh"}">
              ${locked ? "🔒" : "📐"} <span class="hide-sm">${locked ? "Khóa TL" : "Công thức"}</span>
            </button>
            <button class="btn btn-sm" id="btnSettings" title="Tùy chỉnh làm bài">⚙ <span class="hide-sm">Tùy chỉnh</span></button>
            ${session.submitted
              ? `<button class="btn btn-sm btn-primary hide-exam-mob" id="btnRestartTop">↻ <span class="hide-sm">Làm lại</span></button>`
              : `<button class="btn btn-sm btn-primary hide-exam-mob" id="btnSubmitTop">✔ <span class="hide-sm">Nộp bài</span></button>`}
            <button class="btn btn-sm btn-icon hide-exam-mob" id="btnTheme" title="Đổi giao diện">${themeIcon}</button>
          </div>
        </div>
        <div class="topbar-progress"><div class="topbar-progress-fill" style="width:${pctDone}%"></div></div>
      `;
      document.getElementById("btnBack").onclick = goHome;
      document.getElementById("btnFormulaExam").onclick = () => openDrawer("formulas");
      document.getElementById("btnSettings").onclick = togglePopover;
      document.getElementById("btnTheme").onclick = toggleTheme;
      const bs = document.getElementById("btnSubmitTop");
      if (bs) bs.onclick = requestSubmitExam;
      const br = document.getElementById("btnRestartTop");
      if (br) br.onclick = restartCurrent;
    }
  }

  // ---------- Render Home Dashboard ----------
  function renderHome() {
    document.body.classList.remove("in-exam");
    if ($mobileExamBar) { $mobileExamBar.classList.add("hidden"); $mobileExamBar.replaceChildren(); }
    const doneTopics = DATA.topics.filter(t => (store.stats[t.id]?.attempts || 0) > 0);
    const avgPct = doneTopics.length
      ? Math.round(doneTopics.reduce((s, t) => s + (store.stats[t.id].bestPct || 0), 0) / doneTopics.length)
      : 0;

    const b = store.builder;
    const poolSize = computeAvailablePool(b.mix);
    const hasRandomResume = !!store.savedSessions["random"];

    const examTopic = TOPIC_MAP["exam50"];
    const examSt = store.stats["exam50"];
    const examResume = !!store.savedSessions["exam50"];

    const gkHienTopic = TOPIC_MAP["gk_c78910"];
    const gkHienSt = store.stats["gk_c78910"];
    const gkHienMockSt = store.stats["gk_c78910_mock"];
    const gkHienResume = !!store.savedSessions["gk_c78910"];

    const dlTopics = DATA.topics.filter(t => t.group === "DL");
    const cbTopics = DATA.topics.filter(t => t.group === "CB");

    const renderTopicCard = (t) => {
      const st = store.stats[t.id];
      const inProg = !!store.savedSessions[t.id];
      const attempts = st?.attempts || 0;
      const chips = [
        inProg ? `<span class="chip resume">Đang làm dở</span>` : "",
        (st && attempts > 0) ? `<span class="chip best">✓ ${st.bestScore}/${st.bestTotal} (${st.bestPct}%)</span>` : ""
      ].filter(Boolean).join("");
      return `
        <article class="exam-card">
          <div>
            <div class="card-top">
              <h3 class="card-title">${escapeHtml(t.title)}</h3>
              <span class="card-count">${t.questions.length} câu</span>
            </div>
            ${chips ? `<div class="card-chips" style="margin-top:8px">${chips}</div>` : ""}
          </div>
          <div class="card-foot">
            <button class="btn btn-sm ${inProg ? "btn-primary" : ""}" data-start-topic="${t.id}">
              ${inProg ? "▶ Tiếp tục" : "▶ Bắt đầu"}
            </button>
            ${inProg ? `<button class="btn btn-sm" data-fresh-topic="${t.id}" title="Làm lại từ đầu">↻</button>` : ""}
          </div>
        </article>
      `;
    };

    $app.innerHTML = `
      <section class="hero">
        <div class="hero-top-row">
          <h1>Đo Lường &amp; Cảm Biến</h1>
          <span class="card-count">SEME431744 · Không tài liệu</span>
        </div>
        <div class="hero-inline-stats">
          <span>Kho <strong>${DATA.meta.totalQuestions} câu</strong></span>
          <span>Đã làm <strong>${doneTopics.length}/${DATA.meta.totalTopics}</strong></span>
          ${doneTopics.length ? `<span>Điểm TB <strong>${avgPct}%</strong></span>` : ""}
        </div>
      </section>

      <section class="builder-card ${mixExpandedMobile ? "" : "mobile-collapsed"}">
        <div class="builder-head" style="margin-bottom:8px">
          <div class="builder-title">Trộn đề ngẫu nhiên</div>
          <button class="btn btn-sm builder-toggle-btn" id="btnToggleMixMobile">${mixExpandedMobile ? "Thu gọn ▴" : "Tùy chỉnh ▾"}</button>
        </div>

        <div class="builder-body">
          <div class="builder-row">
            <div class="ctrl-group">
              <label class="ctrl-lbl">Số câu (Kho đang chọn: ${poolSize})</label>
              <div class="seg" id="segCount">
                ${[15, 20, 30, 40, 50].map(n => `<button data-count="${n}" class="${b.count === n ? "active" : ""}">${n} câu</button>`).join("")}
              </div>
            </div>
            <div class="ctrl-group">
              <label class="ctrl-lbl">Thời gian làm bài</label>
              <div class="seg" id="segMin">
                ${[[0, "Không giới hạn"], [20, "20 phút"], [30, "30 phút"], [45, "45 phút"], [75, "75 phút"]].map(([m, lbl]) =>
                  `<button data-min="${m}" class="${b.minutes === m ? "active" : ""}">${lbl}</button>`
                ).join("")}
              </div>
            </div>
          </div>

          <div class="ctrl-group">
            <label class="ctrl-lbl">Chuyên đề trộn</label>
            <div class="mix-quick">
              <button class="btn btn-sm" id="btnMixAll">C1–C12</button>
              <button class="btn btn-sm" id="btnMixDL">Đo lường (C1–6)</button>
              <button class="btn btn-sm" id="btnMixCB">Cảm biến (C7–12)</button>
              ${gkHienTopic ? `<button class="btn btn-sm btn-amber-soft" id="btnMixGkHien">GK C7–10</button>` : ""}
              <button class="btn btn-sm btn-gradient" id="btnOfficialPreset">Chuẩn CK 50c/75p</button>
            </div>
            <div class="chk-grid" id="mixChecks">
              ${DATA.topics.map(t => {
                const checked = b.mix.includes(t.id);
                return `
                  <label class="chk-pill ${checked ? "checked" : ""}">
                    <input type="checkbox" data-mix="${t.id}" ${checked ? "checked" : ""} />
                    ${escapeHtml(t.short)} (${t.questions.length})
                  </label>
                `;
              }).join("")}
            </div>
          </div>

          <label class="strict-row">
            <input type="checkbox" id="chkStrict" ${b.strict ? "checked" : ""} />
            <span>Khóa ngăn kéo công thức khi thi thử</span>
          </label>
        </div>

        <div class="builder-foot">
          <span class="builder-summary"><strong>${Math.min(b.count, poolSize || b.count)} câu</strong> · ${b.minutes ? `${b.minutes} phút` : "Không giới hạn"} · ${b.mix.length} phần${b.strict ? " · Khóa TL" : ""}</span>
          <div class="builder-actions">
            ${hasRandomResume ? `<button class="btn btn-sm" id="btnResumeRandom">▶ Tiếp tục</button>` : ""}
            <button class="btn btn-sm btn-gradient" id="btnStartRandom">Vào thi</button>
          </div>
        </div>
      </section>

      <div class="section-head">
        <h2 class="section-title">Đề thi trọng tâm</h2>
      </div>
      <div class="featured-stack">
        ${gkHienTopic ? `
        <section class="featured-card" style="--feat-accent:#b45309">
          <div class="featured-info">
            <h3>${escapeHtml(gkHienTopic.title)}</h3>
            <p>${gkHienTopic.questions.length} câu chuẩn Slide Thầy Hiền (C7–C10)</p>
            ${(gkHienResume || (gkHienSt && gkHienSt.attempts > 0) || (gkHienMockSt && gkHienMockSt.attempts > 0)) ? `
            <div class="card-chips" style="margin-top:8px">
              ${gkHienResume ? `<span class="chip resume">Đang làm dở</span>` : ""}
              ${gkHienSt && gkHienSt.attempts > 0 ? `<span class="chip best">Full: ${gkHienSt.bestPct}%</span>` : ""}
              ${gkHienMockSt && gkHienMockSt.attempts > 0 ? `<span class="chip best">40c: ${gkHienMockSt.bestPct}%</span>` : ""}
            </div>` : ""}
          </div>
          <div class="featured-right">
            ${gkHienResume ? `<button class="btn btn-sm" data-fresh-topic="gk_c78910">↻</button>` : ""}
            <button class="btn btn-sm" data-start-topic="gk_c78910">${gkHienResume ? "▶ Tiếp tục" : `Ôn ${gkHienTopic.questions.length} câu`}</button>
            <button class="btn btn-sm btn-amber" id="btnStartGkHienMock">Thi 40c / 45p</button>
          </div>
        </section>
        ` : ""}

        <section class="featured-card" style="--feat-accent:#0f766e">
          <div class="featured-info">
            <h3>${escapeHtml(examTopic.title)}</h3>
            <p>50 câu / 75 phút · Khóa công thức như phòng thi</p>
            ${(examResume || (examSt && examSt.attempts > 0)) ? `
            <div class="card-chips" style="margin-top:8px">
              ${examResume ? `<span class="chip resume">Đang làm dở</span>` : ""}
              ${examSt && examSt.attempts > 0 ? `<span class="chip best">✓ ${examSt.bestScore}/${examSt.bestTotal} (${examSt.bestPct}%)</span>` : ""}
            </div>` : ""}
          </div>
          <div class="featured-right">
            ${examResume ? `<button class="btn btn-sm" data-fresh-topic="exam50">↻</button>` : ""}
            <button class="btn btn-sm btn-gradient" data-start-topic="exam50">${examResume ? "▶ Tiếp tục" : "Thi thử 50 câu"}</button>
          </div>
        </section>
      </div>

      <div class="section-head">
        <h2 class="section-title">Phần A · Đo lường điện (C1–C6)</h2>
        <span class="card-count">${dlTopics.reduce((s, t) => s + t.questions.length, 0)} câu</span>
      </div>
      <section class="topic-grid">
        ${dlTopics.map(renderTopicCard).join("")}
      </section>

      <div class="section-head">
        <h2 class="section-title">Phần B · Cảm biến (C7–C12)</h2>
        <span class="card-count">${cbTopics.reduce((s, t) => s + t.questions.length, 0)} câu</span>
      </div>
      <section class="topic-grid">
        ${cbTopics.map(renderTopicCard).join("")}
      </section>
    `;

    const btmm = document.getElementById("btnToggleMixMobile");
    if (btmm) btmm.onclick = () => { mixExpandedMobile = !mixExpandedMobile; renderHome(); };

    // Bind builder events
    document.querySelectorAll("#segCount button").forEach(btn => {
      btn.onclick = () => { store.builder.count = Number(btn.dataset.count); saveStore(); renderHome(); };
    });
    document.querySelectorAll("#segMin button").forEach(btn => {
      btn.onclick = () => { store.builder.minutes = Number(btn.dataset.min); saveStore(); renderHome(); };
    });
    document.querySelectorAll("#mixChecks input").forEach(inp => {
      inp.onchange = () => {
        const id = inp.dataset.mix;
        const set = new Set(store.builder.mix);
        if (inp.checked) set.add(id); else set.delete(id);
        store.builder.mix = Array.from(set);
        saveStore();
        renderHome();
      };
    });
    document.getElementById("btnMixAll").onclick = () => {
      store.builder.mix = DATA.topics.filter(t => t.group !== "EXAM").map(t => t.id);
      saveStore(); renderHome();
    };
    document.getElementById("btnMixDL").onclick = () => {
      store.builder.mix = DATA.topics.filter(t => t.group === "DL").map(t => t.id);
      saveStore(); renderHome();
    };
    document.getElementById("btnMixCB").onclick = () => {
      store.builder.mix = DATA.topics.filter(t => t.group === "CB").map(t => t.id);
      saveStore(); renderHome();
    };
    const bGkMix = document.getElementById("btnMixGkHien");
    if (bGkMix) bGkMix.onclick = () => {
      store.builder.mix = ["gk_c78910"];
      store.builder.count = 40;
      store.builder.minutes = 45;
      saveStore(); renderHome();
    };
    document.getElementById("chkStrict").onchange = (e) => {
      store.builder.strict = e.target.checked;
      saveStore(); renderHome();
    };
    document.getElementById("btnOfficialPreset").onclick = startOfficialPreset;
    const bGkMock = document.getElementById("btnStartGkHienMock");
    if (bGkMock) bGkMock.onclick = startGkHienMock;
    document.getElementById("btnStartRandom").onclick = startRandomExam;
    const br = document.getElementById("btnResumeRandom");
    if (br) br.onclick = resumeRandom;

    document.querySelectorAll("[data-start-topic]").forEach(btn => {
      btn.onclick = () => startTopic(btn.dataset.startTopic);
    });
    document.querySelectorAll("[data-fresh-topic]").forEach(btn => {
      btn.onclick = () => startFreshTopic(btn.dataset.freshTopic);
    });
  }

  // ---------- Render Question Card ----------
  function renderClusterBox(q, compact = false) {
    const svgHtml = q.clusterSvg && DATA.svgs[q.clusterSvg]
      ? `<div class="diagram-wrap">${DATA.svgs[q.clusterSvg]}</div>` : "";
    return `
      <div class="cluster-card ${compact ? "compact" : ""}">
        <div class="cluster-head">🔗 ${escapeHtml(q.clusterTitle || "Bài toán chùm")}</div>
        <div class="cluster-stem">${q.clusterStem || ""}</div>
        ${svgHtml}
      </div>
    `;
  }

  function renderQuestionCard(idx, item, showClusterCompact = false) {
    const q = Q_MAP[item.id].q;
    const chosen = session.answers[item.id];
    const eff = getEffectiveAnswer(q);
    const flagged = !!session.flags[item.id];
    const revealed = session.submitted || (store.prefs.grading === "instant" && typeof chosen === "number");
    const partLabel = q.part === "TT" ? "Tính toán" : (q.part === "LT_CB" ? "LT Cảm biến" : "LT Đo lường");
    const hasErrata = typeof q.origAnswer === "number" || !!q.warnNote;

    const svgHtml = q.svg && DATA.svgs[q.svg]
      ? `<div class="diagram-wrap">${DATA.svgs[q.svg]}<div class="zoom-hint">🔍 Chạm vào hình để phóng to</div></div>` : "";
    const stemImgsHtml = q.imgs && q.imgs.length
      ? q.imgs.map(src => `<img class="stem-img" src="${src}" alt="Hình minh họa" loading="lazy" />`).join("") + `<div class="zoom-hint">🔍 Chạm vào ảnh để phóng to</div>` : "";
    const hintText = q.hint || "";
    const hintOn = !!hintsOpen[item.id];

    const optsHtml = item.optOrder.map((origIdx, dispIdx) => {
      const cls = ["opt-item"];
      if (revealed) {
        cls.push("locked");
        if (origIdx === eff) cls.push("correct");
        else if (origIdx === chosen) cls.push("wrong");
      } else if (origIdx === chosen) {
        cls.push("selected");
      }
      return `
        <button class="${cls.join(" ")}" data-choose="${item.id}" data-opt="${origIdx}" ${revealed ? "disabled" : ""}>
          <span class="opt-badge">${LABELS[dispIdx]}</span>
          <span class="opt-content">${getOptionText(q.options[origIdx])}</span>
        </button>
      `;
    }).join("");

    let explainHtml = "";
    if (revealed) {
      const tip = getTip(q);
      const isRight = chosen === eff;
      const body = q.explain || `Đáp án đúng là <strong>${LABELS[item.optOrder.indexOf(eff)].toUpperCase()}</strong>.`;
      explainHtml = `
        <div class="explain">
          <div class="explain-title">${isRight ? "✔ Chính xác" : (typeof chosen === "number" ? "✘ Chưa đúng" : "○ Chưa chọn")} · C${q.ch || "?"}</div>
          <div>${body}</div>
          ${tip ? `<div class="tip-box"><strong>Mẹo nhớ:</strong> ${safeMathHtml(tip)}</div>` : ""}
          ${q.warnNote ? `<div class="warn-note">⚠ ${safeMathHtml(q.warnNote)}</div>` : ""}
        </div>
      `;
    }

    const metaParts = [`C${q.ch || "?"}`];
    if (q.part === "TT") metaParts.push("Tính toán");
    if (hasErrata && store.prefs.showOrig) metaParts.push("Đề gốc");

    return `
      ${showClusterCompact && q.clusterId ? renderClusterBox(q, true) : ""}
      <article class="q-card ${q.clusterId && !showClusterCompact ? "in-cluster" : ""}" id="q-${idx}">
        <div class="q-head">
          <div class="q-tags">
            <span class="q-num">Câu ${idx + 1}</span>
            <span class="q-meta-subtle">· ${metaParts.join(" · ")}</span>
          </div>
          <div class="q-head-actions">
            ${(!revealed && hintText) ? `<button class="hint-btn ${hintOn ? "active" : ""}" data-hint="${item.id}" title="Gợi ý tư duy">💡 Gợi ý</button>` : ""}
            <button class="flag-btn ${flagged ? "flagged" : ""}" data-flag="${item.id}" title="Gắn cờ xem lại">${flagged ? "⚑" : "⚐"}</button>
          </div>
        </div>
        <div class="q-stem">${q.text}</div>
        ${(!revealed && hintOn && hintText) ? `<div class="hint-box">💡 <strong>Gợi ý:</strong> ${safeMathHtml(hintText)}</div>` : ""}
        ${svgHtml}
        ${stemImgsHtml}
        <div class="opt-list" style="margin-top:12px">${optsHtml}</div>
        ${explainHtml}
      </article>
    `;
  }

  // ---------- Render Exam Workspace ----------
  function renderExam() {
    document.body.classList.add("in-exam");
    const visible = getVisibleIndices();
    const isSingle = store.prefs.layout === "single";
    const total = session.items.length;
    const answered = Object.keys(session.answers).length;
    const flagCount = Object.keys(session.flags).length;

    let wrongCount = 0;
    const bd = { LT_DL: [0, 0], LT_CB: [0, 0], TT: [0, 0] };
    let score = 0;
    session.items.forEach(it => {
      const q = Q_MAP[it.id].q;
      const ans = session.answers[it.id];
      const eff = getEffectiveAnswer(q);
      const pKey = q.part || "LT_DL";
      bd[pKey][1] += 1;
      const canJudge = session.submitted || (store.prefs.grading === "instant" && typeof ans === "number");
      if (canJudge) {
        if (ans === eff) { score++; bd[pKey][0]++; }
        else wrongCount++;
      }
    });

    // Main content
    let mainHtml = "";
    if (filterMode !== "all") {
      const label = filterMode === "flagged" ? `⚑ Câu gắn cờ (${visible.length})` : `✘ Câu sai / bỏ trống (${visible.length})`;
      mainHtml += `
        <div class="filter-notice">
          <span>Đang lọc: ${label}</span>
          <button class="btn btn-sm" id="btnShowAll">Hiện tất cả</button>
        </div>
      `;
    }

    if (!visible.length) {
      mainHtml += `<div class="q-card" style="text-align:center;color:var(--muted);padding:34px">Không có câu hỏi nào khớp bộ lọc hiện tại.</div>`;
    } else if (isSingle) {
      const activeIdx = visible.includes(session.currentIdx) ? session.currentIdx : visible[0];
      session.currentIdx = activeIdx;
      const pos = visible.indexOf(activeIdx);
      mainHtml += renderQuestionCard(activeIdx, session.items[activeIdx], true);
      mainHtml += `
        <div class="single-nav">
          <button class="btn" id="btnPrev" ${pos === 0 ? "disabled" : ""}>← Câu trước</button>
          <span class="pill">${pos + 1} / ${visible.length}</span>
          <button class="btn btn-primary" id="btnNext" ${pos >= visible.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
        </div>
      `;
    } else {
      let lastCluster = null;
      visible.forEach(idx => {
        const it = session.items[idx];
        const q = Q_MAP[it.id].q;
        if (q.clusterId && q.clusterId !== lastCluster) {
          mainHtml += renderClusterBox(q, false);
          lastCluster = q.clusterId;
        } else if (!q.clusterId) {
          lastCluster = null;
        }
        mainHtml += renderQuestionCard(idx, it, false);
      });
    }

    if (!session.submitted) {
      mainHtml += `
        <div class="submit-bar">
          <button class="btn btn-gradient" id="btnSubmitBottom">✔ Nộp bài &amp; Xem đáp án (${answered}/${total})</button>
        </div>
      `;
    }

    // Score banner (when submitted)
    let scoreBannerHtml = "";
    if (session.submitted) {
      const point10 = total ? ((score / total) * 10).toFixed(2) : "0.00";
      const pct = total ? Math.round((score / total) * 100) : 0;
      const parts = [
        ["LT Đo lường (C1–6)", bd.LT_DL],
        ["LT Cảm biến (C7–12)", bd.LT_CB],
        ["Tính toán / Chùm", bd.TT],
      ].filter(([, [, tot]]) => tot > 0);
      scoreBannerHtml = `
        <div class="score-banner main-score-card">
          <div class="score-main">${score} / ${total} (${point10} đ)</div>
          <div class="score-sub">Tỉ lệ đúng: ${pct}% · Sai/bỏ trống: ${wrongCount}</div>
          <div class="breakdown">
            ${parts.map(([lbl, [ok, tot]]) => `
              <div class="bd-row">
                <div class="bd-top"><span>${lbl}</span><span>${ok}/${tot}</span></div>
                <div class="bd-bar"><div class="bd-fill" style="width:${Math.round((ok / tot) * 100)}%"></div></div>
              </div>
            `).join("")}
          </div>
          <div class="score-actions">
            <button class="btn btn-sm ${filterMode === "all" ? "btn-primary" : ""}" data-filter="all">Tất cả (${total})</button>
            ${wrongCount > 0 ? `<button class="btn btn-sm ${filterMode === "wrong" ? "btn-primary" : ""}" data-filter="wrong">✘ Câu sai (${wrongCount})</button>` : ""}
            ${flagCount > 0 ? `<button class="btn btn-sm ${filterMode === "flagged" ? "btn-primary" : ""}" data-filter="flagged">⚑ Gắn cờ (${flagCount})</button>` : ""}
            <button class="btn btn-sm" id="btnRestartMain">↻ Làm lại</button>
          </div>
        </div>
      `;
    }

    // Sidebar palette
    const dotsHtml = session.items.map((it, idx) => {
      const q = Q_MAP[it.id].q;
      const ans = session.answers[it.id];
      const eff = getEffectiveAnswer(q);
      const cls = ["nav-dot"];
      if (isSingle && idx === session.currentIdx) cls.push("current");
      if (session.flags[it.id]) cls.push("flagged");
      const canJudge = session.submitted || (store.prefs.grading === "instant" && typeof ans === "number");
      if (canJudge) cls.push(ans === eff ? "ok" : "bad");
      else if (typeof ans === "number") cls.push("done");
      return `<button class="${cls.join(" ")}" data-jump="${idx}">${idx + 1}</button>`;
    }).join("");

    $app.innerHTML = `
      <div class="exam-layout">
        <div class="exam-main">${scoreBannerHtml}${mainHtml}</div>
        <aside class="sidebar ${mobilePaletteOpen ? "mobile-open" : ""}">
          ${session.timeLimitSec && !session.submitted ? `
            <div class="sidebar-timer" id="sidebarTimer">
              <div class="timer-lbl">⏳ Thời gian còn lại</div>
              <div class="timer-val" id="sidebarTimerVal">${fmtTime(session.remainingSec)}</div>
            </div>
          ` : ""}
          ${scoreBannerHtml}
          <h3 class="pal-title">Bảng câu hỏi (${total})</h3>
          <div class="pal-filters">
            <button class="pal-filter ${filterMode === "all" ? "active" : ""}" data-filter="all">Tất cả</button>
            <button class="pal-filter ${filterMode === "flagged" ? "active" : ""}" data-filter="flagged">⚑ ${flagCount}</button>
            ${(session.submitted || wrongCount > 0) ? `<button class="pal-filter ${filterMode === "wrong" ? "active" : ""}" data-filter="wrong">✘ ${wrongCount}</button>` : ""}
          </div>
          <div class="nav-grid">${dotsHtml}</div>
          <div class="pal-legend">🟦 Đã chọn · 🟩 Đúng · 🟥 Sai · 🟡 Cờ</div>
          ${session.submitted ? `
            <div style="display:flex;flex-direction:column;gap:7px;margin-top:12px">
              <button class="btn btn-sm btn-primary" id="btnRestartSide">↻ Làm lại đề này</button>
              <button class="btn btn-sm" id="btnHomeSide">← Về trang chủ</button>
            </div>
          ` : ""}
        </aside>
      </div>
    `;

    // Mobile Thumb-Zone Bottom Bar
    $mobileFab.classList.remove("hidden");
    if ($mobileExamBar) {
      $mobileExamBar.classList.remove("hidden");
      const lockedMob = session.lockFormulas && !session.submitted;
      if (isSingle && visible.length) {
        const activeIdx = visible.includes(session.currentIdx) ? session.currentIdx : visible[0];
        const pos = visible.indexOf(activeIdx);
        const curIt = session.items[activeIdx];
        const curQ = Q_MAP[curIt.id].q;
        const curRev = session.submitted || (store.prefs.grading === "instant" && typeof session.answers[curIt.id] === "number");
        const curHintOn = !!hintsOpen[curIt.id];
        $mobileExamBar.innerHTML = `
          <button class="mbar-btn" id="mbarPrev" ${pos === 0 ? "disabled" : ""}>← Trước</button>
          <button class="mbar-btn" id="mbarPal">📋 ${pos + 1}/${visible.length}</button>
          ${(!curRev && curQ.hint)
            ? `<button class="mbar-btn ${curHintOn ? "hint-on" : ""}" id="mbarHint">💡 Gợi ý</button>`
            : `<button class="mbar-btn ${lockedMob ? "btn-locked" : ""}" id="mbarForm">${lockedMob ? "🔒 Khóa TL" : "📐 Công thức"}</button>`}
          ${pos < visible.length - 1
            ? `<button class="mbar-btn primary" id="mbarNext">Tiếp →</button>`
            : (!session.submitted
                ? `<button class="mbar-btn primary" id="mbarSubmit">✔ Nộp bài</button>`
                : `<button class="mbar-btn primary" id="mbarRestart">↻ Làm lại</button>`)}
        `;
        const mp = document.getElementById("mbarPrev"); if (mp) mp.onclick = () => moveSingle(-1);
        const mn = document.getElementById("mbarNext"); if (mn) mn.onclick = () => moveSingle(1);
        const mpal = document.getElementById("mbarPal"); if (mpal) mpal.onclick = () => setMobilePalette(!mobilePaletteOpen);
        const mh = document.getElementById("mbarHint"); if (mh) mh.onclick = () => { hintsOpen[curIt.id] = !hintsOpen[curIt.id]; renderExam(); };
        const mf = document.getElementById("mbarForm"); if (mf) mf.onclick = () => openDrawer("formulas");
        const ms = document.getElementById("mbarSubmit"); if (ms) ms.onclick = requestSubmitExam;
        const mr = document.getElementById("mbarRestart"); if (mr) mr.onclick = restartCurrent;
      } else {
        $mobileExamBar.innerHTML = `
          <button class="mbar-btn" id="mbarPal">📋 Bảng câu (${answered}/${total})</button>
          <button class="mbar-btn ${lockedMob ? "btn-locked" : ""}" id="mbarForm">${lockedMob ? "🔒 Khóa TL" : "📐 Công thức"}</button>
          ${!session.submitted
            ? `<button class="mbar-btn primary" id="mbarSubmit">✔ Nộp bài</button>`
            : `<button class="mbar-btn primary" id="mbarRestart">↻ Làm lại</button>`}
        `;
        const mpal = document.getElementById("mbarPal"); if (mpal) mpal.onclick = () => setMobilePalette(!mobilePaletteOpen);
        const mf = document.getElementById("mbarForm"); if (mf) mf.onclick = () => openDrawer("formulas");
        const ms = document.getElementById("mbarSubmit"); if (ms) ms.onclick = requestSubmitExam;
        const mr = document.getElementById("mbarRestart"); if (mr) mr.onclick = restartCurrent;
      }
    }
    updateTimerUI();

    // Bind events
    document.querySelectorAll("[data-choose]").forEach(btn => {
      btn.onclick = () => chooseOption(btn.dataset.choose, Number(btn.dataset.opt));
    });
    document.querySelectorAll("[data-flag]").forEach(btn => {
      btn.onclick = () => toggleFlag(btn.dataset.flag);
    });
    document.querySelectorAll("[data-hint]").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.hint;
        hintsOpen[id] = !hintsOpen[id];
        renderExam();
      };
    });
    document.querySelectorAll(".stem-img").forEach(img => {
      img.onclick = () => openLightbox(`<img src="${img.getAttribute("src")}" alt="Hình phóng to" />`, "Ảnh minh họa");
    });
    document.querySelectorAll(".diagram-wrap svg").forEach(svg => {
      svg.onclick = () => openLightbox(svg.outerHTML, "Sơ đồ mạch / Dao động ký");
    });
    document.querySelectorAll("[data-filter]").forEach(btn => {
      btn.onclick = () => {
        filterMode = btn.dataset.filter;
        const vis = getVisibleIndices();
        if (vis.length && !vis.includes(session.currentIdx)) session.currentIdx = vis[0];
        render();
      };
    });
    document.querySelectorAll("[data-jump]").forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.jump);
        setMobilePalette(false);
        if (isSingle) {
          filterMode = "all";
          session.currentIdx = idx;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          if (filterMode !== "all") { filterMode = "all"; render(); }
          const el = document.getElementById(`q-${idx}`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      };
    });
    const bsa = document.getElementById("btnShowAll");
    if (bsa) bsa.onclick = () => { filterMode = "all"; render(); };
    const bp = document.getElementById("btnPrev");
    if (bp) bp.onclick = () => moveSingle(-1);
    const bn = document.getElementById("btnNext");
    if (bn) bn.onclick = () => moveSingle(1);
    const bsb = document.getElementById("btnSubmitBottom");
    if (bsb) bsb.onclick = requestSubmitExam;
    const brm = document.getElementById("btnRestartMain");
    if (brm) brm.onclick = restartCurrent;
    const brs = document.getElementById("btnRestartSide");
    if (brs) brs.onclick = restartCurrent;
    const bhs = document.getElementById("btnHomeSide");
    if (bhs) bhs.onclick = goHome;
  }

  // ---------- Render Settings Popover ----------
  function renderPopover() {
    const p = store.prefs;
    $popover.innerHTML = `
      <div class="pop-sec">
        <div class="pop-lbl">Chế độ chấm điểm</div>
        <div class="pop-seg seg">
          <button data-g="submit" class="${p.grading === "submit" ? "active" : ""}">📝 Gửi mới chấm</button>
          <button data-g="instant" class="${p.grading === "instant" ? "active" : ""}">⚡ Xem ngay</button>
        </div>
      </div>
      <div class="pop-sec">
        <div class="pop-lbl">Kiểu hiển thị</div>
        <div class="pop-seg seg">
          <button data-l="list" class="${p.layout === "list" ? "active" : ""}">📋 Danh sách</button>
          <button data-l="single" class="${p.layout === "single" ? "active" : ""}">📄 Từng câu</button>
        </div>
      </div>
      <div class="pop-sec">
        <div class="pop-lbl">Cỡ chữ &amp; Giao diện</div>
        <div class="pop-seg-3 seg" style="margin-bottom:6px">
          <button data-fs="sm" class="${p.fontScale === "sm" ? "active" : ""}">A−</button>
          <button data-fs="md" class="${(p.fontScale || "md") === "md" ? "active" : ""}">A</button>
          <button data-fs="lg" class="${p.fontScale === "lg" ? "active" : ""}">A+</button>
        </div>
        <div class="pop-seg seg">
          <button data-th="light" class="${store.theme !== "dark" ? "active" : ""}">☀️ Sáng</button>
          <button data-th="dark" class="${store.theme === "dark" ? "active" : ""}">🌙 Tối</button>
        </div>
      </div>
      <div class="pop-sec">
        <div class="pop-lbl">Tùy chọn câu hỏi</div>
        <label class="pop-chk"><input type="checkbox" id="popShuffleQ" ${p.shuffleQ ? "checked" : ""} /> Trộn câu hỏi (giữ liền chùm)</label>
        <label class="pop-chk"><input type="checkbox" id="popShuffleO" ${p.shuffleO ? "checked" : ""} /> Trộn thứ tự đáp án A–D</label>
        <label class="pop-chk"><input type="checkbox" id="popShowOrig" ${p.showOrig ? "checked" : ""} /> Xem bản đề gốc (chưa hiệu đính)</label>
        <label class="pop-chk"><input type="checkbox" id="popLockF" ${session.lockFormulas ? "checked" : ""} /> Khóa Ngăn kéo công thức</label>
      </div>
      <div class="pop-sec">
        <div class="kbd-hint">Phím tắt: <kbd>A–D</kbd> / <kbd>1–4</kbd> chọn · <kbd>←</kbd><kbd>→</kbd> chuyển câu · <kbd>F</kbd> gắn cờ</div>
      </div>
      <div class="pop-sec">
        <button class="btn btn-sm btn-danger-soft" style="width:100%" id="popRestart">↻ Làm lại đề này</button>
      </div>
    `;
    $popover.querySelectorAll("[data-g]").forEach(btn => {
      btn.onclick = () => { pushSharedPrefs({ grading: btn.dataset.g }); renderPopover(); render(); };
    });
    $popover.querySelectorAll("[data-l]").forEach(btn => {
      btn.onclick = () => { pushSharedPrefs({ layout: btn.dataset.l }); renderPopover(); render(); };
    });
    $popover.querySelectorAll("[data-fs]").forEach(btn => {
      btn.onclick = () => { pushSharedPrefs({ fontScale: btn.dataset.fs }); applyFontScale(); renderPopover(); };
    });
    $popover.querySelectorAll("[data-th]").forEach(btn => {
      btn.onclick = () => { if (store.theme !== btn.dataset.th) { toggleTheme(); renderPopover(); } };
    });
    document.getElementById("popShuffleQ").onchange = (e) => {
      pushSharedPrefs({ shuffleQ: e.target.checked });
      if (session && !session.submitted) {
        const qs = session.items.map(it => Q_MAP[it.id].q);
        session.items = buildOrderedItems(qs, store.prefs.shuffleQ, store.prefs.shuffleO);
        persistSession();
        render();
      }
    };
    document.getElementById("popShuffleO").onchange = (e) => {
      pushSharedPrefs({ shuffleO: e.target.checked });
      if (session && !session.submitted) {
        session.items.forEach(it => { it.optOrder = buildOptOrderForQ(Q_MAP[it.id].q, store.prefs.shuffleO); });
        persistSession();
        render();
      }
    };
    document.getElementById("popShowOrig").onchange = (e) => {
      pushSharedPrefs({ showOrig: e.target.checked }); render();
    };
    document.getElementById("popLockF").onchange = (e) => {
      store.prefs.lockFormulas = e.target.checked;
      saveStore();
      if (session) { session.lockFormulas = e.target.checked; persistSession(); renderTopbar(); }
    };
    document.getElementById("popRestart").onclick = () => { closeOverlays(); restartCurrent(); };
  }

  // ---------- Render Formula & Traps Drawer ----------
  function renderDrawer() {
    const locked = view === "exam" && session && session.lockFormulas && !session.submitted;
    let bodyHtml = "";
    if (locked) {
      bodyHtml = `
        <div style="text-align:center;padding:42px 16px">
          <div style="font-size:44px;margin-bottom:10px">🔒</div>
          <h3 style="font-family:var(--font-heading);margin:0 0 8px">Đang ở chế độ thi không tài liệu</h3>
          <p style="color:var(--muted);font-size:13.5px;margin:0 0 18px">
            Đề thi cuối kỳ SEME431744 không được sử dụng tài liệu giấy. Ngăn kéo công thức sẽ tự mở khóa ngay sau khi bạn nộp bài!
          </p>
          <button class="btn btn-sm" id="btnUnlockDrawer">Mở tạm để ôn tập</button>
        </div>
      `;
    } else if (drawerTab === "formulas") {
      bodyHtml = DATA.formulas.map(sec => `
        <div class="f-cat">
          <h4>${safeMathHtml(sec.cat)}</h4>
          ${sec.items.map(([name, eq, note]) => `
            <div class="f-item">
              <div class="f-name">${safeMathHtml(name)}</div>
              <div class="f-eq">${eq}</div>
              <div class="f-note">💡 ${note}</div>
            </div>
          `).join("")}
        </div>
      `).join("");
    } else {
      bodyHtml = DATA.traps.map((tr, i) => `
        <div class="trap-item">
          <span>${i + 1}.</span>
          <span>${safeMathHtml(tr)}</span>
        </div>
      `).join("");
    }

    $drawer.innerHTML = `
      <div class="drawer-handle" id="drawerHandle"></div>
      <div class="drawer-head">
        <h2>📐 Tra cứu nhanh ĐLCB</h2>
        <button class="btn btn-sm btn-icon" id="btnCloseDrawer" aria-label="Đóng">✕</button>
      </div>
      ${locked ? "" : `
        <div class="drawer-tabs seg">
          <button class="${drawerTab === "formulas" ? "active" : ""}" id="tabFormulas">Công thức C1–12</button>
          <button class="${drawerTab === "traps" ? "active" : ""}" id="tabTraps">⚠ 10 Bẫy mất điểm</button>
        </div>
      `}
      <div class="drawer-body">${bodyHtml}</div>
    `;
    const dh = document.getElementById("drawerHandle");
    if (dh) dh.onclick = closeOverlays;
    document.getElementById("btnCloseDrawer").onclick = closeOverlays;
    const u = document.getElementById("btnUnlockDrawer");
    if (u) u.onclick = () => { store.prefs.lockFormulas = false; saveStore(); session.lockFormulas = false; persistSession(); renderTopbar(); renderDrawer(); };
    const tf = document.getElementById("tabFormulas");
    if (tf) tf.onclick = () => { drawerTab = "formulas"; renderDrawer(); };
    const tt = document.getElementById("tabTraps");
    if (tt) tt.onclick = () => { drawerTab = "traps"; renderDrawer(); };
  }

  // Horizontal swipe gesture for single-question mode on touch devices
  (() => {
    let sx = 0, sy = 0, tracking = false;
    document.addEventListener("touchstart", e => {
      if (view !== "exam" || !session || store.prefs.layout !== "single") return;
      if (!$drawer.classList.contains("hidden") || ($lightbox && !$lightbox.classList.contains("hidden"))) return;
      if (e.touches.length !== 1 || e.target.closest(".sidebar, .formula-drawer, .diagram-wrap")) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      tracking = true;
    }, { passive: true });
    document.addEventListener("touchend", e => {
      if (!tracking) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        moveSingle(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeLightbox();
    });
  })();

  // ---------- Main Render ----------
  function render() {
    renderTopbar();
    if (view === "home") renderHome();
    else renderExam();
    notifyHub();
  }

  applyFontScale();
  render();
})();
