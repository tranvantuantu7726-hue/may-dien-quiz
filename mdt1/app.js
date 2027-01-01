/* Mạch Điện Tử 1 HCMUTE (ELEC230262) — 100% Trắc Nghiệm Static SPA */
(() => {
  const DATA = window.MDT1_DATA;
  const STORE_KEY = "mdt1_ute_quiz_v1";
  const SHARED_PREFS_KEY = "ute_quiz_shared_prefs_v1";
  const LABELS = ["a", "b", "c", "d"];

  const CAT_LABELS = {
    bandan: "Bán dẫn / P–N",
    diode: "Diode & Mạch",
    bjt: "BJT & KĐ nhỏ",
    datasheet: "Datasheet BJT",
    fet: "JFET / MOSFET",
    thyristor: "Thyristor & Quang",
    gheptang: "Ghép tầng (TK)",
  };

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
      count: 15,
      minutes: 20,
      strict: false,   // MĐT 1 allows A4 sheet by default -> unlocked!
      mix: DATA.topics.filter(t => t.defaultMix).map(t => t.id),
    },
    prefs: {
      grading: "submit", // "submit" | "instant"
      layout: "list",    // "list" | "single"
      fontScale: "md",   // "sm" | "md" | "lg"
      shuffleQ: false,
      shuffleO: false,
      lockFormulas: null, // null = default per exam; boolean = user-remembered toggle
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
      const merged = {
        ...structuredClone(defaultStore),
        ...raw,
        builder: { ...defaultStore.builder, ...(raw.builder || {}) },
        prefs: { ...defaultStore.prefs, ...(raw.prefs || {}) },
      };
      // Filter stale topic IDs if data changed
      merged.builder.mix = (merged.builder.mix || []).filter(id => !!TOPIC_MAP[id]);
      if (!merged.builder.mix.length) merged.builder.mix = [...defaultStore.builder.mix];
      return merged;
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
        window.parent.postMessage({ type: "ute-hub-prefs", subject: "mdt1", prefs: merged }, "*");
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

  function openLightbox(contentHtml, title = "Phóng to sơ đồ mạch") {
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
        window.parent.postMessage({ type: "ute-hub-state", subject: "mdt1", view, theme: store.theme }, "*");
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
  function getOptionText(opt) {
    if (typeof opt === "string") return opt;
    let html = opt.text || "";
    if (opt.imgs && opt.imgs.length) {
      html += opt.imgs.map(src => `<img class="formula-img" src="${src}" alt="Hình phương án" loading="lazy" />`).join(" ");
    }
    return html;
  }
  function getTip(q) {
    if (q.tip) return q.tip;
    if (q.cat && DATA.catTips && DATA.catTips[q.cat]) return DATA.catTips[q.cat];
    return "";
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

  function buildOrderedItems(questions, shuffleQ, shuffleO) {
    const ordered = shuffleQ ? shuffleArr(questions) : questions.slice();
    return ordered.map(q => ({
      id: q.id,
      optOrder: buildOptOrderForQ(q, shuffleO),
    }));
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
    const urgent = session.remainingSec <= 180;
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
    if (session.submitted) delete store.savedSessions[session.key];
    else store.savedSessions[session.key] = session;
    saveStore();
  }

  function startSession({ key, title, questions, minutes = 0, lockFormulas = false, isCk3pt = false }) {
    if (view === "home") homeScrollY = window.scrollY;
    syncFromSharedPrefs();
    applyTheme();
    applyFontScale();
    const effectiveLock = typeof store.prefs.lockFormulas === "boolean" ? store.prefs.lockFormulas : !!lockFormulas;
    const ordered = buildOrderedItems(questions, store.prefs.shuffleQ, store.prefs.shuffleO);
    session = {
      key,
      title,
      items: ordered,
      answers: {},
      flags: {},
      submitted: false,
      currentIdx: 0,
      timeLimitSec: minutes > 0 ? minutes * 60 : 0,
      remainingSec: minutes > 0 ? minutes * 60 : 0,
      lockFormulas: effectiveLock,
      isCk3pt: !!isCk3pt,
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
      lockFormulas: false, // MĐT 1 allows A4 sheet by default!
      isCk3pt: t.group === "REAL_EXAM",
    });
  }

  function startFreshTopic(topicId) {
    delete store.savedSessions[topicId];
    saveStore();
    startTopic(topicId);
  }

  function startOfficialMock15() {
    // Authentic HCMUTE ELEC230262 Final Exam MCQ Matrix (15 Qs / 20 min / 3.0 pts):
    // 2 bandan + 3 diode + 4 bjt + 1 datasheet + 3 fet + 2 thyristor = 15 Qs
    // Prefer real-exam questions (with circuits & Datasheet) + fallback to 111q bank
    delete store.savedSessions["ck15_mock"];
    saveStore();
    const realQs = DATA.topics.filter(t => t.group === "REAL_EXAM").flatMap(t => t.questions);
    const bankQs = DATA.topics.filter(t => t.group === "CHAPTER" && t.id !== "ch6").flatMap(t => t.questions);

    const quotas = [
      ["bandan", 2],
      ["diode", 3],
      ["bjt", 4],
      ["datasheet", 1],
      ["fet", 3],
      ["thyristor", 2],
    ];
    const usedTexts = new Set();
    const picked = [];

    function normKey(q) {
      return String(q.text || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().toLowerCase().slice(0, 85);
    }

    quotas.forEach(([cat, need]) => {
      const candReal = shuffleArr(realQs.filter(q => q.cat === cat));
      const candBank = shuffleArr(bankQs.filter(q => q.cat === cat));
      let got = 0;
      for (const q of [...candReal, ...candBank]) {
        if (got >= need) break;
        const k = normKey(q);
        if (usedTexts.has(k)) continue;
        usedTexts.add(k);
        picked.push(q);
        got++;
      }
    });

    // Top up to 15 if any category ran short
    if (picked.length < 15) {
      for (const q of shuffleArr([...realQs, ...bankQs])) {
        if (picked.length >= 15) break;
        const k = normKey(q);
        if (usedTexts.has(k)) continue;
        usedTexts.add(k);
        picked.push(q);
      }
    }

    startSession({
      key: "ck15_mock",
      title: "Thi thử TN chuẩn CK MĐT 1 (15c / 20p)",
      questions: picked.slice(0, 15),
      minutes: 20,
      lockFormulas: store.builder.strict, // respects user toggle (default unlocked = A4 allowed!)
      isCk3pt: true,
    });
  }

  function startRandomExam() {
    const b = store.builder;
    const pool = [];
    b.mix.forEach(id => { if (TOPIC_MAP[id]) pool.push(...TOPIC_MAP[id].questions); });
    if (!pool.length) {
      alert("Vui lòng chọn ít nhất 1 đề hoặc chương để trộn!");
      return;
    }
    const chosen = shuffleArr(pool).slice(0, Math.min(b.count, pool.length));
    startSession({
      key: "random",
      title: `Đề trộn MĐT 1 (${chosen.length} câu)`,
      questions: chosen,
      minutes: b.minutes,
      lockFormulas: b.strict,
      isCk3pt: chosen.length === 15 || chosen.length === 20,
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
    if (key === "ck15_mock") { startOfficialMock15(); return; }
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

    let correct = 0;
    const total = session.items.length;
    const wrongSet = new Set(store.wrongIds);
    session.items.forEach(item => {
      const q = Q_MAP[item.id].q;
      const ans = session.answers[item.id];
      if (ans === q.answer) {
        correct++;
        wrongSet.delete(item.id);
      } else {
        wrongSet.add(item.id);
      }
    });
    store.wrongIds = Array.from(wrongSet);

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
    if (auto) alert("⏰ Hết giờ! Bài làm của bạn đã được tự động nộp.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function chooseOption(qid, origOptIdx) {
    if (!session || session.submitted) return;
    if (store.prefs.grading === "instant" && typeof session.answers[qid] === "number") return;
    session.answers[qid] = origOptIdx;

    if (store.prefs.grading === "instant") {
      const q = Q_MAP[qid].q;
      const wrongSet = new Set(store.wrongIds);
      if (origOptIdx === q.answer) wrongSet.delete(qid);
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
        const canJudge = session.submitted || (store.prefs.grading === "instant" && typeof ans === "number");
        if (!canJudge || ans === q.answer) return;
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
            <button class="btn btn-sm" id="btnFormulaTop" title="Mở Tờ A4 công thức">📄 <span class="hide-sm">Tờ A4</span></button>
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
            ${session.timeLimitSec && !session.submitted ? `<span class="top-timer ${session.remainingSec <= 180 ? "urgent" : ""}" id="topTimer">⏳ ${fmtTime(session.remainingSec)}</span>` : ""}
          </div>
          <div class="top-actions">
            <button class="btn btn-sm hide-exam-mob ${locked ? "btn-locked" : ""}" id="btnFormulaExam" title="${locked ? "Đang khóa Tờ A4 để tự thử sức" : "Mở Tờ A4 công thức nhanh"}">
              ${locked ? "🔒" : "📄"} <span class="hide-sm">${locked ? "Khóa A4" : "Tờ A4"}</span>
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
    const mockSt = store.stats["ck15_mock"];

    const realTopics = DATA.topics.filter(t => t.group === "REAL_EXAM");
    const chapterTopics = DATA.topics.filter(t => t.group === "CHAPTER");

    const renderTopicCard = (t) => {
      const st = store.stats[t.id];
      const inProg = !!store.savedSessions[t.id];
      const attempts = st?.attempts || 0;
      const chips = [
        t.hasDatasheet ? `<span class="chip">Datasheet</span>` : "",
        t.refOnly ? `<span class="chip ref">Tham khảo</span>` : "",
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
          <h1>Mạch Điện Tử 1</h1>
          <span class="card-count">ELEC230262 · Được dùng Tờ A4</span>
        </div>
        <div class="hero-inline-stats">
          <span>Kho <strong>${DATA.meta.totalQuestions} câu</strong></span>
          <span>Đã làm <strong>${doneTopics.length}/${DATA.meta.totalTopics}</strong></span>
          ${doneTopics.length ? `<span>Điểm TB <strong>${avgPct}%</strong></span>` : ""}
        </div>
      </section>

      <div class="featured-stack">
        <section class="featured-card" style="--feat-accent:#1e40af">
          <div class="featured-info">
            <h3>Thi thử chuẩn CK (15 câu / 20 phút)</h3>
            <p>Đúng tỉ lệ 6 mảng đề thật · Cho phép tra Tờ A4 công thức</p>
            ${(mockSt && mockSt.attempts > 0) ? `
            <div class="card-chips" style="margin-top:8px">
              <span class="chip best">✓ ${mockSt.bestScore}/15 (${(mockSt.bestScore * 0.2).toFixed(1)}/3,0đ)</span>
            </div>` : ""}
          </div>
          <div class="featured-right">
            <button class="btn btn-sm btn-violet" id="btnOfficialMock15">▶ Thi thử 15 câu</button>
          </div>
        </section>
      </div>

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
                ${[10, 15, 20, 30, 40].map(n => `<button data-count="${n}" class="${b.count === n ? "active" : ""}">${n} câu</button>`).join("")}
              </div>
            </div>
            <div class="ctrl-group">
              <label class="ctrl-lbl">Thời gian làm bài</label>
              <div class="seg" id="segMin">
                ${[[0, "Không giới hạn"], [15, "15 phút"], [20, "20 phút"], [30, "30 phút"], [45, "45 phút"]].map(([m, lbl]) =>
                  `<button data-min="${m}" class="${b.minutes === m ? "active" : ""}">${lbl}</button>`
                ).join("")}
              </div>
            </div>
          </div>

          <div class="ctrl-group">
            <label class="ctrl-lbl">Nguồn trộn đề</label>
            <div class="mix-quick">
              <button class="btn btn-sm" id="btnMixReal">9 Đề CK (${realTopics.reduce((s, t) => s + t.questions.length, 0)}c)</button>
              <button class="btn btn-sm" id="btnMixBankCore">Cô Ngà (bỏ C6)</button>
              <button class="btn btn-sm" id="btnMixBankAll">Trọn Cô Ngà</button>
              <button class="btn btn-sm" id="btnMixAll">Tất cả</button>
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
            <span>Tự khóa Tờ A4 khi thi thử</span>
          </label>
        </div>

        <div class="builder-foot">
          <span class="builder-summary"><strong>${Math.min(b.count, poolSize || b.count)} câu</strong> · ${b.minutes ? `${b.minutes} phút` : "Không giới hạn"} · ${b.mix.length} bộ</span>
          <div class="builder-actions">
            ${hasRandomResume ? `<button class="btn btn-sm" id="btnResumeRandom">▶ Tiếp tục</button>` : ""}
            <button class="btn btn-sm btn-gradient" id="btnStartRandom">Vào làm</button>
          </div>
        </div>
      </section>

      <div class="section-head">
        <h2 class="section-title">9 Đề thi cuối kỳ thật (2023–2027)</h2>
        <span class="card-count">${realTopics.reduce((s, t) => s + t.questions.length, 0)} câu</span>
      </div>
      <section class="topic-grid">
        ${realTopics.map(renderTopicCard).join("")}
      </section>

      <div class="section-head">
        <h2 class="section-title">Ngân hàng 111 câu Cô Ngà (C1–C7)</h2>
        <span class="card-count">${chapterTopics.reduce((s, t) => s + t.questions.length, 0)} câu</span>
      </div>
      <section class="topic-grid">
        ${chapterTopics.map(renderTopicCard).join("")}
      </section>
    `;

    const btmm = document.getElementById("btnToggleMixMobile");
    if (btmm) btmm.onclick = () => { mixExpandedMobile = !mixExpandedMobile; renderHome(); };
    document.getElementById("btnOfficialMock15").onclick = startOfficialMock15;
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
    document.getElementById("btnMixReal").onclick = () => {
      store.builder.mix = realTopics.map(t => t.id);
      saveStore(); renderHome();
    };
    document.getElementById("btnMixBankCore").onclick = () => {
      store.builder.mix = chapterTopics.filter(t => !t.refOnly).map(t => t.id);
      saveStore(); renderHome();
    };
    document.getElementById("btnMixBankAll").onclick = () => {
      store.builder.mix = chapterTopics.map(t => t.id);
      saveStore(); renderHome();
    };
    document.getElementById("btnMixAll").onclick = () => {
      store.builder.mix = DATA.topics.map(t => t.id);
      saveStore(); renderHome();
    };
    document.getElementById("chkStrict").onchange = (e) => {
      store.builder.strict = e.target.checked;
      saveStore(); renderHome();
    };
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
  function renderQuestionCard(idx, item) {
    const q = Q_MAP[item.id].q;
    const chosen = session.answers[item.id];
    const flagged = !!session.flags[item.id];
    const revealed = session.submitted || (store.prefs.grading === "instant" && typeof chosen === "number");
    const catLbl = CAT_LABELS[q.cat] || "MĐT 1";

    const stemImgsHtml = q.imgs && q.imgs.length
      ? `<div class="stem-img-box">${q.imgs.map(src => `<img class="stem-img" src="${src}" alt="Sơ đồ mạch / ký hiệu" loading="lazy" />`).join("")}<div class="zoom-hint">🔍 Chạm vào sơ đồ mạch để phóng to</div></div>`
      : "";
    const tableHtml = q.tableHtml
      ? `<div class="ds-wrap"><div class="ds-caption">📋 Bảng tra cứu Datasheet (trích đề thi)</div>${q.tableHtml}</div>`
      : "";
    const hintText = q.hint || "";
    const hintOn = !!hintsOpen[item.id];

    const optsHtml = item.optOrder.map((origIdx, dispIdx) => {
      const cls = ["opt-item"];
      if (revealed) {
        cls.push("locked");
        if (origIdx === q.answer) cls.push("correct");
        else if (origIdx === chosen) cls.push("wrong");
      } else if (origIdx === chosen) {
        cls.push("selected");
      }
      const optHtml = getOptionText(q.options[origIdx]);
      return `
        <button class="${cls.join(" ")}" data-choose="${item.id}" data-opt="${origIdx}" ${revealed ? "disabled" : ""}>
          <span class="opt-key">${LABELS[dispIdx].toUpperCase()}</span>
          <span class="opt-txt">${optHtml}</span>
        </button>
      `;
    }).join("");

    let explainHtml = "";
    if (revealed) {
      const isRight = chosen === q.answer;
      const dispRightIdx = item.optOrder.indexOf(q.answer);
      const dispLetter = LABELS[dispRightIdx]?.toUpperCase() || "?";
      const tip = getTip(q);
      explainHtml = `
        <div class="explain-box ${isRight ? "ok" : "bad"}">
          <div class="explain-title">${isRight ? "✔ Chính xác" : (typeof chosen === "number" ? `✘ Chưa đúng — Đáp án: ${dispLetter}` : `○ Chưa chọn — Đáp án: ${dispLetter}`)}</div>
          ${q.warnNote ? `<div class="warn-banner">⚠ <strong>Lưu ý:</strong> ${safeMathHtml(q.warnNote)}</div>` : ""}
          ${q.explain ? `<div>${q.explain}</div>` : ""}
          ${tip ? `<div class="tip-line"><strong>Mẹo nhớ:</strong> ${safeMathHtml(tip)}</div>` : ""}
        </div>
      `;
    }

    return `
      <article class="q-card" id="qcard-${idx}">
        <div class="q-head">
          <div class="q-badges">
            <span class="q-num">Câu ${idx + 1}</span>
            <span class="q-meta-subtle">· ${escapeHtml(catLbl)}</span>
          </div>
          <div class="q-head-actions">
            ${(!revealed && hintText) ? `<button class="hint-btn ${hintOn ? "active" : ""}" data-hint="${item.id}" title="Gợi ý tư duy">💡 Gợi ý</button>` : ""}
            <button class="flag-btn ${flagged ? "active" : ""}" data-flag="${item.id}" title="Gắn cờ xem lại (phím F)">${flagged ? "⚑" : "⚐"}</button>
          </div>
        </div>
        <div class="q-stem">${q.text}</div>
        ${(!revealed && hintOn && hintText) ? `<div class="hint-box">💡 <strong>Gợi ý:</strong> ${safeMathHtml(hintText)}</div>` : ""}
        ${stemImgsHtml}
        ${tableHtml}
        <div class="opts">${optsHtml}</div>
        ${explainHtml}
      </article>
    `;
  }

  // ---------- Render Exam View ----------
  function renderExam() {
    document.body.classList.add("in-exam");
    const total = session.items.length;
    const visible = getVisibleIndices();
    if (!visible.includes(session.currentIdx) && visible.length) {
      session.currentIdx = visible[0];
    }

    let scoreBannerHtml = "";
    if (session.submitted) {
      let ok = 0;
      const catStats = {};
      session.items.forEach(it => {
        const q = Q_MAP[it.id].q;
        const c = q.cat || "other";
        if (!catStats[c]) catStats[c] = { ok: 0, tot: 0 };
        catStats[c].tot++;
        if (session.answers[it.id] === q.answer) { ok++; catStats[c].ok++; }
      });
      const score10 = ((ok / total) * 10).toFixed(2);
      const score3 = ((ok / total) * 3).toFixed(2);
      const pct = Math.round((ok / total) * 100);
      const pills = Object.entries(catStats).map(([c, st]) =>
        `<span class="part-pill">${escapeHtml(CAT_LABELS[c] || c)}: ${st.ok}/${st.tot}</span>`
      ).join("");
      scoreBannerHtml = `
        <div class="score-banner">
          <div class="score-big">${ok}/${total} · ${score10} / 10 điểm</div>
          ${session.isCk3pt ? `<div class="score-sub-badge">🎯 Quy đổi Phần I CK (3,0đ): ${score3} / 3,00 đ (${pct}%)</div>` : `<div class="score-sub">Tỉ lệ đúng: ${pct}%</div>`}
          <div class="part-pills">${pills}</div>
        </div>
      `;
    }

    const filterNoticeHtml = filterMode !== "all" ? `
      <div class="filter-notice">
        <span>Đang lọc: ${filterMode === "flagged" ? "⚑ Câu gắn cờ" : "✘ Câu làm sai"} (${visible.length} câu)</span>
        <button class="btn btn-sm" id="btnClearFilter">Hiện tất cả</button>
      </div>
    ` : "";

    let mainCardsHtml = "";
    if (!visible.length) {
      mainCardsHtml = `
        <div class="q-card" style="text-align:center;padding:34px 18px">
          <p style="margin:0 0 12px;color:var(--muted)">Không có câu hỏi nào khớp bộ lọc hiện tại.</p>
          <button class="btn btn-sm btn-primary" id="btnResetFilterEmpty">Hiện tất cả câu hỏi</button>
        </div>
      `;
    } else if (store.prefs.layout === "single") {
      const idx = session.currentIdx;
      const pos = visible.indexOf(idx);
      mainCardsHtml = `
        ${renderQuestionCard(idx, session.items[idx])}
        <div class="single-nav">
          <button class="btn" id="btnPrevQ" ${pos <= 0 ? "disabled" : ""}>← Câu trước</button>
          <span class="pill">Câu ${pos + 1} / ${visible.length}</span>
          <button class="btn btn-primary" id="btnNextQ" ${pos >= visible.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
        </div>
      `;
    } else {
      mainCardsHtml = visible.map(idx => renderQuestionCard(idx, session.items[idx])).join("");
    }

    const answered = Object.keys(session.answers).length;
    const bottomSubmitHtml = !session.submitted && visible.length ? `
      <div style="text-align:center;margin-top:16px">
        <button class="btn btn-gradient" id="btnSubmitBottom" style="padding:11px 26px;font-size:14.5px">
          ✔ Nộp bài &amp; Xem đáp án (${answered}/${total})
        </button>
      </div>
    ` : "";

    const flaggedCount = Object.keys(session.flags).length;
    let wrongCount = 0;
    const navHtml = session.items.map((it, idx) => {
      const q = Q_MAP[it.id].q;
      const ans = session.answers[it.id];
      const revealed = session.submitted || (store.prefs.grading === "instant" && typeof ans === "number");
      const cls = ["nav-btn"];
      if (revealed) {
        if (ans === q.answer) cls.push("ok");
        else { cls.push("bad"); wrongCount++; }
      } else if (typeof ans === "number") {
        cls.push("done");
      }
      if (session.flags[it.id]) cls.push("flagged");
      if (store.prefs.layout === "single" && idx === session.currentIdx) cls.push("current");
      return `<button class="${cls.join(" ")}" data-jump="${idx}">${idx + 1}</button>`;
    }).join("");

    const timerBoxHtml = (session.timeLimitSec > 0 && !session.submitted) ? `
      <div class="sidebar-timer ${session.remainingSec <= 180 ? "urgent" : ""}" id="sidebarTimer">
        <span>⏳ Thời gian còn lại</span>
        <span class="timer-val" id="sidebarTimerVal">${fmtTime(session.remainingSec)}</span>
      </div>
    ` : "";

    $app.innerHTML = `
      <div class="exam-layout">
        <div class="exam-main">
          ${scoreBannerHtml}
          ${filterNoticeHtml}
          ${mainCardsHtml}
          ${bottomSubmitHtml}
        </div>
        <aside class="sidebar ${mobilePaletteOpen ? "mobile-open" : ""}">
          ${timerBoxHtml}
          <div class="sidebar-head">
            <span class="sidebar-title">Bảng câu hỏi (${total})</span>
            ${mobilePaletteOpen ? `<button class="btn btn-sm btn-icon" id="btnClosePalette">✕</button>` : ""}
          </div>
          <div class="filter-row">
            <button class="${filterMode === "all" ? "active" : ""}" data-filter="all">Tất cả</button>
            <button class="${filterMode === "flagged" ? "active" : ""}" data-filter="flagged">⚑ ${flaggedCount}</button>
            ${(session.submitted || wrongCount > 0) ? `<button class="${filterMode === "wrong" ? "active" : ""}" data-filter="wrong">✘ ${wrongCount}</button>` : ""}
          </div>
          <div class="nav-grid">${navHtml}</div>
          <div class="legend">
            <span><i class="dot" style="background:var(--primary)"></i>Đã chọn</span>
            <span><i class="dot" style="background:var(--ok)"></i>Đúng</span>
            <span><i class="dot" style="background:var(--bad)"></i>Sai</span>
            <span><i class="dot" style="background:var(--flag)"></i>Gắn cờ</span>
          </div>
        </aside>
      </div>
    `;

    $mobileFab.classList.remove("hidden");
    if ($mobileExamBar) {
      $mobileExamBar.classList.remove("hidden");
      const lockedMob = session.lockFormulas && !session.submitted;
      if (store.prefs.layout === "single" && visible.length) {
        const idx = session.currentIdx;
        const pos = visible.indexOf(idx);
        const curIt = session.items[idx];
        const curQ = Q_MAP[curIt.id].q;
        const curRev = session.submitted || (store.prefs.grading === "instant" && typeof session.answers[curIt.id] === "number");
        const curHintOn = !!hintsOpen[curIt.id];
        $mobileExamBar.innerHTML = `
          <button class="mbar-btn" id="mbarPrev" ${pos <= 0 ? "disabled" : ""}>← Trước</button>
          <button class="mbar-btn" id="mbarPal">📋 ${pos + 1}/${visible.length}</button>
          ${(!curRev && curQ.hint)
            ? `<button class="mbar-btn ${curHintOn ? "hint-on" : ""}" id="mbarHint">💡 Gợi ý</button>`
            : `<button class="mbar-btn ${lockedMob ? "btn-locked" : ""}" id="mbarForm">${lockedMob ? "🔒 Khóa A4" : "📄 Tờ A4"}</button>`}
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
          <button class="mbar-btn ${lockedMob ? "btn-locked" : ""}" id="mbarForm">${lockedMob ? "🔒 Khóa A4" : "📄 Tờ A4"}</button>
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
      img.onclick = () => openLightbox(`<img src="${img.getAttribute("src")}" alt="Sơ đồ mạch phóng to" />`, "Sơ đồ mạch điện");
    });
    document.querySelectorAll("[data-filter]").forEach(btn => {
      btn.onclick = () => { filterMode = btn.dataset.filter; renderExam(); };
    });
    document.querySelectorAll("[data-jump]").forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.jump);
        if (filterMode !== "all" && !visible.includes(idx)) filterMode = "all";
        session.currentIdx = idx;
        setMobilePalette(false);
        if (store.prefs.layout === "single") {
          renderExam();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          renderExam();
          const el = document.getElementById(`qcard-${idx}`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      };
    });
    const bsb = document.getElementById("btnSubmitBottom");
    if (bsb) bsb.onclick = requestSubmitExam;
    const bcf = document.getElementById("btnClearFilter");
    if (bcf) bcf.onclick = () => { filterMode = "all"; renderExam(); };
    const brf = document.getElementById("btnResetFilterEmpty");
    if (brf) brf.onclick = () => { filterMode = "all"; renderExam(); };
    const bcp = document.getElementById("btnClosePalette");
    if (bcp) bcp.onclick = () => setMobilePalette(false);
    const bp = document.getElementById("btnPrevQ");
    if (bp) bp.onclick = () => moveSingle(-1);
    const bn = document.getElementById("btnNextQ");
    if (bn) bn.onclick = () => moveSingle(1);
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
        <label class="pop-chk"><input type="checkbox" id="popShuffleQ" ${p.shuffleQ ? "checked" : ""} /> Trộn thứ tự câu hỏi</label>
        <label class="pop-chk"><input type="checkbox" id="popShuffleO" ${p.shuffleO ? "checked" : ""} /> Trộn thứ tự đáp án A–D</label>
        <label class="pop-chk"><input type="checkbox" id="popLockF" ${session.lockFormulas ? "checked" : ""} /> Khóa Tờ A4 để tự thử sức</label>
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
        persistSession(); render();
      }
    };
    document.getElementById("popShuffleO").onchange = (e) => {
      pushSharedPrefs({ shuffleO: e.target.checked });
      if (session && !session.submitted) {
        session.items.forEach(it => { it.optOrder = buildOptOrderForQ(Q_MAP[it.id].q, store.prefs.shuffleO); });
        persistSession(); render();
      }
    };
    document.getElementById("popLockF").onchange = (e) => {
      store.prefs.lockFormulas = e.target.checked;
      saveStore();
      if (session) { session.lockFormulas = e.target.checked; persistSession(); renderTopbar(); }
    };
    document.getElementById("popRestart").onclick = () => { closeOverlays(); restartCurrent(); };
  }

  // ---------- Render A4 Formula & Traps Drawer ----------
  function renderDrawer() {
    const locked = view === "exam" && session && session.lockFormulas && !session.submitted;
    let bodyHtml = "";
    if (locked) {
      bodyHtml = `
        <div style="text-align:center;padding:42px 16px">
          <div style="font-size:44px;margin-bottom:10px">🔒</div>
          <h3 style="font-family:var(--font-heading);margin:0 0 8px">Đang khóa Tờ A4 để tự thử sức</h3>
          <p style="color:var(--muted);font-size:13.5px;margin:0 0 18px">
            Thi thật MĐT 1 (ELEC230262) được mang 1 tờ A3 hoặc 2 tờ A4 chép tay. Bạn có thể mở lại Tờ A4 bất cứ lúc nào!
          </p>
          <button class="btn btn-sm btn-primary" id="btnUnlockDrawer">📄 Mở Tờ A4 ngay</button>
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
        <h2>📄 Tờ A4 Công thức MĐT 1</h2>
        <button class="btn btn-sm btn-icon" id="btnCloseDrawer" aria-label="Đóng">✕</button>
      </div>
      ${locked ? "" : `
        <div class="drawer-tabs seg">
          <button class="${drawerTab === "formulas" ? "active" : ""}" id="tabFormulas">Công thức A4</button>
          <button class="${drawerTab === "traps" ? "active" : ""}" id="tabTraps">⚠ 8 Bẫy hay mất điểm</button>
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
      if (e.touches.length !== 1 || e.target.closest(".sidebar, .formula-drawer, .ds-wrap")) return;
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
