// =========================================================================
// TỰ LUẬN MÁY ĐIỆN — 3 TAB: CÔNG THỨC SCB · LUYỆN BÀI 4 DẠNG · TÀI LIỆU IN
// Trọn bộ 64 câu nguyên bản đúng thứ tự SCB K23 (16 câu × 4 phần)
// =========================================================================

let essayOpenSol = {};
let essayPreviewFull = false;
let essayPreviewOpen = null;
let essayToastTimer = null;

const ALL_ESSAY_PARTS = ["tnd", "mdmc", "mba", "kdb"];

function ensureEssayStore() {
  if (!store.essay || typeof store.essay !== "object") {
    store.essay = {};
  }
  const e = store.essay;
  if (!["scb", "practice", "print"].includes(e.tab)) e.tab = "practice";
  if (!["tnd", "mdmc", "mba", "kdb", "sample", "all"].includes(e.part)) e.part = "tnd";
  if (!["parts", "sample"].includes(e.printMode)) e.printMode = "parts";
  if (!Array.isArray(e.printParts)) e.printParts = [...ALL_ESSAY_PARTS];
  else e.printParts = e.printParts.filter(id => ALL_ESSAY_PARTS.includes(id));
  if (typeof e.printScb !== "boolean") e.printScb = true;
  if (typeof e.printSol !== "boolean") e.printSol = false;
  if (!e.status || typeof e.status !== "object") e.status = {};
  return e;
}

function getEssayStats() {
  const data = window.ESSAY_DATA;
  if (!data || !Array.isArray(data.problems)) {
    return { total: 0, done: 0, review: 0, pct: 0 };
  }
  const e = ensureEssayStore();
  const total = data.problems.length;
  let done = 0, review = 0;
  data.problems.forEach(p => {
    if (e.status[p.id] === "done") done++;
    else if (e.status[p.id] === "review") review++;
  });
  return { total, done, review, pct: total ? Math.round(done / total * 100) : 0 };
}

function getPracticeProblems() {
  const data = window.ESSAY_DATA;
  if (!data) return [];
  const e = ensureEssayStore();
  if (e.part === "all") return data.problems;
  if (e.part === "sample") return data.problems.filter(p => p.isSampleExam);
  return data.problems.filter(p => p.part === e.part);
}

function getPrintProblems() {
  const data = window.ESSAY_DATA;
  if (!data) return [];
  const e = ensureEssayStore();
  if (e.printMode === "sample") {
    return data.problems.filter(p => p.isSampleExam);
  }
  const selectedSet = new Set(e.printParts);
  return data.problems.filter(p => selectedSet.has(p.part));
}

function estimatePrintPages(problems, includeScb, includeSol) {
  let pages = includeScb ? 2 : 0;
  // Average ~2.2 problems per A4 page with auto-sized dashed lines / draw boxes
  if (problems.length > 0) {
    let units = 0;
    problems.forEach(p => {
      units += p.hasDrawBox ? 0.52 : (0.22 + (p.printLines || 10) * 0.028);
    });
    pages += Math.max(1, Math.ceil(units));
  }
  if (includeSol && problems.length > 0) {
    pages += Math.max(1, Math.ceil(problems.length / 3.2));
  }
  return Math.max(1, pages);
}

function showEssayToast(msg) {
  let el = document.getElementById("essay-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "essay-toast";
    el.className = "essay-toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  if (essayToastTimer) clearTimeout(essayToastTimer);
  essayToastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

// =========================================================================
// SVG RENDERER CHO TỔ NỐI DÂY MBA 3 PHA (SƠ ĐỒ 3 TRỤ + ĐỒNG HỒ VECTƠ 12H)
// =========================================================================
function renderTndWindingSvg(spec, opts = {}) {
  const isPrint = !!opts.isPrint;
  const fg = isPrint ? "#0f172a" : "currentColor";
  const priCol = isPrint ? "#1e3a8a" : "var(--primary)";
  const secCol = isPrint ? "#0f766e" : "#0d9488";
  const muted = isPrint ? "#64748b" : "var(--muted)";
  const cols = [98, 168, 238];

  const priTopY = 38, priBotY = 80;
  const secTopY = 136, secBotY = 178;

  function coilPaths(cx, y1, y2, stroke) {
    const h = y2 - y1;
    const loops = 4;
    const step = h / loops;
    let d = `M ${cx} ${y1 - 8} L ${cx} ${y1}`;
    for (let i = 0; i < loops; i++) {
      const ya = y1 + i * step;
      const yb = ya + step;
      d += ` C ${cx + 12} ${ya + 1}, ${cx + 12} ${yb - 1}, ${cx} ${yb}`;
    }
    d += ` L ${cx} ${y2 + 8}`;
    return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`;
  }

  function buildTermPos(topArr, botArr, topY, botY) {
    const map = {};
    topArr.forEach((lbl, i) => { map[lbl] = { x: cols[i], y: topY - 8, side: "top", idx: i }; });
    botArr.forEach((lbl, i) => { map[lbl] = { x: cols[i], y: botY + 8, side: "bot", idx: i }; });
    return map;
  }

  function drawDeltaLinks(termMap, pairs, stroke, railTopY, railBotY) {
    let out = "";
    pairs.forEach(([t1, t2], pi) => {
      const p1 = termMap[t1];
      const p2 = termMap[t2];
      if (!p1 || !p2) return;
      if (Math.abs(p1.x - p2.x) <= 80) {
        const yMid = (p1.y + p2.y) / 2 + (pi - 1) * 5;
        out += `<polyline points="${p1.x},${p1.y} ${p1.x},${yMid} ${p2.x},${yMid} ${p2.x},${p2.y}" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>`;
      } else {
        const yBus = (p1.side === "bot" || p2.side === "bot") ? (railBotY + 12) : (railTopY - 12);
        const x1Off = p1.x + (p1.idx === 0 ? -16 : 16);
        out += `<polyline points="${p1.x},${p1.y} ${x1Off},${p1.y} ${x1Off},${yBus} ${p2.x},${yBus} ${p2.x},${p2.y}" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>`;
      }
      out += `<circle cx="${p1.x}" cy="${p1.y}" r="2.5" fill="${stroke}"/>`;
      out += `<circle cx="${p2.x}" cy="${p2.y}" r="2.5" fill="${stroke}"/>`;
    });
    return out;
  }

  let svg = `<svg viewBox="0 0 288 220" class="tnd-svg" role="img" aria-label="Sơ đồ đấu dây 3 trụ ${spec.label}">`;
  svg += `<text x="8" y="54" font-size="10.5" font-weight="700" fill="${priCol}">Sơ cấp</text>`;
  svg += `<text x="8" y="68" font-size="10.5" font-weight="700" fill="${priCol}">(${spec.pri === "D" ? "Δ" : "Y"})</text>`;
  svg += `<text x="8" y="152" font-size="10.5" font-weight="700" fill="${secCol}">Thứ cấp</text>`;
  svg += `<text x="8" y="166" font-size="10.5" font-weight="700" fill="${secCol}">(${spec.sec === "D" ? "Δ" : spec.sec === "Y0" ? "Y₀" : "Y"})</text>`;

  cols.forEach((cx, i) => {
    svg += `<line x1="${cx - 12}" y1="30" x2="${cx - 12}" y2="188" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.45"/>`;
    svg += `<text x="${cx - 18}" y="112" text-anchor="end" font-size="9.5" fill="${muted}" font-weight="700">${["I", "II", "III"][i]}</text>`;
  });
  svg += `<line x1="68" y1="108" x2="278" y2="108" stroke="${muted}" stroke-width="0.9" stroke-dasharray="4 4" opacity="0.4"/>`;

  const priMap = buildTermPos(spec.priTop, spec.priBot, priTopY, priBotY);
  cols.forEach((cx, i) => {
    svg += coilPaths(cx, priTopY, priBotY, priCol);
    svg += `<circle cx="${cx}" cy="${priTopY - 8}" r="2.6" fill="${priCol}"/>`;
    svg += `<circle cx="${cx}" cy="${priBotY + 8}" r="2.6" fill="${priCol}"/>`;
    svg += `<text x="${cx}" y="${priTopY - 15}" text-anchor="middle" font-size="12" font-weight="700" fill="${fg}">${spec.priTop[i]}</text>`;
    svg += `<text x="${cx + 12}" y="${priBotY + 13}" text-anchor="start" font-size="11.5" font-weight="600" fill="${fg}">${spec.priBot[i]}</text>`;
  });

  if (spec.priConn === "Y") {
    svg += `<line x1="${cols[0]}" y1="${priBotY + 8}" x2="${cols[2]}" y2="${priBotY + 8}" stroke="${priCol}" stroke-width="2"/>`;
  } else if (spec.priConn === "D_AY") {
    svg += drawDeltaLinks(priMap, [["A", "Y"], ["B", "Z"], ["C", "X"]], priCol, priTopY - 6, priBotY + 6);
  } else if (spec.priConn === "D_AZ") {
    svg += drawDeltaLinks(priMap, [["A", "Z"], ["B", "X"], ["C", "Y"]], priCol, priTopY - 6, priBotY + 6);
  }

  const secMap = buildTermPos(spec.secTop, spec.secBot, secTopY, secBotY);
  cols.forEach((cx, i) => {
    svg += coilPaths(cx, secTopY, secBotY, secCol);
    svg += `<circle cx="${cx}" cy="${secTopY - 8}" r="2.6" fill="${secCol}"/>`;
    svg += `<circle cx="${cx}" cy="${secBotY + 8}" r="2.6" fill="${secCol}"/>`;
    svg += `<text x="${cx + 12}" y="${secTopY - 6}" text-anchor="start" font-size="11.5" font-weight="700" fill="${fg}">${spec.secTop[i]}</text>`;
    svg += `<text x="${cx}" y="${secBotY + 23}" text-anchor="middle" font-size="12" font-weight="700" fill="${fg}">${spec.secBot[i]}</text>`;
  });

  if (spec.secConn === "Y" || spec.secConn === "Y0") {
    const neutralOnTop = spec.secTop.includes("x") || spec.secTop.includes("y");
    const ny = neutralOnTop ? (secTopY - 8) : (secBotY + 8);
    svg += `<line x1="${cols[0]}" y1="${ny}" x2="${cols[2]}" y2="${ny}" stroke="${secCol}" stroke-width="2"/>`;
    if (spec.secConn === "Y0") {
      svg += `<line x1="${cols[2]}" y1="${ny}" x2="268" y2="${ny}" stroke="${secCol}" stroke-width="2"/>`;
      svg += `<circle cx="268" cy="${ny}" r="3" fill="${secCol}"/>`;
      svg += `<text x="275" y="${ny + 4}" font-size="12" font-weight="800" fill="${secCol}">0</text>`;
    }
  } else if (spec.secConn === "D_AZ") {
    svg += drawDeltaLinks(secMap, [["a", "z"], ["b", "x"], ["c", "y"]], secCol, secTopY - 6, secBotY + 6);
  } else if (spec.secConn === "D_AY") {
    svg += drawDeltaLinks(secMap, [["a", "y"], ["b", "z"], ["c", "x"]], secCol, secTopY - 6, secBotY + 6);
  }

  svg += `</svg>`;
  return svg;
}

function renderTndClockSvg(spec, opts = {}) {
  const isPrint = !!opts.isPrint;
  const fg = isPrint ? "#0f172a" : "currentColor";
  const priCol = isPrint ? "#1e3a8a" : "var(--primary)";
  const secCol = isPrint ? "#0f766e" : "#0d9488";
  const muted = isPrint ? "#64748b" : "var(--muted)";
  const cx = 108, cy = 96, r = 68;
  const deg = (spec.hour % 12) * 30;
  const rad = (deg - 90) * Math.PI / 180;

  let svg = `<svg viewBox="0 0 216 206" class="tnd-svg" role="img" aria-label="Đồng hồ vectơ tổ nối dây ${spec.label}">`;
  svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${muted}" stroke-width="1.3" opacity="0.55"/>`;

  for (let h = 1; h <= 12; h++) {
    const a = (h * 30 - 90) * Math.PI / 180;
    const x1 = cx + (r - 5) * Math.cos(a), y1 = cy + (r - 5) * Math.sin(a);
    const x2 = cx + r * Math.cos(a), y2 = cy + r * Math.sin(a);
    const tx = cx + (r + 12) * Math.cos(a), ty = cy + (r + 12) * Math.sin(a) + 3.5;
    svg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${muted}" stroke-width="${h % 3 === 0 ? 1.8 : 1}"/>`;
    const isHit = (h === spec.hour || (spec.hour === 0 && h === 12));
    svg += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="${isHit || h === 12 ? 11.5 : 9.5}" font-weight="${isHit || h === 12 ? 800 : 500}" fill="${isHit ? secCol : (h === 12 ? priCol : muted)}">${h}</text>`;
  }

  if (deg > 0) {
    const ar = 25;
    const ax1 = cx, ay1 = cy - ar;
    const ax2 = cx + ar * Math.cos(rad), ay2 = cy + ar * Math.sin(rad);
    const largeArc = deg > 180 ? 1 : 0;
    svg += `<path d="M ${ax1} ${ay1} A ${ar} ${ar} 0 ${largeArc} 1 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="${secCol}" stroke-width="1.5" stroke-dasharray="3 2"/>`;
    const midRad = (deg / 2 - 90) * Math.PI / 180;
    const lblR = deg <= 45 ? (ar + 24) : (ar + 13);
    const lx = cx + lblR * Math.cos(midRad), ly = cy + lblR * Math.sin(midRad) + 3;
    svg += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${secCol}">${deg}°</text>`;
  }

  const mx = cx, my = cy - 54;
  svg += `<line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="${priCol}" stroke-width="2.6" stroke-linecap="round"/>`;
  svg += `<polygon points="${mx},${my - 6} ${mx - 4.5},${my + 3} ${mx + 4.5},${my + 3}" fill="${priCol}"/>`;
  const eabLeft = deg > 0 && deg <= 45;
  svg += `<text x="${eabLeft ? cx - 8 : cx + 8}" y="${cy - 44}" text-anchor="${eabLeft ? "end" : "start"}" font-size="10.5" font-weight="700" fill="${priCol}">Ė<tspan dy="2" font-size="8">AB</tspan></text>`;

  const hLen = 42;
  const hx = cx + hLen * Math.cos(rad), hy = cy + hLen * Math.sin(rad);
  const tipX = cx + (hLen + 6) * Math.cos(rad), tipY = cy + (hLen + 6) * Math.sin(rad);
  const ux = Math.cos(rad), uy = Math.sin(rad);
  const perpX = -uy * 4.5, perpY = ux * 4.5;
  svg += `<line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${secCol}" stroke-width="2.8" stroke-linecap="round"/>`;
  svg += `<polygon points="${tipX.toFixed(1)},${tipY.toFixed(1)} ${(hx - perpX).toFixed(1)},${(hy - perpY).toFixed(1)} ${(hx + perpX).toFixed(1)},${(hy + perpY).toFixed(1)}" fill="${secCol}"/>`;
  const sideSign = deg > 180 ? -1 : 1;
  const midX = cx + 28 * ux, midY = cy + 28 * uy;
  const lblX = midX + (-uy) * 14 * sideSign;
  const lblY = midY + (ux) * 14 * sideSign + 3.5;
  svg += `<text x="${lblX.toFixed(1)}" y="${lblY.toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${secCol}">Ė<tspan dy="2" font-size="8">ab</tspan></text>`;

  svg += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${fg}"/>`;
  svg += `<text x="${cx}" y="196" text-anchor="middle" font-size="13" font-weight="800" fill="${fg}">${spec.label} (${spec.hour} giờ)</text>`;
  svg += `</svg>`;
  return svg;
}

// =========================================================================
// ĐIỀU KHIỂN 3 TAB TRANG TỰ LUẬN
// =========================================================================
function openEssay(initialPart, initialTab) {
  if (currentPage === "home") homeScrollY = window.scrollY;
  stopTimer();
  settingsOpen = false;
  closeScbDrawer();
  session = null;
  document.body.classList.remove("in-exam");
  const fab = document.getElementById("mobile-fab");
  if (fab) fab.style.display = "none";
  const mbar = document.getElementById("mobile-exam-bar");
  if (mbar) { mbar.className = "mobile-exam-bar"; mbar.replaceChildren(); }
  const mob = document.getElementById("mobile-timer-badge");
  if (mob) { mob.className = "mobile-timer-badge"; mob.textContent = ""; }

  const e = ensureEssayStore();
  if (initialTab && ["scb", "practice", "print"].includes(initialTab)) e.tab = initialTab;
  if (initialPart && ["tnd", "mdmc", "mba", "kdb", "sample", "all"].includes(initialPart)) e.part = initialPart;
  saveStore(store);

  currentPage = "essay";
  renderEssay();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function setEssayTab(tab) {
  const e = ensureEssayStore();
  e.tab = tab;
  saveStore(store);
  renderEssay();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function setEssayPart(part) {
  const e = ensureEssayStore();
  e.part = part;
  saveStore(store);
  renderEssay();
}

function toggleEssaySol(id) {
  essayOpenSol[id] = !essayOpenSol[id];
  renderEssay();
}

function setAllPracticeSolutions(open) {
  const list = getPracticeProblems();
  list.forEach(p => {
    if (open) essayOpenSol[p.id] = true;
    else delete essayOpenSol[p.id];
  });
  renderEssay();
}

function setEssayStatus(id, st) {
  const e = ensureEssayStore();
  if (e.status[id] === st) delete e.status[id];
  else e.status[id] = st;
  saveStore(store);
  renderEssay();
}

function setPrintPreset(mode) {
  const e = ensureEssayStore();
  if (mode === "sample") {
    e.printMode = "sample";
  } else if (mode === "all") {
    e.printMode = "parts";
    e.printParts = [...ALL_ESSAY_PARTS];
  } else if (ALL_ESSAY_PARTS.includes(mode)) {
    e.printMode = "parts";
    e.printParts = [mode];
  }
  essayPreviewFull = false;
  saveStore(store);
  renderEssay();
}

function togglePrintPart(partId) {
  const e = ensureEssayStore();
  e.printMode = "parts";
  if (e.printParts.includes(partId)) {
    e.printParts = e.printParts.filter(x => x !== partId);
  } else {
    e.printParts = ALL_ESSAY_PARTS.filter(id => id === partId || e.printParts.includes(id));
  }
  essayPreviewFull = false;
  saveStore(store);
  renderEssay();
}

function toggleEssayPrintOpt(key) {
  const e = ensureEssayStore();
  e[key] = !e[key];
  saveStore(store);
  renderEssay();
}

function togglePreviewFull() {
  essayPreviewFull = !essayPreviewFull;
  renderEssay();
}

// =========================================================================
// RENDER TỪNG TAB (1. CÔNG THỨC SCB · 2. LUYỆN BÀI 4 DẠNG · 3. TÀI LIỆU IN)
// =========================================================================
function renderScbTabHtml(data) {
  const cards = data.scbSections.map(sec => `
    <article class="essay-scb-card">
      <div class="essay-scb-head">
        <h3>${sec.title}</h3>
        <span class="tag">${sec.badge}</span>
      </div>
      <div class="essay-scb-formulas">
        ${sec.formulas.map(fm => `
          <div class="f-item">
            <div class="f-name">${fm.name}</div>
            <div class="f-eq">${fm.eq}</div>
          </div>
        `).join("")}
      </div>
      <div class="essay-scb-steps">
        ${sec.steps.map(st => `<div class="form-step">${st}</div>`).join("")}
      </div>
      <div class="essay-scb-trap">⚠ ${sec.trap}</div>
    </article>
  `).join("");

  return `
    <section class="essay-section">
      <div class="essay-sec-header">
        <div>
          <div class="essay-sec-kicker">SIÊU CHIẾN BINH K23 · TỰ LUẬN</div>
          <h2 class="essay-sec-title">Công thức &amp; Form giải chuẩn 4 phần Cuối kỳ</h2>
        </div>
        <button class="btn btn-sm" onclick="setEssayTab('print')">🖨 Sang Tài liệu in →</button>
      </div>
      <div class="essay-scb-grid">${cards}</div>
    </section>
  `;
}

function renderPracticeTabHtml(data, e) {
  const filtered = getPracticeProblems();
  const doneInView = filtered.filter(p => e.status[p.id] === "done").length;
  const revInView = filtered.filter(p => e.status[p.id] === "review").length;
  const openInView = filtered.filter(p => essayOpenSol[p.id]).length;
  const allOpen = filtered.length > 0 && openInView === filtered.length;

  const partTabs = [
    ...data.parts.map(pt => ({ id: pt.id, lbl: `${pt.short} (${pt.count})` })),
    { id: "sample", lbl: `🎯 Đề mẫu CK (${data.meta.sampleExamCount})` },
    { id: "all", lbl: `Tất cả (${data.problems.length})` }
  ].map(t => `<button class="study-tab ${e.part === t.id ? "active" : ""}" onclick="setEssayPart('${t.id}')">${t.lbl}</button>`).join("");

  let lastPart = "";
  const cardsHtml = filtered.map(p => {
    const st = e.status[p.id] || "";
    const isSolOpen = !!essayOpenSol[p.id];
    const cardCls = "essay-card" + (st === "done" ? " is-done" : st === "review" ? " is-review" : "");

    let groupHeading = "";
    if ((e.part === "all" || e.part === "sample") && p.part !== lastPart) {
      lastPart = p.part;
      const pt = data.parts.find(x => x.id === p.part);
      groupHeading = `<div class="essay-group-sep">${pt ? pt.title : p.partLabel}</div>`;
    }

    const problemFigHtml = p.problemImg
      ? `<div class="essay-fig-box scb-orig-wrap"><img class="scb-orig-img" src="${p.problemImg}" alt="Hình gốc SCB Câu ${p.scbNum}" loading="lazy"><div class="essay-fig-cap">Hình gốc SCB K23 · Câu ${p.scbNum}</div></div>`
      : ((p.svgSpec && p.mode === "identify")
        ? `<div class="essay-fig-box">${renderTndWindingSvg(p.svgSpec)}<div class="essay-fig-cap">Sơ đồ đấu dây đề bài (Câu ${p.scbNum})</div></div>`
        : "");

    let solHtml = "";
    if (isSolOpen) {
      const leftFigHtml = p.problemImg
        ? `<div class="essay-fig-box scb-orig-wrap"><img class="scb-orig-img" src="${p.problemImg}" alt="Hình gốc SCB Câu ${p.scbNum}" loading="lazy"><div class="essay-fig-cap">Sơ đồ đề gốc SCB (${p.svgSpec ? p.svgSpec.label : ""})</div></div>`
        : (p.svgSpec ? `<div class="essay-fig-box">${renderTndWindingSvg(p.svgSpec)}<div class="essay-fig-cap">Sơ đồ đấu dây 3 trụ (${p.svgSpec.label})</div></div>` : "");
      const solSvgHtml = p.svgSpec ? `
        <div class="essay-tnd-grid">
          ${leftFigHtml}
          <div class="essay-fig-box">${renderTndClockSvg(p.svgSpec)}<div class="essay-fig-cap">Đồ thị vectơ đồng hồ (${p.svgSpec.hour} giờ)</div></div>
        </div>` : "";
      solHtml = `
        <div class="essay-solution">
          <div class="essay-sol-title">Lời giải chi tiết (kiểm chứng Python)</div>
          ${solSvgHtml}
          <div class="essay-sol-steps">
            ${p.steps.map(s => `<div class="essay-sol-step">${s}</div>`).join("")}
          </div>
          <div class="essay-sol-ans"><strong>Đáp số:</strong> ${p.answer}</div>
          ${p.tip ? `<div class="tip-box" style="margin-top:8px;"><strong>Lưu ý:</strong> ${p.tip}</div>` : ""}
        </div>`;
    }

    return `${groupHeading}
      <article class="${cardCls}" id="essay-${p.id}">
        <div class="essay-card-head">
          <div class="essay-card-num">
            <span>Câu ${p.scbNum}</span>
            <span class="essay-part-pill">${p.partLabel}</span>
            ${p.isSampleExam ? `<span class="essay-sample-pill">🎯 Đề mẫu CK</span>` : ""}
          </div>
          <span class="essay-pts">${p.points}</span>
        </div>
        <div class="essay-prompt">${p.prompt}</div>
        ${problemFigHtml}
        ${solHtml}
        <div class="essay-card-foot">
          <button class="btn btn-sm ${isSolOpen ? "btn-active" : ""}" onclick="toggleEssaySol('${p.id}')">${isSolOpen ? "🙈 Ẩn lời giải" : "👁 Xem lời giải"}</button>
          <div class="sq-status-btns">
            <button class="btn btn-sm btn-ghost ${st === "done" ? "btn-ok-active" : ""}" onclick="setEssayStatus('${p.id}', 'done')">✓ ${st === "done" ? "Đã làm" : "Làm xong"}</button>
            <button class="btn btn-sm btn-ghost ${st === "review" ? "btn-flag-active" : ""}" onclick="setEssayStatus('${p.id}', 'review')">${st === "review" ? "⚑ Cần ôn" : "⚐ Ôn lại"}</button>
          </div>
        </div>
      </article>`;
  }).join("");

  return `
    <section class="essay-section">
      <div class="study-tabs" style="margin-bottom:10px;">${partTabs}</div>
      <div class="essay-practice-bar">
        <div class="essay-practice-meta">
          <strong>${filtered.length} câu</strong> · ✓ ${doneInView}/${filtered.length}${revInView ? ` · <span style="color:var(--flag);font-weight:700;">⚑ ${revInView}</span>` : ""}
        </div>
        <button class="btn btn-sm" onclick="setAllPracticeSolutions(${allOpen ? "false" : "true"})">${allOpen ? "🙈 Ẩn tất cả lời giải" : "👁 Mở tất cả lời giải"}</button>
      </div>
      <div class="essay-problem-list">${cardsHtml}</div>
    </section>
  `;
}

function buildPrintPreviewBodyHtml(data, e, selectedProblems) {
  const showScb = e.printScb;
  const maxPreview = essayPreviewFull ? selectedProblems.length : 6;
  const shown = selectedProblems.slice(0, maxPreview);
  const hiddenCount = Math.max(0, selectedProblems.length - shown.length);

  let html = `
    <div class="pv-header">
      <div class="pv-uni">HCMUTE · SCB K23 — PHIẾU ÔN TẬP TỰ LUẬN MÁY ĐIỆN</div>
      <div class="pv-meta">Họ và tên: ............................ &nbsp; MSSV: .................. &nbsp; Ngày: .../.../202...</div>
    </div>
  `;

  if (showScb) {
    html += `
      <div class="pv-sec-tag">MỤC I · TÓM TẮT CÔNG THỨC &amp; FORM GIẢI SCB (4 phần)</div>
      <div class="pv-scb-mini">
        ${data.scbSections.map(s => `
          <div class="pv-scb-row">
            <strong>${s.title}</strong>
            <div class="pv-scb-eq">${s.formulas[0].eq}</div>
          </div>
        `).join("")}
      </div>
      <div class="pv-page-break"><span>— Ngắt trang A4 sang Mục II · Bài tập tự luận —</span></div>
    `;
  }

  if (!selectedProblems.length) {
    html += `<div class="pv-empty">Chưa chọn phần bài tập nào (bản in hiện chỉ gồm tờ Công thức SCB).</div>`;
  } else {
    html += `<div class="pv-sec-tag">MỤC II · BÀI TẬP TỰ LUẬN CHỪA KHOẢNG GHI (${selectedProblems.length} câu — nguyên thứ tự SCB)</div>`;
    let lastPart = "";
    shown.forEach(p => {
      if (p.part !== lastPart) {
        lastPart = p.part;
        const pt = data.parts.find(x => x.id === p.part);
        html += `<div class="pv-part-head">${pt ? pt.title : p.partLabel}</div>`;
      }
      const figHtml = p.problemImg
        ? `<div class="pv-fig"><img class="scb-orig-img" src="${p.problemImg}" alt="Hình gốc SCB Câu ${p.scbNum}"></div>`
        : ((p.svgSpec && p.mode === "identify")
          ? `<div class="pv-fig">${renderTndWindingSvg(p.svgSpec, { isPrint: true })}</div>`
          : "");
      let writeHtml = "";
      if (p.hasDrawBox) {
        const boxLbl = p.mode === "identify"
          ? "Khung vẽ đồ thị vectơ & xác định góc giờ"
          : "Khung vẽ sơ đồ đấu dây 3 trụ & đồ thị vectơ";
        writeHtml += `<div class="pv-draw-box"><span>${boxLbl}</span></div>`;
        for (let i = 0; i < (p.printLines || 4); i++) writeHtml += `<div class="pv-dash"></div>`;
      } else {
        const cnt = p.printLines || 10;
        for (let i = 0; i < cnt; i++) writeHtml += `<div class="pv-dash"></div>`;
      }
      html += `
        <div class="pv-prob">
          <div class="pv-prob-title"><strong>Câu ${p.scbNum}.</strong> ${p.prompt} <span class="pv-pts">(${p.points})</span></div>
          ${figHtml}
          <div class="pv-write">${writeHtml}</div>
        </div>
      `;
    });

    if (hiddenCount > 0) {
      html += `
        <div class="pv-more-bar">
          <span>… còn <strong>${hiddenCount} câu</strong> nữa (đầy đủ 100% khi bấm In / Tải PDF)</span>
          <button class="btn btn-sm" onclick="togglePreviewFull()">Hiện đủ cả ${selectedProblems.length} câu</button>
        </div>
      `;
    } else if (essayPreviewFull && selectedProblems.length > 6) {
      html += `
        <div class="pv-more-bar">
          <span>Đang hiển thị đủ ${selectedProblems.length} câu</span>
          <button class="btn btn-sm" onclick="togglePreviewFull()">Thu gọn xem trước</button>
        </div>
      `;
    }
  }

  if (e.printSol && selectedProblems.length > 0) {
    html += `<div class="pv-page-break"><span>— Ngắt trang A4 sang Mục III · Tờ Đáp án tham khảo (${selectedProblems.length} câu) —</span></div>`;
  }

  return html;
}

function renderPrintTabHtml(data, e) {
  const selectedProblems = getPrintProblems();
  const canExport = e.printScb || selectedProblems.length > 0;
  const estPages = canExport ? estimatePrintPages(selectedProblems, e.printScb, e.printSol) : 0;
  const isAllParts = e.printMode === "parts" && e.printParts.length === ALL_ESSAY_PARTS.length;
  const isSample = e.printMode === "sample";

  const partChecks = data.parts.map(pt => {
    const ck = e.printMode === "parts" && e.printParts.includes(pt.id);
    return `
      <label class="chk-pill ${ck ? "checked" : ""}">
        <input type="checkbox" ${ck ? "checked" : ""} onchange="togglePrintPart('${pt.id}')">
        <span>${pt.short} (${pt.count})</span>
      </label>
    `;
  }).join("");

  if (essayPreviewOpen === null) essayPreviewOpen = window.innerWidth > 680;
  const openByDefault = essayPreviewOpen ? "open" : "";

  return `
    <section class="essay-section">
      <div class="print-builder-card">
        <div class="print-builder-head">
          <div>
            <div class="essay-sec-kicker">PHIẾU IN A4 · CHỪA DÒNG GẠCH NGANG</div>
            <h2 class="essay-sec-title">Tạo &amp; Tải tài liệu Tự luận để in</h2>
          </div>
          <div class="print-est-pill">${canExport ? `<strong>${selectedProblems.length} câu</strong> · ~${estPages} trang A4` : "Chưa chọn nội dung"}</div>
        </div>

        <div class="print-block">
          <div class="print-lbl">1. Chọn nhanh gói bài tập (nguyên thứ tự SCB K23)</div>
          <div class="print-presets">
            <button class="btn btn-sm ${isAllParts ? "btn-active" : ""}" onclick="setPrintPreset('all')">Trọn bộ 4 phần (64 câu)</button>
            <button class="btn btn-sm ${isSample ? "btn-active" : ""}" onclick="setPrintPreset('sample')">🎯 Đề mẫu CK (4 câu · 6đ)</button>
          </div>
          <div class="chk-grid" style="margin-top:8px;">${partChecks}</div>
        </div>

        <div class="print-block">
          <div class="print-lbl">2. Nội dung đi kèm trên bản in</div>
          <div class="chk-grid">
            <label class="chk-pill ${e.printScb ? "checked" : ""}">
              <input type="checkbox" ${e.printScb ? "checked" : ""} onchange="toggleEssayPrintOpt('printScb')">
              <span>Kèm tờ Công thức SCB ở trang đầu</span>
            </label>
            <label class="chk-pill ${e.printSol ? "checked" : ""}">
              <input type="checkbox" ${e.printSol ? "checked" : ""} onchange="toggleEssayPrintOpt('printSol')">
              <span>Kèm tờ Đáp án tham khảo ở cuối cùng</span>
            </label>
          </div>
          <div class="print-note">Tự động căn số dòng gạch ngang (<code>- - - -</code>) theo độ dài từng bài; riêng phần <strong>Tổ nối dây</strong> có sẵn khung nét đứt vẽ sơ đồ 3 trụ &amp; đồng hồ vectơ.</div>
        </div>

        <div class="print-actions">
          <button class="btn btn-primary" onclick="printEssaySheet()" ${canExport ? "" : "disabled"}>🖨 In / Lưu thành PDF</button>
          <button class="btn" onclick="downloadEssayHtml()" ${canExport ? "" : "disabled"}>⬇ Tải file in (.html)</button>
        </div>
      </div>

      <details class="print-preview-wrap" ${openByDefault} ontoggle="essayPreviewOpen = this.open">
        <summary class="print-preview-sum">
          <span>📄 Xem trước bản in A4 (${selectedProblems.length} câu${e.printScb ? " + SCB" : ""}${e.printSol ? " + Đáp án" : ""})</span>
          <span class="pv-chevron">▾</span>
        </summary>
        <div class="print-preview-stage">
          <div class="print-paper-mock">
            ${buildPrintPreviewBodyHtml(data, e, selectedProblems)}
          </div>
        </div>
      </details>
    </section>
  `;
}

function renderEssay() {
  const data = window.ESSAY_DATA;
  if (!data) return;
  currentPage = "essay";
  notifyHub("exam");
  const pfill = document.getElementById("topbar-progress-fill");
  if (pfill) pfill.style.width = "0%";

  const e = ensureEssayStore();
  const stats = getEssayStats();

  document.getElementById("topbar-left").innerHTML = `
    <div class="topbar-exam-left">
      <button class="btn btn-sm" onclick="goHome()" title="Quay lại trang Máy Điện">← Máy Điện</button>
      <span class="topbar-exam-title">Tự luận Máy Điện</span>
    </div>
  `;
  document.getElementById("topbar-right").innerHTML = `
    <button class="btn btn-sm ${e.tab === "print" ? "btn-primary" : ""}" onclick="setEssayTab('print')" title="Mở Tài liệu in A4">🖨<span class="hide-sm"> Tài liệu in</span></button>
    <button class="btn btn-sm" id="theme-btn" onclick="toggleTheme()" title="Đổi Sáng / Tối">${store.theme === "dark" ? "☀️" : "🌙"}</button>
  `;

  let bodyHtml = "";
  if (e.tab === "scb") bodyHtml = renderScbTabHtml(data);
  else if (e.tab === "print") bodyHtml = renderPrintTabHtml(data, e);
  else bodyHtml = renderPracticeTabHtml(data, e);

  document.getElementById("app").innerHTML = `
    <div class="essay-view">
      <nav class="essay-main-tabs" role="tablist" aria-label="Các mục Tự luận Máy Điện">
        <button role="tab" aria-selected="${e.tab === "scb"}" class="essay-mtab ${e.tab === "scb" ? "active" : ""}" onclick="setEssayTab('scb')">📖 Công thức SCB</button>
        <button role="tab" aria-selected="${e.tab === "practice"}" class="essay-mtab ${e.tab === "practice" ? "active" : ""}" onclick="setEssayTab('practice')">📝 Luyện bài (${stats.total})</button>
        <button role="tab" aria-selected="${e.tab === "print"}" class="essay-mtab ${e.tab === "print" ? "active" : ""}" onclick="setEssayTab('print')">🖨 Tài liệu in</button>
      </nav>
      ${bodyHtml}
    </div>
  `;
}

// =========================================================================
// XUẤT PHIẾU IN A4 / LƯU PDF (DÒNG GẠCH NGANG TỰ CĂN THEO ĐỘ DÀI BÀI)
// =========================================================================
function buildEssayPrintHtml() {
  const data = window.ESSAY_DATA;
  const e = ensureEssayStore();
  const selected = getPrintProblems();
  const includeScb = e.printScb;
  const includeProblems = selected.length > 0;
  const includeSol = e.printSol && includeProblems;

  let scopeLabel = "Tờ Công thức SCB";
  if (includeProblems) {
    if (e.printMode === "sample") {
      scopeLabel = "Đề mẫu Cuối kỳ (4 câu × 1,5đ = 6,0đ)";
    } else if (e.printParts.length === ALL_ESSAY_PARTS.length) {
      scopeLabel = "Trọn bộ 4 phần SCB K23 (64 câu)";
    } else {
      scopeLabel = data.parts.filter(pt => e.printParts.includes(pt.id)).map(pt => pt.short).join(" · ") + ` (${selected.length} câu)`;
    }
  }

  let scbPrintHtml = "";
  if (includeScb) {
    scbPrintHtml = `
      <section class="p-section ${includeProblems ? "p-page-after" : ""}">
        <div class="p-sec-head">
          <div class="p-sec-kicker">MỤC I · SIÊU CHIẾN BINH K23</div>
          <h2>TÓM TẮT CÔNG THỨC &amp; FORM GIẢI TỰ LUẬN MÁY ĐIỆN</h2>
        </div>
        ${data.scbSections.map(sec => `
          <div class="p-scb-card">
            <div class="p-scb-title"><span>${sec.title}</span><span class="p-badge">${sec.badge}</span></div>
            <div class="p-scb-formulas">
              ${sec.formulas.map(fm => `
                <div class="p-f-row">
                  <div class="p-f-name">${fm.name}:</div>
                  <div class="p-f-eq">${fm.eq}</div>
                </div>
              `).join("")}
            </div>
            <div class="p-scb-steps">
              ${sec.steps.map(st => `<div class="p-step">${st}</div>`).join("")}
            </div>
            <div class="p-trap">⚠ ${sec.trap}</div>
          </div>
        `).join("")}
      </section>
    `;
  }

  let problemsPrintHtml = "";
  if (includeProblems) {
    let lastPart = "";
    const probItems = selected.map(p => {
      let partBanner = "";
      if (p.part !== lastPart) {
        lastPart = p.part;
        const pt = data.parts.find(x => x.id === p.part);
        partBanner = `<h3 class="p-part-heading">${pt ? pt.title : p.partLabel}</h3>`;
      }
      const figHtml = p.problemImg
        ? `<div class="p-fig"><img class="scb-orig-img" src="${p.problemImg}" alt="Hình gốc SCB Câu ${p.scbNum}"></div>`
        : ((p.svgSpec && p.mode === "identify")
          ? `<div class="p-fig">${renderTndWindingSvg(p.svgSpec, { isPrint: true })}</div>`
          : "");
      let writeHtml = "";
      if (p.hasDrawBox) {
        const boxTitle = p.mode === "identify"
          ? "Khung vẽ đồ thị vectơ sức điện động & xác định góc giờ"
          : "Khung vẽ sơ đồ đấu dây 3 trụ & đồ thị vectơ sức điện động";
        writeHtml += `<div class="p-draw-box"><span>${boxTitle}</span></div>`;
        const subLines = p.printLines || 4;
        for (let i = 0; i < subLines; i++) writeHtml += `<div class="p-dash"></div>`;
      } else {
        const lineCnt = p.printLines || 10;
        for (let i = 0; i < lineCnt; i++) writeHtml += `<div class="p-dash"></div>`;
      }
      return `${partBanner}
        <article class="p-prob">
          <div class="p-prob-top">
            <div class="p-prompt"><strong>Câu ${p.scbNum}.</strong> ${p.prompt} <span class="p-prob-pts">(${p.points})</span></div>
            ${figHtml}
          </div>
          <div class="p-write">${writeHtml}</div>
        </article>`;
    }).join("");

    problemsPrintHtml = `
      <section class="p-section">
        <div class="p-sec-head">
          <div class="p-sec-kicker">${includeScb ? "MỤC II" : "PHẦN BÀI TẬP"} · BÀI TẬP TỰ LUẬN (NGUYÊN THỨ TỰ SCB K23)</div>
          <h2>${scopeLabel}</h2>
        </div>
        ${probItems}
      </section>
    `;
  }

  let solPrintHtml = "";
  if (includeSol) {
    let lastPart = "";
    const solItems = selected.map(p => {
      let partBanner = "";
      if (p.part !== lastPart) {
        lastPart = p.part;
        const pt = data.parts.find(x => x.id === p.part);
        partBanner = `<h3 class="p-part-heading">${pt ? pt.title : p.partLabel}</h3>`;
      }
      const leftSolFig = p.problemImg
        ? `<div class="p-fig"><img class="scb-orig-img" src="${p.problemImg}" alt="Hình gốc SCB Câu ${p.scbNum}"></div>`
        : (p.svgSpec ? `<div class="p-fig">${renderTndWindingSvg(p.svgSpec, { isPrint: true })}</div>` : "");
      return `${partBanner}
        <article class="p-sol-card">
          <div class="p-sol-head"><strong>Câu ${p.scbNum}.</strong> ${p.title}</div>
          ${p.svgSpec ? `
            <div class="p-tnd-row">
              ${leftSolFig}
              <div class="p-fig">${renderTndClockSvg(p.svgSpec, { isPrint: true })}</div>
            </div>` : ""}
          <div class="p-sol-steps">${p.steps.map(s => `<div class="p-step">${s}</div>`).join("")}</div>
          <div class="p-sol-ans"><strong>Đáp số:</strong> ${p.answer}</div>
        </article>`;
    }).join("");

    solPrintHtml = `
      <section class="p-section p-page-before">
        <div class="p-sec-head">
          <div class="p-sec-kicker">PHẦN ĐÁP ÁN THAM KHẢO</div>
          <h2>LỜI GIẢI CHI TIẾT (ĐÃ KIỂM CHỨNG PYTHON)</h2>
        </div>
        ${solItems}
      </section>
    `;
  }

  const fileSlug = e.printMode === "sample"
    ? "De-Mau-CK-4-Cau"
    : (e.printParts.length === ALL_ESSAY_PARTS.length ? "Tron-Bo-64-Cau" : e.printParts.join("-").toUpperCase());

  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Tu-Luan-May-Dien-${fileSlug}-SCB-K23</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=STIX+Two+Text:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap" rel="stylesheet">
<style>
  @page { size: A4 portrait; margin: 13mm 14mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0; background: #e2e8f0; color: #0f172a;
    font-family: 'STIX Two Text', 'Cambria Math', 'Times New Roman', Georgia, serif;
    font-size: 11.2pt; line-height: 1.5;
  }
  .print-toolbar {
    position: sticky; top: 0; z-index: 20;
    background: #0f172a; color: #f8fafc;
    padding: 10px 16px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
    font-family: 'Be Vietnam Pro', system-ui, sans-serif; font-size: 13px;
  }
  .print-toolbar-btns { display: flex; gap: 8px; }
  .pt-btn {
    border: 1px solid rgba(255,255,255,.28); background: rgba(255,255,255,.12); color: #fff;
    padding: 7px 14px; border-radius: 8px; font-weight: 600; font-size: 13px; cursor: pointer; font-family: inherit;
  }
  .pt-btn.primary { background: #2563eb; border-color: #2563eb; }
  .sheet {
    max-width: 210mm; margin: 16px auto; background: #fff;
    padding: 14mm 15mm; box-shadow: 0 8px 28px rgba(15,23,42,.15);
  }
  .p-header { border: 1.2pt solid #1e293b; border-radius: 6px; padding: 10px 14px; margin-bottom: 14px; }
  .p-header-top {
    display: flex; justify-content: space-between; align-items: baseline; gap: 10px; flex-wrap: wrap;
    border-bottom: 0.8pt solid #cbd5e1; padding-bottom: 6px; margin-bottom: 8px;
  }
  .p-uni { font-family: 'Be Vietnam Pro', sans-serif; font-size: 9pt; font-weight: 700; color: #334155; }
  .p-title { margin: 2px 0 0; font-family: 'Be Vietnam Pro', sans-serif; font-size: 13.5pt; font-weight: 700; color: #0f172a; }
  .p-meta-line { display: flex; flex-wrap: wrap; gap: 14px; font-size: 10.5pt; color: #1e293b; }
  .p-sec-head { margin: 4px 0 10px; border-bottom: 1.4pt solid #1e3a8a; padding-bottom: 4px; }
  .p-sec-kicker { font-family: 'Be Vietnam Pro', sans-serif; font-size: 8.5pt; font-weight: 700; color: #1e40af; letter-spacing: .06em; }
  .p-sec-head h2 { margin: 2px 0 0; font-family: 'Be Vietnam Pro', sans-serif; font-size: 12pt; font-weight: 700; color: #0f172a; }
  .p-part-heading {
    margin: 14px 0 8px; padding: 5px 10px; border-left: 3pt solid #1e40af; background: #f1f5f9;
    font-family: 'Be Vietnam Pro', sans-serif; font-size: 10.5pt; font-weight: 700; color: #1e3a8a;
    break-after: avoid; page-break-after: avoid;
  }
  .p-page-after { break-after: page; page-break-after: always; }
  .p-page-before { break-before: page; page-break-before: always; }

  .p-scb-card {
    border: 0.9pt solid #94a3b8; border-left: 3pt solid #1e40af;
    border-radius: 5px; padding: 8px 11px; margin-bottom: 10px;
    break-inside: avoid; page-break-inside: avoid;
  }
  .p-scb-title {
    display: flex; justify-content: space-between; align-items: center; gap: 8px;
    font-family: 'Be Vietnam Pro', sans-serif; font-size: 10pt; font-weight: 700; color: #1e3a8a; margin-bottom: 5px;
  }
  .p-badge { font-size: 8.5pt; border: 0.7pt solid #cbd5e1; padding: 1px 6px; border-radius: 999px; color: #334155; }
  .p-f-row { margin-bottom: 4px; }
  .p-f-name { font-family: 'Be Vietnam Pro', sans-serif; font-size: 9pt; font-weight: 600; color: #475569; }
  .p-f-eq { font-size: 10.4pt; padding-left: 6px; line-height: 1.75; }
  .p-scb-steps { border-top: 0.6pt dashed #cbd5e1; margin-top: 5px; padding-top: 4px; font-size: 9.6pt; }
  .p-step { margin-bottom: 3px; }
  .p-trap { margin-top: 4px; padding: 4px 8px; background: #fffbeb; border-left: 2.2pt solid #d97706; font-size: 9.3pt; color: #78350f; }

  .p-prob { margin-bottom: 16px; }
  .p-prob-top { break-inside: avoid; page-break-inside: avoid; }
  .p-prompt { font-size: 11.1pt; text-align: justify; margin-bottom: 5px; }
  .p-prob-pts { color: #475569; font-weight: 600; font-size: 9.5pt; }
  .p-fig { display: flex; justify-content: center; margin: 6px 0; }
  .p-fig svg { max-width: 245px; width: 100%; height: auto; }
  .scb-orig-img { display: block; max-width: 145px; max-height: 220px; width: auto; height: auto; object-fit: contain; }
  .essay-tbl-wrap { margin: 6px 0 8px; overflow-x: auto; }
  .essay-data-tbl { width: 100%; border-collapse: collapse; font-size: 10pt; font-family: 'Be Vietnam Pro', sans-serif; }
  .essay-data-tbl th, .essay-data-tbl td { border: 0.8pt solid #64748b; padding: 4px 7px; text-align: center; }
  .essay-data-tbl th { background: #f1f5f9; font-weight: 700; }
  .p-write { margin-top: 4px; }
  .p-draw-box {
    height: 44mm; border: 1.05pt dashed #64748b; border-radius: 5px; padding: 5px 9px; margin-bottom: 4px;
    break-inside: avoid; page-break-inside: avoid;
  }
  .p-draw-box span { font-family: 'Be Vietnam Pro', sans-serif; font-size: 8.5pt; color: #94a3b8; font-style: italic; }
  .p-dash { height: 8.4mm; border-bottom: 1.05pt dashed #64748b; width: 100%; break-inside: avoid; page-break-inside: avoid; }

  .p-sol-card {
    border: 0.8pt solid #cbd5e1; border-radius: 5px; padding: 8px 11px; margin-bottom: 10px;
    break-inside: avoid; page-break-inside: avoid;
  }
  .p-sol-head { font-family: 'Be Vietnam Pro', sans-serif; font-size: 10pt; margin-bottom: 5px; color: #0f172a; }
  .p-tnd-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: center; margin: 6px 0; }
  .p-sol-steps { font-size: 10.1pt; }
  .sol-eq { padding-left: 10px; margin: 3px 0 5px; line-height: 1.85; }
  .p-sol-ans { margin-top: 5px; padding-top: 4px; border-top: 0.6pt dashed #cbd5e1; font-size: 10.1pt; color: #0f766e; }

  .frac {
    display: inline-flex; flex-direction: column; align-items: center;
    vertical-align: middle; margin: 0 2px; line-height: 1.1; font-size: 0.92em;
  }
  .frac > span:first-child { border-bottom: 0.8pt solid currentColor; padding: 0 3px 1px; }
  .frac > span:last-child { padding: 1px 3px 0; }

  @media print {
    body { background: #fff; }
    .print-toolbar { display: none !important; }
    .sheet { max-width: none; margin: 0; padding: 0; box-shadow: none; }
  }
</style>
</head>
<body>
  <div class="print-toolbar">
    <div><strong>Phiếu In Tự Luận Máy Điện (A4)</strong> · Chọn <em>Save as PDF / Lưu thành PDF</em> trong hộp thoại In để tải về máy</div>
    <div class="print-toolbar-btns">
      <button class="pt-btn primary" onclick="window.print()">🖨 In / Lưu PDF</button>
      <button class="pt-btn" onclick="window.close()">✕ Đóng</button>
    </div>
  </div>
  <main class="sheet">
    <header class="p-header">
      <div class="p-header-top">
        <div>
          <div class="p-uni">ĐẠI HỌC SƯ PHẠM KỸ THUẬT TP.HCM (HCMUTE) · SCB K23</div>
          <h1 class="p-title">PHIẾU ÔN TẬP TỰ LUẬN MÔN MÁY ĐIỆN</h1>
        </div>
        <div class="p-uni">${scopeLabel}</div>
      </div>
      <div class="p-meta-line">
        <span>Họ và tên: ....................................................</span>
        <span>MSSV: ..............................</span>
        <span>Ngày ôn: ..... / ..... / 202...</span>
      </div>
    </header>
    ${scbPrintHtml}
    ${problemsPrintHtml}
    ${solPrintHtml}
  </main>
</body>
</html>`;
}

function downloadEssayHtml() {
  const e = ensureEssayStore();
  const selected = getPrintProblems();
  if (!e.printScb && !selected.length) {
    showEssayToast("Hãy chọn ít nhất 1 phần bài tập hoặc Mục SCB trước khi tải!");
    return;
  }
  const html = buildEssayPrintHtml();
  const slug = e.printMode === "sample"
    ? "De-Mau-CK-4-Cau"
    : (e.printParts.length === ALL_ESSAY_PARTS.length ? "Tron-Bo-64-Cau" : (e.printParts.join("-").toUpperCase() || "SCB"));
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Tu-Luan-May-Dien-${slug}-SCB-K23.html`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(url);
    a.remove();
  }, 800);
  showEssayToast("Đã tải file phiếu in (.html) — Mở file và chọn In / Lưu PDF!");
}

function printEssaySheet() {
  const e = ensureEssayStore();
  const selected = getPrintProblems();
  if (!e.printScb && !selected.length) {
    showEssayToast("Hãy chọn ít nhất 1 phần bài tập hoặc Mục SCB trước khi in!");
    return;
  }
  const html = buildEssayPrintHtml();
  const win = window.open("", "_blank");
  if (!win) {
    downloadEssayHtml();
    showEssayToast("Trình duyệt chặn cửa sổ In — Đã tự động tải file phiếu in (.html)!");
    return;
  }
  win.document.open();
  win.document.write(html);
  win.document.close();
  const triggerPrint = () => {
    try { win.focus(); win.print(); } catch {}
  };
  if (win.document.fonts && win.document.fonts.ready) {
    win.document.fonts.ready.then(() => setTimeout(triggerPrint, 200));
  } else {
    setTimeout(triggerPrint, 450);
  }
}
