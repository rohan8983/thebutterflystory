document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================================
     0. DARK / LIGHT THEME TOGGLE
     ========================================================================= */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeColorMeta = document.getElementById("themeColorMeta");
  const reducedMotionQuery =
    window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  const prefersReducedMotion = () => Boolean(reducedMotionQuery && reducedMotionQuery.matches);

  const applyTheme = (theme) => {
    const isLight = theme === "light";
    root.setAttribute("data-theme", isLight ? "light" : "dark");
    if (themeToggle) {
      themeToggle.setAttribute("aria-checked", String(isLight));
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
      );
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", isLight ? "#FAF7F2" : "#0A0A0A");
    }
  };

  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("butterflystory-theme", next);
      } catch (e) {}
    });
  }

  // Occasional spontaneous natural hop on the navbar butterfly (keeps it feeling alive)
  const navButterfly = document.querySelector(".navbar .brand__butterfly");
  if (navButterfly) {
    let hopTimer = null;
    const scheduleLivingMoment = () => {
      const delay = 10000 + Math.random() * 8000;
      setTimeout(() => {
        const isHovered = navButterfly.closest(".brand")?.matches(":hover");
        const isBusy = navButterfly.classList.contains("is-hopping");
        if (!document.hidden && !prefersReducedMotion() && !isHovered && !isBusy) {
          if (hopTimer) clearTimeout(hopTimer);
          navButterfly.classList.add("is-hopping");
          hopTimer = setTimeout(() => {
            navButterfly.classList.remove("is-hopping");
            hopTimer = null;
          }, 1100);
        }
        scheduleLivingMoment();
      }, delay);
    };
    scheduleLivingMoment();
  }

  /* =========================================================================
     1. PROJECT & SHOWREEL DATA
     ========================================================================= */
  const PROJECTS = {
    showreel: {
      title: "ButterflyStory — 2026 Director’s Showreel",
      category: "Studio Showreel",
      role: "Rohit Chougule • Cinematography & Visual Storytelling",
      description:
        "A curated montage spanning luxury car brand ad cinematography, commercial films for Zomato and Lucious, PM visits live coverage in Maharashtra, and intimate luxury celebrity family weddings.",
      poster:
        "https://images.unsplash.com/photo-1783865353082-05d0aa225a5a?auto=format&fit=crop&w=1600&q=80",
      videoUrl: ""
    },
    "luxury-auto-ad": {
      title: "Luxury Car Brand Ad — Sculpted in Motion",
      category: "Commercial • Automotive",
      role: "Cinematographer",
      description:
        "High-contrast luxury automotive commercial shoot focused on sharp body reflections, low-angle tracking shots, and deliberate studio lighting crafted to match flagship automotive design.",
      poster:
        "https://images.unsplash.com/photo-1772235204577-7edbe5f68d6c?auto=format&fit=crop&w=1400&q=80",
      videoUrl: ""
    },
    "zomato-brand": {
      title: "Zomato — Taste in Every Frame",
      category: "Commercial • Brand Film",
      role: "Director of Photography",
      description:
        "Fast-paced commercial storytelling pairing macro culinary textures with warm, atmospheric kitchen lighting crafted for nationwide digital campaigns.",
      poster:
        "https://images.unsplash.com/photo-1740594967618-23cd757b9291?auto=format&fit=crop&w=1400&q=80",
      videoUrl: ""
    },
    "lucious-brand": {
      title: "Lucious — Freshly Crafted Campaign",
      category: "Commercial • Fresh Food Delivery",
      role: "Cinematographer",
      description:
        "Clean, appetizing brand cinematography crafted for Lucious’s online fresh chicken delivery campaign—highlighting freshness, hygiene, and warm kitchen storytelling.",
      poster: "assets/lucious-delivery.jpg",
      videoUrl: ""
    },
    "pm-maharashtra": {
      title: "PM Visits — Live Coverage, Maharashtra",
      category: "Events & VIP • National Protocol",
      role: "Lead Event Cinematographer",
      description:
        "Live, first-take cinematography inside multi-layer security perimeters during PM visits across Maharashtra—composed, broadcast-ready coverage.",
      poster:
        "https://images.unsplash.com/photo-1785807047494-0832619a3018?auto=format&fit=crop&w=1400&q=80",
      videoUrl: ""
    },
    "celebrity-wedding": {
      title: "A Film-Star Family Union",
      category: "Weddings • Celebrity Private Event",
      role: "Lead Cinematographer",
      description:
        "An intimate, cinema-grade wedding film crafted for a prominent film-star family—balancing unobtrusive documentary coverage with timeless anamorphic portraiture.",
      poster:
        "assets/Blackandwhite3.jpg",
      videoUrl: ""
    },
    "vip-gala": {
      title: "Live Stage & Private VIP Gala",
      category: "Events & VIP • Multi-Camera Production",
      role: "Lead Camera Unit",
      description:
        "Multi-camera live coverage capturing dramatic stage lighting, keynote performances, and VIP hospitality seamlessly.",
      poster:
        "https://images.unsplash.com/photo-1761925098120-c33304cfa418?auto=format&fit=crop&w=1400&q=80",
      videoUrl: ""
    }
  };

  /* =========================================================================
     2. NAVBAR & MOBILE DRAWER
     ========================================================================= */
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  if (navbar) {
    const handleScroll = () => {
      navbar.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
  }

  const getFocusableElements = (container) => {
    if (!container) return [];
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.getClientRects().length > 0);
  };

  const trapFocus = (e, container) => {
    if (e.key !== "Tab") return;
    const focusables = getFocusableElements(container);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const toggleDrawer = (forceClose = false, restoreFocus = true) => {
    if (!mobileDrawer || !menuToggle) return;
    const wasOpen = mobileDrawer.classList.contains("is-open");
    const isOpen = forceClose ? false : !wasOpen;
    if (isOpen === wasOpen) return;
    mobileDrawer.classList.toggle("is-open", isOpen);
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (isOpen) {
      const firstLink = mobileDrawer.querySelector(".mobile-link");
      if (firstLink) firstLink.focus();
    } else if (restoreFocus) {
      menuToggle.focus();
    }
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", () => toggleDrawer());
  }
  mobileLinks.forEach((link) => link.addEventListener("click", () => toggleDrawer(true, false)));
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768 && mobileDrawer && mobileDrawer.classList.contains("is-open")) {
      toggleDrawer(true, false);
    }
  });

  /* =========================================================================
     3. PORTFOLIO FILTERING (index.html)
     ========================================================================= */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = document.querySelectorAll(".project-card");
  const workGrid = document.getElementById("workGrid");

  const activateFilter = (btn) => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-selected", String(isActive));
      b.setAttribute("tabindex", isActive ? "0" : "-1");
    });

    if (workGrid && btn.id) {
      workGrid.setAttribute("aria-labelledby", btn.id);
    }

    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  };

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((btn, idx) => {
      btn.addEventListener("click", () => activateFilter(btn));
      btn.addEventListener("keydown", (e) => {
        let targetIdx = null;
        if (e.key === "ArrowRight") targetIdx = (idx + 1) % filterButtons.length;
        else if (e.key === "ArrowLeft") targetIdx = (idx - 1 + filterButtons.length) % filterButtons.length;
        else if (e.key === "Home") targetIdx = 0;
        else if (e.key === "End") targetIdx = filterButtons.length - 1;
        if (targetIdx !== null) {
          e.preventDefault();
          const target = filterButtons[targetIdx];
          target.focus();
          activateFilter(target);
        }
      });
    });
  }

  /* =========================================================================
     4. LIGHTBOX MODAL (index.html)
     ========================================================================= */
  const modal = document.getElementById("projectModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const modalVideoWrap = document.getElementById("modalVideoWrap");
  const modalCategory = document.getElementById("modalCategory");
  const modalRole = document.getElementById("modalRole");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const watchShowreelBtn = document.getElementById("watchShowreelBtn");
  const directVideoPattern = /\.(mp4|webm|ogg|mov)(\?|#|$)/i;
  let lastFocusedEl = null;

  const openModal = (projectId) => {
    const project = PROJECTS[projectId];
    if (!project || !modal || !modalVideoWrap) return;

    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    modalCategory.textContent = project.category;
    modalRole.textContent = project.role;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modalVideoWrap.textContent = "";

    const url = (project.videoUrl || "").trim();
    if (url && directVideoPattern.test(url)) {
      const video = document.createElement("video");
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.poster = project.poster;
      video.src = url;
      modalVideoWrap.appendChild(video);
    } else if (url) {
      const iframe = document.createElement("iframe");
      iframe.src = url;
      iframe.title = project.title;
      iframe.allow = "autoplay; fullscreen; picture-in-picture";
      iframe.allowFullscreen = true;
      modalVideoWrap.appendChild(iframe);
    } else {
      const img = document.createElement("img");
      img.src = project.poster;
      img.alt = project.title;

      const banner = document.createElement("div");
      banner.className = "modal__placeholder-banner";

      const badge = document.createElement("span");
      badge.textContent = "Private Screener Available";

      const copy = document.createElement("p");
      copy.textContent = "Full reel coming soon. Reach out on WhatsApp for a private preview link.";

      const cta = document.createElement("a");
      cta.href = `https://wa.me/918530787802?text=${encodeURIComponent(
        `Hi ButterflyStory, I'd like to request a preview link for: ${project.title}.`
      )}`;
      cta.target = "_blank";
      cta.rel = "noopener noreferrer";
      cta.className = "btn btn--accent btn--sm";
      cta.textContent = "Request Screener";

      banner.append(badge, copy, cta);
      modalVideoWrap.append(img, banner);
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  };

  const closeModal = () => {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (modalVideoWrap) modalVideoWrap.textContent = "";
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  };

  if (watchShowreelBtn) {
    watchShowreelBtn.addEventListener("click", () => openModal("showreel"));
  }

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.projectId));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.projectId);
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    const modalOpen = modal && modal.classList.contains("is-open");
    const drawerOpen = mobileDrawer && mobileDrawer.classList.contains("is-open");

    if (e.key === "Escape") {
      if (modalOpen) closeModal();
      if (drawerOpen) toggleDrawer(true);
      return;
    }

    if (modalOpen) {
      trapFocus(e, modal);
    } else if (drawerOpen) {
      trapFocus(e, mobileDrawer);
    }
  });

  /* =========================================================================
     5. SCROLL REVEALS
     ========================================================================= */
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* =========================================================================
     6. INQUIRY FORM (index.html)
     ========================================================================= */
  const bookingForm = document.getElementById("bookingForm");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  if (bookingForm && formStatus && submitBtn) {
    const shootDateInput = document.getElementById("shootDate");
    if (shootDateInput) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      shootDateInput.setAttribute("min", `${yyyy}-${mm}-${dd}`);
    }

    const setStatus = (msg, type = "") => {
      formStatus.textContent = msg;
      formStatus.classList.remove("is-success", "is-error");
      if (type === "success") formStatus.classList.add("is-success");
      if (type === "error") formStatus.classList.add("is-error");
    };

    bookingForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Trim whitespace-only required text inputs so they don't bypass required check
      bookingForm.querySelectorAll('input[type="text"][required], textarea[required]').forEach((field) => {
        field.value = field.value.trim();
      });

      if (!bookingForm.checkValidity()) {
        setStatus("Please fill in all required fields.", "error");
        bookingForm.reportValidity();
        return;
      }

      const endpoint = bookingForm.getAttribute("action") || "";
      if (endpoint.includes("YOUR_FORMSPREE_ID")) {
        setStatus(
          "Form endpoint not configured yet — please message us directly on WhatsApp or email bookings@butterflystory.in.",
          "error"
        );
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      setStatus("");

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: new FormData(bookingForm),
          headers: { Accept: "application/json" }
        });
        if (response.ok) {
          setStatus(
            "Thank you. Your inquiry has been received—ButterflyStory will respond shortly.",
            "success"
          );
          bookingForm.reset();
        } else {
          throw new Error("Submission failed");
        }
      } catch (err) {
        setStatus(
          "Unable to send right now. Please reach out via WhatsApp (+91 85307 87802).",
          "error"
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Inquiry";
      }
    });
  }

  /* =========================================================================
     7. INTERACTIVE ROAMING BUTTERFLY (flies around & perches on buttons)
     ========================================================================= */
  const initRoamingButterfly = () => {
    if (prefersReducedMotion()) return;

    const svgNS = "http://www.w3.org/2000/svg";
    const bf = document.createElementNS(svgNS, "svg");
    bf.setAttribute("viewBox", "0 0 48 48");
    bf.setAttribute("fill", "none");
    bf.setAttribute("aria-hidden", "true");
    bf.classList.add("roaming-butterfly", "is-flying");

    const buildEl = (tag, attrs) => {
      const el = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      return el;
    };

    const wingL = buildEl("g", { class: "roaming-butterfly__wing-l" });
    wingL.append(
      buildEl("path", {
        d: "M24 23 C19 10, 6 7, 5 18 C4 25, 14 27, 24 24 Z",
        fill: "currentColor",
        "fill-opacity": "0.34",
        stroke: "currentColor",
        "stroke-width": "1.35",
        "stroke-linejoin": "round"
      }),
      buildEl("path", {
        d: "M24 24 C15 25, 8 31, 11 37 C14 41, 21 36, 24 29 Z",
        fill: "currentColor",
        "fill-opacity": "0.24",
        stroke: "currentColor",
        "stroke-width": "1.25",
        "stroke-linejoin": "round"
      }),
      buildEl("path", {
        d: "M21 21 C16 17, 11 16, 9 19",
        stroke: "currentColor",
        "stroke-width": "0.75",
        "stroke-opacity": "0.6",
        "stroke-linecap": "round"
      }),
      buildEl("circle", { cx: "12", cy: "18", r: "1.2", fill: "currentColor", "fill-opacity": "0.52" })
    );

    const wingR = buildEl("g", { class: "roaming-butterfly__wing-r" });
    wingR.append(
      buildEl("path", {
        d: "M24 23 C29 10, 42 7, 43 18 C44 25, 34 27, 24 24 Z",
        fill: "currentColor",
        "fill-opacity": "0.34",
        stroke: "currentColor",
        "stroke-width": "1.35",
        "stroke-linejoin": "round"
      }),
      buildEl("path", {
        d: "M24 24 C33 25, 40 31, 37 37 C34 41, 27 36, 24 29 Z",
        fill: "currentColor",
        "fill-opacity": "0.24",
        stroke: "currentColor",
        "stroke-width": "1.25",
        "stroke-linejoin": "round"
      }),
      buildEl("path", {
        d: "M27 21 C32 17, 37 16, 39 19",
        stroke: "currentColor",
        "stroke-width": "0.75",
        "stroke-opacity": "0.6",
        "stroke-linecap": "round"
      }),
      buildEl("circle", { cx: "36", cy: "18", r: "1.2", fill: "currentColor", "fill-opacity": "0.52" })
    );

    const body = buildEl("path", {
      d: "M24 18.2c.9 2.2 1 6.2 0 14-.9-7.8-.9-11.8 0-14Z",
      fill: "currentColor",
      stroke: "currentColor",
      "stroke-width": "0.85",
      "stroke-linejoin": "round"
    });
    const antennae = buildEl("path", {
      d: "M23.4 18c-1.5-3.6-3.4-5.2-5.2-5.8M24.6 18c1.5-3.6 3.4-5.2 5.2-5.8",
      stroke: "currentColor",
      "stroke-width": "1.1",
      "stroke-linecap": "round"
    });
    const tipL = buildEl("circle", { cx: "17.9", cy: "12", r: "1", fill: "currentColor" });
    const tipR = buildEl("circle", { cx: "30.1", cy: "12", r: "1", fill: "currentColor" });

    bf.append(wingL, wingR, body, antennae, tipL, tipR);
    document.body.appendChild(bf);

    const FLEE_RADIUS = 95;
    const getHalfSize = () => (window.innerWidth < 640 ? 17 : 21);

    let x = window.innerWidth + 40;
    let y = Math.max(110, window.innerHeight * 0.25);
    let angle = -45;
    let flying = false;
    let perchedBtn = null;
    let perchCorner = "right"; // "right" | "left"
    let flightRaf = null;
    let restTimer = null;
    let pointerX = -9999;
    let pointerY = -9999;
    let lastFleeTime = 0;

    const isOverlayOpen = () =>
      (modal && modal.classList.contains("is-open")) ||
      (mobileDrawer && mobileDrawer.classList.contains("is-open"));

    const render = () => {
      const hs = getHalfSize();
      bf.style.transform = `translate3d(${x - hs}px, ${y - hs}px, 0) rotate(${angle.toFixed(1)}deg)`;
    };

    const isTargetVisible = (el) => {
      if (!el || !el.isConnected) return false;
      if (el.closest("#navbar, #mobileDrawer, #projectModal")) return false;
      if (el.offsetParent === null) return false;
      const r = el.getBoundingClientRect();
      return (
        r.width > 24 &&
        r.height > 20 &&
        r.top > 82 &&
        r.bottom < window.innerHeight - 28 &&
        r.left > 8 &&
        r.right < window.innerWidth - 8
      );
    };

    const getPerchPoint = (el, corner = "right") => {
      const r = el.getBoundingClientRect();
      const pad = 12;
      const tx = corner === "right" ? r.right - pad : r.left + pad;
      const ty = r.top - 5;
      return {
        x: Math.min(Math.max(tx, 28), window.innerWidth - 28),
        y: Math.min(Math.max(ty, 90), window.innerHeight - 36)
      };
    };

    const getDistanceToPointer = (px, py) => Math.hypot(px - pointerX, py - pointerY);

    const pickNextTarget = (excludeEl = null) => {
      const candidates = Array.from(document.querySelectorAll("main .btn, main .filter-btn")).filter(
        (el) => el !== excludeEl && isTargetVisible(el)
      );

      // Prefer targets safely away from the user's cursor
      const safe = candidates.filter((el) => {
        const pt = getPerchPoint(el, "right");
        return getDistanceToPointer(pt.x, pt.y) > FLEE_RADIUS + 55;
      });

      const pool = safe.length ? safe : candidates;
      if (pool.length) {
        const chosen = pool[Math.floor(Math.random() * pool.length)];
        const corner = Math.random() > 0.3 ? "right" : "left";
        const pt = getPerchPoint(chosen, corner);
        return { el: chosen, corner, x: pt.x, y: pt.y, angle: corner === "right" ? 20 : -20 };
      }

      // Fallback scenic floating point away from cursor when no buttons are in view
      let fx = window.innerWidth * (0.18 + Math.random() * 0.64);
      let fy = Math.max(115, window.innerHeight * (0.24 + Math.random() * 0.52));
      if (getDistanceToPointer(fx, fy) < FLEE_RADIUS + 60) {
        fx = pointerX < window.innerWidth / 2 ? window.innerWidth * 0.78 : window.innerWidth * 0.22;
      }
      return { el: null, corner: "right", x: fx, y: fy, angle: Math.random() > 0.5 ? 18 : -18 };
    };

    const scheduleNextFlight = (delay) => {
      if (restTimer) clearTimeout(restTimer);
      restTimer = setTimeout(() => {
        if (document.hidden || isOverlayOpen()) {
          scheduleNextFlight(2200);
          return;
        }
        flyTo(pickNextTarget(perchedBtn));
      }, delay);
    };

    const flyTo = (target, durationMs) => {
      if (flightRaf) cancelAnimationFrame(flightRaf);
      if (restTimer) clearTimeout(restTimer);

      flying = true;
      perchedBtn = null;
      bf.classList.remove("is-perched");
      bf.classList.add("is-flying");

      const sx = x;
      const sy = y;
      const dist = Math.hypot(target.x - sx, target.y - sy);
      const duration = durationMs || Math.min(Math.max(dist * 3.1, 1050), 2600);

      // Gentle curved arc control point perpendicular to the straight line
      const mx = (sx + target.x) / 2;
      const my = (sy + target.y) / 2;
      const dx = target.x - sx;
      const dy = target.y - sy;
      const len = Math.max(dist, 1);
      const side = Math.random() > 0.5 ? 1 : -1;
      const bend = Math.min(Math.max(dist * 0.28, 48), 160) * side;
      const cx = Math.min(Math.max(mx + (-dy / len) * bend, 30), window.innerWidth - 30);
      const cy = Math.min(Math.max(my + (dx / len) * bend - 36, 90), window.innerHeight - 40);

      const flutterAmp = Math.min(dist * 0.04, 14);
      const startTime = performance.now();

      const step = (now) => {
        const rawT = Math.min((now - startTime) / duration, 1);
        const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

        // Live-track moving button if user scrolls mid-flight
        let tx = target.x;
        let ty = target.y;
        if (target.el && isTargetVisible(target.el)) {
          const live = getPerchPoint(target.el, target.corner);
          tx = live.x;
          ty = live.y;
        }

        const inv = 1 - t;
        const bx = inv * inv * sx + 2 * inv * t * cx + t * t * tx;
        const by = inv * inv * sy + 2 * inv * t * cy + t * t * ty;

        // Subtle sinuous flutter wave that fades to 0 on landing
        const wave = Math.sin(rawT * Math.PI * 3.5) * flutterAmp * Math.sin(rawT * Math.PI);
        const nx = bx + (-dy / len) * wave;
        const ny = by + (dx / len) * wave;

        const vx = nx - x;
        const vy = ny - y;
        if (Math.hypot(vx, vy) > 0.25 && rawT < 0.92) {
          const targetHeading = (Math.atan2(vy, vx) * 180) / Math.PI + 90;
          let diff = ((targetHeading - angle + 540) % 360) - 180;
          angle += diff * 0.22;
        } else if (rawT >= 0.85) {
          let diff = ((target.angle - angle + 540) % 360) - 180;
          angle += diff * 0.16;
        }

        x = nx;
        y = ny;
        render();

        if (rawT < 1) {
          flightRaf = requestAnimationFrame(step);
        } else {
          flightRaf = null;
          flying = false;
          angle = target.angle;
          if (target.el && isTargetVisible(target.el)) {
            perchedBtn = target.el;
            perchCorner = target.corner;
            const pt = getPerchPoint(perchedBtn, perchCorner);
            x = pt.x;
            y = pt.y;
            bf.classList.remove("is-flying");
            bf.classList.add("is-perched");
            render();
            scheduleNextFlight(6500 + Math.random() * 4500);
          } else {
            render();
            scheduleNextFlight(900 + Math.random() * 800);
          }
        }
      };

      flightRaf = requestAnimationFrame(step);
    };

    const fleeIfTooClose = () => {
      if (flying || !perchedBtn || isOverlayOpen()) return;
      const now = performance.now();
      if (now - lastFleeTime < 450) return;

      if (getDistanceToPointer(x, y) < FLEE_RADIUS) {
        lastFleeTime = now;
        flyTo(pickNextTarget(perchedBtn), 900 + Math.random() * 350);
      }
    };

    const handlePointerMove = (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      fleeIfTooClose();
    };

    const syncPerchPosition = () => {
      const hidden = isOverlayOpen();
      bf.classList.toggle("is-hidden-overlay", hidden);
      if (hidden || flying || !perchedBtn) return;

      if (!isTargetVisible(perchedBtn)) {
        // Button scrolled out of view — fly gently to a new visible button
        flyTo(pickNextTarget(perchedBtn));
        return;
      }

      const pt = getPerchPoint(perchedBtn, perchCorner);
      x = pt.x;
      y = pt.y;
      render();
      fleeIfTooClose();
    };

    let scrollTicking = false;
    const onScrollOrResize = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        scrollTicking = false;
        syncPerchPosition();
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    // Startle away if user focuses/taps the button the butterfly is sitting on
    document.addEventListener(
      "pointerdown",
      (e) => {
        if (!perchedBtn || flying) return;
        const ptDist = Math.hypot(e.clientX - x, e.clientY - y);
        if (e.target.closest?.("button, a") === perchedBtn || ptDist < 85) {
          flyTo(pickNextTarget(perchedBtn), 850);
        }
      },
      { passive: true }
    );

    // Watch modal/drawer state so butterfly gracefully fades while overlays are open
    const overlayObserver = new MutationObserver(() => {
      bf.classList.toggle("is-hidden-overlay", isOverlayOpen());
    });
    if (modal) overlayObserver.observe(modal, { attributes: true, attributeFilter: ["class"] });
    if (mobileDrawer) {
      overlayObserver.observe(mobileDrawer, { attributes: true, attributeFilter: ["class"] });
    }

    // Dramatic soft entrance shortly after page load
    setTimeout(() => {
      bf.classList.add("is-visible");
      flyTo(pickNextTarget(null), 1900);
    }, 900);
  };

  initRoamingButterfly();
});
