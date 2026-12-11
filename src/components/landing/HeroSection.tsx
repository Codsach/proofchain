"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import HeroInteractiveWidget from "./HeroInteractiveWidget";
import HeroAuroraBackground from "./HeroAuroraBackground";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

const headlineContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const headlineLineVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// GPU-composited mouse parallax with zero React re-renders
function useMouseParallax(strength = 0.08) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const fn = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      rawX.set((e.clientX - cx) * strength);
      rawY.set((e.clientY - cy) * strength);
    };
    window.addEventListener("mousemove", fn, { passive: true });
    return () => window.removeEventListener("mousemove", fn);
  }, [strength, rawX, rawY]);

  return { x, y };
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const parallax = useMouseParallax(0.035);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const midY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const midOp = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const fgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fgOp = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const fgSc = useTransform(scrollYProgress, [0, 0.6], [1, 0.98]);

  return (
    <div
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden w-full"
      style={{ backgroundColor: "var(--hero-dark-bg)" }}
    >
      {/* ─── Keyframes ─── */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes metallicSweep {
          0% {
            background-position: 100% 0;
          }
          30% {
            background-position: 0% 0;
          }
          100% {
            background-position: 0% 0;
          }
        }
        @keyframes livingMotion {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -1px, 0);
          }
        }
        .line-base {
          display: block;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.35));
          will-change: transform, background-position;
          background-repeat: no-repeat;
        }
        .line-immutable {
          background-image: linear-gradient(110deg, #e2e8f0 30%, #cbd5e1 42%, #ffffff 50%, #cbd5e1 58%, #e2e8f0 70%);
          background-size: 300% 100%;
          animation: 
            metallicSweep 6.6s ease-in-out infinite,
            livingMotion 12s ease-in-out infinite;
          animation-delay: 0s, 0s;
        }
        .line-evidence {
          background-image: linear-gradient(110deg, #e2e8f0 30%, #cbd5e1 42%, #ffffff 50%, #cbd5e1 58%, #e2e8f0 70%);
          background-size: 300% 100%;
          animation: 
            metallicSweep 7.2s ease-in-out infinite,
            livingMotion 12s ease-in-out infinite;
          animation-delay: 0s, 0s;
        }
        .line-onchain {
          background-image: linear-gradient(110deg, #059669 30%, #059669 42%, #34d399 50%, #059669 58%, #059669 70%);
          background-size: 300% 100%;
          animation: 
            metallicSweep 7.8s ease-in-out infinite,
            livingMotion 12s ease-in-out infinite;
          animation-delay: 0s, 0s;
        }
        @media (prefers-reduced-motion: reduce) {
          .line-immutable, .line-evidence, .line-onchain {
            animation: none !important;
            background-position: 0% 0 !important;
            transform: none !important;
            filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.35)) !important;
          }
        }
      `}} />

      {/* ─── Layer 2: Chromatic aurora + edge fades ─── */}
      <motion.div
        style={{
          position: "absolute", inset: 0,
          y: midY, opacity: midOp, zIndex: 2,
          pointerEvents: "none", willChange: "transform, opacity",
        }}
      >
        {/* Aurora canvas — sits below the edge fades in DOM order */}
        <HeroAuroraBackground />

        {/* Left + right edge fades — keep text columns crisp */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to right, var(--hero-dark-bg) 0%, transparent 18%, transparent 82%, var(--hero-dark-bg) 100%)",
          pointerEvents: "none",
        }} />

        {/* Bottom edge fade — only 20% to avoid washing out lower aurora blobs */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, var(--hero-dark-bg) 0%, transparent 20%)",
          pointerEvents: "none",
        }} />
      </motion.div>

      {/* ─── Layer 3: Foreground ─── */}
      <motion.div
        style={{
          y: fgY, opacity: fgOp, scale: fgSc,
          zIndex: 10, willChange: "transform, opacity",
          transformOrigin: "center top",
        }}
        className="relative w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pt-28 pb-16 lg:py-24">

          {/* ── Left: Text ── */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">

            {/* Headline */}
            <motion.h1
              variants={headlineContainerVariants} initial="hidden" animate="visible"
              className="font-heading mb-4"
              style={{
                lineHeight: 1.08,
                fontSize: "clamp(3.0rem, 7vw, 5.4rem)",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <motion.span
                variants={headlineLineVariants}
                className="line-base line-immutable"
                style={{ fontWeight: 900, letterSpacing: "-0.035em", fontSize: "1.02em" }}
              >
                Immutable
              </motion.span>
              <motion.span
                variants={headlineLineVariants}
                className="line-base line-evidence"
                style={{ fontWeight: 900, letterSpacing: "-0.03em", fontSize: "1.0em" }}
              >
                Evidence.
              </motion.span>
              <motion.span
                variants={headlineLineVariants}
                className="line-base line-onchain"
                style={{ fontWeight: 800, letterSpacing: "-0.025em", fontSize: "0.95em" }}
              >
                On Chain.
              </motion.span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: 48, height: 2, borderRadius: 99, marginBottom: 16,
                background: "linear-gradient(90deg, #059669, #047857)",
                transformOrigin: "left",
              }}
            />

            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={1}
              style={{
                fontSize: "clamp(0.95rem, 1.35vw, 1.05rem)",
                color: "rgba(255, 255, 255, 0.72)",
                lineHeight: 1.7,
                maxWidth: 480,
                marginBottom: 24,
                fontFamily: "var(--font-geist), sans-serif",
              }}
            >
              Cryptographically seal digital evidence, run automated AI tamper
              analysis, and anchor every custody handoff to Polygon — so any
              alteration is immediately detectable.
            </motion.p>

            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={2}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-0"
            >
              <Link
                href="/login"
                id="hero-cta-primary"
                className="lp-btn-primary font-sans flex items-center justify-center gap-2.5 no-underline"
                style={{ height: 52, paddingLeft: 32, paddingRight: 32, fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em" }}
              >
                Access Platform <ArrowRight size={16} />
              </Link>
              <a
                href="#features"
                id="hero-cta-secondary"
                className="lp-btn-ghost-dark font-sans flex items-center justify-center gap-2 no-underline"
                style={{ height: 52, paddingLeft: 28, paddingRight: 28, fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em" }}
              >
                View Features
              </a>
            </motion.div>

          </div>

          {/* ── Right: Widget ── */}
          <motion.div
            className="lg:col-span-6 w-full flex justify-center lg:justify-end items-center relative"
            variants={fadeUp} initial="hidden" animate="visible" custom={1.5}
            style={{
              x: parallax.x,
              y: parallax.y,
            }}
          >
            {/* Soft ambient glow behind widget */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: -32,
                borderRadius: 40,
                background: "radial-gradient(ellipse at 50% 50%, rgba(5,150,105,0.07) 0%, transparent 70%)",
                filter: "blur(32px)",
                pointerEvents: "none",
                zIndex: 0,
              }}
            />
            <HeroInteractiveWidget />
          </motion.div>

        </div>
      </motion.div>

      {/* ─── Scroll cue ─── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        className="hidden lg:flex"
        style={{
          position: "absolute", bottom: 28, left: "50%",
          transform: "translateX(-50%)",
          flexDirection: "column", alignItems: "center", gap: 6,
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase",
            color: "rgba(255, 255, 255, 0.45)",
            fontFamily: "var(--font-geist-mono, monospace)",
          }}
        >
          Scroll
        </span>
        <div
          className="lp-scroll-dot"
          style={{
            width: 1, height: 32,
            background: "linear-gradient(to bottom, rgba(5,150,105,0.40), transparent)",
          }}
        />
      </motion.div>
    </div>
  );
}
