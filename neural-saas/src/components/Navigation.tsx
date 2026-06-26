"use client";

import { useState, useCallback, memo } from "react";
import { useNavScroll } from "@/hooks/useNavScroll";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#platform", label: "Platform" },
  { href: "#pricing",  label: "Pricing" },
  { href: "#customers",label: "Customers" },
  { href: "#faq",      label: "FAQ" },
] as const;

const Logo = memo(function Logo() {
  return (
    <a
      href="#"
      className="nav-logo"
      aria-label="NeuralAI home"
      style={{
        display: "flex", alignItems: "center", gap: "10px",
        fontFamily: "var(--font-jetbrains), monospace",
        fontSize: "1.05rem", fontWeight: 700,
        color: "var(--arctic-powder)",
        textDecoration: "none",
        transition: "opacity var(--t-hover)",
      }}
    >
      <svg width="30" height="30" viewBox="0 0 52 52" fill="none"
        style={{ transition: "transform 400ms ease", flexShrink: 0 }}
        className="logo-svg"
      >
        <polygon points="26,4 48,16 48,36 26,48 4,36 4,16"
          stroke="url(#ng1)" strokeWidth="1.5" fill="none"/>
        <circle cx="26" cy="26" r="5" fill="url(#ng2)"/>
        <defs>
          <linearGradient id="ng1" x1="4" y1="4" x2="48" y2="48">
            <stop offset="0%" stopColor="#FFC801"/>
            <stop offset="100%" stopColor="#FF9932"/>
          </linearGradient>
          <linearGradient id="ng2" x1="21" y1="21" x2="31" y2="31">
            <stop offset="0%" stopColor="#FFC801"/>
            <stop offset="100%" stopColor="#FF9932"/>
          </linearGradient>
        </defs>
      </svg>
      <span>Neural<span style={{ color: "var(--forsythia)" }}>AI</span></span>
    </a>
  );
});

export default function Navigation() {
  const { scrolled, activeSection } = useNavScroll();
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobile = useCallback(() => setMobileOpen((p) => !p), []);
  const closeMobile  = useCallback(() => setMobileOpen(false), []);

  const smoothScroll = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    closeMobile();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 76, behavior: "smooth" });
    }
  }, [closeMobile]);

  return (
    <>
      <nav
        role="navigation"
        aria-label="Main navigation"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          transition: "background 300ms ease, border-color 300ms ease, box-shadow 300ms ease",
          background: scrolled
            ? "rgba(23,43,54,0.88)"
            : "transparent",
          backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(241,246,244,0.08)"
            : "1px solid transparent",
          boxShadow: scrolled
            ? "0 4px 40px rgba(0,0,0,0.3)"
            : "none",
        }}
      >
        <div style={{
          maxWidth: "1200px", margin: "0 auto", padding: "0 24px",
          height: "72px", display: "flex", alignItems: "center", gap: "32px",
        }}>
          <Logo />

          {/* Desktop links */}
          <ul style={{
            display: "flex", alignItems: "center", gap: "2px",
            flex: 1, marginLeft: "8px", listStyle: "none",
          }}>
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = activeSection === href.replace("#", "");
              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => smoothScroll(e, href)}
                    style={{
                      display: "block",
                      padding: "8px 14px", borderRadius: "8px",
                      fontFamily: "var(--font-inter), sans-serif",
                      fontSize: "0.875rem", fontWeight: 500,
                      color: isActive ? "var(--forsythia)" : "rgba(217,232,226,0.7)",
                      textDecoration: "none",
                      transition: "color var(--t-hover), background var(--t-hover)",
                      background: isActive ? "rgba(255,200,1,0.08)" : "transparent",
                      position: "relative",
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.color = "var(--arctic-powder)";
                        (e.currentTarget as HTMLElement).style.background = "rgba(241,246,244,0.06)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.color = "rgba(217,232,226,0.7)";
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                      }
                    }}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}
            className="nav-desktop-actions">
            <a href="#"
              style={{
                padding: "9px 18px", borderRadius: "8px",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.85rem", fontWeight: 500,
                color: "rgba(217,232,226,0.75)",
                textDecoration: "none",
                transition: "color var(--t-hover), background var(--t-hover)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--arctic-powder)";
                (e.currentTarget as HTMLElement).style.background = "rgba(241,246,244,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "rgba(217,232,226,0.75)";
                (e.currentTarget as HTMLElement).style.background = "transparent";
              }}
            >Sign in</a>

            <a href="#"
              style={{
                padding: "9px 20px", borderRadius: "9px",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.85rem", fontWeight: 600,
                color: "var(--oceanic-noir)",
                textDecoration: "none",
                background: "linear-gradient(135deg, var(--forsythia), var(--deep-saffron))",
                transition: "transform var(--t-hover), box-shadow var(--t-hover), filter var(--t-hover)",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px) scale(1.03)";
                (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-glow-forsythia)";
                (e.currentTarget as HTMLElement).style.filter = "brightness(1.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "";
                (e.currentTarget as HTMLElement).style.boxShadow = "";
                (e.currentTarget as HTMLElement).style.filter = "";
              }}
            >Get started free</a>
          </div>

          {/* Hamburger */}
          <button
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={toggleMobile}
            className="nav-hamburger"
            style={{
              display: "none",
              flexDirection: "column", gap: "5px",
              padding: "8px", marginLeft: "auto",
              background: "none", border: "none", cursor: "pointer",
            }}
          >
            {[0,1,2].map((i) => (
              <span key={i} style={{
                display: "block",
                width: "22px", height: "2px",
                background: "var(--arctic-powder)",
                borderRadius: "99px",
                transition: "all 300ms ease",
                transform: mobileOpen
                  ? i === 0 ? "rotate(45deg) translate(5px,5px)"
                  : i === 1 ? "scaleX(0)"
                  : "rotate(-45deg) translate(5px,-5px)"
                  : "none",
                opacity: mobileOpen && i === 1 ? 0 : 1,
              }}/>
            ))}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          aria-hidden={!mobileOpen}
          style={{
            maxHeight: mobileOpen ? "400px" : "0",
            overflow: "hidden",
            transition: "max-height 350ms ease-in-out",
            background: "rgba(23,43,54,0.97)",
            backdropFilter: "blur(24px)",
            borderBottom: mobileOpen ? "1px solid rgba(241,246,244,0.08)" : "none",
          }}
          className="nav-mobile-menu"
        >
          <div style={{ padding: "12px 24px 20px", display: "flex", flexDirection: "column", gap: "4px" }}>
            {NAV_LINKS.map(({ href, label }) => (
              <a key={href} href={href}
                onClick={(e) => smoothScroll(e, href)}
                style={{
                  padding: "12px 16px", borderRadius: "8px",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "0.9rem", fontWeight: 500,
                  color: "rgba(217,232,226,0.8)",
                  textDecoration: "none",
                  transition: "color var(--t-hover), background var(--t-hover)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--forsythia)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,200,1,0.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "rgba(217,232,226,0.8)";
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >{label}</a>
            ))}
            <div style={{ display: "flex", gap: "8px", marginTop: "12px", paddingTop: "12px",
              borderTop: "1px solid rgba(241,246,244,0.07)" }}>
              <a href="#" style={{
                flex: 1, padding: "10px 16px", borderRadius: "8px", textAlign: "center",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.875rem", fontWeight: 500,
                color: "var(--arctic-powder)", textDecoration: "none",
                border: "1px solid rgba(241,246,244,0.15)",
              }}>Sign in</a>
              <a href="#" style={{
                flex: 1, padding: "10px 16px", borderRadius: "8px", textAlign: "center",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.875rem", fontWeight: 600,
                color: "var(--oceanic-noir)", textDecoration: "none",
                background: "linear-gradient(135deg, var(--forsythia), var(--deep-saffron))",
              }}>Get started</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .nav-desktop-actions { display: none !important; }
          .nav-hamburger { display: flex !important; }
          nav ul { display: none !important; }
        }
        .nav-logo:hover .logo-svg { transform: rotate(12deg) !important; }
      `}</style>
    </>
  );
}
