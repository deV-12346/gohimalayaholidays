"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Q = (selector: string) => HTMLElement[];

/* ============================================================
   1. INTRO 
   ============================================================ */
function playIntro(q: Q) {
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

  tl.fromTo(
    q(".hero-video"),
    { autoAlpha: 0, scale: 1.4, clipPath: "inset(20% 20% 20% 20% round 40px)" },
    {
      autoAlpha: 1,
      scale: 1.08,
      clipPath: "inset(0% 0% 0% 0% round 0px)",
      duration: 2.4,
      ease: "expo.inOut",
    }
  );

 
  tl.fromTo(
    q(".hero-word"),
    { autoAlpha: 0, yPercent: 115, rotateX: -85, transformOrigin: "50% 100%" },
    { autoAlpha: 1, yPercent: 0, rotateX: 0, duration: 1.3, stagger: 0.08 },
    "-=1.2" // video khatam hone se 1.2s pehle shuru
  );

  tl.fromTo(
    q(".hero-sub"),
    { autoAlpha: 0, y: 24, filter: "blur(12px)" },
    { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.1, clearProps: "filter" },
    "-=0.8"
  );

  tl.fromTo(
    q(".hero-btn"),
    { autoAlpha: 0, y: 30, scale: 0.85 },
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.9,
      stagger: 0.12, 
      ease: "back.out(1.8)", 
      clearProps: "transform",
    },
    "-=0.6"
  );

  return tl.duration();
}

/* ============================================================
   2. LOOPS 
   ============================================================ */
function startLoops(q: Q, introEnd: number) {
 
  gsap.fromTo(
    q(".hero-shine"),
    { xPercent: -150 },
    {
      xPercent: 250,
      duration: 1.2,
      ease: "power2.inOut",
      repeat: -1, 
      repeatDelay: 3,
      delay: introEnd - 0.3,
    }
  );


  gsap.to(q(".hero-glow"), {
    boxShadow: "0 0 44px rgba(124,58,237,0.75)",
    duration: 1.6,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    delay: introEnd,
  });

  
  gsap.to(q(".hero-gradient"), {
    backgroundPosition: "200% center",
    duration: 4,
    ease: "none",
    repeat: -1,
  });
}

/* ============================================================
   3. SCROLL
   ============================================================ */
function scrollParallax(q: Q, section: HTMLElement | null) {
  const scrollSettings = {
    trigger: section,
    start: "top top",
    end: "bottom top", 
    scrub: true,
  };

 
  gsap.to(q(".hero-content"), {
    yPercent: -30,
    autoAlpha: 0,
    ease: "none",
    scrollTrigger: scrollSettings,
  });

  gsap.to(q(".hero-video"), {
    yPercent: 15,
    ease: "none",
    scrollTrigger: { ...scrollSettings },
  });
}

/* ============================================================
   4. MOUSE
   ============================================================ */
function mouseParallax(q: Q) {
  const contentX = gsap.quickTo(q(".hero-content"), "x", { duration: 0.9, ease: "power3" });
  const contentY = gsap.quickTo(q(".hero-content"), "y", { duration: 0.9, ease: "power3" });
  const videoX = gsap.quickTo(q(".hero-video"), "x", { duration: 1.4, ease: "power3" });
  const videoY = gsap.quickTo(q(".hero-video"), "y", { duration: 1.4, ease: "power3" });

  const onMove = (e: MouseEvent) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;

    contentX(nx * 18);
    contentY(ny * 12);
    videoX(nx * -30);
    videoY(ny * -20);
  };

  window.addEventListener("mousemove", onMove);

  // Cleanup
  return () => window.removeEventListener("mousemove", onMove);
}

/* ============================================================
   5. MAGNETIC BUTTONS 
   ============================================================ */
function magneticButtons(q: Q) {
  const cleanups: (() => void)[] = [];

  q(".hero-magnetic").forEach((button) => {
    const moveX = gsap.quickTo(button, "x", { duration: 0.5, ease: "power3" });
    const moveY = gsap.quickTo(button, "y", { duration: 0.5, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      const box = button.getBoundingClientRect();
      const distX = e.clientX - box.left - box.width / 2;
      const distY = e.clientY - box.top - box.height / 2;
      moveX(distX * 0.3);
      moveY(distY * 0.4);
    };

    const onEnter = () => {
      gsap.to(button, { scale: 1.06, duration: 0.4, ease: "power3.out" });
    };

    const onLeave = () => {
      moveX(0);
      moveY(0);
      gsap.to(button, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.4)" });
    };

    button.addEventListener("mousemove", onMove);
    button.addEventListener("mouseenter", onEnter);
    button.addEventListener("mouseleave", onLeave);

    cleanups.push(() => {
      button.removeEventListener("mousemove", onMove);
      button.removeEventListener("mouseenter", onEnter);
      button.removeEventListener("mouseleave", onLeave);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

/* ============================================================
   MAIN HOOK 
   ============================================================ */
export default function useHeroAnimation() {
  
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(container) as Q;

      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)", 
          desktop: "(hover: hover) and (min-width: 768px)",
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as {
            motion: boolean;
            desktop: boolean;
          };

          if (!motion) {
            gsap.set(q(".hero-video, .hero-word, .hero-sub, .hero-btn"), {
              autoAlpha: 1,
            });
            return;
          }

          const introEnd = playIntro(q);
          startLoops(q, introEnd);
          scrollParallax(q, container.current);

          if (!desktop) return;

          const removeMouse = mouseParallax(q);
          const removeMagnetic = magneticButtons(q);

          // Cleanup
          return () => {
            removeMouse();
            removeMagnetic();
          };
        }
      );
    },
    { scope: container }
  );

  return container;
}