"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function useHeroAnimation() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(container);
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

          // Reduced motion: 
          if (!motion) {
            gsap.set(q(".hero-video, .hero-word, .hero-sub, .hero-btn"), {
              autoAlpha: 1,
            });
            return;
          }

          // ---------- INTRO TIMELINE ----------
          const tl = gsap.timeline({ defaults: { ease: "expo.out", delay: 2.0,  } });

          // 1. Video: rounded window se full-screen reveal
          tl.fromTo(
            q(".hero-video"),
            {
              autoAlpha: 0,
              scale: 1.4,
              clipPath: "inset(20% 20% 20% 20% round 40px)",
            },
            {
              autoAlpha: 1,
              scale: 1.08, 
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              duration: 2.4,
              ease: "expo.inOut",
            }
          );

          // 2. Heading: 3D flip-up,
          tl.fromTo(
            q(".hero-word"),
            {
              autoAlpha: 0,
              yPercent: 115,
              rotateX: -85,
              transformOrigin: "50% 100%",
            },
            {
              autoAlpha: 1,
              yPercent: 0,
              rotateX: 0,
              duration: 1.3,
              stagger: 0.08,
            },
            "-=1.2"
          );

          // 3. Sub-heading: blur se focus
          tl.fromTo(
            q(".hero-sub"),
            { autoAlpha: 0, y: 24, filter: "blur(12px)" },
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 1.1,
              clearProps: "filter",
            },
            "-=0.8"
          );

          // 4. Buttons: bounce entry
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

          const introEnd = tl.duration();

          // ---------- LOOPS (intro ke baad) ----------
          // Shine sweep on primary button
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

          // Glow pulse
          gsap.to(q(".hero-glow"), {
            boxShadow: "0 0 44px rgba(124,58,237,0.75)",
            duration: 1.6,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: introEnd,
          });

          // Heading gradient
          gsap.to(q(".hero-gradient"), {
            backgroundPosition: "200% center",
            duration: 4,
            ease: "none",
            repeat: -1,
          });

          // ---------- SCROLL PARALLAX ----------
          const st = {
            trigger: container.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          };
          gsap.to(q(".hero-content"), {
            yPercent: -30,
            autoAlpha: 0,
            ease: "none",
            scrollTrigger: st,
          });
          gsap.to(q(".hero-video"), {
            yPercent: 15,
            ease: "none",
            scrollTrigger: { ...st },
          });

          if (!desktop) return;

          // ---------- MOUSE PARALLAX ----------
          const cX = gsap.quickTo(q(".hero-content"), "x", { duration: 0.9, ease: "power3" });
          const cY = gsap.quickTo(q(".hero-content"), "y", { duration: 0.9, ease: "power3" });
          const vX = gsap.quickTo(q(".hero-video"), "x", { duration: 1.4, ease: "power3" });
          const vY = gsap.quickTo(q(".hero-video"), "y", { duration: 1.4, ease: "power3" });

          const onMove = (e: MouseEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            cX(nx * 18);
            cY(ny * 12);
            vX(nx * -30);
            vY(ny * -20);
          };
          window.addEventListener("mousemove", onMove);

          // ---------- MAGNETIC BUTTONS ----------
          const cleanups: (() => void)[] = [];

          q(".hero-magnetic").forEach((el: HTMLElement) => {
            const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
            const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });

            const move = (e: MouseEvent) => {
              const r = el.getBoundingClientRect();
              xTo((e.clientX - r.left - r.width / 2) * 0.3);
              yTo((e.clientY - r.top - r.height / 2) * 0.4);
            };
            const enter = () =>
              gsap.to(el, { scale: 1.06, duration: 0.4, ease: "power3.out" });
            const leave = () => {
              xTo(0);
              yTo(0);
              gsap.to(el, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.4)" });
            };

            el.addEventListener("mousemove", move);
            el.addEventListener("mouseenter", enter);
            el.addEventListener("mouseleave", leave);
            cleanups.push(() => {
              el.removeEventListener("mousemove", move);
              el.removeEventListener("mouseenter", enter);
              el.removeEventListener("mouseleave", leave);
            });
          });

          return () => {
            window.removeEventListener("mousemove", onMove);
            cleanups.forEach((fn) => fn());
          };
        }
      );
    },
    { scope: container }
  );

  return container;
}