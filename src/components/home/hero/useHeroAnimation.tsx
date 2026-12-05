"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// GSAP ko batao ki hum ye plugins use karenge
gsap.registerPlugin(useGSAP, ScrollTrigger);

// q = ek chhota helper jo sirf hero section ke andar elements dhundhta hai
type Q = (selector: string) => HTMLElement[];

/* ============================================================
   1. INTRO — page khulte hi ek baar chalne wali animation
   ============================================================ */
function playIntro(q: Q) {
  // Timeline = animations ki line. Ek ke baad ek chalti hain.
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

  // Step 1: Video chhoti rounded window se bada hoke full screen hota hai
  tl.fromTo(
    q(".hero-video"),
    // shuru mein: chhupa hua, zoomed, chaaro taraf se kata hua
    { autoAlpha: 0, scale: 1.4, clipPath: "inset(20% 20% 20% 20% round 40px)" },
    // end mein: dikhta hua, normal size, poora khula
    {
      autoAlpha: 1,
      scale: 1.08,
      clipPath: "inset(0% 0% 0% 0% round 0px)",
      duration: 2.4,
      ease: "expo.inOut",
    }
  );

  // Step 2: Heading ke words neeche se flip hoke upar aate hain
  tl.fromTo(
    q(".hero-word"),
    { autoAlpha: 0, yPercent: 115, rotateX: -85, transformOrigin: "50% 100%" },
    { autoAlpha: 1, yPercent: 0, rotateX: 0, duration: 1.3, stagger: 0.08 },
    "-=1.2" // video khatam hone se 1.2s pehle shuru
  );

  // Step 3: Subheading blur se saaf hoti hai
  tl.fromTo(
    q(".hero-sub"),
    { autoAlpha: 0, y: 24, filter: "blur(12px)" },
    { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.1, clearProps: "filter" },
    "-=0.8"
  );

  // Step 4: Buttons bounce karke aate hain
  tl.fromTo(
    q(".hero-btn"),
    { autoAlpha: 0, y: 30, scale: 0.85 },
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.9,
      stagger: 0.12, // ek ke baad ek
      ease: "back.out(1.8)", // bounce wala ease
      clearProps: "transform",
    },
    "-=0.6"
  );

  // Intro kitne second ka hai, ye wapas bhejo
  return tl.duration();
}

/* ============================================================
   2. LOOPS — intro ke baad hamesha chalne wali animations
   ============================================================ */
function startLoops(q: Q, introEnd: number) {
  // Primary button par roshni ki patti guzarti hai, har 3s baad
  gsap.fromTo(
    q(".hero-shine"),
    { xPercent: -150 },
    {
      xPercent: 250,
      duration: 1.2,
      ease: "power2.inOut",
      repeat: -1, // -1 = hamesha
      repeatDelay: 3,
      delay: introEnd - 0.3,
    }
  );

  // Primary button ki glow badhti-ghatati hai
  gsap.to(q(".hero-glow"), {
    boxShadow: "0 0 44px rgba(124,58,237,0.75)",
    duration: 1.6,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true, // aage-peeche
    delay: introEnd,
  });

  // Heading ka gradient rang chalta rehta hai
  gsap.to(q(".hero-gradient"), {
    backgroundPosition: "200% center",
    duration: 4,
    ease: "none",
    repeat: -1,
  });
}

/* ============================================================
   3. SCROLL — scroll karne par content upar jaata hai
   ============================================================ */
function scrollParallax(q: Q, section: HTMLElement | null) {
  const scrollSettings = {
    trigger: section,
    start: "top top", // section ka top screen ke top par ho tab shuru
    end: "bottom top", // section ka bottom screen ke top par ho tab khatam
    scrub: true, // scroll ke saath-saath chale
  };

  // Text upar jaata hai aur gayab hota hai
  gsap.to(q(".hero-content"), {
    yPercent: -30,
    autoAlpha: 0,
    ease: "none",
    scrollTrigger: scrollSettings,
  });

  // Video thoda neeche khiskta hai (depth feel)
  gsap.to(q(".hero-video"), {
    yPercent: 15,
    ease: "none",
    scrollTrigger: { ...scrollSettings },
  });
}

/* ============================================================
   4. MOUSE — mouse hilane par content aur video hilte hain
   ============================================================ */
function mouseParallax(q: Q) {
  // quickTo = baar-baar value set karne ka fast tareeka
  const contentX = gsap.quickTo(q(".hero-content"), "x", { duration: 0.9, ease: "power3" });
  const contentY = gsap.quickTo(q(".hero-content"), "y", { duration: 0.9, ease: "power3" });
  const videoX = gsap.quickTo(q(".hero-video"), "x", { duration: 1.4, ease: "power3" });
  const videoY = gsap.quickTo(q(".hero-video"), "y", { duration: 1.4, ease: "power3" });

  const onMove = (e: MouseEvent) => {
    // Mouse position ko -0.5 se +0.5 ke beech mein badlo (beech = 0)
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;

    // Content mouse ki taraf, video ulti taraf
    contentX(nx * 18);
    contentY(ny * 12);
    videoX(nx * -30);
    videoY(ny * -20);
  };

  window.addEventListener("mousemove", onMove);

  // Cleanup: component hatne par listener hatao
  return () => window.removeEventListener("mousemove", onMove);
}

/* ============================================================
   5. MAGNETIC BUTTONS — button cursor ki taraf khinchta hai
   ============================================================ */
function magneticButtons(q: Q) {
  const cleanups: (() => void)[] = [];

  q(".hero-magnetic").forEach((button) => {
    const moveX = gsap.quickTo(button, "x", { duration: 0.5, ease: "power3" });
    const moveY = gsap.quickTo(button, "y", { duration: 0.5, ease: "power3" });

    // Cursor button ke beech se kitna door hai, utna khisko
    const onMove = (e: MouseEvent) => {
      const box = button.getBoundingClientRect();
      const distX = e.clientX - box.left - box.width / 2;
      const distY = e.clientY - box.top - box.height / 2;
      moveX(distX * 0.3);
      moveY(distY * 0.4);
    };

    // Mouse andar aaye to thoda bada
    const onEnter = () => {
      gsap.to(button, { scale: 1.06, duration: 0.4, ease: "power3.out" });
    };

    // Mouse bahar jaaye to wapas jagah par, bounce ke saath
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
   MAIN HOOK — sab kuch yahan se chalta hai
   ============================================================ */
export default function useHeroAnimation() {
  // Ye ref hero <section> par lagana hai
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(container) as Q;

      // matchMedia = screen/setting ke hisaab se alag animation
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)", // user ko animation chahiye
          desktop: "(hover: hover) and (min-width: 768px)", // mouse wala bada screen
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as {
            motion: boolean;
            desktop: boolean;
          };

          // User ne "reduce motion" on kiya hai → bina animation sab dikha do
          if (!motion) {
            gsap.set(q(".hero-video, .hero-word, .hero-sub, .hero-btn"), {
              autoAlpha: 1,
            });
            return;
          }

          // Har device par chalne wali cheezein
          const introEnd = playIntro(q);
          startLoops(q, introEnd);
          scrollParallax(q, container.current);

          // Mobile par mouse nahi hota, to yahin ruk jao
          if (!desktop) return;

          // Sirf desktop par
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