"use client";

import { memo } from "react";

const FOOTER_COLS = [
  { title: "Product",   links: ["Features","Pricing","Changelog","Roadmap","Status"] },
  { title: "Developers",links: ["Documentation","API Reference","SDKs","GitHub","Community"] },
  { title: "Company",   links: ["About","Blog","Careers","Press","Contact"] },
  { title: "Legal",     links: ["Privacy","Terms","Security","Cookies","DPA"] },
] as const;

const SOCIAL = [
  {
    label: "Twitter/X",
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  },
  {
    label: "GitHub",
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>,
  },
  {
    label: "LinkedIn",
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
  {
    label: "Discord",
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>,
  },
] as const;

export default memo(function Footer() {
  return (
    <footer
      style={{
        background: "var(--oceanic-noir)",
        borderTop: "1px solid rgba(255,200,1,0.1)",
        padding: "80px 0 40px",
        position: "relative", overflow: "hidden",
      }}
    >
      {/* Top glow line */}
      <div aria-hidden="true" style={{
        position:"absolute", top:0, left:"50%", transform:"translateX(-50%)",
        width:"600px", height:"1px",
        background:"linear-gradient(90deg, transparent, rgba(255,200,1,0.35), transparent)",
      }}/>

      <div style={{ maxWidth:"1200px", margin:"0 auto", padding:"0 24px" }}>
        {/* Top row */}
        <div style={{
          display:"grid", gridTemplateColumns:"1fr 1.4fr",
          gap:"64px", marginBottom:"64px",
        }}
          className="footer-top"
        >
          {/* Brand */}
          <div>
            <a href="#" style={{
              display:"inline-flex", alignItems:"center", gap:"10px",
              fontFamily:"var(--font-jetbrains), monospace",
              fontSize:"1.05rem", fontWeight:700,
              color:"var(--arctic-powder)", textDecoration:"none",
              marginBottom:"16px",
              transition:"opacity 180ms ease",
            }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.8"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
            >
              <svg width="28" height="28" viewBox="0 0 52 52" fill="none">
                <polygon points="26,4 48,16 48,36 26,48 4,36 4,16"
                  stroke="url(#fg1)" strokeWidth="1.5" fill="none"/>
                <circle cx="26" cy="26" r="5" fill="url(#fg2)"/>
                <defs>
                  <linearGradient id="fg1" x1="4" y1="4" x2="48" y2="48">
                    <stop offset="0%" stopColor="#FFC801"/><stop offset="100%" stopColor="#FF9932"/>
                  </linearGradient>
                  <linearGradient id="fg2" x1="21" y1="21" x2="31" y2="31">
                    <stop offset="0%" stopColor="#FFC801"/><stop offset="100%" stopColor="#FF9932"/>
                  </linearGradient>
                </defs>
              </svg>
              Neural<span style={{ color:"var(--forsythia)" }}>AI</span>
            </a>

            <p style={{
              fontFamily:"var(--font-inter), sans-serif",
              fontSize:"0.875rem", color:"rgba(217,232,226,0.45)",
              lineHeight:1.65, maxWidth:"260px", marginBottom:"24px",
            }}>
              The intelligence layer for modern teams. Ship faster, think deeper, scale smarter.
            </p>

            {/* Social icons */}
            <div style={{ display:"flex", gap:"8px" }}>
              {SOCIAL.map(({ label, icon }) => (
                <a key={label} href="#" aria-label={label}
                  style={{
                    width:34, height:34, borderRadius:8,
                    background:"rgba(241,246,244,0.04)",
                    border:"1px solid rgba(241,246,244,0.08)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    color:"rgba(217,232,226,0.4)",
                    transition:"all 180ms ease", textDecoration:"none",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "var(--forsythia)";
                    el.style.background = "rgba(255,200,1,0.1)";
                    el.style.borderColor = "rgba(255,200,1,0.25)";
                    el.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "rgba(217,232,226,0.4)";
                    el.style.background = "rgba(241,246,244,0.04)";
                    el.style.borderColor = "rgba(241,246,244,0.08)";
                    el.style.transform = "";
                  }}
                >{icon}</a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"28px" }}
            className="footer-cols">
            {FOOTER_COLS.map((col) => (
              <div key={col.title}>
                <h4 style={{
                  fontFamily:"var(--font-inter), sans-serif",
                  fontSize:"0.72rem", fontWeight:700,
                  color:"var(--arctic-powder)",
                  textTransform:"uppercase", letterSpacing:"0.08em",
                  marginBottom:"16px",
                }}>{col.title}</h4>
                {col.links.map((link) => (
                  <a key={link} href="#"
                    style={{
                      display:"block",
                      fontFamily:"var(--font-inter), sans-serif",
                      fontSize:"0.85rem", color:"rgba(217,232,226,0.4)",
                      textDecoration:"none", marginBottom:"10px",
                      position:"relative", width:"fit-content",
                      transition:"color 180ms ease",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.color = "var(--forsythia)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.color = "rgba(217,232,226,0.4)";
                    }}
                  >
                    {link}
                    {link === "Careers" && (
                      <span style={{
                        marginLeft:6, padding:"2px 7px", borderRadius:99,
                        background:"rgba(16,185,129,0.15)", color:"#10b981",
                        fontSize:"0.6rem", fontWeight:700,
                      }}>Hiring</span>
                    )}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div style={{
          display:"flex", alignItems:"center", justifyContent:"space-between",
          paddingTop:"32px", borderTop:"1px solid rgba(241,246,244,0.06)",
          flexWrap:"wrap", gap:"12px",
        }}>
          <p style={{
            fontFamily:"var(--font-inter), sans-serif",
            fontSize:"0.8rem", color:"rgba(217,232,226,0.3)",
          }}>© 2026 NeuralAI, Inc. All rights reserved.</p>

          <p style={{
            fontFamily:"var(--font-inter), sans-serif",
            fontSize:"0.8rem", color:"rgba(217,232,226,0.3)",
          }}>
            Made with{" "}
            <span style={{
              color:"var(--forsythia)",
              animation:"heartbeat 1.5s ease-in-out infinite",
              display:"inline-block",
            }}>♥</span>
            {" "}for builders everywhere
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-top   { grid-template-columns: 1fr !important; gap: 40px !important; }
          .footer-cols  { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 480px) {
          .footer-cols  { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </footer>
  );
});
