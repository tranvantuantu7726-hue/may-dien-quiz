(() => {
  const isChild = /\/(may-dien|dlcb|mdt1)\//i.test(location.pathname);
  const BASE = isChild ? "../guide/" : "guide/";
  const VER = "20261230i";

  const STEPS = [
    {
      short: "1. Trang chủ",
      title: "Bước 1 · Chọn môn & Giao diện Trang chủ",
      img: BASE + "step1-home.png?v=" + VER,
      bullets: [
        "<strong>Trang chủ 3 môn</strong>: Chạm vào môn <b>Máy Điện</b>, <b>Đo Lường CB</b> hoặc <b>Mạch ĐT 1</b> để vào ôn tập; bấm <b>← Trang chủ</b> ở góc trên trái để quay lại đổi môn bất cứ lúc nào.",
        "<strong>Góc trên phải</strong>: Bấm <b>📖 / 📐 / 📄</b> để mở nhanh Sổ tay công thức, bấm <b>⚙</b> để tùy chỉnh và <b>🌙 / ☀️</b> để đổi chế độ Sáng – Tối dịu mắt.",
        "<strong>Mẹo dùng như app thật</strong>: Trên iPhone mở bằng Safari → bấm <b>Chia sẻ</b> → <b>Thêm vào MH chính</b> để dùng toàn màn hình."
      ]
    },
    {
      short: "2. Học hiểu",
      title: "Bước 2 · Học Hiểu SCB & Công thức khung",
      img: BASE + "step2-study.png?v=" + VER,
      bullets: [
        "Trong môn <b>Máy Điện</b>, bấm <b>Vào học hiểu</b> để xem gọn <b>27 dạng chuẩn sách SCB K23</b> — chạm vào từng dạng để mở <b>Công thức SCB</b> và bộ câu hỏi tương ứng.",
        "Bật <b>Tự nhẩm</b> để che đáp án luyện nhớ, hoặc gõ từ khóa vào ô tìm kiếm (dạng khớp sẽ tự động mở sẵn).",
        "Bấm <b>▶ Test</b> để làm nhanh riêng dạng đó — câu làm đúng tự đánh dấu <b>✓ Đã hiểu</b>, câu sai tự gắn <b>⚑ Cần ôn</b> và thoát ra vẫn giữ đúng vị trí đang cuộn."
      ]
    },
    {
      short: "3. Trộn đề",
      title: "Bước 3 · Trộn đề ngẫu nhiên theo chương",
      img: BASE + "step3-builder.png?v=" + VER,
      bullets: [
        "Trong khung <b>Trộn đề ngẫu nhiên</b>, chạm <b>Tùy chỉnh ▾</b> để chọn số câu (15–50), thời gian làm bài và các chương muốn ôn.",
        "Bấm <b>Vào thi</b> để sinh đề mới hoàn toàn (có thể bấm <b>Tiếp tục</b> nếu đang làm dở).",
        "<b>Mặc định giữ nguyên thứ tự đáp án A–D</b> khi mới vào để tránh nhầm lẫn."
      ]
    },
    {
      short: "4. Làm bài",
      title: "Bước 4 · Làm bài, xem 💡 Gợi ý & gắn cờ ⚐",
      img: BASE + "step4-exam.png?v=" + VER,
      bullets: [
        "Gặp câu chưa chắc chắn, bấm <b>💡 Gợi ý</b> để xem hướng tư duy & công thức liên quan (<b>không làm lộ đáp án</b>).",
        "Bấm biểu tượng cờ <b>⚐</b> bên phải để đánh dấu câu khó và lọc ôn lại sau.",
        "Ở môn <b>ĐLCB</b> và <b>MĐT 1</b>, chạm trực tiếp vào <b>ảnh sơ đồ mạch / đồ thị</b> để phóng to rõ nét."
      ]
    },
    {
      short: "5. Cài đặt",
      title: "Bước 5 · Tùy chỉnh ⚙ (Chấm ngay · Cỡ chữ · Trộn)",
      img: BASE + "step5-settings.png?v=" + VER,
      bullets: [
        "Bấm <b>⚙</b> góc trên phải để đổi <b>Gửi mới chấm / Xem ngay</b>, hoặc đổi giữa <b>Danh sách</b> và <b>Từng câu</b>.",
        "Chỉnh cỡ chữ <b>A− / A / A+</b> và đổi nền <b>☀️ Sáng / 🌙 Tối</b> ngay trong lúc làm bài.",
        "Khi tự bật <b>Trộn đáp án</b>, các câu có phương án kiểu <i>\"Cả A và B\"</i> hoặc <i>\"Tất cả đều đúng\"</i> sẽ <b>tự động giữ nguyên thứ tự gốc</b>."
      ]
    },
    {
      short: "6. Sổ tay",
      title: "Bước 6 · Thanh ngón cái, Sổ tay Công thức & Nộp bài",
      img: BASE + "step6-drawer.png?v=" + VER,
      bullets: [
        "<b>📋 Bảng câu</b>: Xem tổng quan câu đã làm, câu gắn cờ và nhảy nhanh tới bất kỳ câu nào.",
        "<b>📖 Sổ tay / Tờ A4</b>: Mở ngăn kéo tra cứu <b>Công thức · Form giải · Bẫy hay sai</b> ngay trên màn hình làm bài.",
        "<b>✔ Gửi bài / Nộp bài</b>: Chấm điểm tự động và hiện giải thích chi tiết kèm mẹo nhớ cho từng câu."
      ]
    }
  ];

  let curStep = 0;
  let viewAll = false;
  let isOpen = false;
  let zoomSrc = null;
  let touchX = 0;

  function ensureStyles() {
    if (document.getElementById("ute-guide-styles")) return;
    const style = document.createElement("style");
    style.id = "ute-guide-styles";
    style.textContent = `
      .ug-backdrop {
        position: fixed; inset: 0; z-index: 9500;
        background: rgba(15, 23, 42, 0.56);
        backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
        display: none; align-items: center; justify-content: center;
        padding: calc(12px + env(safe-area-inset-top, 0px)) 12px calc(12px + env(safe-area-inset-bottom, 0px));
      }
      .ug-backdrop.open { display: flex; }
      .ug-modal {
        width: 100%; max-width: 560px; max-height: 92dvh;
        background: var(--surface, #ffffff); color: var(--text, #111827);
        border: 1px solid var(--border, #e5e7eb); border-radius: 18px;
        box-shadow: 0 20px 50px rgba(15, 23, 42, 0.28);
        display: flex; flex-direction: column; overflow: hidden;
        font-family: "Be Vietnam Pro", system-ui, -apple-system, sans-serif;
      }
      [data-theme="dark"] .ug-modal {
        background: #111827; color: #f3f4f6; border-color: #1f2937;
      }
      .ug-head {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 13px 16px; border-bottom: 1px solid var(--border, #e5e7eb);
      }
      [data-theme="dark"] .ug-head { border-bottom-color: #1f2937; }
      .ug-head-title {
        font-family: "Montserrat", "Be Vietnam Pro", sans-serif;
        font-size: 15.5px; font-weight: 800; margin: 0; display: flex; align-items: center; gap: 7px;
      }
      .ug-head-acts { display: flex; align-items: center; gap: 6px; }
      .ug-btn {
        border: 1px solid var(--border, #e5e7eb); background: var(--surface-2, #f8fafc);
        color: var(--text, #111827); border-radius: 9px; padding: 6px 11px;
        font-family: inherit; font-size: 12.5px; font-weight: 600; cursor: pointer;
        touch-action: manipulation;
      }
      [data-theme="dark"] .ug-btn { background: #1a2234; border-color: #263248; color: #f3f4f6; }
      .ug-btn.primary { background: #1e40af; border-color: #1e40af; color: #ffffff; }
      [data-theme="dark"] .ug-btn.primary { background: #2563eb; border-color: #2563eb; color: #ffffff; }
      .ug-btn:disabled { opacity: 0.4; cursor: not-allowed; }
      .ug-tabs {
        display: flex; gap: 6px; overflow-x: auto; padding: 10px 14px;
        border-bottom: 1px solid var(--border, #e5e7eb); scrollbar-width: none;
        background: var(--surface-2, #f8fafc);
      }
      [data-theme="dark"] .ug-tabs { background: #0f172a; border-bottom-color: #1f2937; }
      .ug-tabs::-webkit-scrollbar { display: none; }
      .ug-tab {
        border: 1px solid var(--border, #e5e7eb); background: var(--surface, #ffffff);
        color: var(--muted, #6b7280); border-radius: 999px; padding: 5px 11px;
        font-size: 12px; font-weight: 700; white-space: nowrap; cursor: pointer; flex-shrink: 0;
      }
      [data-theme="dark"] .ug-tab { background: #111827; border-color: #263248; color: #9ca3af; }
      .ug-tab.active { background: #1e40af; border-color: #1e40af; color: #ffffff; }
      [data-theme="dark"] .ug-tab.active { background: #2563eb; border-color: #2563eb; color: #ffffff; }
      .ug-body {
        padding: 14px 16px 18px; overflow-y: auto; flex: 1;
        -webkit-overflow-scrolling: touch;
      }
      .ug-step-card { margin-bottom: 20px; }
      .ug-step-card:last-child { margin-bottom: 4px; }
      .ug-step-title {
        font-family: "Montserrat", "Be Vietnam Pro", sans-serif;
        font-size: 15px; font-weight: 800; color: #1e3a8a; margin: 0 0 10px;
      }
      [data-theme="dark"] .ug-step-title { color: #93c5fd; }
      .ug-shot-wrap {
        display: flex; flex-direction: column; align-items: center;
        background: var(--surface-2, #f1f5f9); border: 1px solid var(--border, #e5e7eb);
        border-radius: 14px; padding: 10px 10px 8px; margin-bottom: 12px;
      }
      [data-theme="dark"] .ug-shot-wrap { background: #0b0f19; border-color: #1f2937; }
      .ug-shot {
        width: auto; max-width: 100%; max-height: 44dvh; height: auto;
        border-radius: 11px; border: 1px solid rgba(15, 23, 42, 0.12);
        box-shadow: 0 6px 20px rgba(15, 23, 42, 0.12); cursor: zoom-in; display: block;
      }
      .ug-zoom-tip { font-size: 11px; color: var(--muted, #6b7280); margin-top: 6px; }
      .ug-bullets {
        margin: 0; padding: 0 0 0 18px; display: flex; flex-direction: column; gap: 7px;
        font-size: 13.5px; line-height: 1.55;
      }
      .ug-bullets li { color: var(--text, #111827); }
      [data-theme="dark"] .ug-bullets li { color: #e5e7eb; }
      .ug-foot {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 10px 14px calc(10px + env(safe-area-inset-bottom, 0px));
        border-top: 1px solid var(--border, #e5e7eb); background: var(--surface, #ffffff);
      }
      [data-theme="dark"] .ug-foot { background: #111827; border-top-color: #1f2937; }
      .ug-counter { font-size: 12.5px; font-weight: 700; color: var(--muted, #6b7280); }
      .ug-zoom-overlay {
        position: fixed; inset: 0; z-index: 9600; background: rgba(2, 6, 23, 0.9);
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        padding: calc(14px + env(safe-area-inset-top, 0px)) 14px calc(14px + env(safe-area-inset-bottom, 0px));
      }
      .ug-zoom-overlay img {
        max-width: 100%; max-height: 84dvh; border-radius: 12px;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
      }
      .ug-zoom-close {
        margin-top: 12px; border: 1px solid rgba(255,255,255,.3);
        background: rgba(255,255,255,.16); color: #fff; border-radius: 999px;
        padding: 7px 18px; font-size: 13px; font-weight: 700; cursor: pointer;
      }
      @media (max-width: 600px) {
        .ug-backdrop { align-items: flex-end; padding: 0; }
        .ug-modal {
          max-width: 100%; max-height: 92dvh;
          border-radius: 20px 20px 0 0; border-left: none; border-right: none; border-bottom: none;
        }
        .ug-shot { max-height: 46dvh; }
      }
    `;
    document.head.appendChild(style);
  }

  function ensureRoot() {
    let el = document.getElementById("ute-guide-backdrop");
    if (!el) {
      el = document.createElement("div");
      el.id = "ute-guide-backdrop";
      el.className = "ug-backdrop";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-label", "Hướng dẫn sử dụng từng bước");
      el.addEventListener("click", (e) => {
        if (e.target === el) closeGuide();
      });
      document.body.appendChild(el);
    }
    return el;
  }

  function renderStepBlock(st) {
    return `
      <div class="ug-step-card">
        <h3 class="ug-step-title">${st.title}</h3>
        <div class="ug-shot-wrap">
          <img class="ug-shot" src="${st.img}" alt="${st.title}" loading="lazy" data-ug-zoom="${st.img}" />
          <span class="ug-zoom-tip">🔍 Chạm vào ảnh để phóng to rõ nét</span>
        </div>
        <ul class="ug-bullets">
          ${st.bullets.map(b => `<li>${b}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  function render() {
    const el = ensureRoot();
    el.classList.toggle("open", isOpen);
    if (!isOpen) { el.replaceChildren(); return; }

    const tabsHtml = STEPS.map((s, i) => `
      <button type="button" class="ug-tab ${!viewAll && curStep === i ? "active" : ""}" data-ug-step="${i}">${s.short}</button>
    `).join("");

    const bodyHtml = viewAll
      ? STEPS.map(renderStepBlock).join("")
      : renderStepBlock(STEPS[curStep]);

    const footHtml = viewAll
      ? `<div class="ug-foot">
           <span class="ug-counter">Đang xem đủ ${STEPS.length} bước</span>
           <button type="button" class="ug-btn primary" id="ugDoneBtn">Đã hiểu ✓</button>
         </div>`
      : `<div class="ug-foot">
           <button type="button" class="ug-btn" id="ugPrevBtn" ${curStep <= 0 ? "disabled" : ""}>← Trước</button>
           <span class="ug-counter">Bước ${curStep + 1} / ${STEPS.length}</span>
           ${curStep < STEPS.length - 1
             ? `<button type="button" class="ug-btn primary" id="ugNextBtn">Tiếp →</button>`
             : `<button type="button" class="ug-btn primary" id="ugDoneBtn">Bắt đầu học ✓</button>`}
         </div>`;

    el.innerHTML = `
      <div class="ug-modal" id="ugModal">
        <div class="ug-head">
          <h2 class="ug-head-title">Hướng dẫn sử dụng</h2>
          <div class="ug-head-acts">
            <button type="button" class="ug-btn" id="ugToggleAll">${viewAll ? "Từng bước" : "Xem tất cả"}</button>
            <button type="button" class="ug-btn" id="ugCloseBtn" aria-label="Đóng">✕</button>
          </div>
        </div>
        ${!viewAll ? `<div class="ug-tabs" id="ugTabs">${tabsHtml}</div>` : ""}
        <div class="ug-body" id="ugBody">${bodyHtml}</div>
        ${footHtml}
      </div>
      ${zoomSrc ? `
        <div class="ug-zoom-overlay" id="ugZoomOverlay">
          <img src="${zoomSrc}" alt="Ảnh hướng dẫn phóng to" />
          <button type="button" class="ug-zoom-close" id="ugZoomClose">✕ Đóng ảnh</button>
        </div>` : ""}
    `;

    const closeBtn = document.getElementById("ugCloseBtn");
    if (closeBtn) closeBtn.onclick = closeGuide;
    const doneBtn = document.getElementById("ugDoneBtn");
    if (doneBtn) doneBtn.onclick = closeGuide;
    const toggleAll = document.getElementById("ugToggleAll");
    if (toggleAll) toggleAll.onclick = () => { viewAll = !viewAll; render(); };
    const prevBtn = document.getElementById("ugPrevBtn");
    if (prevBtn) prevBtn.onclick = () => { if (curStep > 0) { curStep--; render(); } };
    const nextBtn = document.getElementById("ugNextBtn");
    if (nextBtn) nextBtn.onclick = () => { if (curStep < STEPS.length - 1) { curStep++; render(); } };

    el.querySelectorAll("[data-ug-step]").forEach(btn => {
      btn.onclick = () => { curStep = Number(btn.dataset.ugStep); viewAll = false; render(); };
    });
    el.querySelectorAll("[data-ug-zoom]").forEach(img => {
      img.onclick = () => { zoomSrc = img.dataset.ugZoom; render(); };
    });

    const zoomOv = document.getElementById("ugZoomOverlay");
    if (zoomOv) zoomOv.onclick = () => { zoomSrc = null; render(); };

    // Swipe left/right inside modal body when in step-by-step mode
    const body = document.getElementById("ugBody");
    if (body && !viewAll) {
      body.addEventListener("touchstart", (e) => {
        if (e.touches && e.touches.length === 1) touchX = e.touches[0].clientX;
      }, { passive: true });
      body.addEventListener("touchend", (e) => {
        if (!touchX || !e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchX;
        touchX = 0;
        if (Math.abs(dx) > 55) {
          if (dx < 0 && curStep < STEPS.length - 1) { curStep++; render(); }
          else if (dx > 0 && curStep > 0) { curStep--; render(); }
        }
      }, { passive: true });
    }

    // Scroll active tab into view
    const activeTab = el.querySelector(".ug-tab.active");
    if (activeTab && activeTab.scrollIntoView) {
      activeTab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }

  function closeGuide() {
    isOpen = false;
    zoomSrc = null;
    render();
  }

  function openGuideLocal(stepIdx = 0) {
    ensureStyles();
    curStep = Math.max(0, Math.min(STEPS.length - 1, Number(stepIdx) || 0));
    viewAll = false;
    zoomSrc = null;
    isOpen = true;
    render();
  }

  window.openAppGuide = function (stepIdx = 0) {
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({ type: "ute-hub-open-guide", step: Number(stepIdx) || 0 }, "*");
        return;
      } catch {}
    }
    openGuideLocal(stepIdx);
  };
  window.closeAppGuide = closeGuide;
  window._openAppGuideLocal = openGuideLocal;

  document.addEventListener("keydown", (e) => {
    if (!isOpen) return;
    if (e.key === "Escape") {
      if (zoomSrc) { zoomSrc = null; render(); }
      else closeGuide();
    } else if (!viewAll && e.key === "ArrowRight" && curStep < STEPS.length - 1) {
      curStep++; render();
    } else if (!viewAll && e.key === "ArrowLeft" && curStep > 0) {
      curStep--; render();
    }
  });
})();
