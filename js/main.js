/* ==========================================================================
   御豪山莊 | Park Royale — Shared JavaScript
   Handles navigation, search overlay, hero slider, scroll reveal,
   data tables (search + pagination), gallery lightbox, and mock forms.
   ========================================================================== */

(function () {
  "use strict";

  const NAV_ITEMS = [
    { label: "主頁", href: "index.html" },
    {
      label: "關於屋苑",
      href: "about.html",
      children: [
        { label: "屋苑簡介", href: "intro.html" },
        { label: "屋苑設施", href: "facilities.html" },
        { label: "鄰近交通", href: "transport.html" },
        { label: "屋苑穿梭巴士", href: "shuttle-bus.html" }
      ]
    },
    {
      label: "屋苑資訊",
      href: "info.html",
      children: [
        { label: "屋苑通告", href: "notices.html" },
        { label: "工程事宜", href: "works.html" }
      ]
    },
    {
      label: "屋苑管理及保養",
      href: "management.html",
      children: [
        { label: "管理公司", href: "management-company.html" },
        { label: "屋苑保安", href: "security.html" },
        { label: "屋苑清潔", href: "cleaning.html" }
      ]
    },
    {
      label: "康樂資訊",
      href: "recreation.html",
      children: [
        { label: "最新活動", href: "events.html" },
        { label: "過往活動", href: "past-events.html" }
      ]
    },
    {
      label: "業主立案法團",
      href: "oc.html",
      children: [
        { label: "法團通告", href: "oc-notices.html" },
        { label: "會議撮要", href: "oc-meetings.html" }
      ]
    },
    { label: "意見箱", href: "feedback.html" },
    { label: "聯絡我們", href: "contact.html" },
    { label: "住客登入", href: "login.html" },
    { label: "法團架構", href: "oc-structure.html" },
    { label: "登出", href: "#logout", isLogout: true }
  ];

  function currentFile() {
    const path = window.location.pathname.split("/").pop();
    return path || "index.html";
  }

  function renderHeader() {
    const host = document.getElementById("site-header");
    if (!host) return;
    const cur = currentFile();

    const buildItems = (items) =>
      items
        .map((item) => {
          const childActive =
            item.children && item.children.some((c) => c.href === cur);
          const active = item.href === cur;
          const classes = [];
          if (item.children) classes.push("has-children");
          if (active) classes.push("current-menu-item");
          if (childActive) classes.push("current-menu-ancestor");
          const attr = item.isLogout ? ' data-logout="true"' : "";
          const sub = item.children
            ? `<ul class="sub-menu">${item.children
                .map(
                  (c) =>
                    `<li class="${c.href === cur ? "current-menu-item" : ""}"><a href="${c.href}">${c.label}</a></li>`
                )
                .join("")}</ul>`
            : "";
          return `<li class="${classes.join(" ")}"><a href="${item.href}"${attr}>${item.label}</a>${sub}</li>`;
        })
        .join("");

    host.innerHTML = `
      <header id="main-header">
        <div class="header-inner">
          <a href="index.html" class="logo-link" aria-label="御豪山莊 Park Royale 主頁">
            <img src="assets/img/2016/08/resize6logo.png" alt="ParkRoyale" id="logo" />
          </a>
          <div class="nav-wrap">
            <nav aria-label="主導覽選單">
              <ul id="top-menu">${buildItems(NAV_ITEMS)}</ul>
            </nav>
            <button type="button" class="search-toggle" id="search-toggle" aria-label="搜尋">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
            <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="切換選單" aria-expanded="false">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
        <div class="search-overlay" id="search-overlay">
          <div class="search-overlay-inner">
            <input type="search" id="site-search-input" placeholder="搜尋網頁或通告內容…" aria-label="搜尋網頁或通告內容" autocomplete="off" />
            <button type="button" class="search-close" id="search-close" aria-label="關閉搜尋">&times;</button>
          </div>
          <div class="search-results-panel" id="search-results-panel"></div>
        </div>
      </header>
      <div class="mobile-drawer" id="mobile-drawer">
        <ul>${buildItems(NAV_ITEMS)}</ul>
      </div>
    `;

    // Scroll shrink behavior
    const header = document.getElementById("main-header");
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile drawer toggle
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    mobileBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });

    // Logout placeholder handler
    document.querySelectorAll('[data-logout="true"]').forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        alert("此為靜態原型頁面，正式版將連接至 CMS 會員系統以進行登出。");
      });
    });

    // Search overlay
    const searchToggle = document.getElementById("search-toggle");
    const searchOverlay = document.getElementById("search-overlay");
    const searchClose = document.getElementById("search-close");
    const searchInput = document.getElementById("site-search-input");
    const resultsPanel = document.getElementById("search-results-panel");

    function closeSearch() {
      searchOverlay.classList.remove("open");
      resultsPanel.classList.remove("open");
      searchInput.value = "";
    }

    searchToggle.addEventListener("click", () => {
      searchOverlay.classList.add("open");
      setTimeout(() => searchInput.focus(), 60);
    });
    searchClose.addEventListener("click", closeSearch);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && searchOverlay.classList.contains("open")) {
        closeSearch();
      }
    });

    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) {
        resultsPanel.classList.remove("open");
        resultsPanel.innerHTML = "";
        return;
      }
      const pages = (window.PR_SITE_DATA && window.PR_SITE_DATA.pages) || [];
      const hits = pages.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.keywords.toLowerCase().includes(q)
      );
      if (hits.length === 0) {
        resultsPanel.innerHTML = `<div class="search-empty">找不到與「${escapeHtml(searchInput.value.trim())}」相關的頁面。</div>`;
      } else {
        resultsPanel.innerHTML = hits
          .map(
            (p) =>
              `<a class="search-result-item" href="${p.href}">
                <div class="search-result-title">${escapeHtml(p.title)}</div>
                <div class="search-result-desc">${escapeHtml(p.desc)}</div>
              </a>`
          )
          .join("");
      }
      resultsPanel.classList.add("open");
    });
  }

  function renderFooter() {
    const host = document.getElementById("site-footer");
    if (!host) return;
    host.innerHTML = `
      <footer id="main-footer">
        <div id="footer-bottom">
          <div class="container clearfix">
            <p id="footer-info">
              &copy; 御豪山莊 Park Royale | Designed by
              <a href="http://www.elegantthemes.com" target="_blank" rel="noopener">Elegant Themes</a>
              | Powered by
              <a href="http://www.wordpress.org" target="_blank" rel="noopener">WordPress</a>
            </p>
          </div>
        </div>
      </footer>
    `;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ========================================================================
     Sliders
     ======================================================================== */
  function initSliders() {
    document.querySelectorAll(".pr-slider").forEach((slider) => {
      const slides = Array.from(slider.querySelectorAll(".pr-slide"));
      if (slides.length <= 1) return;
      const dotsWrap = slider.querySelector(".slider-dots");
      const prevBtn = slider.querySelector(".slider-btn.prev");
      const nextBtn = slider.querySelector(".slider-btn.next");
      const interval = parseInt(slider.getAttribute("data-interval") || "0", 10);
      let idx = 0;
      let timer = null;

      function go(n) {
        idx = (n + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle("active", i === idx));
        if (dotsWrap) {
          Array.from(dotsWrap.children).forEach((d, i) =>
            d.classList.toggle("active", i === idx)
          );
        }
      }

      if (dotsWrap) {
        dotsWrap.innerHTML = slides
          .map(
            (_, i) =>
              `<button type="button" class="slider-dot${i === 0 ? " active" : ""}" aria-label="第 ${i + 1} 張"></button>`
          )
          .join("");
        Array.from(dotsWrap.children).forEach((btn, i) =>
          btn.addEventListener("click", () => {
            go(i);
            restart();
          })
        );
      }

      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          go(idx - 1);
          restart();
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          go(idx + 1);
          restart();
        });
      }

      function restart() {
        if (timer) clearInterval(timer);
        if (interval > 0) {
          timer = setInterval(() => go(idx + 1), interval);
        }
      }
      restart();
    });
  }

  /* ========================================================================
     Scroll Reveal Animations
     ======================================================================== */
  function initReveal() {
    const els = document.querySelectorAll(".reveal-slide-left");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in-view");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ========================================================================
     Interactive Data Tables (Notices, Works, OC Notices, Meetings)
     ======================================================================== */
  function initDataTables() {
    document.querySelectorAll("[data-pr-table]").forEach((wrap) => {
      const key = wrap.getAttribute("data-pr-table");
      const dataset = (window.PR_SITE_DATA && window.PR_SITE_DATA[key]) || [];
      const tbody = wrap.querySelector("tbody");
      const searchEl = wrap.querySelector(".table-search-input");
      const lengthEl = wrap.querySelector(".table-length-select");
      const infoEl = wrap.querySelector(".table-info");
      const pagEl = wrap.querySelector(".table-pagination");
      const colCount = wrap.querySelectorAll("thead th").length;

      let page = 1;
      let pageSize = parseInt(lengthEl ? lengthEl.value : "25", 10);
      let query = "";

      function filtered() {
        if (!query) return dataset;
        return dataset.filter((row) =>
          row.some((cell) => (cell.text || "").toLowerCase().includes(query))
        );
      }

      function render() {
        const rows = filtered();
        const total = rows.length;
        const size = pageSize === 0 ? Math.max(total, 1) : pageSize;
        const totalPages = Math.max(1, Math.ceil(total / size));
        if (page > totalPages) page = totalPages;

        const start = (page - 1) * size;
        const slice = rows.slice(start, start + size);

        if (!slice.length) {
          tbody.innerHTML = `<tr><td colspan="${colCount}" class="empty-table-msg">暫無資料</td></tr>`;
        } else {
          tbody.innerHTML = slice
            .map(
              (r) =>
                `<tr>${r
                  .map((cell) =>
                    cell.href
                      ? `<td><a class="doc-link" href="${escapeHtml(cell.href)}" target="_blank" rel="noopener">${escapeHtml(cell.text || "LINK")}</a></td>`
                      : `<td>${escapeHtml(cell.text || "")}</td>`
                  )
                  .join("")}</tr>`
            )
            .join("");
        }

        if (infoEl) {
          if (total === 0) {
            infoEl.textContent = "顯示第 0 項結果，共 0 項";
          } else {
            infoEl.textContent = `顯示第 ${start + 1} 至 ${Math.min(start + slice.length, total)} 項結果，共 ${total} 項`;
          }
        }

        if (pagEl) {
          const btns = [];
          btns.push(
            `<button type="button" class="page-btn" data-p="${page - 1}" ${page <= 1 ? "disabled" : ""}>上一頁</button>`
          );
          const windowSize = 5;
          let s = Math.max(1, page - 2);
          let e = Math.min(totalPages, s + windowSize - 1);
          s = Math.max(1, e - windowSize + 1);
          for (let i = s; i <= e; i++) {
            btns.push(
              `<button type="button" class="page-btn${i === page ? " active" : ""}" data-p="${i}">${i}</button>`
            );
          }
          btns.push(
            `<button type="button" class="page-btn" data-p="${page + 1}" ${page >= totalPages ? "disabled" : ""}>下一頁</button>`
          );
          pagEl.innerHTML = btns.join("");
          pagEl.querySelectorAll("button[data-p]").forEach((b) =>
            b.addEventListener("click", () => {
              const p = parseInt(b.getAttribute("data-p"), 10);
              if (!isNaN(p) && p >= 1 && p <= totalPages) {
                page = p;
                render();
                wrap.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            })
          );
        }
      }

      if (searchEl) {
        searchEl.addEventListener("input", () => {
          query = searchEl.value.trim().toLowerCase();
          page = 1;
          render();
        });
      }
      if (lengthEl) {
        lengthEl.addEventListener("change", () => {
          pageSize = parseInt(lengthEl.value, 10);
          page = 1;
          render();
        });
      }
      render();
    });
  }

  /* ========================================================================
     Lightbox Gallery
     ======================================================================== */
  function initLightbox() {
    const triggers = Array.from(document.querySelectorAll("[data-lightbox]"));
    if (!triggers.length) return;

    const modal = document.createElement("div");
    modal.className = "lightbox";
    modal.innerHTML = `
      <button type="button" class="lightbox-close" aria-label="關閉">&times;</button>
      <button type="button" class="lightbox-prev" aria-label="上一張">&#8249;</button>
      <div class="lightbox-content">
        <img class="lightbox-img" src="" alt="" />
        <div class="lightbox-caption"></div>
      </div>
      <button type="button" class="lightbox-next" aria-label="下一張">&#8250;</button>
    `;
    document.body.appendChild(modal);

    const imgEl = modal.querySelector(".lightbox-img");
    const capEl = modal.querySelector(".lightbox-caption");
    let groupList = [];
    let curIdx = 0;

    function show(i) {
      curIdx = (i + groupList.length) % groupList.length;
      const el = groupList[curIdx];
      imgEl.src = el.getAttribute("data-full") || el.getAttribute("src");
      capEl.textContent = el.getAttribute("data-caption") || el.getAttribute("alt") || "";
      const multi = groupList.length > 1;
      modal.querySelector(".lightbox-prev").style.display = multi ? "flex" : "none";
      modal.querySelector(".lightbox-next").style.display = multi ? "flex" : "none";
    }

    triggers.forEach((el) => {
      el.addEventListener("click", () => {
        const g = el.getAttribute("data-lightbox");
        groupList = triggers.filter((t) => t.getAttribute("data-lightbox") === g);
        show(groupList.indexOf(el));
        modal.classList.add("open");
      });
    });

    const close = () => modal.classList.remove("open");
    modal.querySelector(".lightbox-close").addEventListener("click", close);
    modal.querySelector(".lightbox-prev").addEventListener("click", () => show(curIdx - 1));
    modal.querySelector(".lightbox-next").addEventListener("click", () => show(curIdx + 1));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(curIdx - 1);
      if (e.key === "ArrowRight") show(curIdx + 1);
    });
  }

  /* ========================================================================
     Past Events Filter Chips
     ======================================================================== */
  function initEventFilters() {
    const chips = document.querySelectorAll(".filter-chip[data-event-filter]");
    const groups = document.querySelectorAll(".event-group[data-event-name]");
    if (!chips.length || !groups.length) return;
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const target = chip.getAttribute("data-event-filter");
        chips.forEach((c) => c.classList.toggle("active", c === chip));
        groups.forEach((g) => {
          g.style.display =
            target === "all" || g.getAttribute("data-event-name") === target
              ? ""
              : "none";
        });
      });
    });
  }

  /* ========================================================================
     Mock Forms (Feedback & Resident Login — ready for CMS API integration)
     ======================================================================== */
  function initForms() {
    const fbForm = document.getElementById("feedback-form");
    if (fbForm) {
      const alertBox = document.getElementById("feedback-alert");
      fbForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!fbForm.checkValidity()) {
          alertBox.className = "form-alert error show";
          alertBox.textContent = "請填寫所有必須填寫的欄位 (*)。";
          return;
        }
        alertBox.className = "form-alert success show";
        alertBox.textContent =
          "感謝您的寶貴意見！目前為靜態展示版本，正式連接 CMS 後台後將自動送出予管理處。";
        fbForm.reset();
      });
    }

    const loginForm = document.getElementById("login-form");
    if (loginForm) {
      const alertBox = document.getElementById("login-alert");
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const user = loginForm.querySelector("#login-user").value.trim();
        const pass = loginForm.querySelector("#login-pass").value.trim();
        if (!user || !pass) {
          alertBox.className = "form-alert error show";
          alertBox.textContent = "請輸入用戶名稱及密碼。";
          return;
        }
        alertBox.className = "form-alert success show";
        alertBox.textContent =
          "此為靜態住戶登入介面（預留予日後連接 CMS 會員驗證系統）。";
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initSliders();
    initReveal();
    initDataTables();
    initLightbox();
    initEventFilters();
    initForms();
  });
})();
