(function () {
  "use strict";

  var data = window.CREATOR_DATA;
  if (!data) return;

  var state = {
    filter: "all",
    query: "",
    isGrid: false
  };

  var modsTrack = document.getElementById("mods-track");
  var modsEmpty = document.getElementById("mods-empty");
  var resultCount = document.getElementById("result-count");
  var searchInput = document.getElementById("mod-search");
  var filterTabs = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var resetBtn = document.getElementById("reset-filters-btn");
  var trackPrev = document.getElementById("track-prev");
  var trackNext = document.getElementById("track-next");
  var toggleLayoutBtn = document.getElementById("toggle-layout-btn");

  var reelHighlights = document.getElementById("reel-highlights");
  var packsGrid = document.getElementById("packs-grid");
  var processList = document.getElementById("process-list");
  var marqueeTop = document.getElementById("marquee-top");
  var marqueeBottom = document.getElementById("marquee-bottom");
  var socialsRow = document.getElementById("socials-row");

  var menuOverlay = document.getElementById("menu-overlay");
  var menuOpenBtn = document.getElementById("menu-open-btn");
  var menuCloseBtn = document.getElementById("menu-close-btn");

  var themeToggle = document.getElementById("theme-toggle");
  var moonIcon = document.getElementById("theme-icon-moon");
  var sunIcon = document.getElementById("theme-icon-sun");

  var modDialog = document.getElementById("mod-dialog");
  var dialogImg = document.getElementById("dialog-img");
  var dialogMeta = document.getElementById("dialog-meta");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogDesc = document.getElementById("dialog-desc");
  var dialogLink = document.getElementById("dialog-link");
  var dialogClose = document.getElementById("dialog-close");
  var toastEl = document.getElementById("toast");

  var toastTimer = null;
  var reduceMotion = false;
  var didDrag = false;

  /* ========================================================================
     SVG ICON HELPER
     ======================================================================== */
  function createExternalIcon() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("inline-icon");

    ["M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", "M15 3h6v6", "M10 14 21 3"].forEach(function (d) {
      var p = document.createElementNS(ns, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return svg;
  }

  /* ========================================================================
     RENDER SECTIONS
     ======================================================================== */
  function renderMods() {
    var frag = document.createDocumentFragment();
    var counts = { all: data.mods.length, gta5: 0, gtasa: 0, minecraft: 0 };

    data.mods.forEach(function (mod) {
      if (Object.prototype.hasOwnProperty.call(counts, mod.game)) {
        counts[mod.game] += 1;
      }

      var card = document.createElement("article");
      card.className = "mod-card";
      card.setAttribute("data-id", mod.id);
      card.setAttribute("data-game", mod.game);
      card.setAttribute(
        "data-search",
        (mod.title + " " + mod.gameLabel + " " + mod.platform + " " + mod.description).toLowerCase()
      );

      var thumbWrap = document.createElement("div");
      thumbWrap.className = "mod-thumb-wrap";
      if (mod.thumbBg) thumbWrap.style.backgroundColor = mod.thumbBg;

      var thumbImg = document.createElement("img");
      thumbImg.className = mod.thumbFit === "contain" ? "mod-thumb mod-thumb--contain" : "mod-thumb";
      thumbImg.src = mod.thumbnail;
      thumbImg.alt = mod.thumbnailAlt;
      thumbImg.loading = "lazy";
      thumbWrap.appendChild(thumbImg);

      var body = document.createElement("div");
      body.className = "mod-body";

      var bodyTop = document.createElement("div");
      var metaRow = document.createElement("div");
      metaRow.className = "mod-meta-row";

      var tag = document.createElement("span");
      tag.className = "tag";
      var dot = document.createElement("span");
      dot.className = "tag-dot tag-dot--" + mod.game;
      dot.setAttribute("aria-hidden", "true");
      var tagText = document.createElement("span");
      tagText.textContent = mod.gameLabel;
      tag.appendChild(dot);
      tag.appendChild(tagText);

      var platform = document.createElement("span");
      platform.className = "mod-platform";
      platform.textContent = mod.platform;

      metaRow.appendChild(tag);
      metaRow.appendChild(platform);

      var title = document.createElement("h3");
      title.className = "mod-title";
      title.textContent = mod.title;

      var desc = document.createElement("p");
      desc.className = "mod-desc";
      desc.textContent = mod.description;

      bodyTop.appendChild(metaRow);
      bodyTop.appendChild(title);
      bodyTop.appendChild(desc);

      var actions = document.createElement("div");
      actions.className = "mod-actions";

      var previewBtn = document.createElement("button");
      previewBtn.type = "button";
      previewBtn.className = "btn btn-outline btn-compact";
      previewBtn.textContent = "Preview";
      previewBtn.addEventListener("click", function () {
        if (!didDrag) openModDialog(mod);
      });

      var downloadLink = document.createElement("a");
      downloadLink.className = "btn btn-accent btn-compact";
      downloadLink.href = mod.url;
      downloadLink.target = "_blank";
      downloadLink.rel = "noopener noreferrer";
      var dlText = document.createElement("span");
      dlText.textContent = mod.ctaLabel;
      downloadLink.appendChild(dlText);
      downloadLink.appendChild(createExternalIcon());

      actions.appendChild(previewBtn);
      actions.appendChild(downloadLink);

      body.appendChild(bodyTop);
      body.appendChild(actions);

      card.appendChild(thumbWrap);
      card.appendChild(body);
      frag.appendChild(card);
    });

    modsTrack.appendChild(frag);
    Object.keys(counts).forEach(function (key) {
      var badge = document.querySelector('[data-count-for="' + key + '"]');
      if (badge) badge.textContent = String(counts[key]);
    });
  }

  function renderReelHighlights() {
    var frag = document.createDocumentFragment();
    data.creator.youtube.highlights.forEach(function (item) {
      var row = document.createElement("a");
      row.className = "reel-topic-row";
      row.href = item.url;
      row.target = "_blank";
      row.rel = "noopener noreferrer";

      var left = document.createElement("div");
      var t = document.createElement("p");
      t.className = "marquee-title";
      t.textContent = item.title;
      var s = document.createElement("p");
      s.className = "marquee-sub";
      s.textContent = item.topic + " · Watch on YouTube";
      left.appendChild(t);
      left.appendChild(s);

      row.appendChild(left);
      row.appendChild(createExternalIcon());
      frag.appendChild(row);
    });
    reelHighlights.appendChild(frag);
  }

  function renderGamePacks() {
    var frag = document.createDocumentFragment();
    data.gamePacks.forEach(function (pack) {
      var card = document.createElement("article");
      card.className = "pack-card";

      var bg = document.createElement("div");
      bg.className = "pack-bg";
      var img = document.createElement("img");
      img.src = pack.thumb;
      img.alt = pack.thumbAlt;
      img.loading = "lazy";
      bg.appendChild(img);

      var scrim = document.createElement("div");
      scrim.className = "pack-scrim";
      scrim.setAttribute("aria-hidden", "true");

      var badge = document.createElement("span");
      badge.className = "pack-badge";
      badge.textContent = pack.badge;

      var content = document.createElement("div");
      content.className = "pack-content";

      var title = document.createElement("h3");
      title.className = "pack-title";
      title.textContent = pack.title;

      var sub = document.createElement("p");
      sub.className = "pack-sub";
      sub.textContent = pack.subtitle;

      var desc = document.createElement("p");
      desc.className = "pack-desc";
      desc.textContent = pack.description;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-outline btn-compact";
      btn.textContent = "Filter " + pack.title + " Mods";
      btn.addEventListener("click", function () {
        setActiveFilter(pack.game);
        scrollToTarget("#mods");
      });

      content.appendChild(title);
      content.appendChild(sub);
      content.appendChild(desc);
      content.appendChild(btn);

      card.appendChild(bg);
      card.appendChild(scrim);
      card.appendChild(badge);
      card.appendChild(content);
      frag.appendChild(card);
    });
    packsGrid.appendChild(frag);
  }

  function renderPlatforms() {
    var frag = document.createDocumentFragment();
    data.platforms.forEach(function (p) {
      var row = document.createElement("a");
      row.className = "process-row";
      row.href = p.url;
      row.target = "_blank";
      row.rel = "noopener noreferrer";

      var num = document.createElement("span");
      num.className = "process-num";
      num.textContent = p.num;

      var colName = document.createElement("div");
      var name = document.createElement("h3");
      name.className = "process-name";
      name.textContent = p.name;
      var handle = document.createElement("p");
      handle.className = "process-handle";
      handle.textContent = "Profile: " + p.handle;
      colName.appendChild(name);
      colName.appendChild(handle);

      var desc = document.createElement("p");
      desc.className = "process-desc";
      desc.textContent = p.games;

      var thumb = document.createElement("img");
      thumb.className = "process-thumb";
      if (p.thumbFit === "contain") {
        thumb.style.objectFit = "contain";
        thumb.style.padding = "0.25rem";
        thumb.style.backgroundColor = p.thumbBg || "#050507";
      }
      thumb.src = p.thumb;
      thumb.alt = p.name + " showcase thumbnail";
      thumb.loading = "lazy";

      row.appendChild(num);
      row.appendChild(colName);
      row.appendChild(desc);
      row.appendChild(thumb);
      frag.appendChild(row);
    });
    processList.appendChild(frag);
  }

  function renderMarquee(container, items) {
    var frag = document.createDocumentFragment();
    // Duplicate twice for seamless infinite horizontal sliding
    var doubled = items.concat(items);
    doubled.forEach(function (item) {
      var card = document.createElement("a");
      card.className = item.accent ? "marquee-card marquee-card--accent" : "marquee-card";
      card.href = item.url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      var top = document.createElement("div");
      var stat = document.createElement("p");
      stat.className = "marquee-stat";
      stat.textContent = item.stat;
      var label = document.createElement("p");
      label.className = "marquee-label";
      label.textContent = item.label;
      top.appendChild(stat);
      top.appendChild(label);

      var quote = document.createElement("p");
      quote.className = "marquee-quote";
      quote.textContent = item.quote;

      var foot = document.createElement("div");
      foot.className = "marquee-foot";
      var footTitle = document.createElement("p");
      footTitle.className = "marquee-title";
      footTitle.textContent = item.footer;
      var footSub = document.createElement("p");
      footSub.className = "marquee-sub";
      footSub.textContent = item.sub;
      foot.appendChild(footTitle);
      foot.appendChild(footSub);

      card.appendChild(top);
      card.appendChild(quote);
      card.appendChild(foot);
      frag.appendChild(card);
    });
    container.appendChild(frag);
  }

  function renderSocials() {
    var frag = document.createDocumentFragment();
    data.socials.forEach(function (s) {
      var card = document.createElement("div");
      card.className = "social-card";

      var left = document.createElement("div");
      var name = document.createElement("h3");
      name.className = "social-name";
      name.textContent = s.name;
      var detail = document.createElement("p");
      detail.className = "social-detail";
      detail.textContent = s.detail;
      left.appendChild(name);
      left.appendChild(detail);

      var btns = document.createElement("div");
      btns.className = "social-btns";

      var copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-outline btn-compact";
      copyBtn.textContent = s.copyLabel;
      copyBtn.addEventListener("click", function () {
        copyToClipboard(s.copyValue, copyBtn, s.copyLabel, s.name);
      });

      var openLink = document.createElement("a");
      openLink.className = "btn btn-accent btn-compact";
      openLink.href = s.url;
      openLink.target = "_blank";
      openLink.rel = "noopener noreferrer";
      var span = document.createElement("span");
      span.textContent = s.actionLabel;
      openLink.appendChild(span);
      openLink.appendChild(createExternalIcon());

      btns.appendChild(copyBtn);
      btns.appendChild(openLink);

      card.appendChild(left);
      card.appendChild(btns);
      frag.appendChild(card);
    });
    socialsRow.appendChild(frag);
  }

  /* ========================================================================
     MOD FILTER, DRAG-TO-SLIDE, FLIP GRID TOGGLE & PREVIEW DIALOG
     ======================================================================== */
  function updateTrackButtons() {
    if (state.isGrid) {
      trackPrev.disabled = true;
      trackNext.disabled = true;
      return;
    }
    var maxScroll = Math.max(0, modsTrack.scrollWidth - modsTrack.clientWidth - 2);
    trackPrev.disabled = modsTrack.scrollLeft <= 2;
    trackNext.disabled = modsTrack.scrollLeft >= maxScroll;
  }

  function slideTrackBy(dir) {
    if (state.isGrid) return;
    var firstVisible = modsTrack.querySelector(".mod-card:not([hidden])");
    var step = firstVisible ? firstVisible.getBoundingClientRect().width + 20 : 360;
    var targetX = Math.max(
      0,
      Math.min(modsTrack.scrollWidth - modsTrack.clientWidth, modsTrack.scrollLeft + dir * step)
    );

    if (!reduceMotion && window.gsap && window.ScrollToPlugin) {
      window.gsap.to(modsTrack, {
        duration: 0.36,
        ease: "power2.out",
        scrollTo: { x: targetX },
        onComplete: updateTrackButtons
      });
    } else {
      modsTrack.scrollLeft = targetX;
      updateTrackButtons();
    }
  }

  function applyFilter() {
    var cards = Array.prototype.slice.call(modsTrack.querySelectorAll(".mod-card"));
    var q = state.query.trim().toLowerCase();
    var flipState = !reduceMotion && window.gsap && window.Flip ? window.Flip.getState(cards) : null;

    var visibleCount = 0;
    cards.forEach(function (card) {
      var gameMatch = state.filter === "all" || card.getAttribute("data-game") === state.filter;
      var queryMatch = !q || card.getAttribute("data-search").indexOf(q) !== -1;
      var show = gameMatch && queryMatch;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    modsTrack.hidden = visibleCount === 0;
    modsEmpty.hidden = visibleCount > 0;
    modsTrack.scrollLeft = 0;
    resultCount.textContent =
      (state.isGrid ? "Click a card to preview · " : "Drag the row · Click a card to preview · ") +
      (visibleCount === 1 ? "Showing 1 release" : "Showing " + visibleCount + " releases");

    updateTrackButtons();

    if (flipState) {
      window.Flip.from(flipState, {
        duration: 0.28,
        ease: "power2.out",
        scale: false,
        stagger: 0.02,
        onComplete: function () {
          if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        }
      });
    } else if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  }

  function setActiveFilter(nextFilter) {
    state.filter = nextFilter;
    filterTabs.forEach(function (tab) {
      tab.setAttribute("aria-selected", tab.getAttribute("data-filter") === nextFilter ? "true" : "false");
    });
    applyFilter();
  }

  function setupModInteractions() {
    filterTabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        setActiveFilter(tab.getAttribute("data-filter"));
      });
      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          var dir = e.key === "ArrowRight" ? 1 : -1;
          var nextIdx = (idx + dir + filterTabs.length) % filterTabs.length;
          filterTabs[nextIdx].focus();
          setActiveFilter(filterTabs[nextIdx].getAttribute("data-filter"));
        }
      });
    });

    searchInput.addEventListener("input", function () {
      state.query = searchInput.value;
      applyFilter();
    });

    resetBtn.addEventListener("click", function () {
      state.query = "";
      searchInput.value = "";
      setActiveFilter("all");
    });

    trackPrev.addEventListener("click", function () { slideTrackBy(-1); });
    trackNext.addEventListener("click", function () { slideTrackBy(1); });

    toggleLayoutBtn.addEventListener("click", function () {
      var cards = Array.prototype.slice.call(modsTrack.querySelectorAll(".mod-card"));
      var flipState = !reduceMotion && window.gsap && window.Flip ? window.Flip.getState(cards) : null;
      state.isGrid = !state.isGrid;
      modsTrack.classList.toggle("is-grid", state.isGrid);
      toggleLayoutBtn.setAttribute("aria-pressed", state.isGrid ? "true" : "false");
      toggleLayoutBtn.textContent = state.isGrid ? "Slide Row" : "Enlarge Grid";
      applyFilter();
      if (flipState) {
        window.Flip.from(flipState, { duration: 0.35, ease: "power2.out", scale: false });
      }
    });

    // Mouse drag-to-slide on horizontal row
    var isDown = false;
    var startX = 0;
    var scrollLeftStart = 0;

    modsTrack.addEventListener("mousedown", function (e) {
      if (state.isGrid || e.target.closest("a, button")) return;
      isDown = true;
      didDrag = false;
      startX = e.pageX - modsTrack.offsetLeft;
      scrollLeftStart = modsTrack.scrollLeft;
      modsTrack.classList.add("is-dragging");
    });

    window.addEventListener("mousemove", function (e) {
      if (!isDown) return;
      var x = e.pageX - modsTrack.offsetLeft;
      var walk = x - startX;
      if (Math.abs(walk) > 6) didDrag = true;
      modsTrack.scrollLeft = scrollLeftStart - walk * 1.25;
    });

    window.addEventListener("mouseup", function () {
      if (!isDown) return;
      isDown = false;
      modsTrack.classList.remove("is-dragging");
      setTimeout(function () { didDrag = false; }, 50);
    });

    modsTrack.addEventListener("scroll", updateTrackButtons, { passive: true });
    window.addEventListener("resize", updateTrackButtons);
    updateTrackButtons();
  }

  function openModDialog(mod) {
    dialogImg.src = mod.thumbnail;
    dialogImg.alt = mod.thumbnailAlt;
    dialogImg.style.objectFit = mod.thumbFit === "contain" ? "contain" : "cover";
    dialogImg.style.backgroundColor = mod.thumbBg || "transparent";
    dialogMeta.textContent = mod.gameLabel + " · " + mod.platform;
    dialogTitle.textContent = mod.title;
    dialogDesc.textContent = mod.description;
    dialogLink.href = mod.url;
    dialogLink.textContent = mod.ctaLabel;
    if (modDialog.showModal) modDialog.showModal();
  }

  function setupDialog() {
    dialogClose.addEventListener("click", function () {
      modDialog.close();
    });
    modDialog.addEventListener("click", function (e) {
      if (e.target === modDialog) modDialog.close();
    });
  }

  /* ========================================================================
     MENU OVERLAY, THEME TOGGLE, SCROLL LINKS & CLIPBOARD
     ======================================================================== */
  function openMenu() {
    menuOverlay.hidden = false;
    menuOpenBtn.setAttribute("aria-expanded", "true");
    menuCloseBtn.focus();
  }

  function closeMenu() {
    menuOverlay.hidden = true;
    menuOpenBtn.setAttribute("aria-expanded", "false");
  }

  function setupMenu() {
    menuOpenBtn.addEventListener("click", openMenu);
    menuCloseBtn.addEventListener("click", function () {
      closeMenu();
      menuOpenBtn.focus();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menuOverlay.hidden) {
        closeMenu();
        menuOpenBtn.focus();
      }
    });
  }

  function scrollToTarget(targetSel) {
    var el = targetSel ? document.querySelector(targetSel) : null;
    if (!el) return;
    if (!reduceMotion && window.gsap && window.ScrollToPlugin) {
      window.gsap.to(window, { duration: 0.65, ease: "power2.inOut", scrollTo: { y: el, offsetY: 64 } });
    } else {
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  }

  function setupScrollLinks() {
    Array.prototype.slice.call(document.querySelectorAll("[data-scroll-target]")).forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        if (!menuOverlay.hidden) closeMenu();
        scrollToTarget(link.getAttribute("data-scroll-target"));
      });
    });
  }

  function applyTheme(theme) {
    var isLight = theme === "light";
    if (isLight) {
      document.documentElement.setAttribute("data-theme", "light");
      moonIcon.removeAttribute("hidden");
      sunIcon.setAttribute("hidden", "");
    } else {
      document.documentElement.removeAttribute("data-theme");
      moonIcon.setAttribute("hidden", "");
      sunIcon.removeAttribute("hidden");
    }
    themeToggle.setAttribute("aria-pressed", isLight ? "false" : "true");
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  }

  function setupTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem("sujal-hub-theme");
    } catch (e) {
      saved = null;
    }
    applyTheme(saved === "light" ? "light" : "dark");

    themeToggle.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      try {
        localStorage.setItem("sujal-hub-theme", next);
      } catch (e) {}
    });
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2200);
  }

  function copyToClipboard(text, btn, defaultLabel, itemName) {
    var finish = function () {
      btn.textContent = "Copied";
      showToast(itemName + " copied");
      setTimeout(function () { btn.textContent = defaultLabel; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(finish, function () { finish(); });
    } else {
      var area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try { document.execCommand("copy"); } finally { document.body.removeChild(area); }
      finish();
    }
  }

  /* ========================================================================
     GSAP SCROLL-DRIVEN SLIDING CHOREOGRAPHY (Sami Okafor Motion Style)
     ======================================================================== */
  function setupGsap() {
    if (!window.gsap) return;
    var gsap = window.gsap;
    var plugins = [];
    if (window.ScrollTrigger) plugins.push(window.ScrollTrigger);
    if (window.Flip) plugins.push(window.Flip);
    if (window.ScrollToPlugin) plugins.push(window.ScrollToPlugin);
    if (plugins.length) gsap.registerPlugin.apply(gsap, plugins);

    gsap.defaults({ duration: 0.45, ease: "power2.out" });

    var mm = gsap.matchMedia();
    mm.add(
      {
        reduced: "(prefers-reduced-motion: reduce)",
        fullMotion: "(prefers-reduced-motion: no-preference)"
      },
      function (context) {
        reduceMotion = Boolean(context.conditions.reduced);
        if (reduceMotion) return;

        // 1. Hero Entrance Timeline
        gsap.timeline().from("[data-hero-anim]", {
          opacity: 0,
          y: 18,
          stagger: 0.09,
          clearProps: "transform,opacity"
        });

        // 2. Hero interactive spotlight glow using gsap.quickTo()
        var heroSection = document.getElementById("top");
        var spotlight = document.getElementById("hero-spotlight");
        if (heroSection && spotlight) {
          var xTo = gsap.quickTo(spotlight, "x", { duration: 0.35, ease: "power3.out" });
          var yTo = gsap.quickTo(spotlight, "y", { duration: 0.35, ease: "power3.out" });
          heroSection.addEventListener("mouseenter", function () {
            gsap.to(spotlight, { opacity: 1, duration: 0.3 });
          });
          heroSection.addEventListener("mouseleave", function () {
            gsap.to(spotlight, { opacity: 0, duration: 0.3 });
          });
          heroSection.addEventListener("mousemove", function (e) {
            xTo(e.clientX);
            yTo(e.clientY);
          });
        }

        // 3. Scroll-scrubbed sliding pills inside Statement
        if (window.ScrollTrigger) {
          gsap.fromTo(
            "[data-pill-slide='left']",
            { x: -16 },
            {
              x: 16,
              ease: "none",
              scrollTrigger: { trigger: "#statement", start: "top 85%", end: "bottom 20%", scrub: 1 }
            }
          );
          gsap.fromTo(
            "[data-pill-slide='right']",
            { x: 16 },
            {
              x: -16,
              ease: "none",
              scrollTrigger: { trigger: "#statement", start: "top 85%", end: "bottom 20%", scrub: 1 }
            }
          );

          // 4. Sliding Numbered Platform Rows (01 - 05)
          gsap.utils.toArray(".process-row").forEach(function (row, idx) {
            gsap.from(row, {
              x: idx % 2 === 0 ? -36 : 36,
              duration: 0.55,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: row,
                start: "top 90%",
                once: true
              }
            });
          });

          // 5. YouTube Stage parallax backdrop
          gsap.to(".reel-bg img", {
            yPercent: -8,
            ease: "none",
            scrollTrigger: { trigger: ".reel-stage", start: "top bottom", end: "bottom top", scrub: 1 }
          });

          // 6. Floating Tilted Collage Parallax in Finale
          gsap.to(".float-1, .float-3", {
            yPercent: -18,
            ease: "none",
            scrollTrigger: { trigger: ".finale-section", start: "top bottom", end: "bottom top", scrub: 1 }
          });
          gsap.to(".float-2, .float-4", {
            yPercent: 18,
            ease: "none",
            scrollTrigger: { trigger: ".finale-section", start: "top bottom", end: "bottom top", scrub: 1 }
          });
        }

        // 7. Dual opposing infinite horizontal sliding marquees (pause on hover)
        var topTween = gsap.to(marqueeTop, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1
        });
        var botTween = gsap.fromTo(
          marqueeBottom,
          { xPercent: -50 },
          { xPercent: 0, duration: 30, ease: "none", repeat: -1 }
        );

        marqueeTop.addEventListener("mouseenter", function () { topTween.pause(); });
        marqueeTop.addEventListener("mouseleave", function () { topTween.play(); });
        marqueeBottom.addEventListener("mouseenter", function () { botTween.pause(); });
        marqueeBottom.addEventListener("mouseleave", function () { botTween.play(); });
      }
    );
  }

  /* ========================================================================
     INIT
     ======================================================================== */
  renderMods();
  renderReelHighlights();
  renderGamePacks();
  renderPlatforms();
  renderMarquee(marqueeTop, data.marqueeTop);
  renderMarquee(marqueeBottom, data.marqueeBottom);
  renderSocials();
  setupModInteractions();
  setupDialog();
  setupMenu();
  setupScrollLinks();
  setupTheme();
  setupGsap();
})();
