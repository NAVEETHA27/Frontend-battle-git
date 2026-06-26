"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [hidden, setHidden] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setHidden(true), 450);
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "var(--oceanic-noir)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "28px",
        opacity: fadeOut ? 0 : 1,
        transition: "opacity 450ms ease-out",
        pointerEvents: "none",
      }}
    >
      {/* Logo mark */}
      <div
        style={{
          animation: "loaderPulse 1.2s ease-in-out infinite",
          willChange: "transform",
        }}
      >
        <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
          <polygon
            points="26,4 48,16 48,36 26,48 4,36 4,16"
            stroke="url(#lg1)"
            strokeWidth="1.5"
            fill="none"
          />
          <polygon
            points="26,12 40,20 40,32 26,40 12,32 12,20"
            fill="url(#lg2)"
            opacity="0.25"
          />
          <circle cx="26" cy="26" r="6" fill="url(#lg3)" />
          <defs>
            <linearGradient id="lg1" x1="4" y1="4" x2="48" y2="48">
              <stop offset="0%" stopColor="#FFC801" />
              <stop offset="100%" stopColor="#FF9932" />
            </linearGradient>
            <linearGradient id="lg2" x1="12" y1="12" x2="40" y2="40">
              <stop offset="0%" stopColor="#FFC801" />
              <stop offset="100%" stopColor="#FF9932" />
            </linearGradient>
            <linearGradient id="lg3" x1="20" y1="20" x2="32" y2="32">
              <stop offset="0%" stopColor="#FFC801" />
              <stop offset="100%" stopColor="#FF9932" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand name */}
      <div
        style={{
          fontFamily: "var(--font-jetbrains), monospace",
          fontSize: "1rem",
          fontWeight: 600,
          color: "var(--arctic-powder)",
          letterSpacing: "0.15em",
          opacity: 0.7,
        }}
      >
        NEURAL<span style={{ color: "var(--forsythia)" }}>AI</span>
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: "160px",
          height: "2px",
          background: "rgba(241,246,244,0.08)",
          borderRadius: "99px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            background: "linear-gradient(90deg, var(--forsythia), var(--deep-saffron))",
            borderRadius: "99px",
            animation: "loaderProgress 700ms ease-out forwards",
          }}
        />
      </div>
    </div>
  );
}
