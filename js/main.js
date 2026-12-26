(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktop = window.matchMedia("(min-width: 1024px)").matches;

  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#menu-mobile");
  if (toggle && menu) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      menu.hidden = !open;
    };
    toggle.addEventListener("click", () => setOpen(menu.hidden));
    menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setOpen(false);
    });
  }

  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = [...document.querySelectorAll('[role="tabpanel"]')];
  const activate = (tab) => {
    tabs.forEach((item) => {
      const on = item === tab;
      item.classList.toggle("is-active", on);
      item.setAttribute("aria-selected", String(on));
      item.tabIndex = on ? 0 : -1;
    });
    panels.forEach((panel) => {
      const on = panel.id === tab.getAttribute("aria-controls");
      panel.classList.toggle("is-active", on);
      panel.hidden = !on;
    });
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      tabs[next].focus();
      activate(tabs[next]);
    });
  });

  document.querySelectorAll(".video-facade").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.getAttribute("data-video");
      const frame = document.createElement("div");
      frame.className = "video-frame";
      const iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      iframe.title = "Overview do painel administrativo do Delivery Digital";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      frame.appendChild(iframe);
      button.replaceWith(frame);
    });
  });


  const floatBtn = document.querySelector(".wa-float");
  const hero = document.querySelector(".hero");
  if (floatBtn && hero) {
    const syncFloat = () => {
      const past = window.scrollY > hero.offsetHeight * 0.55;
      floatBtn.classList.toggle("is-hidden", !past);
    };
    syncFloat();
    window.addEventListener("scroll", syncFloat, { passive: true });
  }

  const startMotion = () => {
    if (reduce || !window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);

    if (desktop && window.Lenis) {
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
      document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
          const id = link.getAttribute("href");
          if (!id || id === "#") return;
          const target = document.querySelector(id);
          if (!target) return;
          event.preventDefault();
          lenis.scrollTo(target, { offset: -84 });
        });
      });
    }

    const heroBits = document.querySelectorAll(".hero-copy > *");
    gsap.from(heroBits, {
      y: 28,
      opacity: 0,
      duration: 0.9,
      stagger: 0.08,
      ease: "power3.out",
    });
    gsap.from(".hero-visual", {
      y: 36,
      opacity: 0,
      duration: 1.05,
      delay: 0.15,
      ease: "power3.out",
    });

    gsap.utils.toArray(".section h2, .final-cta h2").forEach((title) => {
      gsap.from(title, {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: title, start: "top 86%" },
      });
    });

    gsap.utils.toArray(".panel, .flow li, .seg-grid article, .plan-card, .video-card, .demo-store, details").forEach((el) => {
      gsap.from(el, {
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
      });
    });

    if (desktop) {
      gsap.to(".phone", {
        y: -18,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 },
      });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startMotion);
  } else {
    startMotion();
  }
})();
