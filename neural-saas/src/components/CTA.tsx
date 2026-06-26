"use client";

import { useEffect, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const observe    = useScrollReveal({ threshold: 0.2 });

  useEffect(() => {
    if (!sectionRef.current) return;
    observe(sectionRef.current.querySelectorAll(".reveal, .reveal-scale"));
  }, [observe]);

  return (
    <section
      ref={sectionRef}
      style={{
        padding: "var(--section-padding) 0",
        background: "var(--nocturnal-expedition)",
        position: "relative", overflow: "hidden",
      }}
    >
      {/* Background orbs */}
      {[
        { w:600, h:600, bg:"rgba(255,200,1,0.07)", top:"-200px", left:"-100px", anim:"float1" },
        { w:400, h:400, bg:"rgba(255,153,50,0.05)", bottom:"-100px", right:"-50px", anim:"float2" },
      ].map((o,i) => (
        <div key={i} aria-hidden="true" style={{
          position:"absolute", width:o.w, height:o.h, borderRadius:"50%",
          background:o.bg, filter:"blur(80px)",
          top: o.top, bottom: (o as any).bottom,
          left: o.left, right: (o as any).right,
          animation:`${o.anim} 12s ease-in-out ${i*2}s infinite`,
          willChange:"transform", zIndex:0,
          pointerEvents:"none",
        }}/>
      ))}

      {/* Grid overlay */}
      <div aria-hidden="true" style={{
        position:"absolute", inset:0, zIndex:0,
        backgroundImage:"linear-gradient(rgba(255,200,1,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,200,1,0.03) 1px, transparent 1px)",
        backgroundSize:"56px 56px",
        maskImage:"radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 80%)",
        WebkitMaskImage:"radial-gradient(ellipse 70% 70% at 50% 50%, black 20%, transparent 80%)",
        pointerEvents:"none",
      }}/>

      <div style={{ maxWidth:"1000px", margin:"0 auto", padding:"0 24px", position:"relative", zIndex:2 }}>
        <div className="reveal" style={{ textAlign:"center" }}>

          <div style={{
            display:"inline-flex", alignItems:"center", gap:"8px",
            padding:"7px 16px", borderRadius:99,
            background:"rgba(255,200,1,0.1)", border:"1px solid rgba(255,200,1,0.25)",
            fontFamily:"var(--font-inter), sans-serif",
            fontSize:"0.75rem", fontWeight:600, color:"var(--forsythia)",
            marginBottom:"28px",
          }}>
            <span style={{ width:6, height:6, borderRadius:"50%", background:"#10b981", boxShadow:"0 0 6px #10b981", animation:"dotPulse 2s ease-in-out infinite" }}/>
            50,000+ teams already building with NeuralAI
          </div>

          <h2 style={{
            fontFamily:"var(--font-jetbrains), monospace",
            fontSize:"clamp(2.2rem,5vw,3.8rem)",
            fontWeight:700, letterSpacing:"-0.03em",
            color:"var(--arctic-powder)",
            marginBottom:"20px", lineHeight:1.1,
          }}>
            Ready to build<br/>
            <span style={{
              background:"linear-gradient(135deg, var(--forsythia) 0%, var(--deep-saffron) 100%)",
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text",
            }}>at AI speed?</span>
          </h2>

          <p style={{
            fontFamily:"var(--font-inter), sans-serif",
            fontSize:"1.1rem", color:"var(--mystic-mint)",
            maxWidth:"460px", margin:"0 auto 44px",
            lineHeight:1.65,
          }}>
            Join 50,000+ teams already using NeuralAI. Start free, no credit card required.
          </p>

          <div style={{ display:"flex", gap:"14px", justifyContent:"center", flexWrap:"wrap", marginBottom:"20px" }}>
            <a href="#"
              style={{
                display:"inline-flex", alignItems:"center", gap:"8px",
                padding:"14px 28px", borderRadius:"11px",
                fontFamily:"var(--font-inter), sans-serif",
                fontSize:"0.95rem", fontWeight:600,
                color:"var(--oceanic-noir)", textDecoration:"none",
                background:"linear-gradient(135deg, var(--forsythia), var(--deep-saffron))",
                transition:"transform 180ms ease, box-shadow 180ms ease, filter 180ms ease",
                animation:"glowPulse 3s ease-in-out infinite",
                position:"relative", overflow:"hidden",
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
              onMouseDown={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(0.97)"; }}
              onMouseUp={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px) scale(1.03)"; }}
            >
              <span>Get started for free</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>

            <a href="#"
              style={{
                display:"inline-flex", alignItems:"center", gap:"8px",
                padding:"14px 28px", borderRadius:"11px",
                fontFamily:"var(--font-inter), sans-serif",
                fontSize:"0.95rem", fontWeight:500,
                color:"var(--arctic-powder)", textDecoration:"none",
                border:"1px solid rgba(241,246,244,0.2)",
                backdropFilter:"blur(10px)",
                transition:"transform 180ms ease, border-color 180ms ease, background 180ms ease",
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
            >Talk to sales</a>
          </div>

          <p style={{
            fontFamily:"var(--font-inter), sans-serif",
            fontSize:"0.8rem", color:"rgba(217,232,226,0.4)",
          }}>
            14-day free trial · No credit card · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
