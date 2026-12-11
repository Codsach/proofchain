"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

const revealVariant: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay: Math.min(i * 0.05, 0.15), ease: [0.16, 1, 0.3, 1] },
  }),
};

function useMagnetic(strength = 0.25) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    };
    const onLeave = () => {
      el.style.transform = "";
      el.style.transition = "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)";
    };
    const onEnter = () => {
      el.style.transition = "transform 0.12s ease-out";
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("mouseenter", onEnter);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("mouseenter", onEnter);
    };
  }, [strength]);

  return ref;
}

export default function CTASection() {
  const magneticRef = useMagnetic(0.25);

  return (
    <section
      className="relative py-20 px-4 sm:px-6 font-sans flex justify-center lp-section-cta-dark"
      style={{ borderTop: "1px solid rgba(5, 150, 105, 0.20)" }}
    >
      <div
        className="w-full max-w-[960px] mx-auto relative z-10 px-6 py-12 sm:px-12 sm:py-14 rounded-2xl text-center"
        style={{
          background: "rgba(255, 255, 255, 0.03)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: "0 12px 36px rgba(0, 0, 0, 0.24)",
        }}
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.p variants={revealVariant} custom={0} className="lp-section-label mb-4">
            Get Started
          </motion.p>

          <motion.h2
            variants={revealVariant}
            custom={1}
            className="font-heading font-bold mb-4 leading-tight"
            style={{
              color: "#ffffff",
              fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Evidence that{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(135deg, #059669 0%, #10b981 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              cannot
            </span>{" "}
            be altered silently.
          </motion.h2>

          <motion.p
            variants={revealVariant}
            custom={2}
            className="font-sans leading-relaxed mb-8 mx-auto"
            style={{
              color: "rgba(255, 255, 255, 0.70)",
              fontSize: "clamp(0.95rem, 1.2vw, 1.02rem)",
              lineHeight: 1.65,
              maxWidth: 580,
            }}
          >
            Built for incident response and forensic teams that require
            verifiable custody records from intake to verdict.
          </motion.p>

          <motion.div
            variants={revealVariant}
            custom={3}
            className="flex flex-col sm:flex-row gap-3.5 justify-center items-center"
          >
            <Link
              ref={magneticRef}
              href="/login"
              id="cta-access"
              className="lp-btn-primary font-sans flex items-center justify-center gap-2.5 no-underline w-full sm:w-auto"
              style={{ padding: "12px 28px", fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em" }}
            >
              Request Access <ArrowRight size={16} />
            </Link>
            <Link
              href="/verify"
              id="cta-verify"
              className="lp-btn-ghost-dark font-sans flex items-center justify-center no-underline w-full sm:w-auto"
              style={{ padding: "12px 26px", fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em" }}
            >
              Verify a Case
            </Link>
          </motion.div>

          <motion.p
            variants={revealVariant}
            custom={3}
            className="mt-7 text-[11px] tracking-wider font-mono uppercase"
            style={{ color: "rgba(255, 255, 255, 0.45)" }}
          >
            Forensic labs · Cyber incident response teams
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
