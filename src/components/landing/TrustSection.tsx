"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

function useCountUp(target: number, duration: number = 650, isActive: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration, isActive]);

  return count;
}

const stats = [
  {
    value: 256,
    displayValue: "SHA-256",
    suffix: "",
    label: "Cryptographic Sealing",
    sub: "Content-addressed IPFS CID + hash",
    color: "#059669",
    noCount: true,
    tag: "HASHING",
  },
  {
    value: 60,
    displayValue: "<60",
    suffix: "s",
    label: "On-Chain Anchoring",
    sub: "Polygon Amoy · ~2s block finality",
    color: "#3b82f6",
    prefix: "<",
    noCount: true,
    tag: "POLYGON AMOY",
  },
  {
    value: 100,
    displayValue: "100",
    suffix: "%",
    label: "Signed Custody Trail",
    sub: "Every handoff logged on-chain",
    color: "#10b981",
    tag: "CUSTODY",
  },
  {
    value: 12,
    displayValue: "12",
    suffix: "+",
    label: "AI Tamper Signals",
    sub: "ExifTool · Gemini Vision · Heuristics",
    color: "#8b5cf6",
    tag: "AI PIPELINE",
  },
  {
    value: 24,
    displayValue: "24/7",
    suffix: "",
    label: "Open QR Verification",
    sub: "Public /verify lookup, no login",
    color: "#d97706",
    noCount: true,
    tag: "PUBLIC VERIFY",
  },
  {
    value: 0,
    displayValue: "Zero",
    suffix: "",
    label: "Record Deletions",
    sub: "Write-once enforcement at API layer",
    color: "#059669",
    noCount: true,
    tag: "IMMUTABLE API",
  },
];

export default function TrustSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(180deg, #f7fbf9 0%, #f3f8f6 100%)",
        borderTop: "1px solid rgba(15, 23, 42, 0.06)",
        borderBottom: "1px solid rgba(15, 23, 42, 0.06)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "72px 24px",
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="lp-section-label text-center mb-3"
        >
          Architecture Guarantees
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading font-bold text-center mb-12"
          style={{
            color: "var(--lp-gray-1)",
            fontSize: "clamp(1.75rem, 3.2vw, 2.4rem)",
            letterSpacing: "-0.025em",
            lineHeight: 1.15,
          }}
        >
          Verifiable by{" "}
          <span
            style={{
              backgroundImage: "linear-gradient(135deg, #059669 0%, #047857 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            design.
          </span>
        </motion.h2>

        <div className="stats-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({
  stat,
  index,
  isInView,
}: {
  stat: (typeof stats)[0];
  index: number;
  isInView: boolean;
}) {
  const count = useCountUp(
    Math.round(stat.value),
    600,
    isInView && !stat.noCount
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.16), ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
      style={{
        padding: "22px 24px",
        borderRadius: 16,
        border: "1px solid rgba(15, 23, 42, 0.08)",
        background: "#ffffff",
        boxShadow: "0 1px 2px rgba(15, 23, 42, 0.03)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 12,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            fontSize: 10,
            fontWeight: 600,
            fontFamily: "var(--font-geist-mono, monospace)",
            color: stat.color,
            letterSpacing: "0.10em",
            textTransform: "uppercase",
          }}
        >
          {stat.tag}
        </span>
      </div>

      <div>
        <div
          className="font-heading stat-number"
          style={{
            fontSize: "clamp(1.85rem, 3vw, 2.35rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.035em",
            color: "var(--lp-gray-1)",
            marginBottom: 4,
          }}
        >
          {stat.noCount
            ? stat.displayValue
            : stat.prefix
              ? `${stat.prefix}${count}`
              : `${count}`}
          {stat.suffix && (
            <span
              style={{
                fontSize: "0.6em",
                fontWeight: 700,
                marginLeft: 2,
                color: stat.color,
              }}
            >
              {stat.suffix}
            </span>
          )}
        </div>

        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: "var(--lp-gray-1)",
            marginBottom: 2,
            letterSpacing: "-0.01em",
          }}
        >
          {stat.label}
        </div>

        <div
          style={{
            fontSize: 12.5,
            color: "var(--lp-gray-3)",
            lineHeight: 1.45,
          }}
        >
          {stat.sub}
        </div>
      </div>
    </motion.div>
  );
}
