"use client";

import { useState, useCallback, useEffect, useRef, memo } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const FAQ_ITEMS = [
  {
    q: "How does NeuralAI handle data privacy?",
    a: "Your data is yours. We enforce zero data retention by default — your prompts and outputs are never stored or used to train our models. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Enterprise plans support private VPC deployments in your own cloud environment.",
  },
  {
    q: "Which AI models are available?",
    a: "NeuralAI supports GPT-4o, GPT-5, Claude 3.5 Sonnet, Claude 3.7, Gemini Ultra, Llama 3, Mistral Large, and more. You can switch models per-request or set team defaults. Enterprise plans unlock fine-tuned custom models trained on your proprietary data.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — all Pro features are free for 14 days, no credit card required. The Starter plan is free forever with generous limits. If you're an early-stage startup, ask about our startup program for 6 months of Pro at no cost.",
  },
  {
    q: "How do token limits work?",
    a: "Tokens are consumed per API call across all models. Your monthly allowance resets on your billing date. Monitor usage in real-time on your dashboard and set per-team or per-workspace limits to stay in control. Overage is charged at a transparent per-token rate.",
  },
  {
    q: "Can I self-host NeuralAI?",
    a: "Enterprise customers can deploy NeuralAI in their own AWS, GCP, or Azure environment via Docker containers and Helm charts. Your data never leaves your VPC. Contact our sales team for private deployment details.",
  },
  {
    q: "What integrations are available?",
    a: "200+ native integrations including Slack, GitHub, Notion, Jira, Salesforce, HubSpot, Zapier, and more. Our REST API and webhooks let you build custom integrations. We also offer JavaScript and Python SDKs for developers.",
  },
] as const;

const FAQItem = memo(function FAQItem({
  item, index, isOpen, onToggle,
}: {
  item: (typeof FAQ_ITEMS)[number];
  index: number;
  isOpen: boolean;
  onToggle: (i: number) => void;
}) {
  return (
    <div
      className="reveal"
      style={{
        background: "white",
        border: `1px solid ${isOpen ? "rgba(255,200,1,0.45)" : "rgba(255,200,1,0.15)"}`,
        borderRadius: "14px",
        overflow: "hidden",
        transitionDelay: `${index * 0.04}s`,
        transition: "border-color 200ms ease, box-shadow 200ms ease",
        boxShadow: isOpen ? "0 4px 20px rgba(255,200,1,0.1)" : "none",
      }}
    >
      <button
        onClick={() => onToggle(index)}
        aria-expanded={isOpen}
        style={{
          width: "100%",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "20px 24px", gap: "16px",
          background: "none", border: "none", cursor: "pointer", textAlign: "left",
          fontFamily: "var(--font-inter), sans-serif",
          fontSize: "0.97rem", fontWeight: 600,
          color: isOpen ? "var(--nocturnal-expedition)" : "var(--oceanic-noir)",
          transition: "color 180ms ease",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLElement;
          if (!isOpen) el.style.color = "var(--nocturnal-expedition)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLElement;
          if (!isOpen) el.style.color = "var(--oceanic-noir)";
        }}
      >
        <span>{item.q}</span>
        <span style={{
          flexShrink: 0,
          color: isOpen ? "var(--forsythia)" : "rgba(23,43,54,0.35)",
          transition: "transform 300ms ease, color 180ms ease",
          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          display: "flex",
        }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M4.5 6.75L9 11.25L13.5 6.75"
              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </button>

      <div style={{
        maxHeight: isOpen ? "280px" : "0",
        overflow: "hidden",
        transition: "max-height 350ms ease-in-out",
      }}>
        <p style={{
          padding: "0 24px 20px",
          fontFamily: "var(--font-inter), sans-serif",
          fontSize: "0.875rem",
          color: "rgba(23,43,54,0.65)",
          lineHeight: 1.75,
        }}>{item.a}</p>
      </div>
    </div>
  );
});

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const observe    = useScrollReveal({ threshold: 0.06 });

  const handleToggle = useCallback((i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    observe(sectionRef.current.querySelectorAll(".reveal"));
  }, [observe]);

  return (
    <section id="faq" ref={sectionRef}
      style={{ padding: "var(--section-padding) 0", background: "var(--arctic-powder)" }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px" }}>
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
          }}>FAQ</div>

          <h2 style={{
            fontFamily: "var(--font-jetbrains), monospace",
            fontSize: "clamp(2rem,4vw,3.2rem)",
            fontWeight: 700, letterSpacing: "-0.025em",
            color: "var(--oceanic-noir)",
            marginBottom: "16px", lineHeight: 1.15,
          }}>
            Everything you need{" "}
            <span style={{
              background: "linear-gradient(135deg, var(--forsythia), var(--deep-saffron))",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>to know</span>
          </h2>
        </div>

        {/* Accordion */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem
              key={item.q}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
