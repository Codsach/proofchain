"use client";

import { motion, type Variants } from "framer-motion";
import { ShieldAlert, FileSearch, Settings, Check } from "lucide-react";

const revealVariant: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay: Math.min(i * 0.05, 0.15), ease: [0.16, 1, 0.3, 1] },
  }),
};

const roles = [
  {
    name: "Investigator",
    subtitle: "First Responder",
    description:
      "Submits digital evidence collected during incident response with case metadata. Scoped to own submissions and cannot edit or delete records after creation.",
    permissions: [
      "Submit evidence files",
      "View own submissions",
      "Verify own on-chain hash",
      "Transfer evidence custody",
      "Receive verdict notifications",
    ],
    note: "Self-registration with email verification",
    accent: "#3b82f6",
    accentDim: "rgba(59, 130, 246, 0.10)",
    Icon: ShieldAlert,
  },
  {
    name: "Analyst",
    subtitle: "Forensic Examiner",
    description:
      "Reviews submissions, AI tamper reports, and EXIF findings across all cases, then issues a signed on-chain verdict. Investigator identity is hidden to prevent bias.",
    permissions: [
      "View all case submissions",
      "Access full AI tamper report",
      "Verify on-chain hash in-app",
      "Issue signed verdict",
      "Transfer evidence custody",
    ],
    note: "Account created by Admin only",
    accent: "#10b981",
    accentDim: "rgba(16, 185, 129, 0.10)",
    Icon: FileSearch,
  },
  {
    name: "Admin",
    subtitle: "Evidence Custodian",
    description:
      "Manages platform accounts and inspects the full audit log. Hard-blocked at the API layer from modifying, deleting, or re-opening any submission or verdict.",
    permissions: [
      "Create and deactivate analyst accounts",
      "View all cases across all statuses",
      "View full audit log with filters",
      "Receive daily summary email",
      "Cannot alter any evidence record",
    ],
    note: "Seeded at deployment · No self-registration",
    accent: "#6366f1",
    accentDim: "rgba(99, 102, 241, 0.10)",
    Icon: Settings,
  },
];

export default function RolesSection() {
  return (
    <section
      id="roles"
      className="py-20 md:py-24 px-6 relative overflow-hidden"
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          style={{ marginBottom: 48 }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.p variants={revealVariant} custom={0} className="lp-section-label" style={{ marginBottom: 12 }}>
            Access Model
          </motion.p>
          <motion.h2
            variants={revealVariant}
            custom={1}
            className="lp-section-h2"
            style={{ color: "var(--lp-gray-1)", maxWidth: 460 }}
          >
            Three roles.{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(135deg, #059669 0%, #047857 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Clear boundaries.
            </span>
          </motion.h2>
          <motion.p
            variants={revealVariant}
            custom={2}
            style={{ marginTop: 12, fontSize: 15, color: "var(--lp-gray-3)", lineHeight: 1.65, maxWidth: 480 }}
          >
            Every action is scoped by role. No role can delete records, and
            investigator identity is masked from analysts.
          </motion.p>
        </motion.div>

        {/* Role cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: 20,
          }}
        >
          {roles.map((role, i) => (
            <motion.div
              key={role.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              custom={i}
              variants={revealVariant}
              className="lp-role-card flex flex-col justify-between"
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: role.accentDim,
                      border: `1px solid ${role.accent}28`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <role.Icon size={17} color={role.accent} />
                  </div>
                  <div>
                    <span style={{ fontSize: 16, fontWeight: 700, color: "var(--lp-gray-1)" }}>
                      {role.name}
                    </span>
                    <span style={{ fontSize: 11.5, color: role.accent, fontWeight: 500, marginLeft: 6 }}>
                      · {role.subtitle}
                    </span>
                  </div>
                </div>

                <p style={{ fontSize: 13.5, color: "var(--lp-gray-2)", lineHeight: 1.65, marginBottom: 18 }}>
                  {role.description}
                </p>

                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                  {role.permissions.map((p) => (
                    <li
                      key={p}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 9,
                        fontSize: 13,
                        color: "var(--lp-gray-2)",
                        lineHeight: 1.45,
                      }}
                    >
                      <Check size={14} color={role.accent} strokeWidth={2.5} style={{ flexShrink: 0, marginTop: 2 }} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  marginTop: 20,
                  paddingTop: 14,
                  borderTop: "1px solid rgba(15, 23, 42, 0.07)",
                  fontSize: 10.5,
                  color: "var(--lp-gray-3)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  fontFamily: "var(--font-geist-mono, monospace)",
                }}
              >
                {role.note}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
