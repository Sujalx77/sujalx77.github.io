/* Interactive & Bidirectional GSAP Animation Controller for Sujal (@SUJALx7) Mod Hub */

(function () {
  const data = window.SUJAL_DATA;
  if (!data) return;

  const THEME_STORAGE_KEY = "sujal-modhub-theme";
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const state = {
    filter: "all",
    search: "",
    isGrid: false,
    spotlightIndex: 0
  };

  let tickerTween = null;
  let toastTimer = null;
  let spotlightAutoTimer = null;

  const externalArrowSvg =
    '<svg class="inline-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>';

  /* DOM References */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("theme-icon-sun");
  const moonIcon = document.getElementById("theme-icon-moon");

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const spotlightCard = document.querySelector(".hero-spotlight-card");
  const spotlightImg = document.getElementById("spotlight-img");
  const spotlightKicker = document.getElementById("spotlight-kicker");
  const spotlightTitle = document.getElementById("spotlight-title");
  const spotlightLink = document.getElementById("spotlight-link");
  const spotlightPrev = document.getElementById("spotlight-prev");
  const spotlightNext = document.getElementById("spotlight-next");

  const filterTabs = document.getElementById("filter-tabs");
  const searchInput = document.getElementById("mod-search");
  const toggleLayoutBtn = document.getElementById("toggle-layout-btn");
  const modsTrack = document.getElementById("mods-track");
  const modsEmpty = document.getElementById("mods-empty");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const resultCount = document.getElementById("result-count");
  const trackFooter = document.getElementById("track-footer");
  const trackPrev = document.getElementById("track-prev");
  const trackNext = document.getElementById("track-next");

  const youtubeTopicsEl = document.getElementById("youtube-topics");
  const gamesStackEl = document.getElementById("games-stack");
  const platformsGridEl = document.getElementById("platforms-grid");
  const tickerTrackEl = document.getElementById("ticker-track");
  const socialsGridEl = document.getElementById("socials-grid");

  const modDialog = document.getElementById("mod-dialog");
  const dialogImg = document.getElementById("dialog-img");
  const dialogMeta = document.getElementById("dialog-meta");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogDesc = document.getElementById("dialog-desc");
  const dialogLink = document.getElementById("dialog-link");
  const dialogClose = document.getElementById("dialog-close");
  const toastEl = document.getElementById("toast");

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.removeAttribute("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.setAttribute("hidden", "");
    }, 2600);
  }

  function smoothScrollTo(selector) {
    const target = document.querySelector(selector);
    if (!target) return;

    if (window.gsap && window.ScrollToPlugin && !reducedMotionQuery.matches) {
      gsap.to(window, {
        duration: 0.72,
        scrollTo: { y: target, offsetY: 74 },
        ease: "power3.out"
      });
    } else {
      target.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
    }
  }

  /* ==========================================================================
     THEME MANAGEMENT (Dark Mode Default, SVG attribute-safe toggling)
     ========================================================================== */
  function syncThemeUI(theme) {
    const isLight = theme === "light";
    htmlEl.setAttribute("data-theme", theme);

    if (isLight) {
      sunIcon.setAttribute("hidden", "");
      moonIcon.removeAttribute("hidden");
      themeToggleBtn.setAttribute("aria-label", "Switch to dark mode");
    } else {
      moonIcon.setAttribute("hidden", "");
      sunIcon.removeAttribute("hidden");
      themeToggleBtn.setAttribute("aria-label", "Switch to light mode");
    }
  }

  function initTheme() {
    let saved = "dark";
    try {
      if (localStorage.getItem(THEME_STORAGE_KEY) === "light") {
        saved = "light";
      }
    } catch (err) {
      saved = "dark";
    }
    syncThemeUI(saved);

    themeToggleBtn.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      syncThemeUI(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (err) {
        /* Ignore storage restrictions */
      }
      if (window.gsap && !reducedMotionQuery.matches) {
        gsap.fromTo(
          themeToggleBtn,
          { rotation: -90, scale: 0.88 },
          { rotation: 0, scale: 1, duration: 0.35, ease: "back.out(1.6)", clearProps: "transform" }
        );
      }
    });
  }

  /* ==========================================================================
     MOBILE NAVIGATION DRAWER
     ========================================================================== */
  function closeDrawer() {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.setAttribute("hidden", "");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  function initNavigation() {
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener("click", () => {
        const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
        if (isOpen) {
          closeDrawer();
        } else {
          mobileDrawer.removeAttribute("hidden");
          mobileMenuBtn.setAttribute("aria-expanded", "true");
          if (window.gsap && !reducedMotionQuery.matches) {
            gsap.from("#mobile-drawer .mobile-drawer-list > li", {
              x: -18,
              opacity: 0,
              duration: 0.25,
              stagger: 0.04,
              ease: "power2.out",
              clearProps: "transform,opacity"
            });
          }
        }
      });
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-scroll-target]");
      if (!trigger) return;
      const selector = trigger.getAttribute("data-scroll-target");
      if (!selector) return;
      event.preventDefault();
      closeDrawer();
      smoothScrollTo(selector);
    });
  }

  /* ==========================================================================
     HERO SPOTLIGHT DECK (Interactive + Gentle Auto-Advance)
     ========================================================================== */
  const spotlightMods = (data.spotlightIds || [])
    .map((id) => data.mods.find((m) => m.id === id))
    .filter(Boolean);

  function renderSpotlight(direction) {
    if (!spotlightMods.length || !spotlightImg) return;
    const mod = spotlightMods[state.spotlightIndex % spotlightMods.length];

    const applyContent = () => {
      spotlightImg.src = mod.thumb;
      spotlightImg.alt = mod.thumbAlt;
      spotlightImg.classList.toggle("img-contain", mod.thumbFit === "contain");
      spotlightImg.style.backgroundColor = mod.thumbFit === "contain" && mod.thumbBg ? mod.thumbBg : "";
      spotlightKicker.textContent = mod.kicker || `${mod.gameLabel} · ${mod.platform}`;
      spotlightTitle.textContent = mod.title;
      spotlightLink.href = mod.url;
    };

    if (window.gsap && direction && !reducedMotionQuery.matches) {
      const xOffset = direction > 0 ? 34 : -34;
      applyContent();
      gsap.fromTo(
        ".spotlight-img",
        { x: xOffset, scale: 1.05, opacity: 0.4 },
        { x: 0, scale: 1, opacity: 1, duration: 0.42, ease: "power2.out", clearProps: "transform,opacity" }
      );
      gsap.fromTo(
        ".spotlight-body > div:first-child",
        { x: xOffset * 0.6, opacity: 0.35 },
        { x: 0, opacity: 1, duration: 0.36, ease: "power2.out", clearProps: "transform,opacity" }
      );
    } else {
      applyContent();
    }
  }

  function startSpotlightAuto() {
    // Spotlight changes only when a visitor uses the controls.
    clearInterval(spotlightAutoTimer);
  }

  function initSpotlight() {
    if (!spotlightMods.length) return;
    renderSpotlight(0);
    startSpotlightAuto();

    spotlightPrev.addEventListener("click", () => {
      state.spotlightIndex = (state.spotlightIndex - 1 + spotlightMods.length) % spotlightMods.length;
      renderSpotlight(-1);
      startSpotlightAuto();
    });

    spotlightNext.addEventListener("click", () => {
      state.spotlightIndex = (state.spotlightIndex + 1) % spotlightMods.length;
      renderSpotlight(1);
      startSpotlightAuto();
    });

    if (spotlightCard) {
      spotlightCard.addEventListener("mouseenter", () => clearInterval(spotlightAutoTimer));
      spotlightCard.addEventListener("mouseleave", startSpotlightAuto);
      spotlightCard.addEventListener("focusin", () => clearInterval(spotlightAutoTimer));
      spotlightCard.addEventListener("focusout", startSpotlightAuto);
    }
  }

  /* ==========================================================================
     MODS CATALOG RENDERING, FILTERS, DRAG STRIP & FLIP GRID
     ========================================================================== */
  function buildModCardHtml(mod) {
    const containClass = mod.thumbFit === "contain" ? " mod-thumb--contain" : "";
    const bgStyle = mod.thumbFit === "contain" && mod.thumbBg ? ` style="background-color:${escapeHtml(mod.thumbBg)}"` : "";
    const searchIndex = `${mod.title} ${mod.gameLabel} ${mod.platform} ${mod.summary}`.toLowerCase();

    return `
      <article class="mod-card" data-id="${escapeHtml(mod.id)}" data-game="${escapeHtml(mod.game)}" data-search="${escapeHtml(searchIndex)}">
        <div class="mod-thumb-wrap"${bgStyle}>
          <img class="mod-thumb${containClass}" src="${escapeHtml(mod.thumb)}" alt="${escapeHtml(mod.thumbAlt)}" loading="lazy" />
        </div>
        <div class="mod-body">
          <div>
            <div class="mod-meta-row">
              <span class="tag">
                <span class="tag-dot tag-dot--${escapeHtml(mod.game)}" aria-hidden="true"></span>
                <span>${escapeHtml(mod.gameLabel)}</span>
              </span>
              <span class="mod-platform">${escapeHtml(mod.platform)}</span>
            </div>
            <h3 class="mod-title">${escapeHtml(mod.title)}</h3>
            <p class="mod-desc">${escapeHtml(mod.summary)}</p>
          </div>
          <div class="mod-actions">
            <button class="btn btn-surface btn-compact" type="button" data-preview-id="${escapeHtml(mod.id)}">Preview</button>
            <a class="btn btn-cyan btn-compact" href="${escapeHtml(mod.url)}" target="_blank" rel="noopener noreferrer">Download ${externalArrowSvg}</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderMods() {
    if (!modsTrack) return;
    modsTrack.innerHTML = data.mods.map(buildModCardHtml).join("");

    const counts = {
      all: data.mods.length,
      gta5: data.mods.filter((m) => m.game === "gta5").length,
      gtasa: data.mods.filter((m) => m.game === "gtasa").length,
      minecraft: data.mods.filter((m) => m.game === "minecraft").length
    };

    Object.entries(counts).forEach(([key, value]) => {
      const span = document.querySelector(`[data-count-for="${key}"]`);
      if (span) span.textContent = String(value);
    });
  }

  function applyFilters(animateVisible) {
    if (!modsTrack) return;
    const query = state.search.trim().toLowerCase();
    const cards = Array.from(modsTrack.querySelectorAll(".mod-card"));
    const visibleCards = [];

    cards.forEach((card) => {
      const matchesGame = state.filter === "all" || card.getAttribute("data-game") === state.filter;
      const hay = card.getAttribute("data-search") || "";
      const matchesSearch = !query || hay.includes(query);
      const show = matchesGame && matchesSearch;

      if (show) {
        card.removeAttribute("hidden");
        visibleCards.push(card);
      } else {
        card.setAttribute("hidden", "");
      }
    });

    if (resultCount) {
      resultCount.textContent = `Showing ${visibleCards.length} ${visibleCards.length === 1 ? "mod" : "mods"}`;
    }

    if (modsEmpty) {
      if (visibleCards.length === 0) {
        modsEmpty.removeAttribute("hidden");
        modsTrack.setAttribute("hidden", "");
      } else {
        modsEmpty.setAttribute("hidden", "");
        modsTrack.removeAttribute("hidden");
      }
    }

    if (animateVisible && visibleCards.length && window.gsap && !reducedMotionQuery.matches) {
      gsap.fromTo(
        visibleCards,
        { y: 18, scale: 0.94, opacity: 0.35 },
        { y: 0, scale: 1, opacity: 1, duration: 0.36, stagger: 0.04, ease: "back.out(1.2)", overwrite: "auto", clearProps: "transform,opacity" }
      );
    }

    updateTrackButtons();
  }

  function setFilter(gameKey, scrollIntoMods) {
    state.filter = gameKey;

    if (filterTabs) {
      filterTabs.querySelectorAll(".filter-btn").forEach((btn) => {
        const active = btn.getAttribute("data-filter") === gameKey;
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    applyFilters(true);

    if (modsTrack && !state.isGrid) {
      modsTrack.scrollLeft = 0;
    }

    if (scrollIntoMods) {
      smoothScrollTo("#mods");
    }
  }

  function updateTrackButtons() {
    if (!trackPrev || !trackNext || !modsTrack || !trackFooter) return;
    if (state.isGrid) {
      trackFooter.setAttribute("hidden", "");
      return;
    }
    trackFooter.removeAttribute("hidden");
    const maxScroll = Math.max(0, modsTrack.scrollWidth - modsTrack.clientWidth);
    trackPrev.disabled = modsTrack.scrollLeft <= 4;
    trackNext.disabled = modsTrack.scrollLeft >= maxScroll - 4 || maxScroll <= 4;
  }

  function initModControls() {
    if (filterTabs) {
      filterTabs.addEventListener("click", (event) => {
        const btn = event.target.closest(".filter-btn");
        if (!btn) return;
        const filterKey = btn.getAttribute("data-filter") || "all";
        setFilter(filterKey, false);
      });
    }

    document.addEventListener("click", (event) => {
      const quickBtn = event.target.closest("[data-quick-game]");
      if (!quickBtn) return;
      const filterKey = quickBtn.getAttribute("data-quick-game") || "all";
      setFilter(filterKey, true);
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.search = searchInput.value;
        applyFilters(false);
      });
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", () => {
        state.search = "";
        if (searchInput) searchInput.value = "";
        setFilter("all", false);
      });
    }

    if (toggleLayoutBtn && modsTrack) {
      toggleLayoutBtn.addEventListener("click", () => {
        const useFlip = window.gsap && window.Flip && !reducedMotionQuery.matches;
        const flipState = useFlip ? Flip.getState(".mod-card:not([hidden])") : null;

        state.isGrid = !state.isGrid;
        modsTrack.classList.toggle("is-grid", state.isGrid);
        toggleLayoutBtn.textContent = state.isGrid ? "Strip View" : "Grid View";
        toggleLayoutBtn.setAttribute("aria-pressed", state.isGrid ? "true" : "false");
        updateTrackButtons();

        if (flipState) {
          Flip.from(flipState, {
            duration: 0.44,
            ease: "power2.out",
            stagger: 0.025,
            absolute: false,
            onComplete: () => {
              if (window.ScrollTrigger) ScrollTrigger.refresh();
            }
          });
        }
      });
    }

    if (trackPrev && trackNext && modsTrack) {
      const scrollStep = () => {
        const firstCard = modsTrack.querySelector(".mod-card:not([hidden])");
        return firstCard ? firstCard.getBoundingClientRect().width + 20 : 340;
      };

      trackPrev.addEventListener("click", () => {
        modsTrack.scrollBy({ left: -scrollStep(), behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
      });

      trackNext.addEventListener("click", () => {
        modsTrack.scrollBy({ left: scrollStep(), behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
      });

      modsTrack.addEventListener("scroll", updateTrackButtons, { passive: true });
      window.addEventListener("resize", updateTrackButtons);
    }

    /* Mouse Drag-to-Slide on horizontal track */
    if (modsTrack) {
      let dragging = false;
      let startX = 0;
      let initialScroll = 0;

      modsTrack.addEventListener("mousedown", (event) => {
        if (state.isGrid || event.button !== 0) return;
        if (event.target.closest("a, button, input")) return;
        dragging = true;
        startX = event.pageX;
        initialScroll = modsTrack.scrollLeft;
        modsTrack.classList.add("is-dragging");
      });

      window.addEventListener("mousemove", (event) => {
        if (!dragging) return;
        event.preventDefault();
        const delta = event.pageX - startX;
        modsTrack.scrollLeft = initialScroll - delta;
      });

      window.addEventListener("mouseup", () => {
        if (!dragging) return;
        dragging = false;
        modsTrack.classList.remove("is-dragging");
      });
    }
  }

  /* ==========================================================================
     MOD PREVIEW DIALOG
     ========================================================================== */
  function initDialog() {
    if (!modDialog) return;

    document.addEventListener("click", (event) => {
      const previewBtn = event.target.closest("[data-preview-id]");
      if (!previewBtn) return;
      const modId = previewBtn.getAttribute("data-preview-id");
      const mod = data.mods.find((m) => m.id === modId);
      if (!mod) return;

      dialogImg.src = mod.thumb;
      dialogImg.alt = mod.thumbAlt;
      dialogImg.classList.toggle("img-contain", mod.thumbFit === "contain");
      dialogImg.style.backgroundColor = mod.thumbFit === "contain" && mod.thumbBg ? mod.thumbBg : "";
      dialogMeta.textContent = `${mod.gameLabel} · ${mod.platform}`;
      dialogTitle.textContent = mod.title;
      dialogDesc.textContent = mod.summary;
      dialogLink.href = mod.url;

      modDialog.showModal();
      if (window.gsap && !reducedMotionQuery.matches) {
        gsap.fromTo(
          modDialog,
          { scale: 0.92, y: 18, opacity: 0.3 },
          { scale: 1, y: 0, opacity: 1, duration: 0.28, ease: "back.out(1.3)", clearProps: "transform,opacity" }
        );
      }
    });

    if (dialogClose) {
      dialogClose.addEventListener("click", () => modDialog.close());
    }

    modDialog.addEventListener("click", (event) => {
      if (event.target === modDialog) {
        modDialog.close();
      }
    });
  }

  /* ==========================================================================
     YOUTUBE, STICKY GAME WORLDS, PLATFORMS, TICKER & SOCIALS RENDERING
     ========================================================================== */
  function renderYoutubeTopics() {
    if (!youtubeTopicsEl || !data.youtube) return;
    youtubeTopicsEl.innerHTML = data.youtube.topics
      .map(
        (topic) => `
          <a class="youtube-topic-row" href="${escapeHtml(topic.url)}" target="_blank" rel="noopener noreferrer">
            <div>
              <h3 class="topic-title">${escapeHtml(topic.title)}</h3>
              <p class="topic-sub">${escapeHtml(topic.sub)}</p>
            </div>
            ${externalArrowSvg}
          </a>
        `
      )
      .join("");
  }

  function renderGameStack() {
    if (!gamesStackEl || !data.gamePacks) return;
    gamesStackEl.innerHTML = data.gamePacks
      .map((pack) => {
        const containClass = pack.thumbFit === "contain" ? " img-contain" : "";
        const bgStyle = pack.thumbFit === "contain" && pack.thumbBg ? ` style="background-color:${escapeHtml(pack.thumbBg)}"` : "";
        return `
          <article class="game-row-card">
            <img class="game-row-thumb${containClass}"${bgStyle} src="${escapeHtml(pack.thumb)}" alt="${escapeHtml(pack.thumbAlt)}" loading="lazy" />
            <div>
              <p class="game-row-badge">${escapeHtml(pack.badge)}</p>
              <h3 class="game-row-title">${escapeHtml(pack.title)}</h3>
              <p class="game-row-desc">${escapeHtml(pack.desc)}</p>
              <button class="btn btn-surface btn-compact" type="button" data-quick-game="${escapeHtml(pack.id)}">${escapeHtml(pack.cta)}</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderPlatforms() {
    if (!platformsGridEl || !data.platforms) return;
    platformsGridEl.innerHTML = data.platforms
      .map((plat) => {
        const containClass = plat.thumbFit === "contain" ? " img-contain" : "";
        const bgStyle = plat.thumbFit === "contain" && plat.thumbBg ? ` style="background-color:${escapeHtml(plat.thumbBg)}"` : "";
        return `
          <a class="platform-card" href="${escapeHtml(plat.url)}" target="_blank" rel="noopener noreferrer">
            <div>
              <img class="platform-thumb${containClass}"${bgStyle} src="${escapeHtml(plat.thumb)}" alt="${escapeHtml(plat.thumbAlt)}" loading="lazy" />
              <h3 class="platform-name">${escapeHtml(plat.name)}</h3>
              <p class="platform-meta">${escapeHtml(plat.meta)}</p>
            </div>
            <span class="platform-link-label">Open Profile ${externalArrowSvg}</span>
          </a>
        `;
      })
      .join("");
  }

  function renderTicker() {
    if (!tickerTrackEl || !data.tickerItems) return;
    const oneSet = data.tickerItems
      .map(
        (item) => `
          <a class="ticker-item" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            <span class="ticker-dot" aria-hidden="true"></span>
            <span>${escapeHtml(item.label)}</span>
          </a>
        `
      )
      .join("");

    tickerTrackEl.innerHTML = oneSet;
  }

  function renderSocials() {
    if (!socialsGridEl || !data.socials) return;
    socialsGridEl.innerHTML = data.socials
      .map(
        (social) => `
          <div class="social-card">
            <div>
              <h3 class="social-name">${escapeHtml(social.name)}</h3>
              <p class="social-detail">${escapeHtml(social.detail)}</p>
            </div>
            <div class="social-btns">
              <button class="btn btn-surface btn-compact" type="button" data-copy-text="${escapeHtml(social.copyValue)}">${escapeHtml(social.copyLabel)}</button>
              <a class="btn btn-cyan btn-compact" href="${escapeHtml(social.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(social.openLabel)} ${externalArrowSvg}</a>
            </div>
          </div>
        `
      )
      .join("");

    socialsGridEl.addEventListener("click", async (event) => {
      const btn = event.target.closest("[data-copy-text]");
      if (!btn) return;
      const text = btn.getAttribute("data-copy-text") || "";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          showToast(`Copied: ${text}`);
        } else {
          showToast(text);
        }
      } catch (err) {
        showToast(text);
      }
    });
  }

  /* ==========================================================================
     INTERACTIVE 3D HOVER TILT (Desktop Pointer Only)
     ========================================================================== */
  function attachHoverTilt(elements) {
    if (!window.gsap) return;
    elements.forEach((card) => {
      const rxTo = gsap.quickTo(card, "rotationX", { duration: 0.3, ease: "power2.out" });
      const ryTo = gsap.quickTo(card, "rotationY", { duration: 0.3, ease: "power2.out" });
      gsap.set(card, { transformPerspective: 820, transformOrigin: "center center" });

      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        rxTo(-py * 6);
        ryTo(px * 6);
      });

      card.addEventListener("mouseleave", () => {
        rxTo(0);
        ryTo(0);
      });
    });
  }

  /* ==========================================================================
     GSAP BIDIRECTIONAL (UP & DOWN) ANIMATION ARCHITECTURE
     ========================================================================== */
  function initGsapMotion() {
    if (!window.gsap) return;

    const plugins = [];
    if (window.ScrollTrigger) plugins.push(ScrollTrigger);
    if (window.Flip) plugins.push(Flip);
    if (window.ScrollToPlugin) plugins.push(ScrollToPlugin);
    if (plugins.length) gsap.registerPlugin(...plugins);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      /* 1. Top Scroll Progress Line (tracks scroll down and scroll up continuously) */
      const scrollProgressBar = document.getElementById("scroll-progress");
      if (scrollProgressBar) {
        gsap.to(scrollProgressBar, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15
          }
        });
      }

      /* 2. Choreographed Hero Intro Timeline */
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".hero-chip", { y: -16, opacity: 0, duration: 0.45 })
        .from(".hero-title", { y: 28, opacity: 0, duration: 0.58 }, "-=0.28")
        .from(".hero-summary", { y: 18, opacity: 0, duration: 0.46 }, "-=0.35")
        .from(".hero-actions .btn", { scale: 0.92, y: 14, opacity: 0, stagger: 0.08, duration: 0.42, ease: "back.out(1.4)" }, "-=0.3")
        .from(".quick-game-btn", { x: -16, opacity: 0, stagger: 0.06, duration: 0.36 }, "-=0.26")
        .from(".hero-banner-card", { y: -24, scale: 0.94, opacity: 0, duration: 0.55 }, 0.12)
        .from(".hero-spotlight-card", { x: 42, scale: 0.95, opacity: 0, duration: 0.58 }, 0.2);

      /* Hero Bidirectional Depth Parallax on Scroll Down & Scroll Up */
      gsap.to(".hero-copy", {
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: "#top",
          start: "top top",
          end: "bottom top",
          scrub: 0.55
        }
      });

      gsap.to(".hero-stage-stack", {
        yPercent: -11,
        ease: "none",
        scrollTrigger: {
          trigger: "#top",
          start: "top top",
          end: "bottom top",
          scrub: 0.65
        }
      });

      /* 3. Section Headers — Bidirectional Slide & Fade (Down AND Up) */
      gsap.utils.toArray(".section .section-header, .games-sticky-aside").forEach((header) => {
        gsap.fromTo(
          header,
          { x: -34, opacity: 0.25 },
          {
            x: 0,
            opacity: 1,
            duration: 0.52,
            ease: "power2.out",
            scrollTrigger: {
              trigger: header,
              start: "top 92%",
              end: "bottom 8%",
              toggleActions: "play reverse play reverse"
            }
          }
        );
      });

      /* Toolbar Pills Pop Up & Reverse Both Directions */
      gsap.fromTo(
        ".mod-toolbar .filter-btn, .mod-toolbar-right",
        { y: 18, scale: 0.94, opacity: 0.3 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.42,
          stagger: 0.05,
          ease: "back.out(1.3)",
          scrollTrigger: {
            trigger: ".mod-toolbar",
            start: "top 92%",
            end: "bottom 8%",
            toggleActions: "play reverse play reverse"
          }
        }
      );

      /* 4. Mods Strip — Direction-Aware Skew + Bidirectional Wave (Down from Right, Up from Left) */
      const modCards = Array.from(document.querySelectorAll(".mods-track .mod-card"));
      if (modCards.length) {
        const skewCardsTo = gsap.quickTo(modCards, "skewX", { duration: 0.32, ease: "power3.out" });

        ScrollTrigger.create({
          trigger: "#mods",
          start: "top 86%",
          end: "bottom 12%",
          onEnter: () => {
            const activeCards = modCards.filter((c) => !c.hasAttribute("hidden"));
            gsap.fromTo(
              activeCards,
              { x: 64, y: 20, scale: 0.93, rotation: 1.5, opacity: 0.25 },
              { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.55, stagger: 0.05, ease: "back.out(1.2)", overwrite: "auto" }
            );
          },
          onLeave: () => {
            const activeCards = modCards.filter((c) => !c.hasAttribute("hidden"));
            gsap.to(activeCards, { x: -24, scale: 0.96, opacity: 0.35, duration: 0.35, stagger: 0.02, overwrite: "auto" });
          },
          onEnterBack: () => {
            const activeCards = modCards.filter((c) => !c.hasAttribute("hidden"));
            gsap.fromTo(
              activeCards,
              { x: -64, y: -16, scale: 0.93, rotation: -1.5, opacity: 0.25 },
              { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.55, stagger: 0.05, ease: "back.out(1.2)", overwrite: "auto" }
            );
          },
          onLeaveBack: () => {
            const activeCards = modCards.filter((c) => !c.hasAttribute("hidden"));
            gsap.to(activeCards, { x: 40, scale: 0.95, opacity: 0.3, duration: 0.32, stagger: 0.02, overwrite: "auto" });
          },
          onUpdate: (self) => {
            const skew = gsap.utils.clamp(-4, 4, self.getVelocity() / 420);
            skewCardsTo(skew);
          }
        });

        ScrollTrigger.addEventListener("scrollEnd", () => skewCardsTo(0));
      }

      /* 5. YouTube Section — Scrubbed Media Lift + Parallax + Alternating Topic Slides */
      gsap.fromTo(
        ".youtube-media-card",
        { scale: 0.92, y: 28, opacity: 0.45 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#youtube",
            start: "top 92%",
            end: "top 42%",
            scrub: 0.6
          }
        }
      );

      gsap.fromTo(
        ".youtube-media-img",
        { yPercent: -7, scale: 1.08 },
        {
          yPercent: 7,
          scale: 1.0,
          ease: "none",
          scrollTrigger: {
            trigger: ".youtube-media-card",
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );

      gsap.utils.toArray(".youtube-topic-row").forEach((row, index) => {
        const startX = index % 2 === 0 ? 52 : -42;
        gsap.fromTo(
          row,
          { x: startX, scale: 0.96, opacity: 0.25 },
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.48,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row,
              start: "top 92%",
              end: "bottom 8%",
              toggleActions: "play reverse play reverse"
            }
          }
        );
      });

      /* 6. Three Game Worlds — Animated Stat Counters + Alternating Sliding Stack (Up & Down) */
      gsap.utils.toArray(".stat-num[data-count-target]").forEach((el) => {
        const target = parseInt(el.getAttribute("data-count-target") || "0", 10);
        gsap.fromTo(
          el,
          { innerText: 0 },
          {
            innerText: target,
            duration: 0.85,
            snap: { innerText: 1 },
            ease: "power2.out",
            scrollTrigger: {
              trigger: "#games",
              start: "top 88%",
              end: "bottom 12%",
              toggleActions: "restart reverse restart reverse"
            }
          }
        );
      });

      gsap.utils.toArray(".game-row-card").forEach((row, index) => {
        const startX = index % 2 === 0 ? 56 : -56;
        gsap.fromTo(
          row,
          { x: startX, scale: 0.95, opacity: 0.25 },
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.52,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 92%",
              end: "bottom 8%",
              toggleActions: "play reverse play reverse"
            }
          }
        );
      });

      /* 7. Mod Hosting Profiles — Card Deck Spread (Up & Down) */
      gsap.fromTo(
        ".platform-card",
        {
          y: 38,
          rotation: (i) => (i % 2 === 0 ? -3 : 3),
          scale: 0.92,
          opacity: 0.25
        },
        {
          y: 0,
          rotation: 0,
          scale: 1,
          opacity: 1,
          duration: 0.52,
          stagger: 0.06,
          ease: "back.out(1.25)",
          scrollTrigger: {
            trigger: "#platforms-grid",
            start: "top 90%",
            end: "bottom 10%",
            toggleActions: "play reverse play reverse"
          }
        }
      );

      /* 8. Continuous Sliding Ticker + Directional Velocity Boost on Scroll Up/Down */
      if (tickerTrackEl) {
        tickerTween = gsap.to(tickerTrackEl, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1
        });

        let tickerHovered = false;
        const pauseTicker = () => {
          tickerHovered = true;
          tickerTween && tickerTween.pause();
        };
        const resumeTicker = () => {
          tickerHovered = false;
          tickerTween && tickerTween.resume();
        };
        tickerTrackEl.addEventListener("mouseenter", pauseTicker);
        tickerTrackEl.addEventListener("mouseleave", resumeTicker);
        tickerTrackEl.addEventListener("focusin", pauseTicker);
        tickerTrackEl.addEventListener("focusout", resumeTicker);

        let settleTimer = null;
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            if (!tickerTween || tickerHovered) return;
            const boost = self.direction >= 0 ? 2.6 : -2.4;
            gsap.to(tickerTween, { timeScale: boost, duration: 0.2, overwrite: "auto" });
            clearTimeout(settleTimer);
            settleTimer = setTimeout(() => {
              if (!tickerHovered && tickerTween) {
                gsap.to(tickerTween, { timeScale: 1, duration: 0.85, ease: "power2.out", overwrite: "auto" });
              }
            }, 140);
          }
        });
      }

      /* 9. Social Cards + Multi-Column Scenic Footer Reveal & Scrubbed Pan */
      gsap.utils.toArray(".social-card").forEach((card, index) => {
        const startX = index % 2 === 0 ? -44 : 44;
        gsap.fromTo(
          card,
          { x: startX, scale: 0.96, opacity: 0.25 },
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.48,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              end: "bottom 8%",
              toggleActions: "play reverse play reverse"
            }
          }
        );
      });

      gsap.fromTo(
        ".footer-scenic-card",
        { scale: 0.95, y: 24 },
        {
          scale: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".footer-scenic-card",
            start: "top 96%",
            end: "top 58%",
            scrub: 0.55
          }
        }
      );

      gsap.fromTo(
        ".footer-scenic-img",
        { yPercent: -9, scale: 1.12 },
        {
          yPercent: 7,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: ".footer-scenic-card",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.65
          }
        }
      );

      gsap.fromTo(
        ".footer-brand, .footer-col, .footer-bottom-bar",
        { y: 26, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".footer-scenic-card",
            start: "top 90%",
            end: "bottom 5%",
            toggleActions: "play reverse play reverse"
          }
        }
      );

      return () => {
        if (tickerTween) {
          tickerTween.kill();
          tickerTween = null;
        }
      };
    });

    /* Subtle desktop pointer 3D tilt (does not alter scroll reveals) */
    mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
      attachHoverTilt(document.querySelectorAll(".mod-card, .hero-spotlight-card, .platform-card"));
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      if (tickerTrackEl) {
        tickerTrackEl.style.flexWrap = "wrap";
        tickerTrackEl.style.width = "100%";
        tickerTrackEl.style.justifyContent = "center";
        tickerTrackEl.style.paddingInline = "1rem";
        const cloned = tickerTrackEl.querySelector('[aria-hidden="true"]');
        if (cloned) cloned.setAttribute("hidden", "");
      }
    });
  }

  /* Initialize Hub */
  initTheme();
  initNavigation();
  renderMods();
  renderYoutubeTopics();
  renderGameStack();
  renderPlatforms();
  renderTicker();
  renderSocials();
  initSpotlight();
  initModControls();
  initDialog();
  applyFilters(false);
  initGsapMotion();
  const progressBar = document.getElementById("scroll-progress");
  if (progressBar) {
    const updateProgress = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.transform = `scaleX(${range > 0 ? window.scrollY / range : 0})`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }
})();
