// ============================================================
// SMOOTH SCROLL (Lenis)
// ============================================================
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

let lenis = null;
if (!reduceMotion && window.Lenis) {
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    smoothTouch: false,
  });

  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

// ============================================================
// MOBILE MENU TOGGLE
// ============================================================
(() => {
  const burger = document.querySelector(".header__burger");
  const menu = document.getElementById("mobile-menu");
  if (!burger || !menu) return;

  const setOpen = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
    if (lenis) (open ? lenis.stop() : lenis.start());
  };

  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    setOpen(open);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      burger.focus();
    }
  });
})();

// ============================================================
// HERO PINNED SCROLL SEQUENCE
// ============================================================
(() => {
  if (reduceMotion) return;

  const pin = document.querySelector(".hero-pin");
  const hero = document.querySelector(".hero");
  const heroImg = document.querySelector(".hero__image img");
  const marquees = document.querySelector(".hero__marquees");
  const tagline = document.querySelector(".hero__tagline");
  const credit = document.querySelector(".hero__credit");
  if (!pin || !hero || !heroImg || !marquees || !tagline || !credit) return;

  const headerH = () =>
    parseInt(
      getComputedStyle(document.documentElement).getPropertyValue("--header-h")
    ) || 72;

  const update = () => {
    const pinRect = pin.getBoundingClientRect();
    const heroHeight = window.innerHeight - headerH();
    const total = pinRect.height - heroHeight;
    const scrolled = headerH() - pinRect.top;
    const p = clamp(scrolled / total, 0, 1);

    // Image: scale 1 → 1.35 + rise to optically center between header and tagline
    heroImg.style.setProperty("--img-scale", String(1 + p * 0.35));
    heroImg.style.setProperty("--img-y", `${-p * 60}px`);

    // Marquees: fade fast (gone by ~0.55), gentle scale-down
    marquees.style.setProperty(
      "--marquee-opacity",
      String(clamp(1 - p * 1.8, 0, 1))
    );
    marquees.style.setProperty("--marquee-scale", String(1 - p * 0.12));

    // Tagline + credit: fade in over [0.45 → 1], rise 24px → 0
    const tp = clamp((p - 0.45) / 0.55, 0, 1);
    tagline.style.setProperty("--tagline-opacity", String(tp));
    tagline.style.setProperty("--tagline-y", `${(1 - tp) * 24}px`);
    credit.style.setProperty("--credit-opacity", String(tp));
    credit.style.setProperty("--credit-y", `${(1 - tp) * 24}px`);
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();

// Gallery is now a CSS auto-marquee — no JS driver needed.
