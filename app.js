(function () {
  "use strict";

  var data = window.CREATOR_DATA;
  if (!data) return;

  var state = {
    filter: "all",
    query: "",
    slideIndex: 0
  };

  var pillarsGrid = document.getElementById("pillars-grid");
  var modsCarousel = document.getElementById("mods-carousel");
  var modsEmpty = document.getElementById("mods-empty");
  var resultCount = document.getElementById("result-count");
  var searchInput = document.getElementById("mod-search");
  var filterTabs = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var resetBtn = document.getElementById("reset-filters-btn");
  var carouselPrev = document.getElementById("carousel-prev");
  var carouselNext = document.getElementById("carousel-next");
  var platformsGrid = document.getElementById("platforms-grid");
  var youtubeHighlights = document.getElementById("youtube-highlights");
  var socialsGrid = document.getElementById("socials-grid");
  var themeToggle = document.getElementById("theme-toggle");
  var moonIcon = document.getElementById("theme-icon-moon");
  var sunIcon = document.getElementById("theme-icon-sun");
  var mobileMenuBtn = document.getElementById("mobile-menu-btn");
  var mobileDrawer = document.getElementById("mobile-drawer");
  var toastEl = document.getElementById("toast");

  var slidesViewport = document.getElementById("main");
  var slidesTrack = document.getElementById("slides-track");
  var slidePanels = Array.prototype.slice.call(document.querySelectorAll(".slide-panel"));
  var slideTargets = Array.prototype.slice.call(document.querySelectorAll("[data-slide-target]"));
  var slideCounter = document.getElementById("slide-counter");
  var slideProgressFill = document.getElementById("slide-progress-fill");
  var prevSlideBtn = document.getElementById("prev-slide-btn");
  var nextSlideBtn = document.getElementById("next-slide-btn");

  var toastTimer = null;
  var reduceMotion = false;

  /* ========================================================================
     SVG ICON HELPERS
     ======================================================================== */
  function createSvgIcon(kind) {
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

    function addPath(d) {
      var p = document.createElementNS(ns, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    }

    if (kind === "external") {
      addPath("M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6");
      addPath("M15 3h6v6");
      addPath("M10 14 21 3");
    } else if (kind === "discord") {
      addPath("M9 11.5v1M15 11.5v1");
      addPath("M8 6.5c2.5-.8 5.5-.8 8 0l2 9.5c-1.8 1.4-4 2-6 2s-4.2-.6-6-2l2-9.5Z");
    } else if (kind === "instagram") {
      var rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", "3");
      rect.setAttribute("y", "3");
      rect.setAttribute("width", "18");
      rect.setAttribute("height", "18");
      rect.setAttribute("rx", "5");
      svg.appendChild(rect);
      var circle = document.createElementNS(ns, "circle");
      circle.setAttribute("cx", "12");
      circle.setAttribute("cy", "12");
      circle.setAttribute("r", "4");
      svg.appendChild(circle);
      addPath("M17.5 6.5h.01");
    } else if (kind === "github") {
      addPath("M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4");
      addPath("M9 18c-4.51 2-5-2-7-2");
    } else if (kind === "play") {
      var playCircle = document.createElementNS(ns, "circle");
      playCircle.setAttribute("cx", "12");
      playCircle.setAttribute("cy", "12");
      playCircle.setAttribute("r", "9");
      svg.appendChild(playCircle);
      addPath("m10 8 6 4-6 4V8Z");
    }

    return svg;
  }

  /* ========================================================================
     RENDER FUNCTIONS
     ======================================================================== */
  function renderPillars() {
    var frag = document.createDocumentFragment();
    data.pillars.forEach(function (item) {
      var box = document.createElement("div");
      box.className = "pillar-item";

      var title = document.createElement("h2");
      title.className = "pillar-title";
      title.textContent = item.title;

      var desc = document.createElement("p");
      desc.className = "pillar-desc";
      desc.textContent = item.description;

      box.appendChild(title);
      box.appendChild(desc);
      frag.appendChild(box);
    });
    pillarsGrid.appendChild(frag);
  }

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
      thumbImg.loading = "eager";
      thumbWrap.appendChild(thumbImg);

      var body = document.createElement("div");
      body.className = "mod-body";

      var bodyTop = document.createElement("div");
      bodyTop.className = "mod-body-top";

      var metaRow = document.createElement("div");
      metaRow.className = "mod-meta-row";

      var modTags = document.createElement("div");
      modTags.className = "mod-tags";

      var gameTag = document.createElement("span");
      gameTag.className = "tag";
      var dot = document.createElement("span");
      dot.className = "tag-dot tag-dot--" + mod.game;
      dot.setAttribute("aria-hidden", "true");
      var gameText = document.createElement("span");
      gameText.textContent = mod.gameLabel;
      gameTag.appendChild(dot);
      gameTag.appendChild(gameText);
      modTags.appendChild(gameTag);

      if (mod.popular) {
        var popTag = document.createElement("span");
        popTag.className = "tag tag-popular";
        popTag.textContent = "Popular";
        modTags.appendChild(popTag);
      }

      var platformLabel = document.createElement("span");
      platformLabel.className = "mod-platform";
      platformLabel.textContent = mod.platform;

      metaRow.appendChild(modTags);
      metaRow.appendChild(platformLabel);

      var title = document.createElement("h3");
      title.className = "mod-title";
      title.textContent = mod.title;

      var desc = document.createElement("p");
      desc.className = "mod-desc";
      desc.textContent = mod.description;

      bodyTop.appendChild(metaRow);
      bodyTop.appendChild(title);
      bodyTop.appendChild(desc);

      var footer = document.createElement("div");
      footer.className = "mod-card-footer";

      var link = document.createElement("a");
      link.className = "btn btn-secondary btn-compact";
      link.href = mod.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      var linkText = document.createElement("span");
      linkText.textContent = mod.ctaLabel;
      link.appendChild(linkText);
      link.appendChild(createSvgIcon("external"));
      footer.appendChild(link);

      body.appendChild(bodyTop);
      body.appendChild(footer);

      card.appendChild(thumbWrap);
      card.appendChild(body);
      frag.appendChild(card);
    });

    modsCarousel.appendChild(frag);

    Object.keys(counts).forEach(function (key) {
      var badge = document.querySelector('[data-count-for="' + key + '"]');
      if (badge) badge.textContent = String(counts[key]);
    });
  }

  function renderPlatforms() {
    var frag = document.createDocumentFragment();
    data.platforms.forEach(function (p) {
      var link = document.createElement("a");
      link.className = "platform-item";
      link.href = p.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      var top = document.createElement("div");
      var name = document.createElement("h3");
      name.className = "platform-name";
      name.textContent = p.name;

      var meta = document.createElement("p");
      meta.className = "platform-meta";
      meta.textContent = p.handle + " · " + p.games;

      top.appendChild(name);
      top.appendChild(meta);

      var action = document.createElement("span");
      action.className = "platform-action";
      var actionText = document.createElement("span");
      actionText.textContent = "Open Profile";
      action.appendChild(actionText);
      action.appendChild(createSvgIcon("external"));

      link.appendChild(top);
      link.appendChild(action);
      frag.appendChild(link);
    });
    platformsGrid.appendChild(frag);
  }

  function renderYoutubeHighlights() {
    var frag = document.createDocumentFragment();
    data.creator.youtube.highlights.forEach(function (item) {
      var row = document.createElement("a");
      row.className = "youtube-row";
      row.href = item.url;
      row.target = "_blank";
      row.rel = "noopener noreferrer";

      var textWrap = document.createElement("div");
      var title = document.createElement("p");
      title.className = "youtube-row-title";
      title.textContent = item.title;

      var topic = document.createElement("p");
      topic.className = "youtube-row-topic";
      topic.textContent = item.topic + " · YouTube Channel";

      textWrap.appendChild(title);
      textWrap.appendChild(topic);

      row.appendChild(textWrap);
      row.appendChild(createSvgIcon("play"));
      frag.appendChild(row);
    });
    youtubeHighlights.appendChild(frag);
  }

  function renderSocials() {
    var frag = document.createDocumentFragment();
    data.socials.forEach(function (s) {
      var card = document.createElement("div");
      card.className = "social-card";

      var info = document.createElement("div");
      info.className = "social-info";

      var iconBox = document.createElement("div");
      iconBox.className = "social-icon-box";
      var iconKind = s.id.indexOf("discord") === 0 ? "discord" : s.id;
      iconBox.appendChild(createSvgIcon(iconKind));

      var text = document.createElement("div");
      var name = document.createElement("h3");
      name.className = "social-name";
      name.textContent = s.name;

      var detail = document.createElement("p");
      detail.className = "social-detail";
      detail.textContent = s.detail;

      text.appendChild(name);
      text.appendChild(detail);
      info.appendChild(iconBox);
      info.appendChild(text);

      var actions = document.createElement("div");
      actions.className = "social-actions";

      var copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-ghost btn-compact";
      copyBtn.textContent = s.copyLabel;
      copyBtn.addEventListener("click", function () {
        copyToClipboard(s.copyValue, copyBtn, s.copyLabel, s.name);
      });

      var openLink = document.createElement("a");
      openLink.className = "btn btn-secondary btn-compact";
      openLink.href = s.url;
      openLink.target = "_blank";
      openLink.rel = "noopener noreferrer";
      var openText = document.createElement("span");
      openText.textContent = s.actionLabel;
      openLink.appendChild(openText);
      openLink.appendChild(createSvgIcon("external"));

      actions.appendChild(copyBtn);
      actions.appendChild(openLink);

      card.appendChild(info);
      card.appendChild(actions);
      frag.appendChild(card);
    });
    socialsGrid.appendChild(frag);
  }

  /* ========================================================================
     MOD FILTERING & CAROUSEL CONTROLS
     ======================================================================== */
  function updateCarouselButtons() {
    var maxScroll = Math.max(0, modsCarousel.scrollWidth - modsCarousel.clientWidth - 2);
    carouselPrev.disabled = modsCarousel.scrollLeft <= 2;
    carouselNext.disabled = modsCarousel.scrollLeft >= maxScroll;
  }

  function slideModsBy(dir) {
    var firstVisible = modsCarousel.querySelector(".mod-card:not([hidden])");
    var step = firstVisible ? firstVisible.getBoundingClientRect().width + 20 : 340;
    var targetX = Math.max(
      0,
      Math.min(modsCarousel.scrollWidth - modsCarousel.clientWidth, modsCarousel.scrollLeft + dir * step)
    );

    if (!reduceMotion && window.gsap && window.ScrollToPlugin) {
      window.gsap.to(modsCarousel, {
        duration: 0.36,
        ease: "power2.out",
        scrollTo: { x: targetX },
        onComplete: updateCarouselButtons
      });
    } else {
      modsCarousel.scrollLeft = targetX;
      updateCarouselButtons();
    }
  }

  function applyModFilter() {
    var cards = Array.prototype.slice.call(modsCarousel.querySelectorAll(".mod-card"));
    var q = state.query.trim().toLowerCase();

    var visibleCount = 0;
    cards.forEach(function (card) {
      var gameMatch = state.filter === "all" || card.getAttribute("data-game") === state.filter;
      var queryMatch = !q || card.getAttribute("data-search").indexOf(q) !== -1;
      var show = gameMatch && queryMatch;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    modsCarousel.hidden = visibleCount === 0;
    modsEmpty.hidden = visibleCount > 0;
    modsCarousel.scrollLeft = 0;
    resultCount.textContent =
      visibleCount === 1 ? "Showing 1 release" : "Showing " + visibleCount + " releases";

    updateCarouselButtons();

    if (!reduceMotion && window.gsap && visibleCount > 0) {
      var visibleCards = modsCarousel.querySelectorAll(".mod-card:not([hidden])");
      window.gsap.fromTo(
        visibleCards,
        { opacity: 0, x: 18 },
        { opacity: 1, x: 0, duration: 0.28, stagger: 0.03, ease: "power2.out", clearProps: "transform,opacity" }
      );
    }
  }

  function setActiveFilter(nextFilter) {
    state.filter = nextFilter;
    filterTabs.forEach(function (tab) {
      var active = tab.getAttribute("data-filter") === nextFilter;
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    applyModFilter();
  }

  function setupFilters() {
    filterTabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        setActiveFilter(tab.getAttribute("data-filter"));
      });

      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          e.stopPropagation();
          var dir = e.key === "ArrowRight" ? 1 : -1;
          var nextIdx = (idx + dir + filterTabs.length) % filterTabs.length;
          filterTabs[nextIdx].focus();
          setActiveFilter(filterTabs[nextIdx].getAttribute("data-filter"));
        }
      });
    });

    searchInput.addEventListener("input", function () {
      state.query = searchInput.value;
      applyModFilter();
    });

    resetBtn.addEventListener("click", function () {
      state.query = "";
      searchInput.value = "";
      setActiveFilter("all");
    });

    carouselPrev.addEventListener("click", function () {
      slideModsBy(-1);
    });

    carouselNext.addEventListener("click", function () {
      slideModsBy(1);
    });

    modsCarousel.addEventListener("scroll", updateCarouselButtons, { passive: true });
    window.addEventListener("resize", updateCarouselButtons);
    updateCarouselButtons();
  }

  /* ========================================================================
     SLIDE DECK NAVIGATION (GSAP xPercent + inert accessibility + swipe/keys)
     ======================================================================== */
  function goToSlide(nextIndex, animate) {
    var total = slidePanels.length;
    var clamped = Math.max(0, Math.min(total - 1, nextIndex));
    var prevIndex = state.slideIndex;
    state.slideIndex = clamped;

    slidePanels.forEach(function (panel, i) {
      panel.inert = i !== clamped;
      if (i === clamped) {
        panel.scrollTop = 0;
      }
    });

    slideTargets.forEach(function (el) {
      var targetIdx = Number(el.getAttribute("data-slide-target"));
      if (el.classList.contains("slide-nav-btn") || el.classList.contains("slide-dot")) {
        if (targetIdx === clamped) {
          el.setAttribute("aria-current", "step");
        } else {
          el.removeAttribute("aria-current");
        }
      }
    });

    slideCounter.textContent = "Slide " + (clamped + 1) + " / " + total;
    prevSlideBtn.disabled = clamped === 0;

    if (clamped >= total - 1) {
      nextSlideBtn.disabled = true;
      nextSlideBtn.textContent = "Last slide";
    } else {
      nextSlideBtn.disabled = false;
      var nextLabel = slidePanels[clamped + 1].getAttribute("data-slide-label");
      nextSlideBtn.textContent = "Next: " + nextLabel;
    }

    var slideId = slidePanels[clamped].getAttribute("data-slide-id");
    if (slideId && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", "#" + slideId);
    }

    if (clamped === 1) {
      requestAnimationFrame(updateCarouselButtons);
    }

    var progressRatio = (clamped + 1) / total;
    var shouldAnimate = animate !== false && !reduceMotion && Boolean(window.gsap);

    if (shouldAnimate) {
      window.gsap.to(slidesTrack, {
        xPercent: -clamped * 100,
        duration: 0.52,
        ease: "power3.inOut",
        overwrite: "auto"
      });
      window.gsap.to(slideProgressFill, {
        scaleX: progressRatio,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto"
      });

      if (prevIndex !== clamped) {
        var activeContainer = slidePanels[clamped].firstElementChild;
        if (activeContainer) {
          window.gsap.fromTo(
            activeContainer,
            { opacity: 0.72, y: 8 },
            { opacity: 1, y: 0, duration: 0.38, ease: "power2.out", clearProps: "transform,opacity" }
          );
        }
      }
    } else {
      slidesTrack.style.transform = "translateX(" + -clamped * 100 + "%)";
      slideProgressFill.style.transform = "scaleX(" + progressRatio + ")";
    }
  }

  function setupSlideNavigation() {
    slideTargets.forEach(function (el) {
      el.addEventListener("click", function () {
        var idx = Number(el.getAttribute("data-slide-target"));
        closeDrawer();
        goToSlide(idx, true);
      });
    });

    prevSlideBtn.addEventListener("click", function () {
      goToSlide(state.slideIndex - 1, true);
    });

    nextSlideBtn.addEventListener("click", function () {
      goToSlide(state.slideIndex + 1, true);
    });

    document.addEventListener("keydown", function (e) {
      var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea") return;
      if (e.target && e.target.closest && e.target.closest(".mods-carousel")) return;
      if (e.target && e.target.closest && e.target.closest("[role='tablist']")) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToSlide(state.slideIndex + 1, true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToSlide(state.slideIndex - 1, true);
      }
    });

    var touchStartX = 0;
    var touchStartY = 0;
    var ignoreSwipe = false;

    slidesViewport.addEventListener(
      "touchstart",
      function (e) {
        if (!e.touches || e.touches.length !== 1) return;
        ignoreSwipe = Boolean(e.target && e.target.closest && e.target.closest(".mods-carousel"));
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    slidesViewport.addEventListener(
      "touchend",
      function (e) {
        if (ignoreSwipe || !e.changedTouches || e.changedTouches.length !== 1) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          goToSlide(dx < 0 ? state.slideIndex + 1 : state.slideIndex - 1, true);
        }
      },
      { passive: true }
    );

    // Check URL hash on initial load
    var initialHash = window.location.hash ? window.location.hash.slice(1) : "";
    var hashIdx = 0;
    if (initialHash) {
      slidePanels.forEach(function (panel, idx) {
        if (panel.getAttribute("data-slide-id") === initialHash) hashIdx = idx;
      });
    }
    goToSlide(hashIdx, false);
  }

  /* ========================================================================
     CLIPBOARD & TOAST
     ======================================================================== */
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2200);
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } finally {
      document.body.removeChild(area);
    }
  }

  function copyToClipboard(text, btn, defaultLabel, itemName) {
    var finish = function () {
      btn.textContent = "Copied";
      showToast(itemName + " copied");
      setTimeout(function () {
        btn.textContent = defaultLabel;
      }, 1600);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(finish, function () {
        fallbackCopy(text);
        finish();
      });
    } else {
      fallbackCopy(text);
      finish();
    }
  }

  /* ========================================================================
     THEME TOGGLE & MOBILE DRAWER
     ======================================================================== */
  function applyTheme(theme) {
    var isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
      moonIcon.setAttribute("hidden", "");
      sunIcon.removeAttribute("hidden");
    } else {
      document.documentElement.removeAttribute("data-theme");
      moonIcon.removeAttribute("hidden");
      sunIcon.setAttribute("hidden", "");
    }
    themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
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
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("sujal-hub-theme", next);
      } catch (e) {
        /* ignore storage restrictions */
      }
    });
  }

  function closeDrawer() {
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileMenuBtn.setAttribute("aria-label", "Open slide menu");
  }

  function setupMobileDrawer() {
    mobileMenuBtn.addEventListener("click", function () {
      var open = mobileDrawer.hidden;
      mobileDrawer.hidden = !open;
      mobileMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      mobileMenuBtn.setAttribute(
        "aria-label",
        open ? "Close slide menu" : "Open slide menu"
      );
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !mobileDrawer.hidden) {
        closeDrawer();
        mobileMenuBtn.focus();
      }
    });
  }

  /* ========================================================================
     GSAP INITIALIZATION
     ======================================================================== */
  function setupGsap() {
    if (!window.gsap) return;
    var gsap = window.gsap;
    if (window.ScrollToPlugin) gsap.registerPlugin(window.ScrollToPlugin);

    gsap.defaults({ duration: 0.35, ease: "power2.out" });

    var mm = gsap.matchMedia();
    mm.add(
      {
        reduced: "(prefers-reduced-motion: reduce)",
        fullMotion: "(prefers-reduced-motion: no-preference)"
      },
      function (context) {
        reduceMotion = Boolean(context.conditions.reduced);
        if (reduceMotion) return;

        var heroItems = gsap.utils.toArray("[data-hero-anim]");
        if (heroItems.length && state.slideIndex === 0) {
          gsap.timeline().from(heroItems, {
            opacity: 0,
            y: 12,
            stagger: 0.08,
            clearProps: "transform,opacity"
          });
        }

        var cleanups = [];
        var buttons = gsap.utils.toArray(".btn");
        buttons.forEach(function (btn) {
          var enter = function () {
            if (!btn.disabled) gsap.to(btn, { y: -1, duration: 0.14, overwrite: "auto" });
          };
          var leave = function () {
            gsap.to(btn, { y: 0, duration: 0.14, overwrite: "auto" });
          };
          btn.addEventListener("mouseenter", enter);
          btn.addEventListener("mouseleave", leave);
          cleanups.push(function () {
            btn.removeEventListener("mouseenter", enter);
            btn.removeEventListener("mouseleave", leave);
          });
        });

        return function () {
          cleanups.forEach(function (fn) {
            fn();
          });
        };
      }
    );
  }

  /* ========================================================================
     INIT
     ======================================================================== */
  renderPillars();
  renderMods();
  renderPlatforms();
  renderYoutubeHighlights();
  renderSocials();
  setupFilters();
  setupTheme();
  setupMobileDrawer();
  setupSlideNavigation();
  setupGsap();
})();
