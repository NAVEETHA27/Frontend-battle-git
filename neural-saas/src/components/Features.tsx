"use client";

import { memo, useEffect, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const FEATURES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    ),
    title: "Unified AI Workspace",
    desc: "Bring all your tools, data, and workflows into one intelligent command center. Context-aware AI that understands your entire stack.",
    tags: ["GPT-5","Claude 3.7","Gemini"],
    delay: 0,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
    title: "Real-time Automation",
    desc: "Trigger intelligent workflows from any event. Watch your processes self-optimize with every iteration — zero configuration needed.",
    tags: ["Webhooks","Actions","Pipelines"],
    delay: 0.05,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
      </svg>
    ),
    title: "Semantic Knowledge Base",
    desc: "Upload docs, codebases, and wikis. NeuralAI builds a living knowledge graph for instant, accurate retrieval across your organization.",
    tags: ["RAG","Embeddings","Vectors"],
    delay: 0.1,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    title: "Team Collaboration",
    desc: "Role-based access, shared prompts, team analytics, and full audit logs. Enterprise security that gets out of your way.",
    tags: ["RBAC","SSO","SOC 2"],
    delay: 0.15,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: "Deep Analytics",
    desc: "Full observability into every AI interaction. Track usage, costs, and ROI with real-time dashboards and custom KPI reporting.",
    tags: ["Real-time","Custom KPIs","Costs"],
    delay: 0.2,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="11" width="18" height="11" rx="2"/>
        <path d="M7 11V7a5 5 0 0110 0v4"/>
      </svg>
    ),
    title: "Enterprise Security",
    desc: "Zero data retention, end-to-end encryption, private deployments, HIPAA, GDPR, and SOC 2 Type II compliance out of the box.",
    tags: ["Zero Trust","GDPR","HIPAA"],
    delay: 0.25,
  },
] as const;

const FeatureCard = memo(function FeatureCard({
  feature,
}: { feature: (typeof FEATURES)[number] }) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={cardRef}
      className="reveal"
      style={{
        padding: "32px",
        background: "var(--arctic-powder)",
        border: "1px solid rgba(255,200,1,0.15)",
        borderRadius: "18px",
        position: "relative", overflow: "hidden",
        cursor: "default",
        transitionDelay: `${feature.delay}s`,
        transition: "transform 180ms ease-out, box-shadow 180ms ease-out, border-color 180ms ease-out, background 180ms ease-out",
        willChange: "transform",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(-6px)";
        el.style.boxShadow = "0 20px 50px rgba(255,153,50,0.2), 0 0 40px rgba(255,200,1,0.08)";
        el.style.borderColor = "var(--forsythia)";
        el.style.background = "var(--mystic-mint)";
        const icon = el.querySelector(".feat-icon") as HTMLElement;
        if (icon) { icon.style.transform = "scale(1.12) rotate(6deg)"; icon.style.boxShadow = "0 0 20px rgba(255,200,1,0.35)"; }
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "";
        el.style.boxShadow = "";
        el.style.borderColor = "rgba(255,200,1,0.15)";
        el.style.background = "var(--arctic-powder)";
        const icon = el.querySelector(".feat-icon") as HTMLElement;
        if (icon) { icon.style.transform = ""; icon.style.boxShadow = ""; }
      }}
    >
      {/* Top glow line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "2px",
        background: "linear-gradient(90deg, transparent, var(--forsythia), transparent)",
        opacity: 0, transition: "opacity 180ms ease",
      }} className="feat-glow-line"/>

      <div
        className="feat-icon"
        style={{
          width: 48, height: 48, borderRadius: "12px",
          background: "linear-gradient(135deg, rgba(255,200,1,0.15), rgba(255,153,50,0.1))",
          border: "1px solid rgba(255,200,1,0.2)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "var(--nocturnal-expedition)",
          marginBottom: "20px",
          transition: "transform 180ms ease, box-shadow 180ms ease",
        }}
      >
        {feature.icon}
      </div>

      <h3 style={{
        fontFamily: "var(--font-jetbrains), monospace",
        fontSize: "1.05rem", fontWeight: 700,
        color: "var(--oceanic-noir)",
        marginBottom: "10px",
        letterSpacing: "-0.02em",
      }}>
        {feature.title}
      </h3>

      <p style={{
        fontFamily: "var(--font-inter), sans-serif",
        fontSize: "0.875rem", color: "rgba(23,43,54,0.7)",
        lineHeight: 1.65, marginBottom: "18px",
      }}>
        {feature.desc}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {feature.tags.map((tag) => (
          <span key={tag} style={{
            padding: "3px 10px", borderRadius: "99px",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.68rem", fontWeight: 600,
            background: "rgba(17,76,90,0.1)",
            color: "var(--nocturnal-expedition)",
            border: "1px solid rgba(17,76,90,0.15)",
          }}>{tag}</span>
        ))}
      </div>
    </div>
  );
});

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const observe    = useScrollReveal({ threshold: 0.08 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const els = sectionRef.current.querySelectorAll(".reveal, .reveal-left, .reveal-scale");
    observe(els);
  }, [observe]);

  return (
    <section
      id="features"
      ref={sectionRef}
      style={{ padding: "var(--section-padding) 0", background: "var(--arctic-powder)" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "64px" }}>
          <div style={{
            display: "inline-block",
            padding: "6px 14px", borderRadius: "99px",
            background: "rgba(17,76,90,0.1)",
            border: "1px solid rgba(17,76,90,0.2)",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.72rem", fontWeight: 700,
            color: "var(--nocturnal-expedition)",
            letterSpacing: "0.1em", textTransform: "uppercase",
            marginBottom: "20px",
          }}>Core Features</div>

          <h2 style={{
            fontFamily: "var(--font-jetbrains), monospace",
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            fontWeight: 700, letterSpacing: "-0.025em",
            color: "var(--oceanic-noir)",
            marginBottom: "16px", lineHeight: 1.15,
          }}>
            Everything your team needs to<br/>
            <span style={{
              background: "linear-gradient(135deg, var(--forsythia) 0%, var(--deep-saffron) 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>move at AI speed</span>
          </h2>

          <p style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "1.05rem", color: "rgba(23,43,54,0.6)",
            maxWidth: "520px", margin: "0 auto", lineHeight: 1.65,
          }}>
            One platform. Infinite possibilities. Built for teams that refuse to slow down.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "20px",
        }}>
          {FEATURES.map((f) => <FeatureCard key={f.title} feature={f}/>)}
        </div>
      </div>
    </section>
  );
}
