/* ============================================
   叶楠 · 作品集 — Interactions
   ============================================ */
(function () {
  "use strict";

  /* ---------- 工具：彩色条纹 SVG 占位图 ---------- */
  function placeholderSVG(seed, label, accent) {
    const colors = ["#c2542c", "#1f5fbf", "#2b7d57", "#14110d"];
    const c = accent || colors[seed % colors.length];
    // 简单条纹 + 标签
    const stripes = [];
    const total = 12 + (seed % 5);
    for (let i = 0; i < total; i++) {
      const w = 6 + ((seed * (i + 3)) % 18);
      const x = (i * 100) / total;
      const op = 0.06 + ((i * 7) % 20) / 100;
      stripes.push(
        `<rect x="${x}%" y="0" width="${w}px" height="100%" fill="${c}" fill-opacity="${op}"/>`
      );
    }
    // 几何点缀
    const shapeKind = seed % 3;
    let shape = "";
    if (shapeKind === 0) {
      shape = `<circle cx="78%" cy="34%" r="42" fill="${c}" fill-opacity="0.18"/>`;
    } else if (shapeKind === 1) {
      shape = `<rect x="62%" y="20%" width="80" height="80" fill="${c}" fill-opacity="0.22"/>`;
    } else {
      shape = `<rect x="58%" y="22%" width="90" height="56" fill="${c}" fill-opacity="0.16"/>
               <rect x="58%" y="42%" width="46" height="20" fill="${c}" fill-opacity="0.28"/>`;
    }
    return `
      <svg viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#e6dfcf"/>
        ${stripes.join("")}
        ${shape}
        <g font-family="JetBrains Mono, monospace" font-size="11" fill="#5c554a" letter-spacing="0.5">
          <text x="20" y="26">[ CASE / ${String(seed).padStart(2, "0")} ]</text>
          <text x="20" y="244">${escapeAttr(label)}</text>
          <text x="460" y="244" text-anchor="end">— PLACEHOLDER</text>
        </g>
        <line x1="20" y1="30" x2="100" y2="30" stroke="${c}" stroke-width="2"/>
      </svg>
    `;
  }
  function escapeAttr(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- 渲染精选列表 ---------- */
  function renderWorksList() {
    const list = document.getElementById("works-list");
    const cases = window.PORTFOLIO_CASES || [];
    list.innerHTML = cases.map((c, i) => `
      <li class="work-row" data-cursor="link" data-index="${i}">
        <span class="work-no">${c.no}</span>
        <div>
          <h3 class="work-title">${c.title}</h3>
          <p class="work-sub">${c.subtitle}</p>
        </div>
        <div class="work-tags">
          ${c.tags.map(t => `<span class="work-tag">${t}</span>`).join("")}
        </div>
        <span class="work-year">${c.year}</span>
        <span class="work-arrow" aria-hidden="true">→</span>
      </li>
    `).join("");
  }

  /* ---------- 渲染卡片网格 ---------- */
  function renderCards() {
    const grid = document.getElementById("cards-grid");
    const cases = window.PORTFOLIO_CASES || [];
    grid.innerHTML = cases.map((c, i) => `
      <article class="card fade-in"
        data-cursor="link"
        data-domain="${c.domain.join("|")}"
        data-role="${c.role.join("|")}">
        <div class="card-head">
          <span>${c.no} / ${c.tags[0]}</span>
          <span>${c.year}</span>
        </div>
        <div class="card-image">
          ${placeholderSVG(i + 1, c.title, c.accent)}
        </div>
        <h3 class="card-title">${c.title}</h3>
        <p class="card-sub">${c.subtitle}</p>
        <p class="card-note">${c.note}</p>
        <div class="card-foot">
          <div class="card-metrics">
            ${c.metrics.map((m, k) => `
              <div class="metric">
                <span class="metric-value ${k === 0 ? "accent" : ""}">${m.value}</span>
                <span class="metric-label">${m.label}</span>
              </div>
            `).join("")}
          </div>
          <div class="card-tags">
            ${c.role.map(r => `<span class="card-tag">${r}</span>`).join("")}
          </div>
        </div>
      </article>
    `).join("");
  }

  /* ---------- 筛选 ---------- */
  let currentMode = "domain"; // domain / role
  let currentFilter = "全部";

  function getFilterValues(mode) {
    const cases = window.PORTFOLIO_CASES || [];
    const set = new Set();
    cases.forEach(c => (c[mode] || []).forEach(v => set.add(v)));
    return ["全部", ...Array.from(set)];
  }

  function renderFilterChips() {
    const wrap = document.getElementById("filter-chips");
    const values = getFilterValues(currentMode);
    wrap.innerHTML =
      `<span class="filter-group-label">${currentMode === "domain" ? "领域" : "角色"}</span>` +
      values.map(v =>
        `<button class="chip ${v === currentFilter ? "active" : ""}" data-filter="${v}" data-cursor="link">${v}</button>`
      ).join("");
    wrap.querySelectorAll("[data-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        applyFilter();
        renderFilterChips();
      });
    });
  }

  function applyFilter() {
    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
      if (currentFilter === "全部") {
        card.classList.remove("hidden");
        return;
      }
      const values = (card.dataset[currentMode] || "").split("|");
      if (values.includes(currentFilter)) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  }

  function setupModeToggle() {
    document.querySelectorAll("[data-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-mode]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentMode = btn.dataset.mode;
        currentFilter = "全部";
        renderFilterChips();
        applyFilter();
      });
    });
  }

  /* ---------- 鼠标光点 ---------- */
  function setupCursor() {
    if (matchMedia("(max-width: 900px)").matches) return;
    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;

    document.addEventListener("mousemove", e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });

    function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    }
    loop();

    // hover 状态
    document.body.addEventListener("mouseover", e => {
      const target = e.target.closest("[data-cursor]");
      document.body.classList.remove("cursor-hover", "cursor-mail");
      if (target) {
        const kind = target.dataset.cursor;
        if (kind === "mail") document.body.classList.add("cursor-mail");
        else document.body.classList.add("cursor-hover");
      }
    });

    // 离开页面隐藏
    document.addEventListener("mouseleave", () => {
      dot.style.opacity = "0"; ring.style.opacity = "0";
    });
    document.addEventListener("mouseenter", () => {
      dot.style.opacity = ""; ring.style.opacity = "";
    });
  }

  /* ---------- 悬浮预览 ---------- */
  function setupHoverPreview() {
    if (matchMedia("(max-width: 900px)").matches) return;
    const preview = document.getElementById("hover-preview");
    const inner = preview.querySelector(".hover-preview-inner");
    const rows = document.querySelectorAll(".work-row");
    const cases = window.PORTFOLIO_CASES || [];

    let lastIndex = -1;
    rows.forEach(row => {
      row.addEventListener("mouseenter", () => {
        const idx = +row.dataset.index;
        if (idx !== lastIndex) {
          const c = cases[idx];
          inner.innerHTML = placeholderSVG(idx + 1, c.title, c.accent);
          lastIndex = idx;
        }
        preview.classList.add("show");
      });
      row.addEventListener("mouseleave", () => {
        preview.classList.remove("show");
      });
    });

    document.addEventListener("mousemove", e => {
      if (!preview.classList.contains("show")) return;
      const x = e.clientX;
      const y = e.clientY;
      // 预览出现在光标右下，且不出屏幕
      const w = 280, h = 200;
      let px = x + 24, py = y - h / 2;
      if (px + w > window.innerWidth - 16) px = x - w - 24;
      if (py < 80) py = 80;
      if (py + h > window.innerHeight - 16) py = window.innerHeight - 16 - h;
      preview.style.left = px + "px";
      preview.style.top = py + "px";
      preview.style.transform = "scale(1)";
    });
  }

  /* ---------- 滚动进场 ---------- */
  function setupRevealOnScroll() {
    document.body.classList.add("is-ready"); // hero reveal

    const els = document.querySelectorAll(".fade-in");
    els.forEach(el => observer.observe(el));
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  /* 把 contact 区域和 section-head 也加进来 */
  function tagSectionsForReveal() {
    document.querySelectorAll(".section-head, .about-bio, .about-side, .contact-inner > *")
      .forEach(el => el.classList.add("fade-in"));
  }

  /* ---------- Hero 数字计数 ---------- */
  function setupCounters() {
    const els = document.querySelectorAll(".stat-num[data-count]");
    const start = performance.now();
    const dur = 1400;

    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      els.forEach(el => {
        const to = +el.dataset.count;
        el.textContent = Math.round(to * eased);
      });
      if (t < 1) requestAnimationFrame(tick);
    }
    setTimeout(() => requestAnimationFrame(tick), 600);
  }

  /* ---------- 时钟 ---------- */
  function setupClock() {
    const el = document.getElementById("clock");
    if (!el) return;
    function update() {
      const d = new Date();
      const h = String(d.getHours()).padStart(2, "0");
      const m = String(d.getMinutes()).padStart(2, "0");
      el.textContent = `${h}:${m}`;
    }
    update();
    setInterval(update, 1000 * 30);
  }

  /* ---------- 滚动时给导航加描边 ---------- */
  function setupNavScroll() {
    const nav = document.getElementById("nav");
    function onScroll() {
      if (window.scrollY > 20) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- INIT ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderWorksList();
    renderCards();
    renderFilterChips();
    setupModeToggle();
    setupCursor();
    setupHoverPreview();
    tagSectionsForReveal();
    setupRevealOnScroll();
    setupCounters();
    setupClock();
    setupNavScroll();
  });
})();
