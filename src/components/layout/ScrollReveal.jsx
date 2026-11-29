"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const revealSelector = [
  "main h1", "main h2", "main h3", "main p", "main .button",
  "main .service-row", "main .industry-card", "main .team-role-card",
  "main .portal-mockup", "main .client-note", "main .plan-card",
  "main .faq-item", "main .guide-card", "main article.legal-page",
  "main .callback-form",
].join(", ");

/** Reveals each page section as it enters the viewport, with a small fade and rise. */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const heroSection = document.querySelector(".hero");
    const nextSection = document.querySelector(".team-section");
    const industriesSection = document.querySelector(".industries-section");
    if (!heroSection && (!nextSection || !industriesSection)) return undefined;
    const root = document.documentElement;

    let frame = 0;
    const updateTheme = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      let transitionProgress = 0;

      if (nextSection && industriesSection) {
        const sectionTop = nextSection.getBoundingClientRect().top;
        const transitionStart = viewportHeight * 1.55;
        const transitionEnd = viewportHeight * 1.02;
        transitionProgress = Math.min(1, Math.max(0, (transitionStart - sectionTop) / (transitionStart - transitionEnd)));
        root.style.setProperty("--scroll-theme-progress", `${(transitionProgress * 100).toFixed(2)}%`);
      }

      const heroBottom = heroSection?.getBoundingClientRect().bottom ?? 0;
      const heroProgress = Math.min(1, Math.max(0, heroBottom / (viewportHeight * 0.45)));
      const navbarProgress = Math.max(transitionProgress, heroProgress);
      root.style.setProperty("--navbar-theme-progress", `${(navbarProgress * 100).toFixed(2)}%`);
    };
    const scheduleThemeUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateTheme);
    };

    updateTheme();
    window.addEventListener("scroll", scheduleThemeUpdate, { passive: true });
    window.addEventListener("resize", scheduleThemeUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleThemeUpdate);
      window.removeEventListener("resize", scheduleThemeUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      root.style.removeProperty("--scroll-theme-progress");
      root.style.removeProperty("--navbar-theme-progress");
    };
  }, [pathname]);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll(revealSelector));
    if (!targets.length || !window.IntersectionObserver) return undefined;

    const root = document.documentElement;
    root.classList.add("scroll-motion-ready");
    targets.forEach((target) => {
      if (target.getBoundingClientRect().top <= window.innerHeight * 0.65) {
        target.dataset.scrollReveal = "visible";
      } else {
        target.dataset.scrollReveal = "pending";
      }
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.dataset.scrollReveal = entry.isIntersecting ? "visible" : "hidden";
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });

    const frame = window.requestAnimationFrame(() => {
      targets.forEach((target) => {
        if (!target.isConnected) return;
        if (target.dataset.scrollReveal === "pending") target.dataset.scrollReveal = "hidden";
        observer.observe(target);
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      targets.forEach((target) => delete target.dataset.scrollReveal);
      root.classList.remove("scroll-motion-ready");
    };
  }, [pathname]);

  return null;
}
