"use client";
import Link from "next/link";
import { useState } from "react";

interface NavbarProps {
  onSearch?: (query: string) => void;
  showSearch?: boolean;
}

export default function Navbar({ onSearch, showSearch = true }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "rgba(6,12,24,0.96)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 2px 24px rgba(0,0,0,0.45)",
      }}
    >
      <style>{`
        .nav-search-wrap  { display: none; }
        .nav-login-btn    { display: none; }
        .nav-hamburger    { display: flex;  }
        @media (min-width: 640px) {
          .nav-login-btn  { display: flex !important; }
          .nav-hamburger  { display: none  !important; }
        }
        @media (min-width: 768px) {
          .nav-search-wrap { display: flex !important; }
        }
        .nav-input::placeholder { color: #4b5563; }
        .nav-input:focus        { border-color: rgba(212,175,55,0.55) !important; }
        .nav-login-btn:hover    { filter: brightness(1.1); }
      `}</style>

      {/* ── Main bar ─────────────────────────────── */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 16px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #d4af37, #b8860b)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
              flexShrink: 0,
            }}
          >
            🎴
          </div>
          <span
            style={{ fontWeight: 900, fontSize: "1rem", color: "#d4af37", letterSpacing: "-0.01em" }}
          >
            CasinoList
          </span>
          <span style={{ fontWeight: 900, fontSize: "1rem", color: "#fff" }}>
            PH
          </span>
        </Link>

        {/* Search — visible on md+ */}
        {showSearch && (
          <div className="nav-search-wrap" style={{ flex: 1, maxWidth: "340px" }}>
            <div style={{ position: "relative", width: "100%" }}>
              <span
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: "13px",
                  color: "#4b5563",
                  pointerEvents: "none",
                  lineHeight: 1,
                }}
              >
                🔍
              </span>
              <input
                type="text"
                className="nav-input"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  onSearch?.(e.target.value);
                }}
                placeholder="Search casinos, cities…"
                style={{
                  width: "100%",
                  paddingLeft: "36px",
                  paddingRight: "16px",
                  paddingTop: "8px",
                  paddingBottom: "8px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#f1f5f9",
                  fontSize: "13px",
                  outline: "none",
                  transition: "border-color 0.2s ease",
                }}
              />
            </div>
          </div>
        )}

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Link
            href="/login"
            className="nav-login-btn"
            style={{
              alignItems: "center",
              padding: "7px 20px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #d4af37, #c9a227, #b8860b)",
              color: "#0f172a",
              fontWeight: 700,
              fontSize: "13px",
              textDecoration: "none",
              whiteSpace: "nowrap",
              boxShadow: "0 2px 12px rgba(212,175,55,0.25)",
              transition: "filter 0.2s ease",
            }}
          >
            Login
          </Link>

          {/* Hamburger — visible on mobile only */}
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#94a3b8",
              cursor: "pointer",
              fontSize: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* ── Mobile dropdown ───────────────────────── */}
      {menuOpen && (
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            background: "rgba(6,12,24,0.98)",
            padding: "14px 16px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          {showSearch && (
            <input
              type="text"
              className="nav-input"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                onSearch?.(e.target.value);
              }}
              placeholder="Search casinos…"
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#f1f5f9",
                fontSize: "14px",
                outline: "none",
                transition: "border-color 0.2s ease",
              }}
            />
          )}
          <Link
            href="/login"
            style={{
              display: "block",
              textAlign: "center",
              padding: "11px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #d4af37, #b8860b)",
              color: "#0f172a",
              fontWeight: 700,
              fontSize: "14px",
              textDecoration: "none",
            }}
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
