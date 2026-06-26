"use client";

import { useState, useCallback, useEffect, useRef, memo } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

type Currency = "usd" | "eur" | "gbp";

const CURRENCY_MAP: Record<Currency, { symbol: string; monthly: number[]; annual: number[] }> = {
  usd: { symbol: "$", monthly: [0, 29, 79],   annual: [0, 23, 63]   },
  eur: { symbol: "€", monthly: [0, 27, 73],   annual: [0, 21, 57]   },
  gbp: { symbol: "£", monthly: [0, 23, 63],   annual: [0, 18, 51]   },
};

const PLANS = [
  {
    name: "Starter",
    desc: "Perfect for individuals and small projects.",
    featured: false,
    features: [
      "Up to 3 workspaces",
      "500K tokens / month",
      "GPT-4o & Claude 3",
      "Basic analytics",
      "Email support",
    ],
    cta: "Get started free",
  },
  {
    name: "Pro",
    desc: "For growing teams that need more power.",
    featured: true,
    features: [
      "Unlimited workspaces",
      "5M tokens / month",
      "All models + GPT-5",
      "Advanced analytics",
      "Priority support",
      "Full API access",
    ],
    cta: "Start free trial",
  },
  {
    name: "Enterprise",
    desc: "For large organizations with custom needs.",
    featured: false,
    features: [
      "Everything in Pro",
      "Unlimited tokens",
      "Custom fine-tuning",
      "Private deployment",
      "SLA + dedicated CSM",
      "HIPAA & SOC 2 Type II",
    ],
    cta: "Contact sales",
  },
] as const;

function useAnimatedPrice(to: number, duration = 280) {
  const [display, setDisplay] = useState(to);
  const prevRef = useRef(to);
  const rafRef  = useRef<number | null>(null);

  useEffect(() => {
    if (prevRef.current === to) return;
    const from = prevRef.current;
    prevRef.current = to;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 2);
      setDisplay(Math.round(from + (to - from) * ease));
      if (p < 1) rafRef.current = requestAnimationFrame(step);
      else setDisplay(to);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [to, duration]);

  return display;
}

const PriceDisplay = memo(function PriceDisplay({
  symbol, amount, isCustom,
}: { symbol: string; amount: number; isCustom?: boolean }) {
  const displayed = useAnimatedPrice(amount);
  if (isCustom) return (
    <div style={{
      fontFamily:"var(--font-jetbrains), monospace",
      fontSize:"2.8rem", fontWeight:700,
      color:"var(--oceanic-noir)", lineHeight:1, marginBottom:"10px",
    }}>Custom</div>
  );
  return (
    <div style={{ display:"flex", alignItems:"flex-end", gap:"2px", marginBottom:"10px" }}>
      <span style={{
        fontFamily:"var(--font-jetbrains), monospace",
        fontSize:"1.4rem", fontWeight:700, color:"rgba(23,43,54,0.6)", paddingBottom:"8px",
      }}>{symbol}</span>
      <span style={{
        fontFamily:"var(--font-jetbrains), monospace",
        fontSize:"3.8rem", fontWeight:900, color:"var(--oceanic-noir)", lineHeight:1,
        transition:"all 280ms ease-in-out",
      }}>{displayed}</span>
      <span style={{
        fontFamily:"var(--font-inter), sans-serif",
        fontSize:"0.9rem", color:"rgba(23,43,54,0.45)", paddingBottom:"10px", marginLeft:"2px",
      }}>/mo</span>
    </div>
  );
});

export default function Pricing() {
  const [isAnnual,   setIsAnnual]   = useState(false);
  const [currency,   setCurrency]   = useState<Currency>("usd");
  const sectionRef = useRef<HTMLElement>(null);
  const observe    = useScrollReveal({ threshold: 0.08 });

  useEffect(() => {
    if (!sectionRef.current) return;
    observe(sectionRef.current.querySelectorAll(".reveal, .reveal-scale"));
  }, [observe]);

  const toggleBilling = useCallback(() => setIsAnnual(p => !p), []);
  const { symbol, monthly, annual } = CURRENCY_MAP[currency];
  const prices = isAnnual ? annual : monthly;

  return (
    <section id="pricing" ref={sectionRef}
      style={{ padding:"var(--section-padding) 0", background:"var(--arctic-powder)" }}
    >
      <div style={{ maxWidth:"1200px", margin:"0 auto", padding:"0 24px" }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign:"center", marginBottom:"48px" }}>
          <div style={{
            display:"inline-block", padding:"6px 14px", borderRadius:99,
            background:"rgba(17,76,90,0.1)", border:"1px solid rgba(17,76,90,0.2)",
            fontFamily:"var(--font-inter), sans-serif",
            fontSize:"0.72rem", fontWeight:700, color:"var(--nocturnal-expedition)",
            letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"20px",
          }}>Pricing</div>
          <h2 style={{
            fontFamily:"var(--font-jetbrains), monospace",
            fontSize:"clamp(2rem,4vw,3.2rem)", fontWeight:700,
            letterSpacing:"-0.025em", color:"var(--oceanic-noir)",
            marginBottom:"16px", lineHeight:1.15,
          }}>
            Simple, transparent pricing<br/>
            <span style={{
              background:"linear-gradient(135deg, var(--forsythia), var(--deep-saffron))",
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text",
            }}>that scales with you</span>
          </h2>
          <p style={{
            fontFamily:"var(--font-inter), sans-serif",
            fontSize:"1.05rem", color:"rgba(23,43,54,0.6)",
            maxWidth:"460px", margin:"0 auto", lineHeight:1.65,
          }}>No hidden fees. No vendor lock-in. Cancel anytime.</p>
        </div>

        {/* Toggle */}
        <div className="reveal" style={{
          display:"flex", alignItems:"center", justifyContent:"center",
          gap:"14px", marginBottom:"20px",
        }}>
          <span style={{
            fontFamily:"var(--font-inter), sans-serif",
            fontSize:"0.9rem", fontWeight:500,
            color: isAnnual ? "rgba(23,43,54,0.45)" : "var(--oceanic-noir)",
            transition:"color 200ms ease",
          }}>Monthly</span>

          <button
            onClick={toggleBilling}
            role="switch" aria-checked={isAnnual}
            style={{
              width:50, height:28, borderRadius:99, border:"none", cursor:"pointer",
              background: isAnnual
                ? "linear-gradient(135deg, var(--forsythia), var(--deep-saffron))"
                : "rgba(17,76,90,0.15)",
              position:"relative",
              transition:"background 250ms ease",
              boxShadow: isAnnual ? "0 0 16px rgba(255,200,1,0.3)" : "none",
            }}
          >
            <span style={{
              position:"absolute", top:4, left: isAnnual ? "calc(100% - 22px)" : 4,
              width:20, height:20, borderRadius:"50%",
              background:"white",
              boxShadow:"0 1px 4px rgba(0,0,0,0.25)",
              transition:"left 250ms ease",
            }}/>
          </button>

          <span style={{
            fontFamily:"var(--font-inter), sans-serif",
            fontSize:"0.9rem", fontWeight:500,
            color: isAnnual ? "var(--oceanic-noir)" : "rgba(23,43,54,0.45)",
            transition:"color 200ms ease",
          }}>
            Annual{" "}
            <span style={{
              padding:"2px 8px", borderRadius:99,
              background:"rgba(16,185,129,0.12)", color:"#059669",
              fontSize:"0.7rem", fontWeight:700,
            }}>Save 20%</span>
          </span>
        </div>

        {/* Currency */}
        <div className="reveal" style={{
          display:"flex", justifyContent:"center", gap:"8px", marginBottom:"56px",
        }}>
          {(["usd","eur","gbp"] as Currency[]).map((c) => (
            <button key={c} onClick={() => setCurrency(c)}
              style={{
                padding:"7px 16px", borderRadius:8, border:"none", cursor:"pointer",
                fontFamily:"var(--font-inter), sans-serif",
                fontSize:"0.8rem", fontWeight:600,
                background: currency === c ? "linear-gradient(135deg, var(--forsythia), var(--deep-saffron))" : "rgba(17,76,90,0.08)",
                color: currency === c ? "var(--oceanic-noir)" : "rgba(23,43,54,0.5)",
                transition:"all 200ms ease",
                boxShadow: currency === c ? "0 0 12px rgba(255,200,1,0.25)" : "none",
              }}
            >{c.toUpperCase()} {c === "usd" ? "$" : c === "eur" ? "€" : "£"}</button>
          ))}
        </div>

        {/* Cards */}
        <div style={{
          display:"grid", gridTemplateColumns:"repeat(3,1fr)",
          gap:"20px", alignItems:"start",
        }}
          className="pricing-grid"
        >
          {PLANS.map((plan, i) => {
            const isCustom = i === 2;
            return (
              <div key={plan.name}
                className="reveal-scale"
                style={{
                  background: plan.featured ? "var(--oceanic-noir)" : "white",
                  border: plan.featured ? "1px solid rgba(255,200,1,0.4)" : "1px solid rgba(255,200,1,0.2)",
                  borderRadius:"20px",
                  padding:"36px 32px",
                  position:"relative", overflow:"hidden",
                  transitionDelay:`${i * 0.06}s`,
                  transition:"transform 180ms ease-out, box-shadow 180ms ease-out",
                  boxShadow: plan.featured ? "0 0 60px rgba(255,200,1,0.12), 0 12px 40px rgba(0,0,0,0.3)" : "none",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(-6px)";
                  el.style.boxShadow = plan.featured
                    ? "0 28px 70px rgba(0,0,0,0.5), 0 0 60px rgba(255,200,1,0.2)"
                    : "0 20px 50px rgba(255,153,50,0.15), 0 0 40px rgba(255,200,1,0.08)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "";
                  el.style.boxShadow = plan.featured
                    ? "0 0 60px rgba(255,200,1,0.12), 0 12px 40px rgba(0,0,0,0.3)"
                    : "none";
                }}
              >
                {/* Featured top bar */}
                {plan.featured && (
                  <div style={{
                    position:"absolute", top:0, left:0, right:0, height:"2px",
                    background:"linear-gradient(90deg, transparent, var(--forsythia), var(--deep-saffron), transparent)",
                  }}/>
                )}

                {/* Popular badge */}
                {plan.featured && (
                  <div style={{
                    position:"absolute", top:16, right:16,
                    padding:"4px 12px", borderRadius:99,
                    background:"linear-gradient(135deg, var(--forsythia), var(--deep-saffron))",
                    fontFamily:"var(--font-inter), sans-serif",
                    fontSize:"0.68rem", fontWeight:700, color:"var(--oceanic-noir)",
                  }}>Most Popular</div>
                )}

                <div style={{
                  fontFamily:"var(--font-inter), sans-serif",
                  fontSize:"0.8rem", fontWeight:700,
                  color: plan.featured ? "var(--forsythia)" : "var(--nocturnal-expedition)",
                  letterSpacing:"0.08em", textTransform:"uppercase",
                  marginBottom:"14px",
                }}>{plan.name}</div>

                <PriceDisplay
                  symbol={symbol}
                  amount={isCustom ? 0 : prices[i]}
                  isCustom={isCustom}
                />

                <p style={{
                  fontFamily:"var(--font-inter), sans-serif",
                  fontSize:"0.875rem",
                  color: plan.featured ? "rgba(217,232,226,0.6)" : "rgba(23,43,54,0.55)",
                  marginBottom:"28px", lineHeight:1.6,
                }}>{plan.desc}</p>

                <ul style={{ display:"flex", flexDirection:"column", gap:"12px", marginBottom:"32px" }}>
                  {plan.features.map((feat) => (
                    <li key={feat} style={{
                      display:"flex", alignItems:"center", gap:"10px",
                      fontFamily:"var(--font-inter), sans-serif",
                      fontSize:"0.875rem",
                      color: plan.featured ? "rgba(217,232,226,0.85)" : "rgba(23,43,54,0.75)",
                    }}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7l3.5 3.5L12 3"
                          stroke={plan.featured ? "var(--forsythia)" : "var(--nocturnal-expedition)"}
                          strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>

                <a href="#" style={{
                  display:"block", textAlign:"center",
                  padding:"12px 24px", borderRadius:"10px",
                  fontFamily:"var(--font-inter), sans-serif",
                  fontSize:"0.9rem", fontWeight:600,
                  textDecoration:"none",
                  background: plan.featured
                    ? "linear-gradient(135deg, var(--forsythia), var(--deep-saffron))"
                    : "transparent",
                  color: plan.featured ? "var(--oceanic-noir)" : "var(--nocturnal-expedition)",
                  border: plan.featured ? "none" : "1.5px solid rgba(17,76,90,0.3)",
                  transition:"all 180ms ease",
                }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.transform = "translateY(-2px)";
                    if (plan.featured) {
                      el.style.boxShadow = "0 8px 24px rgba(255,200,1,0.4)";
                      el.style.filter = "brightness(1.06)";
                    } else {
                      el.style.background = "rgba(17,76,90,0.08)";
                      el.style.borderColor = "var(--nocturnal-expedition)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.transform = "";
                    el.style.boxShadow = "";
                    el.style.filter = "";
                    if (!plan.featured) {
                      el.style.background = "transparent";
                      el.style.borderColor = "rgba(17,76,90,0.3)";
                    }
                  }}
                >{plan.cta}</a>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .pricing-grid { grid-template-columns: 1fr !important; max-width: 440px; margin: 0 auto; } }
      `}</style>
    </section>
  );
}
