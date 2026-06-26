"use client";

import { useEffect, useRef, memo } from "react";
import { useCounter } from "@/hooks/useCounter";

/* ── Neural Network SVG Background ────────────────────────── */
const NeuralNetwork = memo(function NeuralNetwork() {
  return (
    <svg
      viewBox="0 0 800 500"
      style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        opacity: 0.12, pointerEvents: "none",
      }}
      aria-hidden="true"
    >
      {/* Nodes */}
      {[
        [80,100],[80,250],[80,400],
        [280,60],[280,180],[280,310],[280,440],
        [520,100],[520,240],[520,380],
        [720,170],[720,330],
      ].map(([x,y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="6" fill="var(--forsythia)" opacity="0.7"
            style={{ animation: `orbPulse ${3 + (i % 3)}s ease-in-out ${i * 0.3}s infinite` }}/>
          <circle cx={x} cy={y} r="12" fill="none" stroke="var(--forsythia)" strokeWidth="1" opacity="0.3"/>
        </g>
      ))}
      {/* Connections */}
      {[
        "M80,100 L280,60", "M80,100 L280,180", "M80,250 L280,180",
        "M80,250 L280,310", "M80,400 L280,310", "M80,400 L280,440",
        "M280,60 L520,100", "M280,180 L520,100", "M280,180 L520,240",
        "M280,310 L520,240", "M280,310 L520,380", "M280,440 L520,380",
        "M520,100 L720,170", "M520,240 L720,170", "M520,240 L720,330",
        "M520,380 L720,330",
      ].map((d, i) => (
        <path key={i} d={d} stroke="var(--mystic-mint)" strokeWidth="1"
          strokeDasharray="1000" strokeDashoffset="1000" fill="none"
          style={{ animation: `lineDraw ${2 + i * 0.1}s ease-out ${0.2 + i * 0.05}s forwards` }}/>
      ))}
    </svg>
  );
});

/* ── Floating Stat Card ────────────────────────────────────── */
const FloatCard = memo(function FloatCard({
  icon, title, value, sub, badge, style, animIndex,
}: {
  icon: string; title: string; value?: string; sub?: string;
  badge?: string; style?: React.CSSProperties; animIndex: number;
}) {
  const anims = ["float1", "float2", "float3"];
  const durs  = ["9s", "10s", "11s"];
  const delays= ["0s", "1.2s", "0.6s"];
  return (
    <div
      style={{
        position: "absolute",
        background: "rgba(23,43,54,0.85)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,200,1,0.2)",
        borderRadius: "16px",
        padding: "16px 20px",
        minWidth: "190px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(255,200,1,0.05)",
        animation: `${anims[animIndex]} ${durs[animIndex]} ease-in-out ${delays[animIndex]} infinite`,
        willChange: "transform",
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
        <span style={{ fontSize: "1.3rem" }}>{icon}</span>
        <span style={{
          fontFamily: "var(--font-inter), sans-serif",
          fontSize: "0.78rem", fontWeight: 600,
          color: "var(--mystic-mint)",
        }}>{title}</span>
      </div>
      {value && (
        <div style={{
          fontFamily: "var(--font-jetbrains), monospace",
          fontSize: "1.4rem", fontWeight: 700,
          color: "var(--forsythia)",
          lineHeight: 1,
        }}>{value}</div>
      )}
      {sub && (
        <div style={{
          fontFamily: "var(--font-inter), sans-serif",
          fontSize: "0.7rem", color: "rgba(217,232,226,0.5)",
          marginTop: "4px",
        }}>{sub}</div>
      )}
      {badge && (
        <span style={{
          display: "inline-block",
          padding: "3px 10px", borderRadius: "99px",
          background: "rgba(16,185,129,0.15)",
          color: "#10b981",
          fontSize: "0.7rem", fontWeight: 600,
          marginTop: "6px",
        }}>{badge}</span>
      )}
    </div>
  );
});

/* ── Stat Counter ──────────────────────────────────────────── */
const StatCounter = memo(function StatCounter({
  target, suffix, label, decimals,
}: { target: number; suffix: string; label: string; decimals?: number }) {
  const { value, ref } = useCounter(target, 1600, decimals);
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: "1px" }}>
        <span
          ref={ref as React.RefObject<HTMLSpanElement>}
          style={{
            fontFamily: "var(--font-jetbrains), monospace",
            fontSize: "clamp(1.6rem, 3vw, 2.1rem)",
            fontWeight: 700,
            background: "linear-gradient(135deg, var(--forsythia), var(--deep-saffron))",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >{value}</span>
        <span style={{
          fontFamily: "var(--font-jetbrains), monospace",
          fontSize: "clamp(1rem, 2vw, 1.3rem)", fontWeight: 700,
          background: "linear-gradient(135deg, var(--forsythia), var(--deep-saffron))",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>{suffix}</span>
      </div>
      <div style={{
        fontFamily: "var(--font-inter), sans-serif",
        fontSize: "0.75rem", color: "rgba(217,232,226,0.5)",
        marginTop: "4px", fontWeight: 400,
      }}>{label}</div>
    </div>
  );
});

/* ── Hero Section ─────────────────────────────────────────── */
export default function Hero() {
  const particleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = particleRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const colors = ["#FFC801","#FF9932","#D9E8E2","#114C5A"];
    const particles: HTMLSpanElement[] = [];

    for (let i = 0; i < 24; i++) {
      const p = document.createElement("span");
      const size = (Math.random() * 2.5 + 0.8).toFixed(1);
      const x    = (Math.random() * 96).toFixed(1);
      const del  = (Math.random() * 14).toFixed(2);
      const dur  = (10 + Math.random() * 12).toFixed(1);
      const color= colors[Math.floor(Math.random() * colors.length)];
      p.style.cssText = `position:absolute;left:${x}%;bottom:-12px;width:${size}px;height:${size}px;border-radius:50%;background:${color};opacity:0.3;animation:particleRise ${dur}s ease-in ${del}s infinite;pointer-events:none;will-change:transform;`;
      container.appendChild(p);
      particles.push(p);
    }
    return () => particles.forEach(p => p.remove());
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex", alignItems: "center",
        padding: "120px 0 80px",
        overflow: "hidden",
        background: "linear-gradient(160deg, var(--oceanic-noir) 0%, var(--nocturnal-expedition) 50%, var(--oceanic-noir) 100%)",
      }}
    >
      {/* Animated gradient mesh */}
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0, zIndex: 0,
        background: "linear-gradient(135deg, rgba(255,200,1,0.06) 0%, transparent 40%, rgba(255,153,50,0.04) 80%, transparent 100%)",
        backgroundSize: "300% 300%",
        animation: "gradientShift 12s ease infinite",
      }}/>

      {/* Grid overlay */}
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: "linear-gradient(rgba(255,200,1,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,200,1,0.04) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
        maskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 80%)",
      }}/>

      {/* Orbs */}
      {[
        { w:600, h:600, bg:"rgba(255,200,1,0.08)",   top:"-200px", left:"-150px", anim:"float1", dur:"12s" },
        { w:500, h:500, bg:"rgba(255,153,50,0.06)",   top:"50px",  right:"-100px",anim:"float2", dur:"10s" },
        { w:350, h:350, bg:"rgba(17,76,90,0.4)",       bottom:"-80px",left:"40%",  anim:"float3", dur:"14s" },
      ].map((o, i) => (
        <div key={i} aria-hidden="true" style={{
          position: "absolute", width: o.w, height: o.h, borderRadius: "50%",
          background: o.bg, filter: "blur(80px)",
          top: o.top, bottom: (o as any).bottom, left: o.left, right: (o as any).right,
          animation: `${o.anim} ${o.dur} ease-in-out ${i * 2}s infinite`,
          willChange: "transform", zIndex: 0,
        }}/>
      ))}

      {/* Neural network */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 1 }}>
        <NeuralNetwork />
      </div>

      {/* Particles container */}
      <div ref={particleRef} aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 1, overflow: "hidden" }}/>

      {/* Floating cards */}
      <FloatCard icon="🧠" title="AI Processing" value="1.2M" sub="tokens/second" animIndex={0}
        style={{ top: "22%", left: "3%", zIndex: 3 }}/>
      <FloatCard icon="⚡" title="Task automated" badge="Saved 4.2h today" animIndex={1}
        style={{ top: "50%", right: "2%", zIndex: 3 }}/>
      <FloatCard icon="📈" title="Revenue impact" value="+$248k" sub="this quarter" animIndex={2}
        style={{ bottom: "22%", left: "4%", zIndex: 3 }}/>

      {/* Main content */}
      <div style={{
        position: "relative", zIndex: 2,
        maxWidth: "1200px", margin: "0 auto", padding: "0 24px",
        width: "100%",
      }}>
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          textAlign: "center", maxWidth: "860px", margin: "0 auto",
        }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "8px 18px", borderRadius: "99px",
            background: "rgba(255,200,1,0.1)",
            border: "1px solid rgba(255,200,1,0.25)",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.78rem", fontWeight: 500,
            color: "var(--forsythia)",
            marginBottom: "32px",
            animation: "slideUp 450ms ease-out 100ms both",
            cursor: "default",
            transition: "background var(--t-hover), border-color var(--t-hover)",
          }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(255,200,1,0.16)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,200,1,0.5)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(255,200,1,0.1)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,200,1,0.25)";
            }}
          >
            <span style={{
              width: 7, height: 7, borderRadius: "50%",
              background: "#10b981",
              boxShadow: "0 0 6px #10b981",
              animation: "dotPulse 2s ease-in-out infinite",
              flexShrink: 0,
            }}/>
            <span>Now with GPT-5 Integration — Try it free</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6H10M7 3L10 6L7 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: "var(--font-jetbrains), monospace",
            fontSize: "clamp(2.6rem, 6.5vw, 5.2rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            color: "var(--arctic-powder)",
            marginBottom: "24px",
            animation: "slideUp 500ms ease-out 150ms both",
          }}>
            The Intelligence Layer<br/>
            <span style={{
              background: "linear-gradient(135deg, var(--forsythia) 0%, var(--deep-saffron) 60%, var(--forsythia) 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 3s linear infinite",
              display: "inline-block",
            }}>
              for Modern Teams
            </span>
          </h1>

          {/* Description */}
          <p style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "clamp(1rem, 1.8vw, 1.2rem)",
            color: "var(--mystic-mint)",
            maxWidth: "580px",
            lineHeight: 1.7,
            marginBottom: "44px",
            fontWeight: 400,
            animation: "slideUp 500ms ease-out 200ms both",
          }}>
            NeuralAI unifies your workflows with cutting-edge AI. Automate the mundane, amplify the meaningful, and ship products your users love — at the speed of thought.
          </p>

          {/* CTA Buttons */}
          <div style={{
            display: "flex", gap: "14px", flexWrap: "wrap",
            justifyContent: "center", marginBottom: "60px",
            animation: "slideUp 500ms ease-out 250ms both",
          }}>
            <a href="#"
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "14px 28px", borderRadius: "11px",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.95rem", fontWeight: 600,
                color: "var(--oceanic-noir)", textDecoration: "none",
                background: "linear-gradient(135deg, var(--forsythia), var(--deep-saffron))",
                transition: "transform var(--t-hover), box-shadow var(--t-hover), filter var(--t-hover)",
                animation: "glowPulse 3s ease-in-out infinite",
                position: "relative", overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "translateY(-3px) scale(1.03)";
                el.style.filter = "brightness(1.08)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "";
                el.style.filter = "";
              }}
              onMouseDown={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "scale(0.97)";
              }}
              onMouseUp={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-3px) scale(1.03)";
              }}
            >
              <span>Start building free</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>

            <a href="#"
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "14px 28px", borderRadius: "11px",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.95rem", fontWeight: 500,
                color: "var(--arctic-powder)", textDecoration: "none",
                background: "transparent",
                border: "1px solid rgba(241,246,244,0.2)",
                backdropFilter: "blur(10px)",
                transition: "transform var(--t-hover), border-color var(--t-hover), background var(--t-hover)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "translateY(-2px)";
                el.style.borderColor = "rgba(255,200,1,0.5)";
                el.style.background = "rgba(255,200,1,0.06)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "";
                el.style.borderColor = "rgba(241,246,244,0.2)";
                el.style.background = "transparent";
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor"/>
              </svg>
              <span>Watch demo</span>
            </a>
          </div>

          {/* Stats bar */}
          <div style={{
            display: "flex", alignItems: "center", gap: "clamp(20px,4vw,48px)",
            padding: "24px 40px",
            background: "rgba(17,76,90,0.35)",
            border: "1px solid rgba(255,200,1,0.12)",
            borderRadius: "18px",
            backdropFilter: "blur(16px)",
            flexWrap: "wrap", justifyContent: "center",
            animation: "slideUp 500ms ease-out 300ms both",
          }}>
            <StatCounter target={50000} suffix="+" label="Teams worldwide" />
            <div style={{ width:1, height:36, background:"rgba(255,200,1,0.15)" }}/>
            <StatCounter target={99.9} suffix="%" label="Uptime SLA" decimals={1}/>
            <div style={{ width:1, height:36, background:"rgba(255,200,1,0.15)" }}/>
            <StatCounter target={10}   suffix="x" label="Faster workflows" />
            <div style={{ width:1, height:36, background:"rgba(255,200,1,0.15)" }}/>
            <StatCounter target={2.4}  suffix="B" label="Tokens processed" decimals={1}/>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div aria-hidden="true" style={{
        position: "absolute", bottom: "32px", left: "50%",
        transform: "translateX(-50%)", zIndex: 2,
        display: "flex", alignItems: "center", justifyContent: "center",
        width: "26px", height: "42px",
        border: "1.5px solid rgba(255,200,1,0.25)",
        borderRadius: "99px",
      }}>
        <div style={{
          width: "5px", height: "5px", borderRadius: "50%",
          background: "var(--forsythia)",
          animation: "float2 2s ease-in-out infinite",
        }}/>
      </div>
    </section>
  );
}
