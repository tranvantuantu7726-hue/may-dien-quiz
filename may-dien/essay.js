// =========================================================================
// TỰ LUẬN MÁY ĐIỆN (SCB K23 + BÀI TẬP DÒNG GẠCH NGANG + XUẤT IN A4 / PDF)
// =========================================================================

let essayOpenSol = {};
let essayToastTimer = null;

function ensureEssayStore() {
  if (!store.essay || typeof store.essay !== "object") {
    store.essay = {};
  }
  const e = store.essay;
  if (!["all", "scb", "problems"].includes(e.view)) e.view = "all";
  if (!["all", "sample", "tnd", "mdmc", "mba", "kdb"].includes(e.part)) e.part = "all";
  if (![0, 8, 12, 16].includes(Number(e.lines))) e.lines = 12;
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

function getFilteredEssayProblems() {
  const data = window.ESSAY_DATA;
  if (!data) return [];
  const e = ensureEssayStore();
  if (e.part === "all") return data.problems;
  if (e.part === "sample") return data.problems.filter(p => p.isSampleExam);
  return data.problems.filter(p => p.part === e.part);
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

  // Primary coil positions: y = 38..80; Secondary: y = 136..178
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
  // Left margin side labels (never overlap limb I terminals)
  svg += `<text x="8" y="54" font-size="10.5" font-weight="700" fill="${priCol}">Sơ cấp</text>`;
  svg += `<text x="8" y="68" font-size="10.5" font-weight="700" fill="${priCol}">(${spec.pri === "D" ? "Δ" : "Y"})</text>`;
  svg += `<text x="8" y="152" font-size="10.5" font-weight="700" fill="${secCol}">Thứ cấp</text>`;
  svg += `<text x="8" y="166" font-size="10.5" font-weight="700" fill="${secCol}">(${spec.sec === "D" ? "Δ" : spec.sec === "Y0" ? "Y₀" : "Y"})</text>`;

  // Three magnetic core limbs (subtle vertical guidelines)
  cols.forEach((cx, i) => {
    svg += `<line x1="${cx - 12}" y1="30" x2="${cx - 12}" y2="188" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.45"/>`;
    svg += `<text x="${cx - 18}" y="112" text-anchor="end" font-size="9.5" fill="${muted}" font-weight="700">${["I", "II", "III"][i]}</text>`;
  });
  svg += `<line x1="68" y1="108" x2="278" y2="108" stroke="${muted}" stroke-width="0.9" stroke-dasharray="4 4" opacity="0.4"/>`;

  // Primary coils & labels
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
  }

  // Secondary coils & labels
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
  // Outer clock circle
  svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${muted}" stroke-width="1.3" opacity="0.55"/>`;

  // 12 ticks and numbers
  for (let h = 1; h <= 12; h++) {
    const a = (h * 30 - 90) * Math.PI / 180;
    const x1 = cx + (r - 5) * Math.cos(a), y1 = cy + (r - 5) * Math.sin(a);
    const x2 = cx + r * Math.cos(a), y2 = cy + r * Math.sin(a);
    const tx = cx + (r + 12) * Math.cos(a), ty = cy + (r + 12) * Math.sin(a) + 3.5;
    svg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${muted}" stroke-width="${h % 3 === 0 ? 1.8 : 1}"/>`;
    const isHit = (h === spec.hour || (spec.hour === 0 && h === 12));
    svg += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="${isHit || h === 12 ? 11.5 : 9.5}" font-weight="${isHit || h === 12 ? 800 : 500}" fill="${isHit ? secCol : (h === 12 ? priCol : muted)}">${h}</text>`;
  }

  // Swept clockwise angle arc from 12h to hour
  if (deg > 0) {
    const ar = 25;
    const ax1 = cx, ay1 = cy - ar;
    const ax2 = cx + ar * Math.cos(rad), ay2 = cy + ar * Math.sin(rad);
    const largeArc = deg > 180 ? 1 : 0;
    svg += `<path d="M ${ax1} ${ay1} A ${ar} ${ar} 0 ${largeArc} 1 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="${secCol}" stroke-width="1.5" stroke-dasharray="3 2"/>`;
    const midRad = (deg / 2 - 90) * Math.PI / 180;
    const lx = cx + (ar + 13) * Math.cos(midRad), ly = cy + (ar + 13) * Math.sin(midRad) + 3;
    svg += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${secCol}">${deg}°</text>`;
  }

  // Minute hand E_AB at 12h (length 56)
  const mx = cx, my = cy - 54;
  svg += `<line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="${priCol}" stroke-width="2.6" stroke-linecap="round"/>`;
  svg += `<polygon points="${mx},${my - 6} ${mx - 4.5},${my + 3} ${mx + 4.5},${my + 3}" fill="${priCol}"/>`;
  svg += `<text x="${cx + 8}" y="${cy - 44}" font-size="10.5" font-weight="700" fill="${priCol}">Ė<tspan dy="2" font-size="8">AB</tspan></text>`;

  // Hour hand E_ab at hour (length 42), label offset cleanly perpendicular to midpoint
  const hLen = 42;
  const hx = cx + hLen * Math.cos(rad), hy = cy + hLen * Math.sin(rad);
  const tipX = cx + (hLen + 6) * Math.cos(rad), tipY = cy + (hLen + 6) * Math.sin(rad);
  const ux = Math.cos(rad), uy = Math.sin(rad);
  const perpX = -uy * 4.5, perpY = ux * 4.5;
  svg += `<line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${secCol}" stroke-width="2.8" stroke-linecap="round"/>`;
  svg += `<polygon points="${tipX.toFixed(1)},${tipY.toFixed(1)} ${(hx - perpX).toFixed(1)},${(hy - perpY).toFixed(1)} ${(hx + perpX).toFixed(1)},${(hy + perpY).toFixed(1)}" fill="${secCol}"/>`;
  // Put E_ab label offset perpendicularly from shaft midpoint (away from arc)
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
// ĐIỀU KHIỂN TRANG TỰ LUẬN
// =========================================================================
function openEssay(initialPart, initialView) {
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
  if (initialPart) e.part = initialPart;
  if (initialView) e.view = initialView;
  saveStore(store);

  currentPage = "essay";
  renderEssay();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function setEssayView(v) {
  const e = ensureEssayStore();
  e.view = v;
  saveStore(store);
  renderEssay();
}

function setEssayPart(p) {
  const e = ensureEssayStore();
  e.part = p;
  if (e.view === "scb") e.view = "all";
  saveStore(store);
  renderEssay();
}

function setEssayLines(n) {
  const e = ensureEssayStore();
  e.lines = Number(n);
  saveStore(store);
  renderEssay();
}

function toggleEssayPrintOpt(key) {
  const e = ensureEssayStore();
  e[key] = !e[key];
  saveStore(store);
  renderEssay();
}

function toggleEssaySol(id) {
  essayOpenSol[id] = !essayOpenSol[id];
  renderEssay();
}

function setEssayStatus(id, st) {
  const e = ensureEssayStore();
  if (e.status[id] === st) delete e.status[id];
  else e.status[id] = st;
  saveStore(store);
  renderEssay();
}

function buildWritingLinesHtml(problem, lineCount) {
  if (!lineCount || lineCount <= 0) return "";
  let html = `<div class="essay-write-zone">`;
  if (problem.hasDrawBox) {
    const drawTitle = problem.mode === "identify"
      ? "Khung vẽ đồ thị vectơ sức điện động & xác định góc giờ"
      : "Khung vẽ sơ đồ đấu dây 3 trụ & đồ thị vectơ sức điện động";
    html += `<div class="essay-draw-box"><span>${drawTitle}</span></div>`;
    const subLines = Math.max(4, Math.round(lineCount * 0.45));
    for (let i = 0; i < subLines; i++) {
      html += `<div class="essay-dash-line"></div>`;
    }
  } else {
    for (let i = 0; i < lineCount; i++) {
      html += `<div class="essay-dash-line"></div>`;
    }
  }
  html += `</div>`;
  return html;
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
  const filtered = getFilteredEssayProblems();

  document.getElementById("topbar-left").innerHTML = `
    <div class="topbar-exam-left">
      <button class="btn btn-sm" onclick="goHome()" title="Quay lại trang Máy Điện">← Máy Điện</button>
      <span class="topbar-exam-title">Tự luận Máy Điện</span>
    </div>
  `;
  document.getElementById("topbar-right").innerHTML = `
    <button class="btn btn-sm btn-primary" onclick="printEssaySheet()" title="In A4 hoặc Lưu PDF">🖨<span class="hide-sm"> In / PDF</span></button>
    <button class="btn btn-sm" id="theme-btn" onclick="toggleTheme()" title="Đổi Sáng / Tối">${store.theme === "dark" ? "☀️" : "🌙"}</button>
  `;

  // Section 1: Mục SCB
  let scbHtml = "";
  if (e.view === "all" || e.view === "scb") {
    const scbCards = data.scbSections.map(sec => `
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

    scbHtml = `
      <section class="essay-section" id="essay-scb-section">
        <div class="essay-sec-header">
          <div>
            <div class="essay-sec-kicker">MỤC I · SIÊU CHIẾN BINH K23</div>
            <h2 class="essay-sec-title">Công thức &amp; Form giải Tự luận chuẩn Cuối kỳ</h2>
          </div>
          <span class="exam-count-muted">4 phần · 6,0 điểm</span>
        </div>
        <div class="essay-scb-grid">${scbCards}</div>
      </section>
    `;
  }

  // Section 2: Mục Tự luận có dòng gạch ngang
  let problemsHtml = "";
  if (e.view === "all" || e.view === "problems") {
    const partTabs = [
      { id: "all", lbl: `Tất cả (${data.problems.length})` },
      { id: "sample", lbl: `🎯 Đề mẫu CK (${data.meta.sampleExamCount})` },
      ...data.parts.map(pt => ({ id: pt.id, lbl: `${pt.short} (${pt.count})` }))
    ].map(tab => `
      <button class="study-tab ${e.part === tab.id ? "active" : ""}" onclick="setEssayPart('${tab.id}')">${tab.lbl}</button>
    `).join("");

    const cardsHtml = filtered.map((p, idx) => {
      const st = e.status[p.id] || "";
      const isSolOpen = !!essayOpenSol[p.id];
      const cardCls = "essay-card" + (st === "done" ? " is-done" : st === "review" ? " is-review" : "");

      const problemFigHtml = (p.svgSpec && p.mode === "identify")
        ? `<div class="essay-fig-box">${renderTndWindingSvg(p.svgSpec)}<div class="essay-fig-cap">Sơ đồ đấu dây đề bài — Xác định tổ nối dây</div></div>`
        : "";

      let solHtml = "";
      if (isSolOpen) {
        const solSvgHtml = p.svgSpec ? `
          <div class="essay-tnd-grid">
            <div class="essay-fig-box">${renderTndWindingSvg(p.svgSpec)}<div class="essay-fig-cap">Sơ đồ đấu dây 3 trụ (${p.svgSpec.label})</div></div>
            <div class="essay-fig-box">${renderTndClockSvg(p.svgSpec)}<div class="essay-fig-cap">Đồ thị vectơ đồng hồ (${p.svgSpec.hour} giờ)</div></div>
          </div>` : "";
        solHtml = `
          <div class="essay-solution">
            <div class="essay-sol-title">Lời giải chi tiết (đã kiểm chứng Python)</div>
            ${solSvgHtml}
            <div class="essay-sol-steps">
              ${p.steps.map(s => `<div class="essay-sol-step">${s}</div>`).join("")}
            </div>
            <div class="essay-sol-ans"><strong>Đáp số:</strong> ${p.answer}</div>
            ${p.tip ? `<div class="tip-box" style="margin-top:8px;"><strong>Lưu ý &amp; Mẹo thi:</strong> ${p.tip}</div>` : ""}
          </div>`;
      }

      return `
        <article class="${cardCls}" id="essay-${p.id}">
          <div class="essay-card-head">
            <div class="essay-card-num">
              <span>Bài ${idx + 1}</span>
              <span class="essay-part-pill">${p.partLabel}</span>
              ${p.isSampleExam ? `<span class="essay-sample-pill">🎯 Đề mẫu CK</span>` : ""}
            </div>
            <span class="essay-pts">${p.points}</span>
          </div>
          <div class="essay-src">${p.src}</div>
          <h3 class="essay-card-title">${p.title}</h3>
          <div class="essay-prompt">${p.prompt}</div>
          ${problemFigHtml}
          ${buildWritingLinesHtml(p, e.lines)}
          ${solHtml}
          <div class="essay-card-foot no-print">
            <button class="btn btn-sm ${isSolOpen ? "btn-active" : ""}" onclick="toggleEssaySol('${p.id}')">${isSolOpen ? "🙈 Ẩn lời giải" : "👁 Xem lời giải"}</button>
            <div class="sq-status-btns">
              <button class="btn btn-sm btn-ghost ${st === "done" ? "btn-ok-active" : ""}" onclick="setEssayStatus('${p.id}', 'done')">✓ ${st === "done" ? "Đã làm" : "Làm xong"}</button>
              <button class="btn btn-sm btn-ghost ${st === "review" ? "btn-flag-active" : ""}" onclick="setEssayStatus('${p.id}', 'review')">${st === "review" ? "⚑ Cần ôn" : "⚐ Ôn lại"}</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    problemsHtml = `
      <section class="essay-section" id="essay-problems-section">
        <div class="essay-sec-header">
          <div>
            <div class="essay-sec-kicker">MỤC II · PHIẾU BÀI TẬP TỰ LUẬN</div>
            <h2 class="essay-sec-title">Bài tập tự cách dòng gạch ngang để in (${filtered.length} câu)</h2>
          </div>
          <span class="exam-count-muted">✓ ${stats.done}/${stats.total}${stats.review ? ` · ⚑ ${stats.review}` : ""}</span>
        </div>
        <div class="study-tabs no-print" style="margin-bottom:12px;">${partTabs}</div>
        ${e.lines === 0 ? `<div class="essay-lines-hint no-print">Đang ẩn dòng gạch ngang trên màn hình để xem gọn. Khi bấm <strong>In / Tải PDF</strong> vẫn tự động chừa <strong>12 dòng gạch ngang</strong> cho mỗi bài.</div>` : ""}
        <div class="essay-problem-list">${cardsHtml}</div>
      </section>
    `;
  }

  const lineChoices = [
    { n: 8, lbl: "8 dòng" },
    { n: 12, lbl: "12 dòng" },
    { n: 16, lbl: "16 dòng" },
    { n: 0, lbl: "Ẩn dòng" }
  ].map(c => `<button class="${e.lines === c.n ? "active" : ""}" onclick="setEssayLines(${c.n})">${c.lbl}</button>`).join("");

  document.getElementById("app").innerHTML = `
    <div class="essay-view">
      <section class="essay-controls no-print">
        <div class="essay-ctrl-top">
          <div>
            <h1 class="essay-page-h1">Tự luận Máy Điện · SCB K23</h1>
            <div class="essay-page-sub">${data.meta.examFormat}</div>
          </div>
          <div class="essay-export-btns">
            <button class="btn btn-sm btn-primary" onclick="printEssaySheet()">🖨 In / Tải PDF</button>
            <button class="btn btn-sm" onclick="downloadEssayHtml()">⬇ Tải file in (.html)</button>
          </div>
        </div>

        <div class="essay-ctrl-row">
          <div class="seg" role="tablist" aria-label="Chọn mục hiển thị">
            <button class="${e.view === "all" ? "active" : ""}" onclick="setEssayView('all')">SCB + Tự luận</button>
            <button class="${e.view === "scb" ? "active" : ""}" onclick="setEssayView('scb')">📖 Mục SCB</button>
            <button class="${e.view === "problems" ? "active" : ""}" onclick="setEssayView('problems')">✍️ Mục Tự luận</button>
          </div>
          <div class="essay-line-ctrl">
            <span class="essay-ctrl-lbl">Dòng gạch ngang:</span>
            <div class="seg">${lineChoices}</div>
          </div>
        </div>

        <div class="essay-print-opts">
          <label class="chk-pill ${e.printScb ? "checked" : ""}">
            <input type="checkbox" ${e.printScb ? "checked" : ""} onchange="toggleEssayPrintOpt('printScb')">
            <span>In kèm Mục SCB</span>
          </label>
          <label class="chk-pill ${e.printSol ? "checked" : ""}">
            <input type="checkbox" ${e.printSol ? "checked" : ""} onchange="toggleEssayPrintOpt('printSol')">
            <span>In kèm Đáp án tham khảo</span>
          </label>
          <span class="essay-print-summary">Phiếu in hiện tại: <strong>${filtered.length} bài</strong>${e.printScb ? " + Mục SCB" : ""}${e.printSol ? " + Đáp án" : ""}</span>
        </div>
      </section>

      ${scbHtml}
      ${problemsHtml}
    </div>
  `;
}

// =========================================================================
// XUẤT PHIẾU IN A4 / TẢI PDF (CHẠY TỐT KỂ CẢ TRONG IFRAME HUB & SAFARI)
// =========================================================================
function buildEssayPrintHtml() {
  const data = window.ESSAY_DATA;
  const e = ensureEssayStore();
  const filtered = getFilteredEssayProblems();
  const lineCount = e.lines > 0 ? e.lines : 12;
  const includeScb = e.view === "scb" ? true : e.printScb;
  const includeProblems = e.view !== "scb";

  const partTitles = {
    all: "Trọn bộ 4 phần (38 câu)",
    sample: "Đề thi thử Cuối kỳ (4 câu × 1,5đ = 6,0 điểm)",
    tnd: "Phần 1 · Tổ nối dây MBA 3 pha (8 câu)",
    mdmc: "Phần 2 · Máy điện một chiều (10 câu)",
    mba: "Phần 3 · Máy biến áp & 3 MBA song song (10 câu)",
    kdb: "Phần 4 · Máy điện không đồng bộ 3 pha (10 câu)"
  };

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
    problemsPrintHtml = `
      <section class="p-section">
        <div class="p-sec-head">
          <div class="p-sec-kicker">MỤC II · BÀI TẬP TỰ LUẬN</div>
          <h2>${partTitles[e.part] || "Bài tập Tự luận Máy Điện"}</h2>
        </div>
        ${filtered.map((p, idx) => {
          const figHtml = (p.svgSpec && p.mode === "identify")
            ? `<div class="p-fig">${renderTndWindingSvg(p.svgSpec, { isPrint: true })}</div>`
            : "";
          let writeHtml = "";
          if (p.hasDrawBox) {
            const boxTitle = p.mode === "identify"
              ? "Khung vẽ đồ thị vectơ & xác định góc giờ"
              : "Khung vẽ sơ đồ đấu dây 3 trụ & đồ thị vectơ";
            const subLines = Math.max(4, Math.round(lineCount * 0.45));
            writeHtml += `<div class="p-draw-box"><span>${boxTitle}</span></div>`;
            for (let i = 0; i < subLines; i++) writeHtml += `<div class="p-dash"></div>`;
          } else {
            for (let i = 0; i < lineCount; i++) writeHtml += `<div class="p-dash"></div>`;
          }
          return `
            <article class="p-prob">
              <div class="p-prob-top">
                <div class="p-prob-head">
                  <strong>Bài ${idx + 1}.</strong> <span class="p-prob-part">${p.partLabel}</span>
                  <span class="p-prob-pts">(${p.points})</span>
                </div>
                <div class="p-prompt">${p.prompt}</div>
                ${figHtml}
              </div>
              <div class="p-write">${writeHtml}</div>
            </article>
          `;
        }).join("")}
      </section>
    `;
  }

  let solPrintHtml = "";
  if (e.printSol && includeProblems) {
    solPrintHtml = `
      <section class="p-section p-page-before">
        <div class="p-sec-head">
          <div class="p-sec-kicker">MỤC III · ĐÁP ÁN THAM KHẢO</div>
          <h2>LỜI GIẢI CHI TIẾT (ĐÃ KIỂM CHỨNG PYTHON)</h2>
        </div>
        ${filtered.map((p, idx) => `
          <article class="p-sol-card">
            <div class="p-sol-head"><strong>Bài ${idx + 1}.</strong> ${p.title} <span class="p-prob-pts">(${p.src})</span></div>
            ${p.svgSpec ? `
              <div class="p-tnd-row">
                <div class="p-fig">${renderTndWindingSvg(p.svgSpec, { isPrint: true })}</div>
                <div class="p-fig">${renderTndClockSvg(p.svgSpec, { isPrint: true })}</div>
              </div>` : ""}
            <div class="p-sol-steps">${p.steps.map(s => `<div class="p-step">${s}</div>`).join("")}</div>
            <div class="p-sol-ans"><strong>Đáp số:</strong> ${p.answer}</div>
          </article>
        `).join("")}
      </section>
    `;
  }

  const fileTitle = `Tu-Luan-May-Dien-${e.part === "sample" ? "De-Mau-CK" : e.part.toUpperCase()}-SCB-K23`;
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${fileTitle}</title>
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
    padding: 7px 14px; border-radius: 8px; font-weight: 600; font-size: 13px; cursor: pointer;
    font-family: inherit;
  }
  .pt-btn.primary { background: #2563eb; border-color: #2563eb; }
  .sheet {
    max-width: 210mm; margin: 16px auto; background: #fff;
    padding: 14mm 15mm; box-shadow: 0 8px 28px rgba(15,23,42,.15);
  }
  .p-header {
    border: 1.2pt solid #1e293b; border-radius: 6px; padding: 10px 14px; margin-bottom: 14px;
  }
  .p-header-top {
    display: flex; justify-content: space-between; align-items: baseline; gap: 10px; flex-wrap: wrap;
    border-bottom: 0.8pt solid #cbd5e1; padding-bottom: 6px; margin-bottom: 8px;
  }
  .p-uni { font-family: 'Be Vietnam Pro', sans-serif; font-size: 9pt; font-weight: 700; color: #334155; letter-spacing: .02em; }
  .p-title { margin: 2px 0 0; font-family: 'Be Vietnam Pro', sans-serif; font-size: 13.5pt; font-weight: 700; color: #0f172a; }
  .p-meta-line { display: flex; flex-wrap: wrap; gap: 14px; font-size: 10.5pt; color: #1e293b; }
  .p-sec-head { margin: 4px 0 10px; border-bottom: 1.4pt solid #1e3a8a; padding-bottom: 4px; }
  .p-sec-kicker { font-family: 'Be Vietnam Pro', sans-serif; font-size: 8.5pt; font-weight: 700; color: #1e40af; letter-spacing: .06em; }
  .p-sec-head h2 { margin: 2px 0 0; font-family: 'Be Vietnam Pro', sans-serif; font-size: 12pt; font-weight: 700; color: #0f172a; }
  .p-page-after { break-after: page; page-break-after: always; }
  .p-page-before { break-before: page; page-break-before: always; }

  /* SCB Summary Cards */
  .p-scb-card {
    border: 0.9pt solid #94a3b8; border-left: 3pt solid #1e40af;
    border-radius: 5px; padding: 8px 11px; margin-bottom: 10px;
    break-inside: avoid; page-break-inside: avoid;
  }
  .p-scb-title {
    display: flex; justify-content: space-between; align-items: center; gap: 8px;
    font-family: 'Be Vietnam Pro', sans-serif; font-size: 10.2pt; font-weight: 700; color: #1e3a8a;
    margin-bottom: 5px;
  }
  .p-badge { font-size: 8.5pt; border: 0.7pt solid #cbd5e1; padding: 1px 6px; border-radius: 999px; color: #334155; }
  .p-f-row { margin-bottom: 4px; }
  .p-f-name { font-family: 'Be Vietnam Pro', sans-serif; font-size: 9pt; font-weight: 600; color: #475569; }
  .p-f-eq { font-size: 10.6pt; padding-left: 6px; line-height: 1.75; }
  .p-scb-steps { border-top: 0.6pt dashed #cbd5e1; margin-top: 5px; padding-top: 4px; font-size: 9.8pt; }
  .p-step { margin-bottom: 3px; }
  .p-trap {
    margin-top: 4px; padding: 4px 8px; background: #fffbeb; border-left: 2.2pt solid #d97706;
    font-size: 9.5pt; color: #78350f;
  }

  /* Essay Problems + Dashed Lines */
  .p-prob { margin-bottom: 18px; }
  .p-prob-top { break-inside: avoid; page-break-inside: avoid; }
  .p-prob-head { font-family: 'Be Vietnam Pro', sans-serif; font-size: 10.5pt; margin-bottom: 4px; color: #0f172a; }
  .p-prob-part { color: #1e40af; font-weight: 600; font-size: 9.5pt; }
  .p-prob-pts { color: #475569; font-weight: 500; font-size: 9.5pt; }
  .p-prompt { font-size: 11.2pt; text-align: justify; margin-bottom: 6px; }
  .p-fig { display: flex; justify-content: center; margin: 6px 0; }
  .p-fig svg { max-width: 245px; width: 100%; height: auto; }
  .p-write { margin-top: 6px; }
  .p-draw-box {
    height: 44mm; border: 1.05pt dashed #64748b; border-radius: 5px;
    padding: 5px 9px; margin-bottom: 4px; position: relative;
    break-inside: avoid; page-break-inside: avoid;
  }
  .p-draw-box span { font-family: 'Be Vietnam Pro', sans-serif; font-size: 8.5pt; color: #94a3b8; font-style: italic; }
  .p-dash {
    height: 8.6mm; border-bottom: 1.05pt dashed #64748b; width: 100%;
    break-inside: avoid; page-break-inside: avoid;
  }

  /* Solutions */
  .p-sol-card {
    border: 0.8pt solid #cbd5e1; border-radius: 5px; padding: 8px 11px; margin-bottom: 10px;
    break-inside: avoid; page-break-inside: avoid;
  }
  .p-sol-head { font-family: 'Be Vietnam Pro', sans-serif; font-size: 10pt; margin-bottom: 5px; color: #0f172a; }
  .p-tnd-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: center; margin: 6px 0; }
  .p-sol-steps { font-size: 10.2pt; }
  .sol-eq { padding-left: 10px; margin: 3px 0 5px; line-height: 1.85; }
  .p-sol-ans { margin-top: 5px; padding-top: 4px; border-top: 0.6pt dashed #cbd5e1; font-size: 10.2pt; color: #0f766e; }

  /* Stacked Fractions */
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
        <div class="p-uni">${partTitles[e.part] || ""}</div>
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
  const html = buildEssayPrintHtml();
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Tu-Luan-May-Dien-${e.part === "sample" ? "De-Mau-CK" : e.part.toUpperCase()}-SCB-K23.html`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(url);
    a.remove();
  }, 800);
  showEssayToast("Đã tải file phiếu in (.html) — Mở file và chọn In / Lưu PDF!");
}

function printEssaySheet() {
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
