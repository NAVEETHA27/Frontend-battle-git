"use client";

import {
  useEffect, useRef, useState, useCallback, memo,
} from "react";

/* ─────────────────────────────────────────────────────────────
   TYPES
───────────────────────────────────────────────────────────── */
interface TrailCard {
  id: number;
  x: number;
  y: number;
  vx: number;      // velocity x (for rotation)
  vy: number;      // velocity y
  cardIndex: number;
  scale: number;
  born: number;
  life: number;    // ms lifetime
}

interface ToastNote {
  id: number;
  text: string;
  x: number;
  y: number;
  born: number;
}

/* ─────────────────────────────────────────────────────────────
   AI STATUS MESSAGES
───────────────────────────────────────────────────────────── */
const AI_MESSAGES = [
  "Analyzing Data...",
  "Generating Insights...",
  "Automating Workflow...",
  "AI Model Running...",
  "Sync Complete ✓",
  "98.7% Accuracy",
  "Predictive Analysis Ready",
  "Connected to Cloud",
  "Neural Net Active",
  "Pipeline Optimized",
  "Context Loaded",
  "Model Fine-tuned",
];

/* ─────────────────────────────────────────────────────────────
   AI SVG CARD DEFINITIONS
───────────────────────────────────────────────────────────── */
const AI_CARDS = [
  // 0 — Analytics Dashboard
  {
    w: 220, h: 140,
    label: "Analytics",
    accent: "#FFC801",
    render: () => (
      <svg viewBox="0 0 220 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="220" height="140" rx="14" fill="rgba(17,76,90,0.95)"/>
        <rect x="1" y="1" width="218" height="138" rx="13" stroke="rgba(255,200,1,0.25)" strokeWidth="1"/>
        <text x="14" y="22" fontFamily="monospace" fontSize="9" fill="rgba(255,200,1,0.6)" letterSpacing="1">ANALYTICS DASHBOARD</text>
        {/* Bar chart */}
        {[28,45,32,58,42,66,38,52].map((h,i) => (
          <rect key={i} x={14+i*24} y={100-h} width="16" height={h} rx="3"
            fill={i===6 ? "#FFC801" : "rgba(255,200,1,0.25)"}/>
        ))}
        {/* Line */}
        <polyline points="14,72 38,55 62,68 86,42 110,56 134,34 158,48 182,26 206,38"
          stroke="#FF9932" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <circle cx="182" cy="26" r="3" fill="#FF9932"/>
        <text x="14" y="132" fontFamily="monospace" fontSize="7" fill="rgba(217,232,226,0.4)">Last 8 weeks</text>
        <text x="160" y="22" fontFamily="monospace" fontSize="9" fill="#FFC801">↑ 24.3%</text>
      </svg>
    ),
  },
  // 1 — Neural Network
  {
    w: 200, h: 160,
    label: "Neural Net",
    accent: "#FF9932",
    render: () => (
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="160" rx="14" fill="rgba(23,43,54,0.95)"/>
        <rect x="1" y="1" width="198" height="158" rx="13" stroke="rgba(255,153,50,0.3)" strokeWidth="1"/>
        <text x="12" y="20" fontFamily="monospace" fontSize="8" fill="rgba(255,153,50,0.7)" letterSpacing="1">NEURAL NETWORK</text>
        {/* Nodes L1 */}
        {[40,70,100,130].map((y,i)=>(
          <circle key={i} cx="35" cy={y} r="6" fill="none" stroke="rgba(255,200,1,0.5)" strokeWidth="1.5"/>
        ))}
        {/* Nodes L2 */}
        {[55,90,125].map((y,i)=>(
          <circle key={i} cx="100" cy={y} r="7" fill="rgba(255,200,1,0.15)" stroke="#FFC801" strokeWidth="1.5"/>
        ))}
        {/* Nodes L3 */}
        {[70,110].map((y,i)=>(
          <circle key={i} cx="165" cy={y} r="6" fill="rgba(255,153,50,0.2)" stroke="#FF9932" strokeWidth="1.5"/>
        ))}
        {/* Connections L1-L2 */}
        {[40,70,100,130].map((y1)=>[55,90,125].map((y2)=>(
          <line key={`${y1}-${y2}`} x1="41" y1={y1} x2="93" y2={y2} stroke="rgba(255,200,1,0.12)" strokeWidth="1"/>
        )))}
        {/* Connections L2-L3 */}
        {[55,90,125].map((y1)=>[70,110].map((y2)=>(
          <line key={`${y1}-${y2}`} x1="107" y1={y1} x2="159" y2={y2} stroke="rgba(255,153,50,0.15)" strokeWidth="1"/>
        )))}
        <text x="12" y="152" fontFamily="monospace" fontSize="7" fill="rgba(217,232,226,0.35)">3-layer deep network</text>
      </svg>
    ),
  },
  // 2 — AI Chat Window
  {
    w: 210, h: 155,
    label: "AI Chat",
    accent: "#D9E8E2",
    render: () => (
      <svg viewBox="0 0 210 155" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="210" height="155" rx="14" fill="rgba(17,76,90,0.95)"/>
        <rect x="1" y="1" width="208" height="153" rx="13" stroke="rgba(217,232,226,0.2)" strokeWidth="1"/>
        <text x="12" y="20" fontFamily="monospace" fontSize="8" fill="rgba(217,232,226,0.6)" letterSpacing="1">AI ASSISTANT</text>
        {/* Dot status */}
        <circle cx="188" cy="13" r="4" fill="#10b981"/>
        {/* User bubble */}
        <rect x="80" y="30" width="118" height="28" rx="10" fill="rgba(255,200,1,0.18)"/>
        <text x="90" y="48" fontFamily="sans-serif" fontSize="8" fill="#FFC801">Summarize this report</text>
        {/* AI bubble */}
        <rect x="12" y="66" width="150" height="44" rx="10" fill="rgba(241,246,244,0.08)"/>
        <text x="20" y="82" fontFamily="sans-serif" fontSize="7.5" fill="rgba(217,232,226,0.8)">Here's a 3-point summary</text>
        <text x="20" y="95" fontFamily="sans-serif" fontSize="7.5" fill="rgba(217,232,226,0.5)">of the Q3 data analysis...</text>
        {/* Input */}
        <rect x="12" y="120" width="170" height="22" rx="11" fill="rgba(255,255,255,0.05)" stroke="rgba(255,200,1,0.2)" strokeWidth="1"/>
        <text x="22" y="133" fontFamily="sans-serif" fontSize="7.5" fill="rgba(217,232,226,0.25)">Ask anything...</text>
        <circle cx="192" cy="131" r="8" fill="rgba(255,200,1,0.9)"/>
        <text x="188" y="135" fontFamily="sans-serif" fontSize="9" fill="#172B36">→</text>
      </svg>
    ),
  },
  // 3 — Workflow Automation
  {
    w: 230, h: 145,
    label: "Workflow",
    accent: "#FFC801",
    render: () => (
      <svg viewBox="0 0 230 145" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="230" height="145" rx="14" fill="rgba(23,43,54,0.95)"/>
        <rect x="1" y="1" width="228" height="143" rx="13" stroke="rgba(255,200,1,0.2)" strokeWidth="1"/>
        <text x="12" y="20" fontFamily="monospace" fontSize="8" fill="rgba(255,200,1,0.6)" letterSpacing="1">WORKFLOW AUTOMATION</text>
        {/* Nodes */}
        {[
          { x:20, y:72, label:"Trigger", color:"#FFC801" },
          { x:82, y:52, label:"Filter",  color:"rgba(255,200,1,0.5)" },
          { x:82, y:92, label:"Parse",   color:"rgba(255,200,1,0.5)" },
          { x:148,y:72, label:"AI",      color:"#FF9932" },
          { x:210,y:72, label:"Output",  color:"rgba(16,185,129,0.8)" },
        ].map(({x,y,label,color})=>(
          <g key={label}>
            <rect x={x-18} y={y-11} width="36" height="22" rx="6" fill="rgba(255,255,255,0.05)" stroke={color} strokeWidth="1"/>
            <text x={x} y={y+4} fontFamily="monospace" fontSize="6.5" fill={color} textAnchor="middle">{label}</text>
          </g>
        ))}
        {/* Arrows */}
        <line x1="38" y1="65" x2="64" y2="56" stroke="rgba(255,200,1,0.3)" strokeWidth="1" markerEnd="url(#arr)"/>
        <line x1="38" y1="79" x2="64" y2="88" stroke="rgba(255,200,1,0.3)" strokeWidth="1"/>
        <line x1="100" y1="58" x2="130" y2="68" stroke="rgba(255,200,1,0.3)" strokeWidth="1"/>
        <line x1="100" y1="88" x2="130" y2="77" stroke="rgba(255,200,1,0.3)" strokeWidth="1"/>
        <line x1="166" y1="72" x2="192" y2="72" stroke="#FF9932" strokeWidth="1.5" markerEnd="url(#arr2)"/>
        <defs>
          <marker id="arr" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto">
            <path d="M0,0 L4,2 L0,4" fill="none" stroke="rgba(255,200,1,0.4)" strokeWidth="1"/>
          </marker>
          <marker id="arr2" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto">
            <path d="M0,0 L4,2 L0,4" fill="none" stroke="#FF9932" strokeWidth="1"/>
          </marker>
        </defs>
        <text x="12" y="136" fontFamily="monospace" fontSize="7" fill="rgba(16,185,129,0.6)">● 3 workflows running</text>
      </svg>
    ),
  },
  // 4 — API Integration
  {
    w: 195, h: 150,
    label: "API",
    accent: "#FF9932",
    render: () => (
      <svg viewBox="0 0 195 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="195" height="150" rx="14" fill="rgba(17,76,90,0.95)"/>
        <rect x="1" y="1" width="193" height="148" rx="13" stroke="rgba(255,153,50,0.25)" strokeWidth="1"/>
        <text x="12" y="20" fontFamily="monospace" fontSize="8" fill="rgba(255,153,50,0.7)" letterSpacing="1">API INTEGRATION</text>
        {/* Code lines */}
        {[
          { y:35, text:'POST /v1/analyze', color:'#FF9932' },
          { y:49, text:'  model: "gpt-5"',  color:'rgba(217,232,226,0.5)' },
          { y:63, text:'  stream: true',     color:'rgba(217,232,226,0.5)' },
          { y:77, text:'→ 200 OK',           color:'#10b981' },
          { y:91, text:'  tokens: 1,240',    color:'rgba(217,232,226,0.35)' },
          { y:105,text:'  latency: 87ms',    color:'rgba(217,232,226,0.35)' },
        ].map(({y,text,color})=>(
          <text key={y} x="12" y={y} fontFamily="monospace" fontSize="8" fill={color}>{text}</text>
        ))}
        {/* Status bar */}
        <rect x="12" y="118" width="171" height="18" rx="5" fill="rgba(16,185,129,0.1)"/>
        <text x="20" y="130" fontFamily="monospace" fontSize="7.5" fill="#10b981">● CONNECTED  •  87ms avg</text>
      </svg>
    ),
  },
  // 5 — ML Metrics
  {
    w: 205, h: 148,
    label: "ML Metrics",
    accent: "#FFC801",
    render: () => (
      <svg viewBox="0 0 205 148" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="205" height="148" rx="14" fill="rgba(23,43,54,0.95)"/>
        <rect x="1" y="1" width="203" height="146" rx="13" stroke="rgba(255,200,1,0.2)" strokeWidth="1"/>
        <text x="12" y="20" fontFamily="monospace" fontSize="8" fill="rgba(255,200,1,0.6)" letterSpacing="1">MODEL METRICS</text>
        {/* Circular progress */}
        <circle cx="50" cy="82" r="28" stroke="rgba(255,255,255,0.06)" strokeWidth="5" fill="none"/>
        <circle cx="50" cy="82" r="28" stroke="#FFC801" strokeWidth="5" fill="none"
          strokeDasharray="175.9" strokeDashoffset="22" strokeLinecap="round"
          transform="rotate(-90 50 82)"/>
        <text x="50" y="86" fontFamily="monospace" fontSize="10" fontWeight="bold" fill="#FFC801" textAnchor="middle">87%</text>
        <text x="50" y="96" fontFamily="monospace" fontSize="6" fill="rgba(217,232,226,0.4)" textAnchor="middle">accuracy</text>
        {/* Stats */}
        {[
          { label:'Precision', val:'91.2%', y:42  },
          { label:'Recall',    val:'84.7%', y:62  },
          { label:'F1 Score',  val:'87.8%', y:82  },
          { label:'AUC-ROC',   val:'0.943', y:102 },
        ].map(({label,val,y})=>(
          <g key={label}>
            <text x="100" y={y} fontFamily="monospace" fontSize="7.5" fill="rgba(217,232,226,0.45)">{label}</text>
            <text x="185" y={y} fontFamily="monospace" fontSize="7.5" fill="rgba(255,200,1,0.8)" textAnchor="end">{val}</text>
            <rect x="100" y={y+3} width="85" height="2" rx="1" fill="rgba(255,255,255,0.05)"/>
            <rect x="100" y={y+3} width={parseFloat(val)*0.85} height="2" rx="1" fill="rgba(255,200,1,0.3)"/>
          </g>
        ))}
        <text x="12" y="138" fontFamily="monospace" fontSize="7" fill="rgba(217,232,226,0.3)">Updated 2 min ago</text>
      </svg>
    ),
  },
  // 6 — Cloud Infrastructure
  {
    w: 220, h: 148,
    label: "Cloud",
    accent: "#D9E8E2",
    render: () => (
      <svg viewBox="0 0 220 148" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="220" height="148" rx="14" fill="rgba(17,76,90,0.95)"/>
        <rect x="1" y="1" width="218" height="146" rx="13" stroke="rgba(217,232,226,0.15)" strokeWidth="1"/>
        <text x="12" y="20" fontFamily="monospace" fontSize="8" fill="rgba(217,232,226,0.5)" letterSpacing="1">CLOUD INFRASTRUCTURE</text>
        {/* Nodes */}
        {[
          {x:110,y:50,r:12,label:"HUB",  fill:"rgba(255,200,1,0.2)", stroke:"#FFC801"},
          {x:40, y:95,r:9, label:"EU-W", fill:"rgba(255,255,255,0.05)",stroke:"rgba(217,232,226,0.4)"},
          {x:90, y:110,r:9,label:"US-E", fill:"rgba(255,255,255,0.05)",stroke:"rgba(217,232,226,0.4)"},
          {x:140,y:110,r:9,label:"AP-S", fill:"rgba(255,255,255,0.05)",stroke:"rgba(217,232,226,0.4)"},
          {x:185,y:90,r:9, label:"US-W", fill:"rgba(255,255,255,0.05)",stroke:"rgba(217,232,226,0.4)"},
        ].map(({x,y,r,label,fill,stroke})=>(
          <g key={label}>
            <line x1="110" y1="62" x2={x} y2={y-r} stroke="rgba(255,200,1,0.15)" strokeWidth="1" strokeDasharray="3,3"/>
            <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth="1"/>
            <text x={x} y={y+3} fontFamily="monospace" fontSize="5" fill={stroke} textAnchor="middle">{label}</text>
          </g>
        ))}
        <circle cx="110" cy="50" r="4" fill="#FFC801" opacity="0.8"/>
        <text x="12" y="138" fontFamily="monospace" fontSize="7" fill="rgba(16,185,129,0.5)">● 50+ regions  •  99.9% uptime</text>
      </svg>
    ),
  },
  // 7 — Data Pipeline
  {
    w: 215, h: 142,
    label: "Pipeline",
    accent: "#FF9932",
    render: () => (
      <svg viewBox="0 0 215 142" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="215" height="142" rx="14" fill="rgba(23,43,54,0.95)"/>
        <rect x="1" y="1" width="213" height="140" rx="13" stroke="rgba(255,153,50,0.2)" strokeWidth="1"/>
        <text x="12" y="20" fontFamily="monospace" fontSize="8" fill="rgba(255,153,50,0.6)" letterSpacing="1">DATA PIPELINE</text>
        {/* Pipeline stages */}
        {[
          {x:15,  label:"Ingest",  pct:100, color:"#FFC801"},
          {x:60,  label:"Clean",   pct:88,  color:"#FF9932"},
          {x:105, label:"Process", pct:74,  color:"rgba(255,200,1,0.7)"},
          {x:150, label:"Enrich",  pct:61,  color:"rgba(255,153,50,0.6)"},
          {x:195, label:"Output",  pct:55,  color:"rgba(217,232,226,0.4)"},
        ].map(({x,label,pct,color})=>(
          <g key={label}>
            <rect x={x-10} y={115-(pct*0.7)} width="20" height={pct*0.7} rx="4" fill={color} opacity="0.8"/>
            <text x={x} y="128" fontFamily="monospace" fontSize="5.5" fill="rgba(217,232,226,0.4)" textAnchor="middle">{label}</text>
            <text x={x} y={110-(pct*0.7)} fontFamily="monospace" fontSize="6.5" fill={color} textAnchor="middle">{pct}%</text>
            {x < 195 && <line x1={x+11} y1="90" x2={x+38} y2="90" stroke="rgba(255,200,1,0.2)" strokeWidth="1" strokeDasharray="3,2"/>}
          </g>
        ))}
        <text x="12" y="140" fontFamily="monospace" fontSize="7" fill="rgba(255,153,50,0.5)">2.4B tokens processed today</text>
      </svg>
    ),
  },
] as const;

/* ─────────────────────────────────────────────────────────────
   TRAIL CARD — rendered per trail item
───────────────────────────────────────────────────────────── */
const TrailCardEl = memo(function TrailCardEl({
  card, elapsed,
}: { card: TrailCard; elapsed: number }) {
  const progress  = Math.min(elapsed / card.life, 1);
  const fadeIn    = Math.min(elapsed / 120, 1);
  const fadeOut   = progress > 0.65 ? 1 - (progress - 0.65) / 0.35 : 1;
  const opacity   = fadeIn * fadeOut;

  // Rotation based on velocity — capped ±18 deg
  const rot = Math.max(-18, Math.min(18, card.vx * 0.04));

  // Scale: starts 0.6, grows to 1 quickly, shrinks at end
  const scale = progress < 0.15
    ? 0.6 + (progress / 0.15) * 0.4
    : progress > 0.75
    ? 1 - (progress - 0.75) / 0.25 * 0.25
    : 1;

  // Slight vertical float drift
  const floatY = Math.sin(progress * Math.PI) * -18;

  const cardDef = AI_CARDS[card.cardIndex % AI_CARDS.length];

  return (
    <div
      aria-hidden="true"
      style={{
        position:   "absolute",
        left:       card.x - cardDef.w / 2,
        top:        card.y - cardDef.h / 2,
        width:      cardDef.w,
        height:     cardDef.h,
        opacity,
        transform:  `translateY(${floatY}px) rotate(${rot}deg) scale(${scale})`,
        pointerEvents: "none",
        borderRadius: 14,
        boxShadow: `0 0 30px ${cardDef.accent}26, 0 8px 32px rgba(0,0,0,0.45)`,
        filter: `blur(${(1 - fadeIn) * 4}px)`,
        willChange: "transform, opacity",
        zIndex: Math.round(1000 - elapsed),
      }}
    >
      {cardDef.render()}
    </div>
  );
});

/* ─────────────────────────────────────────────────────────────
   TOAST NOTIFICATION
───────────────────────────────────────────────────────────── */
const ToastEl = memo(function ToastEl({
  note, elapsed,
}: { note: ToastNote; elapsed: number }) {
  const LIFE = 2400;
  const progress = Math.min(elapsed / LIFE, 1);
  const fadeIn   = Math.min(elapsed / 200, 1);
  const fadeOut  = progress > 0.75 ? 1 - (progress - 0.75) / 0.25 : 1;
  const opacity  = fadeIn * fadeOut;
  const translateY = (1 - fadeIn) * 12;

  return (
    <div
      aria-live="polite"
      style={{
        position:    "absolute",
        left:        note.x,
        top:         note.y,
        opacity,
        transform:   `translateY(${translateY}px)`,
        pointerEvents: "none",
        display:     "flex",
        alignItems:  "center",
        gap:         8,
        padding:     "9px 16px",
        borderRadius: 99,
        background:  "rgba(17,76,90,0.88)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border:      "1px solid rgba(255,200,1,0.3)",
        boxShadow:   "0 4px 24px rgba(0,0,0,0.4), 0 0 16px rgba(255,200,1,0.08)",
        whiteSpace:  "nowrap",
        willChange:  "transform, opacity",
        zIndex:      2000,
      }}
    >
      <span style={{
        width: 6, height: 6, borderRadius: "50%",
        background: "#10b981",
        boxShadow: "0 0 6px #10b981",
        flexShrink: 0,
      }}/>
      <span style={{
        fontFamily: "var(--font-jetbrains), monospace",
        fontSize: "0.72rem",
        fontWeight: 500,
        color: "var(--arctic-powder)",
        letterSpacing: "0.02em",
      }}>{note.text}</span>
    </div>
  );
});

/* ─────────────────────────────────────────────────────────────
   CUSTOM CURSOR DOT
───────────────────────────────────────────────────────────── */
const CursorDot = memo(function CursorDot({
  x, y, active,
}: { x: number; y: number; active: boolean }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position:  "absolute",
        left:      x - 8,
        top:       y - 8,
        width:     16,
        height:    16,
        borderRadius: "50%",
        background: active
          ? "radial-gradient(circle, #FFC801 0%, rgba(255,153,50,0.8) 100%)"
          : "rgba(255,200,1,0.4)",
        boxShadow: active
          ? "0 0 20px rgba(255,200,1,0.8), 0 0 40px rgba(255,200,1,0.3)"
          : "0 0 8px rgba(255,200,1,0.3)",
        pointerEvents: "none",
        willChange: "transform",
        zIndex: 9999,
        transition: "background 200ms ease, box-shadow 200ms ease, width 200ms ease, height 200ms ease",
      }}
    />
  );
});

/* ─────────────────────────────────────────────────────────────
   STATIC BACKGROUND SVG ILLUSTRATIONS
───────────────────────────────────────────────────────────── */
const BackgroundIllustrations = memo(function BackgroundIllustrations() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {/* Top-left: faint network nodes */}
      <svg style={{ position:"absolute", top:-20, left:-20, opacity:0.06 }}
        width="320" height="320" viewBox="0 0 320 320">
        {[[40,80],[120,40],[200,100],[80,180],[160,200],[260,140],[300,240],[180,280]].map(([x,y],i,arr)=>(
          <g key={i}>
            <circle cx={x} cy={y} r="5" fill="#FFC801"/>
            {arr.slice(i+1).map(([x2,y2],j)=>
              Math.hypot(x2-x,y2-y)<140 && (
                <line key={j} x1={x} y1={y} x2={x2} y2={y2} stroke="#FFC801" strokeWidth="0.8"/>
              )
            )}
          </g>
        ))}
      </svg>

      {/* Bottom-right: data pipeline diagram */}
      <svg style={{ position:"absolute", bottom:-10, right:-10, opacity:0.06 }}
        width="280" height="200" viewBox="0 0 280 200">
        {[0,1,2,3].map(i=>(
          <g key={i}>
            <rect x={20+i*65} y={80} width={50} height={30} rx="6"
              fill="none" stroke="#FF9932" strokeWidth="1"/>
            {i<3 && <line x1={70+i*65} y1={95} x2={84+i*65} y2={95}
              stroke="#FF9932" strokeWidth="1" strokeDasharray="3,3"/>}
          </g>
        ))}
      </svg>

      {/* Center: faint hexagon grid */}
      <svg style={{ position:"absolute", top:"20%", left:"35%", opacity:0.04 }}
        width="300" height="300" viewBox="0 0 300 300">
        {[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{
          const col = i%4, row = Math.floor(i/4);
          const x = 40 + col*75 + (row%2)*37;
          const y = 40 + row*65;
          const pts = Array.from({length:6},(_,k)=>{
            const a = (Math.PI/3)*k - Math.PI/6;
            return `${x+28*Math.cos(a)},${y+28*Math.sin(a)}`;
          }).join(" ");
          return <polygon key={i} points={pts} fill="none" stroke="#D9E8E2" strokeWidth="1"/>;
        })}
      </svg>
    </div>
  );
});

/* ─────────────────────────────────────────────────────────────
   SECTION HEADER
───────────────────────────────────────────────────────────── */
const ShowcaseHeader = memo(function ShowcaseHeader({ hasInteracted }: { hasInteracted: boolean }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 48, pointerEvents: "none" }}>
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        padding: "6px 16px", borderRadius: 99,
        background: "rgba(255,200,1,0.1)",
        border: "1px solid rgba(255,200,1,0.22)",
        fontFamily: "var(--font-inter), sans-serif",
        fontSize: "0.72rem", fontWeight: 700,
        color: "var(--forsythia)",
        letterSpacing: "0.1em", textTransform: "uppercase",
        marginBottom: 20,
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: "50%",
          background: "#10b981",
          boxShadow: "0 0 6px #10b981",
          animation: "dotPulse 2s ease-in-out infinite",
        }}/>
        Interactive AI Experience
      </div>

      <h2 style={{
        fontFamily: "var(--font-jetbrains), monospace",
        fontSize: "clamp(1.9rem, 3.8vw, 3rem)",
        fontWeight: 700,
        letterSpacing: "-0.025em",
        lineHeight: 1.15,
        color: "var(--arctic-powder)",
        marginBottom: 16,
      }}>
        Move your cursor to explore<br/>
        <span style={{
          background: "linear-gradient(135deg, var(--forsythia) 0%, var(--deep-saffron) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>the intelligence layer</span>
      </h2>

      <p style={{
        fontFamily: "var(--font-inter), sans-serif",
        fontSize: "1rem",
        color: "var(--mystic-mint)",
        opacity: 0.7,
        maxWidth: 480,
        margin: "0 auto",
        lineHeight: 1.65,
        transition: "opacity 400ms ease",
      }}>
        {hasInteracted
          ? "Floating AI cards trail your cursor — each one a live glimpse into the platform"
          : "Hover anywhere inside this area to experience real-time AI card trails"}
      </p>
    </div>
  );
});
