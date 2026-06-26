"use client";

import { memo } from "react";

const LOGOS = [
  "Stripe","Vercel","Linear","Notion","Figma",
  "GitHub","Shopify","Atlassian","Airbnb","Spotify",
  "OpenAI","Anthropic","Perplexity","Mistral","Cohere",
];

export default memo(function LogosBelt() {
  const doubled = [...LOGOS, ...LOGOS];
  return (
    <section
      style={{
        borderTop: "1px solid rgba(255,200,1,0.08)",
        borderBottom: "1px solid rgba(255,200,1,0.08)",
        padding: "48px 0",
        background: "rgba(17,43,54,0.4)",
        overflow: "hidden",
      }}
      aria-label="Trusted by companies"
    >
      <p style={{
        textAlign: "center",
        fontFamily: "var(--font-inter), sans-serif",
        fontSize: "0.72rem", fontWeight: 600,
        color: "rgba(217,232,226,0.35)",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        marginBottom: "28px",
      }}>
        Trusted by teams at the world&apos;s leading companies
      </p>

      <div style={{ position: "relative", overflow: "hidden" }}>
        {/* Fade masks */}
        {["left","right"].map((side) => (
          <div key={side} aria-hidden="true" style={{
            position: "absolute", top: 0, bottom: 0, width: "140px", zIndex: 2,
            [side]: 0,
            background: `linear-gradient(${side === "left" ? "90deg" : "-90deg"}, var(--oceanic-noir), transparent)`,
          }}/>
        ))}

        <div style={{
          display: "flex",
          animation: "logoScroll 28s linear infinite",
          width: "max-content",
        }}>
          {doubled.map((name, i) => (
            <span key={i} style={{
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: "1rem", fontWeight: 600,
              color: "rgba(217,232,226,0.25)",
              padding: "0 40px", whiteSpace: "nowrap",
              transition: "color 200ms ease",
              cursor: "default",
            }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "rgba(255,200,1,0.7)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "rgba(217,232,226,0.25)";
              }}
            >{name}</span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes logoScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
});
