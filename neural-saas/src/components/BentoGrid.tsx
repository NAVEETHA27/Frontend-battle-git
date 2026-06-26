"use client";

import { useEffect, useRef, useState, memo } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const TerminalVisual = memo(function TerminalVisual() {
  const [step, setStep] = useState(0);
  const lines = [
    { type:"prompt", text:"$ neural analyze --workspace" },
    { type:"output", text:"✓ Scanning 1,247 documents..." },
    { type:"output", text:"✓ Building knowledge graph..." },
    { type:"output", text:"✓ Indexing 48 data sources..." },
    { type:"success", text:"✓ Ready. Ask anything." },
  ];
  useEffect(() => {
    const t = setInterval(() => setStep(s => (s < lines.length ? s + 1 : s)), 380);
    return () => clearInterval(t);
  }, []); // eslint-disable-line
  return (
    <div style={{ marginTop: "auto" }}>
      <div style={{
        background: "rgba(0,0,0,0.5)", borderRadius: "10px", overflow: "hidden",
      }}>
        <div style={{
          height:"34px", background:"rgba(0,0,0,0.4)", display:"flex",
          alignItems:"center", gap:"6px", padding:"0 14px",
        }}>
          {["#ff5f57","#febc2e","#28c840"].map((c,i) => (
            <span key={i} style={{ width:10,height:10,borderRadius:"50%",background:c }}/>
          ))}
        </div>
        <div style={{ padding:"14px 16px", fontFamily:"var(--font-jetbrains), monospace", fontSize:"0.76rem", lineHeight:2 }}>
          {lines.slice(0, step).map((l, i) => (
            <div key={i} style={{
              color: l.type === "success" ? "#28c840" : l.type === "prompt" ? "var(--forsythia)" : "rgba(217,232,226,0.6)",
              opacity: 0, animation: "slideUpFast 200ms ease-out forwards",
            }}>
              {l.type === "prompt" && <span style={{ color:"var(--deep-saffron)", marginRight:8 }}>$</span>}
              {l.text}
            </div>
          ))}
          {step >= lines.length && (
            <span style={{ color:"var(--forsythia)", animation:"blink 1s step-end infinite" }}>█</span>
          )}
        </div>
      </div>
    </div>
  );
});

const ChartVisual = memo(function ChartVisual() {
  const [drawn, setDrawn] = useState(false);
  const ref = useRef<SVGPathElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setDrawn(true); obs.disconnect(); } }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div style={{ marginTop:"auto" }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
        <span style={{ fontFamily:"var(--font-jetbrains), monospace", fontSize:"1.6rem", fontWeight:700, color:"var(--forsythia)" }}>98.2%</span>
        <span style={{ padding:"4px 10px", borderRadius:99, background:"rgba(16,185,129,0.15)", color:"#10b981", fontSize:"0.75rem", fontWeight:600 }}>↑ 12.4%</span>
      </div>
      <svg viewBox="0 0 220 70" style={{ width:"100%", height:"auto" }}>
        <defs>
          <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFC801" stopOpacity="0.35"/>
            <stop offset="100%" stopColor="#FFC801" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <path ref={ref}
          d="M0 60 C30 50, 55 25, 80 28 S120 15, 155 10 S190 5, 220 3"
          stroke="var(--forsythia)" strokeWidth="2" fill="none"
          strokeDasharray="600" strokeDashoffset={drawn ? 0 : 600}
          style={{ transition: "stroke-dashoffset 1.8s ease-out" }}
        />
        <path d="M0 60 C30 50, 55 25, 80 28 S120 15, 155 10 S190 5, 220 3 V70 H0Z" fill="url(#cg)"/>
      </svg>
    </div>
  );
});

type BentoItem = {
  tag: string; title: string; desc: string;
  visual?: "terminal" | "chart" | "pills" | "speed" | "integrations";
  span?: "col-2" | "col-1" | "row-2";
  bg: string; delay: number;
};

const BENTO: BentoItem[] = [
  { tag:"Core",         title:"AI Command Center",     desc:"Orchestrate models, agents, and automations across your entire organization from one unified interface.",      visual:"terminal",     span:"col-2", bg:"var(--nocturnal-expedition)", delay:0    },
  { tag:"Speed",        title:"Sub-100ms Responses",   desc:"Edge-deployed inference across 50+ global regions with guaranteed SLA.",                                      visual:"chart",        span:"row-2", bg:"var(--oceanic-noir)",          delay:0.05 },
  { tag:"Models",       title:"Multi-Model AI",        desc:"Switch between GPT-5, Claude, Gemini, and custom models instantly.",                                          visual:"pills",        span:"col-1", bg:"var(--arctic-powder)",         delay:0.1  },
  { tag:"Security",     title:"Zero Data Retention",   desc:"Your data never trains our models. Full GDPR & HIPAA compliance.",                                            visual:undefined,      span:"col-1", bg:"var(--mystic-mint)",           delay:0.15 },
  { tag:"Integrations", title:"Connect Everything",    desc:"200+ native integrations. If it has an API, NeuralAI connects to it.",                                        visual:"integrations", span:"col-2", bg:"var(--oceanic-noir)",          delay:0.2  },
];

const MODEL_PILLS = ["GPT-5","Claude 3.7","Gemini Ultra","Llama 3","Custom"];

const INTEGRATIONS = [
  { label:"GH", color:"#f0f0f0" }, { label:"SL", color:"#4A154B" },
  { label:"FG", color:"#F24E1E" }, { label:"JR", color:"#0052CC" },
  { label:"NT", color:"#000000" }, { label:"+195", color:"rgba(255,200,1,0.8)" },
];

export default function BentoGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const observe    = useScrollReveal({ threshold: 0.06 });
  const [activePill, setActivePill] = useState(1);

  useEffect(() => {
    if (!sectionRef.current) return;
    observe(sectionRef.current.querySelectorAll(".reveal, .reveal-scale"));
  }, [observe]);

  useEffect(() => {
    const t = setInterval(() => setActivePill(p => (p + 1) % MODEL_PILLS.length), 2200);
    return () => clearInterval(t);
  }, []);

  const renderVisual = (item: BentoItem) => {
    const isDark = item.bg === "var(--nocturnal-expedition)" || item.bg === "var(--oceanic-noir)";
    if (item.visual === "terminal") return <TerminalVisual/>;
    if (item.visual === "chart")    return <ChartVisual/>;
    if (item.visual === "pills") return (
      <div style={{ marginTop:"auto", display:"flex", flexWrap:"wrap", gap:"8px" }}>
        {MODEL_PILLS.map((p,i) => (
          <span key={p} style={{
            padding:"6px 14px", borderRadius:99,
            fontFamily:"var(--font-inter), sans-serif",
            fontSize:"0.72rem", fontWeight:600,
            background: i === activePill ? "linear-gradient(135deg, var(--forsythia), var(--deep-saffron))" : "rgba(17,76,90,0.12)",
            color: i === activePill ? "var(--oceanic-noir)" : "var(--nocturnal-expedition)",
            border: i === activePill ? "none" : "1px solid rgba(17,76,90,0.2)",
            transition:"all 400ms ease",
            boxShadow: i === activePill ? "0 0 16px rgba(255,200,1,0.3)" : "none",
          }}>{p}</span>
        ))}
      </div>
    );
    if (item.visual === "integrations") return (
      <div style={{ marginTop:"auto", display:"flex", gap:"10px", flexWrap:"wrap" }}>
        {INTEGRATIONS.map(({label, color}) => (
          <div key={label} style={{
            width:44, height:44, borderRadius:10,
            background:"rgba(255,255,255,0.06)",
            border:"1px solid rgba(255,200,1,0.12)",
            display:"flex", alignItems:"center", justifyContent:"center",
            fontFamily:"var(--font-jetbrains), monospace",
            fontSize: label.startsWith("+") ? "0.65rem" : "0.7rem",
            fontWeight:700, color,
            transition:"all 180ms ease", cursor:"default",
          }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
              (e.currentTarget as HTMLElement).style.background = "rgba(255,200,1,0.1)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,200,1,0.4)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "";
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,200,1,0.12)";
            }}
          >{label}</div>
        ))}
      </div>
    );
    if (!item.visual) return (
      <div style={{ marginTop:"auto", display:"flex", justifyContent:"center", alignItems:"center", padding:"16px 0" }}>
        <div style={{ position:"relative", width:52, height:52 }}>
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none"
            stroke="url(#sg)" strokeWidth="1.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <defs>
              <linearGradient id="sg" x1="4" y1="2" x2="20" y2="22">
                <stop offset="0%" stopColor="var(--forsythia)"/>
                <stop offset="100%" stopColor="var(--deep-saffron)"/>
              </linearGradient>
            </defs>
          </svg>
          <div style={{
            position:"absolute", inset:"-12px", borderRadius:"50%",
            background:"radial-gradient(circle, rgba(255,200,1,0.2), transparent 70%)",
            animation:"orbPulse 3s ease-in-out infinite",
          }}/>
        </div>
      </div>
    );
    return null;
  };

  return (
    <section id="platform" ref={sectionRef}
      style={{ padding:"var(--section-padding) 0", background:"var(--nocturnal-expedition)" }}
    >
      <div style={{ maxWidth:"1200px", margin:"0 auto", padding:"0 24px" }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign:"center", marginBottom:"64px" }}>
          <div style={{
            display:"inline-block", padding:"6px 14px", borderRadius:99,
            background:"rgba(255,200,1,0.12)", border:"1px solid rgba(255,200,1,0.25)",
            fontFamily:"var(--font-inter), sans-serif",
            fontSize:"0.72rem", fontWeight:700,
            color:"var(--forsythia)", letterSpacing:"0.1em",
            textTransform:"uppercase", marginBottom:"20px",
          }}>Platform</div>
          <h2 style={{
            fontFamily:"var(--font-jetbrains), monospace",
            fontSize:"clamp(2rem,4vw,3.2rem)", fontWeight:700,
            letterSpacing:"-0.025em", lineHeight:1.15,
            color:"var(--arctic-powder)", marginBottom:"16px",
          }}>
            One platform,{" "}
            <span style={{
              background:"linear-gradient(135deg, var(--forsythia), var(--deep-saffron))",
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text",
            }}>endless possibilities</span>
          </h2>
          <p style={{
            fontFamily:"var(--font-inter), sans-serif",
            fontSize:"1.05rem", color:"var(--mystic-mint)",
            maxWidth:"480px", margin:"0 auto", lineHeight:1.65,
          }}>
            Everything you need to build, deploy, and scale AI-powered workflows.
          </p>
        </div>

        {/* Bento grid */}
        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(3, 1fr)",
          gridAutoRows:"280px",
          gap:"16px",
        }}
          className="bento-grid"
        >
          {BENTO.map((item) => {
            const isDark = item.bg === "var(--nocturnal-expedition)" || item.bg === "var(--oceanic-noir)";
            const titleColor  = isDark ? "var(--arctic-powder)" : "var(--oceanic-noir)";
            const descColor   = isDark ? "rgba(217,232,226,0.6)" : "rgba(23,43,54,0.65)";
            const tagBg       = isDark ? "rgba(255,200,1,0.12)" : "rgba(17,76,90,0.1)";
            const tagColor    = isDark ? "var(--forsythia)" : "var(--nocturnal-expedition)";
            const tagBorder   = isDark ? "rgba(255,200,1,0.2)" : "rgba(17,76,90,0.15)";

            return (
              <div key={item.title}
                className="reveal-scale"
                style={{
                  gridColumn: item.span === "col-2" ? "span 2" : "span 1",
                  gridRow:    item.span === "row-2" ? "span 2" : "span 1",
                  background: item.bg,
                  border: `1px solid ${isDark ? "rgba(255,200,1,0.1)" : "rgba(255,200,1,0.2)"}`,
                  borderRadius:"20px",
                  padding:"28px",
                  display:"flex", flexDirection:"column",
                  position:"relative", overflow:"hidden",
                  transitionDelay:`${item.delay}s`,
                  transition:"transform 180ms ease-out, box-shadow 180ms ease-out, border-color 180ms ease-out",
                  cursor:"default",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(-4px) scale(1.01)";
                  el.style.boxShadow = "0 20px 50px rgba(0,0,0,0.4), 0 0 30px rgba(255,200,1,0.1)";
                  el.style.borderColor = "rgba(255,200,1,0.45)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "";
                  el.style.boxShadow = "";
                  el.style.borderColor = isDark ? "rgba(255,200,1,0.1)" : "rgba(255,200,1,0.2)";
                }}
              >
                <span style={{
                  display:"inline-block", padding:"4px 10px", borderRadius:99,
                  background:tagBg, border:`1px solid ${tagBorder}`,
                  fontFamily:"var(--font-inter), sans-serif",
                  fontSize:"0.62rem", fontWeight:700, color:tagColor,
                  letterSpacing:"0.08em", textTransform:"uppercase",
                  marginBottom:"12px", width:"fit-content",
                }}>{item.tag}</span>

                <h3 style={{
                  fontFamily:"var(--font-jetbrains), monospace",
                  fontSize:"1.1rem", fontWeight:700,
                  color:titleColor, marginBottom:"8px",
                  letterSpacing:"-0.02em",
                }}>{item.title}</h3>

                <p style={{
                  fontFamily:"var(--font-inter), sans-serif",
                  fontSize:"0.85rem", color:descColor,
                  lineHeight:1.65, flex:1,
                }}>{item.desc}</p>

                {renderVisual(item)}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .bento-grid { grid-template-columns: repeat(2,1fr) !important; }
          .bento-grid > div[style*="span 2"] { grid-column: span 2 !important; }
          .bento-grid > div[style*="row-2"]  { grid-row: span 1 !important; }
        }
        @media (max-width: 600px) {
          .bento-grid { grid-template-columns: 1fr !important; }
          .bento-grid > div[style*="span 2"] { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  );
}
