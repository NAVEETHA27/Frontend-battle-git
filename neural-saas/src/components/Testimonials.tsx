"use client";

import { useEffect, useRef, memo } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const TESTIMONIALS = [
  {
    quote: "NeuralAI transformed how our engineering team operates. We cut sprint planning time by 70% and code reviews are 3× faster. It's not just a tool — it's a team member.",
    name: "Sarah Rodriguez",
    role: "VP of Engineering, Stripe",
    initials: "SR",
    color: "#FF9932",
    delay: 0,
  },
  {
    quote: "The semantic search is genuinely magical. I asked a complex question about our codebase that would've taken an hour of digging, and it answered in 2 seconds with perfect context.",
    name: "Marcus Kim",
    role: "CTO, Vercel",
    initials: "MK",
    color: "#FFC801",
    delay: 0.06,
  },
  {
    quote: "We evaluated 12 AI platforms. NeuralAI won on every axis: performance, security, UX, and price. Our data team's productivity is up 4× since onboarding.",
    name: "Aisha Lowe",
    role: "Head of Data, Linear",
    initials: "AL",
    color: "#114C5A",
    delay: 0.12,
  },
  {
    quote: "As a solo founder, NeuralAI is my unfair advantage. It handles customer support, writes release notes, and helps plan my roadmap. Like having 5 employees for $79/month.",
    name: "James Park",
    role: "Founder & Indie Hacker",
    initials: "JP",
    color: "#172B36",
    delay: 0.18,
  },
] as const;

const TestimonialCard = memo(function TestimonialCard({
  t,
}: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <div
      className="reveal"
      style={{
        background: "var(--arctic-powder)",
        border: "1px solid rgba(255,200,1,0.18)",
        borderRadius: "20px",
        padding: "36px",
        position: "relative",
        overflow: "hidden",
        transitionDelay: `${t.delay}s`,
        transition: "transform 180ms ease-out, box-shadow 180ms ease-out, border-color 180ms ease-out",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(-5px)";
        el.style.boxShadow = "0 20px 50px rgba(255,153,50,0.15), 0 0 30px rgba(255,200,1,0.08)";
        el.style.borderColor = "rgba(255,200,1,0.45)";
        const avatar = el.querySelector(".t-avatar") as HTMLElement;
        if (avatar) avatar.style.transform = "scale(1.08)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "";
        el.style.boxShadow = "";
        el.style.borderColor = "rgba(255,200,1,0.18)";
        const avatar = el.querySelector(".t-avatar") as HTMLElement;
        if (avatar) avatar.style.transform = "";
      }}
    >
      {/* Quote icon */}
      <div style={{ marginBottom: "16px", opacity: 0.5 }}>
        <svg width="24" height="24" viewBox="0 0 24 24">
          <path fill="var(--deep-saffron)"
            d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
        </svg>
      </div>

      {/* Quote text */}
      <p style={{
        fontFamily: "var(--font-inter), sans-serif",
        fontSize: "0.95rem",
        color: "rgba(23,43,54,0.8)",
        lineHeight: 1.75,
        fontStyle: "italic",
        marginBottom: "28px",
      }}>
        &ldquo;{t.quote}&rdquo;
      </p>

      {/* Author */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <div
          className="t-avatar"
          style={{
            width: 44, height: 44, borderRadius: "50%",
            background: t.color,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "var(--font-jetbrains), monospace",
            fontSize: "0.8rem", fontWeight: 700, color: "white",
            flexShrink: 0,
            transition: "transform 180ms ease",
            boxShadow: `0 0 0 3px rgba(255,255,255,0.5), 0 0 16px ${t.color}40`,
          }}
        >{t.initials}</div>

        <div style={{ flex: 1 }}>
          <div style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.9rem", fontWeight: 700,
            color: "var(--oceanic-noir)",
          }}>{t.name}</div>
          <div style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.75rem", color: "rgba(23,43,54,0.5)",
            marginTop: "2px",
          }}>{t.role}</div>
        </div>

        <div style={{ color: "var(--forsythia)", fontSize: "0.8rem", letterSpacing: "1px" }}>
          ★★★★★
        </div>
      </div>
    </div>
  );
});

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const observe    = useScrollReveal({ threshold: 0.08 });

  useEffect(() => {
    if (!sectionRef.current) return;
    observe(sectionRef.current.querySelectorAll(".reveal, .reveal-scale"));
  }, [observe]);

  return (
    <section
      id="customers"
      ref={sectionRef}
      style={{ padding: "var(--section-padding) 0", background: "var(--mystic-mint)" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "64px" }}>
          <div style={{
            display: "inline-block",
            padding: "6px 14px", borderRadius: 99,
            background: "rgba(17,76,90,0.1)",
            border: "1px solid rgba(17,76,90,0.2)",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.72rem", fontWeight: 700,
            color: "var(--nocturnal-expedition)",
            letterSpacing: "0.1em", textTransform: "uppercase",
            marginBottom: "20px",
          }}>Testimonials</div>

          <h2 style={{
            fontFamily: "var(--font-jetbrains), monospace",
            fontSize: "clamp(2rem,4vw,3.2rem)",
            fontWeight: 700, letterSpacing: "-0.025em",
            color: "var(--oceanic-noir)",
            marginBottom: "16px", lineHeight: 1.15,
          }}>
            Loved by teams shipping<br/>
            <span style={{
              background: "linear-gradient(135deg, var(--forsythia), var(--deep-saffron))",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>great products</span>
          </h2>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
        }}
          className="testimonials-grid"
        >
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .testimonials-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
