"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileUp, BrainCircuit, Network, ClipboardCheck } from "lucide-react";
import { motion, useInView } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const steps = [
  {
    num: "01",
    heading: "Submit & Seal Evidence",
    body: "Upload files (JPEG, PNG, PDF, MP4, .log, .pcap up to 50 MB) or capture via mobile PWA with GPS coordinates. The server computes the SHA-256 digest and pins the file to IPFS.",
    detail: "Status → pending_ai_review",
    icon: FileUp,
    color: "#3b82f6",
    colorDim: "rgba(59,130,246,0.10)",
  },
  {
    num: "02",
    heading: "Automated AI Inspection",
    body: "ExifTool extracts device, timestamp, and software headers—flagging editors like Photoshop or GIMP. Gemini Vision evaluates visual artifacts to produce a 0–100 tamper score.",
    detail: "Completes in < 30s",
    icon: BrainCircuit,
    color: "#8b5cf6",
    colorDim: "rgba(139,92,246,0.10)",
  },
  {
    num: "03",
    heading: "Anchor to Polygon",
    body: "The SHA-256 hash, IPFS CID, and Unix timestamp are committed to the EvidenceRegistry contract on Polygon Amoy. Once written, the record cannot be altered by any role.",
    detail: "Polygon Amoy · ~2s finality",
    icon: Network,
    color: "#d97706",
    colorDim: "rgba(217,119,6,0.10)",
  },
  {
    num: "04",
    heading: "Review & Signed Verdict",
    body: "An analyst inspects the AI report, verifies the on-chain hash in-app, and signs a Verified or Rejected verdict with written reasoning—exposed publicly at /verify/[caseId].",
    detail: "Verdict → immutable on-chain",
    icon: ClipboardCheck,
    color: "#10b981",
    colorDim: "rgba(16,185,129,0.10)",
  },
];

// ── Vertical mobile card variant ──
const cardVariant = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay: Math.min(i * 0.05, 0.15), ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  // GSAP horizontal scroll — desktop only using matchMedia
  useGSAP(
    () => {
      if (!containerRef.current || !trackRef.current) return;

      const mm = gsap.matchMedia();
      const sections = gsap.utils.toArray<HTMLElement>(".step-panel");
      if (sections.length === 0) return;

      mm.add("(min-width: 768px)", () => {
        // Kill any existing ScrollTriggers in this scope first
        ScrollTrigger.getAll()
          .filter((t) => t.trigger === containerRef.current)
          .forEach((t) => t.kill());

        gsap.to(sections, {
          xPercent: -100 * (sections.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            pin: true,
            scrub: 0.8,
            end: () => "+=" + (trackRef.current?.offsetWidth ?? 0),
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(
                steps.length - 1,
                Math.max(0, Math.floor(self.progress * 1.05 * steps.length))
              );
              setActiveStep(idx);
            },
          },
        });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  const mobileRef = useRef<HTMLDivElement>(null);
  const mobileInView = useInView(mobileRef, { once: true, margin: "-60px" });

  return (
    <div id="how-it-works" className="lp-section-howitworks-dark">
      {/* ── MOBILE: Vertical Timeline (hidden on desktop) ── */}
      <div className="md:hidden block">
        <section
          ref={mobileRef}
          style={{
            borderTop: "1px solid rgba(5,150,105,0.20)",
            borderBottom: "1px solid rgba(5,150,105,0.20)",
            padding: "72px 20px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Ambient glow */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              top: "10%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "80vw",
              height: "60vw",
              maxWidth: 500,
              background: "radial-gradient(circle, rgba(5,150,105,0.12) 0%, transparent 70%)",
              filter: "blur(50px)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={mobileInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginBottom: 40, position: "relative", zIndex: 1 }}
          >
            <p className="lp-section-label" style={{ marginBottom: 10 }}>Workflow</p>
            <h2
              className="font-heading font-bold"
              style={{ fontSize: "clamp(1.8rem, 7vw, 2.6rem)", color: "#ffffff", lineHeight: 1.1 }}
            >
              How Evidence Moves
            </h2>
          </motion.div>

          {/* Vertical step cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16, position: "relative", zIndex: 1 }}>
            {/* Connecting line */}
            <div
              style={{
                position: "absolute",
                left: 28,
                top: 16,
                bottom: 16,
                width: 1,
                background: "linear-gradient(180deg, transparent, rgba(5,150,105,0.30) 20%, rgba(5,150,105,0.30) 80%, transparent)",
              }}
            />

            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                custom={i}
                variants={cardVariant}
                initial="hidden"
                animate={mobileInView ? "visible" : "hidden"}
                style={{
                  display: "flex",
                  gap: 16,
                  position: "relative",
                }}
              >
                {/* Step number bubble */}
                <div
                  style={{
                    flexShrink: 0,
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: `${step.colorDim}`,
                    border: `1px solid ${step.color}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: `0 0 16px ${step.color}15`,
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <step.icon size={22} style={{ color: step.color }} />
                </div>

                {/* Card content */}
                <div
                  style={{
                    flex: 1,
                    background: "rgba(14, 22, 38, 0.92)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: 16,
                    padding: "18px 18px 16px",
                    position: "relative",
                  }}
                >

                  {/* Step num label */}
                  <div
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      color: step.color,
                      fontFamily: "var(--font-geist-mono, monospace)",
                      textTransform: "uppercase",
                      letterSpacing: "0.18em",
                      marginBottom: 6,
                    }}
                  >
                    Step {step.num}
                  </div>

                  <h3
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: "#ffffff",
                      marginBottom: 8,
                      lineHeight: 1.3,
                      fontFamily: "var(--font-manrope), sans-serif",
                    }}
                  >
                    {step.heading}
                  </h3>
                  <p
                    style={{
                      fontSize: 13,
                      color: "rgba(255, 255, 255, 0.70)",
                      lineHeight: 1.65,
                      marginBottom: 12,
                    }}
                  >
                    {step.body}
                  </p>
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: 9,
                      fontFamily: "var(--font-geist-mono, monospace)",
                      textTransform: "uppercase",
                      letterSpacing: "0.12em",
                      color: step.color,
                      background: `${step.colorDim}`,
                      border: `1px solid ${step.color}25`,
                      padding: "4px 10px",
                      borderRadius: 8,
                      fontWeight: 600,
                    }}
                  >
                    {step.detail}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* ── DESKTOP: Horizontal GSAP Scroll (hidden on mobile) ── */}
      <div className="hidden md:block">
        <section
          ref={containerRef}
          className="overflow-hidden h-screen flex flex-col relative"
          style={{
            borderTop: "1px solid rgba(5,150,105,0.20)",
            borderBottom: "1px solid rgba(5,150,105,0.20)",
          }}
        >
          {/* Central emerald glow */}
          <div
            aria-hidden
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{
              width: "70vw", height: "70vw",
              maxWidth: 720, maxHeight: 720,
              background: "radial-gradient(circle, rgba(5,150,105,0.12) 0%, rgba(4,120,87,0.04) 40%, transparent 70%)",
              filter: "blur(60px)",
              borderRadius: "50%",
            }}
          />

          {/* Section label + heading row */}
          <div className="w-full pt-24 md:pt-28 px-6 md:px-24 pb-4 flex flex-col md:flex-row md:items-end justify-between z-10 pointer-events-none gap-4">
            <div>
              <p className="lp-section-label mb-2">Workflow</p>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold" style={{ color: "#ffffff", lineHeight: 1.15 }}>
                How Evidence Moves
              </h2>
              {/* Scroll hint */}
              <p
                style={{
                  marginTop: 8,
                  fontSize: 10,
                  fontFamily: "var(--font-geist-mono, monospace)",
                  color: "rgba(255, 255, 255, 0.70)",
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    width: 16,
                    height: 1,
                    background: "rgba(255, 255, 255, 0.70)",
                    borderRadius: 1,
                  }}
                />
                Scroll to explore
              </p>
            </div>

            {/* Step counter indicator */}
            <div
              style={{
                display: "flex",
                gap: 8,
                alignItems: "center",
                paddingBottom: 4,
              }}
            >
              {steps.map((step, i) => (
                <div
                  key={step.num}
                  style={{
                    width: i === activeStep ? 24 : 8,
                    height: 3,
                    borderRadius: 99,
                    background: i === activeStep ? step.color : "rgba(255,255,255,0.25)",
                    transition: "all 0.4s ease",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Horizontal scroll track */}
          <div className="flex-1 flex items-center min-h-0 py-4 md:py-8 relative">
            {/* Subtle decorative connection line behind track */}
            <div
              style={{
                position: "absolute",
                left: 0, right: 0, top: "50%",
                height: 1.5,
                background: "linear-gradient(90deg, transparent, rgba(5,150,105,0.30) 20%, rgba(139,92,246,0.30) 80%, transparent)",
                zIndex: 0,
                pointerEvents: "none",
              }}
            />

            <div ref={trackRef} className="flex px-6 md:px-24 relative z-10">
              {steps.map((step) => (
                <div
                  key={step.num}
                  className="step-panel w-[85vw] md:w-[60vw] lg:w-[45vw] xl:w-[40vw] flex-shrink-0 pr-8 md:pr-12"
                >
                  <div
                    className="rounded-2xl p-7 md:p-9 relative overflow-hidden flex flex-col justify-between transition-colors duration-200"
                    style={{
                      height: "calc(100vh - 340px)",
                      minHeight: "360px",
                      maxHeight: "440px",
                      background: "rgba(15, 23, 42, 0.85)",
                      border: "1px solid rgba(255, 255, 255, 0.09)",
                      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.24)",
                    }}
                  >
                    <div className="relative z-10 flex flex-col gap-5 h-full">
                      {/* Step number + Icon row */}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span
                          style={{
                            fontSize: 10,
                            fontWeight: 700,
                            color: step.color,
                            fontFamily: "var(--font-geist-mono, monospace)",
                            textTransform: "uppercase",
                            letterSpacing: "0.18em",
                            background: step.colorDim,
                            border: `1px solid ${step.color}25`,
                            padding: "4px 10px",
                            borderRadius: 8,
                          }}
                        >
                          Step {step.num}
                        </span>
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center"
                          style={{
                            border: `1px solid ${step.color}30`,
                            background: step.colorDim,
                          }}
                        >
                          <step.icon size={22} style={{ color: step.color }} />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex flex-col flex-grow justify-center">
                        <h3
                          className="text-xl md:text-2xl font-heading font-bold mb-3"
                          style={{ color: "#ffffff" }}
                        >
                          {step.heading}
                        </h3>
                        <p className="font-sans text-sm md:text-base leading-relaxed mb-5" style={{ color: "rgba(255, 255, 255, 0.72)" }}>
                          {step.body}
                        </p>
                        <div className="mt-auto">
                          <span
                            className="inline-block font-mono text-[10px] md:text-xs uppercase tracking-widest py-1.5 px-3.5 rounded-lg border"
                            style={{
                              color: step.color,
                              background: step.colorDim,
                              borderColor: `${step.color}28`,
                              fontWeight: 600,
                            }}
                          >
                            {step.detail}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}