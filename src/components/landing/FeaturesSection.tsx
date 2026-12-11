"use client";

import { motion, type Variants } from "framer-motion";
import { Database, Bot, History, Gavel, QrCode, Smartphone } from "lucide-react";

const revealVariant: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay: Math.min(i * 0.04, 0.16), ease: [0.16, 1, 0.3, 1] },
  }),
};

const capabilities = [
  {
    index: "01",
    title: "IPFS + Polygon Anchoring",
    body: "Files are content-addressed on IPFS, hashed with SHA-256, and anchored to EvidenceRegistry on Polygon Amoy with an immutable timestamp.",
    Icon: Database,
    color: "#059669",
    iconBg: "rgba(5, 150, 105, 0.09)",
    tag: "On-Chain",
    meta: "SHA-256 · IPFS CID · ERC-721",
  },
  {
    index: "02",
    title: "AI Tamper Analysis",
    body: "ExifTool metadata inspection and Gemini Vision heuristics surface editing traces, lighting anomalies, and a 0–100 tamper score.",
    Icon: Bot,
    color: "#8b5cf6",
    iconBg: "rgba(139, 92, 246, 0.09)",
    tag: "AI Triage",
    meta: "ExifTool · Gemini Vision · 0–100",
  },
  {
    index: "03",
    title: "Signed Chain-of-Custody",
    body: "Every evidence handoff between investigators and analysts is cryptographically signed and appended to the case timeline.",
    Icon: History,
    color: "#10b981",
    iconBg: "rgba(16, 185, 129, 0.09)",
    tag: "Custody",
    meta: "Signed Handoffs · Audit Trail",
  },
  {
    index: "04",
    title: "On-Chain Verdict",
    body: "Analysts issue a Verified or Rejected determination with mandatory written reasoning, hashed and anchored on-chain.",
    Icon: Gavel,
    color: "#3b82f6",
    iconBg: "rgba(59, 130, 246, 0.09)",
    tag: "Verdict",
    meta: "Smart Contract · Immutable Hash",
  },
  {
    index: "05",
    title: "Public QR Verification",
    body: "Anyone can inspect the on-chain hash, submission timestamp, transfer count, and verdict at /verify without logging in.",
    Icon: QrCode,
    color: "#d97706",
    iconBg: "rgba(217, 119, 6, 0.09)",
    tag: "Open Audit",
    meta: "Public /verify · Zero Login",
  },
  {
    index: "06",
    title: "Field-Ready Mobile PWA",
    body: "Investigators capture and submit evidence directly from mobile devices with built-in camera, GPS tagging, and offline queuing.",
    Icon: Smartphone,
    color: "#06b6d4",
    iconBg: "rgba(6, 182, 212, 0.09)",
    tag: "Mobile PWA",
    meta: "Camera · GPS · Offline Queue",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-20 md:py-24 px-6 relative overflow-hidden font-sans lp-section-features-tint"
    >
      <div className="max-w-[1200px] mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          className="flex flex-col items-center text-center mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.p variants={revealVariant} custom={0} className="lp-section-label mb-3">
            Capabilities
          </motion.p>
          <motion.h2
            variants={revealVariant}
            custom={1}
            className="font-heading font-bold max-w-[560px] leading-tight"
            style={{ color: "var(--lp-gray-1)", fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)", letterSpacing: "-0.025em" }}
          >
            AI analysis meets{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(135deg, #059669 0%, #047857 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              verifiable custody.
            </span>
          </motion.h2>
          <motion.p
            variants={revealVariant}
            custom={2}
            className="font-sans text-base mt-3 max-w-[480px] leading-relaxed"
            style={{ color: "var(--lp-gray-3)" }}
          >
            Six integrated layers from field capture to public verification.
          </motion.p>
        </motion.div>

        {/* Uniform 3x2 bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-fr">
          {capabilities.map((item, i) => (
            <CapabilityCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CapabilityCard({
  item,
  index,
}: {
  item: (typeof capabilities)[0];
  index: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      custom={index}
      variants={revealVariant}
      className="bento-glass p-6 h-full flex flex-col justify-between gap-5"
    >
      {/* Top row: Icon + Tag */}
      <div className="flex items-center justify-between gap-3">
        <div
          className="feature-icon-bg"
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: item.iconBg,
            border: `1px solid ${item.color}24`,
          }}
        >
          <item.Icon size={18} style={{ color: item.color }} />
        </div>

        <span
          style={{
            fontSize: 10,
            fontWeight: 600,
            fontFamily: "var(--font-geist-mono, monospace)",
            color: item.color,
            background: `${item.color}10`,
            border: `1px solid ${item.color}22`,
            padding: "3px 9px",
            borderRadius: 99,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            flexShrink: 0,
          }}
        >
          {item.tag}
        </span>
      </div>

      {/* Body */}
      <div className="flex-1">
        <span
          style={{
            display: "block",
            fontSize: 10,
            fontWeight: 600,
            fontFamily: "var(--font-geist-mono, monospace)",
            color: "var(--lp-gray-3)",
            letterSpacing: "0.12em",
            marginBottom: 6,
          }}
        >
          {item.index}
        </span>

        <h3
          className="font-heading font-bold leading-snug mb-2"
          style={{
            color: "var(--lp-gray-1)",
            fontSize: 17,
            letterSpacing: "-0.015em",
          }}
        >
          {item.title}
        </h3>

        <p
          className="font-sans leading-relaxed"
          style={{ color: "var(--lp-gray-2)", fontSize: 13.5, lineHeight: 1.6 }}
        >
          {item.body}
        </p>
      </div>

      {/* Footer metadata */}
      <div
        className="mt-auto pt-3.5"
        style={{
          borderTop: "1px solid rgba(15, 23, 42, 0.06)",
          fontSize: 11,
          fontFamily: "var(--font-geist-mono, monospace)",
          color: "var(--lp-gray-3)",
          letterSpacing: "0.03em",
        }}
      >
        {item.meta}
      </div>
    </motion.div>
  );
}
