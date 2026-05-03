"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { OnlineCasino } from "@/data/onlineCasinos";

/* ─── Feature config ─────────────────────────────── */
const FEAT: Record<string, { icon: string; color: string; bg: string }> = {
  Tournaments:    { icon: "🏆", color: "#f59e0b", bg: "rgba(245,158,11,0.12)" },
  Crypto:         { icon: "₿",  color: "#a78bfa", bg: "rgba(139,92,246,0.12)" },
  Sportsbook:     { icon: "⚽", color: "#34d399", bg: "rgba(16,185,129,0.12)" },
  Progressive:    { icon: "📈", color: "#60a5fa", bg: "rgba(59,130,246,0.12)" },
  "Live Casino":  { icon: "🎰", color: "#f87171", bg: "rgba(239,68,68,0.12)"  },
  "Great Promos": { icon: "🎁", color: "#f472b6", bg: "rgba(236,72,153,0.12)" },
  "Live Sport":   { icon: "📺", color: "#22d3ee", bg: "rgba(6,182,212,0.12)"  },
};

/* ─── Sub-components ─────────────────────────────── */

function LogoBox({ logoUrl, name, colors }: {
  logoUrl?: string;
  name: string;
  colors: [string, string];
}) {
  // Seeded picsum gives a consistent image per casino name
  const picsumFallback = `https://picsum.photos/seed/${encodeURIComponent(name)}/80/80`;
  const initials = name
    .replace(/\./g, "")
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Three-level fallback: logoUrl → picsum → initials div
  const [imgSrc, setImgSrc] = useState<string | null>(logoUrl || picsumFallback);
  const [showInitials, setShowInitials] = useState(false);

  const handleError = () => {
    if (imgSrc !== picsumFallback) {
      // First failure: try the seeded picsum URL
      setImgSrc(picsumFallback);
    } else {
      // Second failure: give up and show styled initials
      setImgSrc(null);
      setShowInitials(true);
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.08 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      style={{
        /* Explicit px size — do NOT rely on aspectRatio or width:"100%" alone */
        width: "64px",
        height: "64px",
        flexShrink: 0,
        borderRadius: "14px",
        overflow: "hidden",
        border: `1px solid ${colors[0]}66`,
        boxShadow: `0 4px 16px rgba(0,0,0,0.45), 0 0 14px ${colors[0]}22`,
        background: `linear-gradient(145deg, ${colors[0]}44, ${colors[1]}33)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {showInitials ? (
        /* Styled initials — never shows an empty box */
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(145deg, ${colors[0]}, ${colors[1]})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.15rem",
            fontWeight: 900,
            color: "#fff",
            letterSpacing: "0.04em",
          }}
        >
          {initials}
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imgSrc ?? picsumFallback}
          alt={name}
          onError={handleError}
          style={{
            width: "78%",
            height: "78%",
            objectFit: "contain",
            display: "block",
          }}
        />
      )}
    </motion.div>
  );
}

function RankBadge({ rank }: { rank: number }) {
  const isTop = rank <= 3;
  return (
    <motion.div
      initial={{ scale: 0.4, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 22, delay: 0.05 }}
      style={{
        width: "100%",
        aspectRatio: "1",
        borderRadius: "12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        background: isTop
          ? "linear-gradient(145deg, rgba(212,175,55,0.22), rgba(184,134,11,0.12))"
          : "rgba(255,255,255,0.05)",
        border: isTop
          ? "1px solid rgba(212,175,55,0.4)"
          : "1px solid rgba(255,255,255,0.09)",
      }}
    >
      <span
        style={{
          fontWeight: 900,
          fontSize: "1.05rem",
          lineHeight: 1,
          color: isTop ? "#d4af37" : "rgba(255,255,255,0.28)",
        }}
      >
        {rank}
      </span>
    </motion.div>
  );
}

function RatingPill({ rating }: { rating: number }) {
  const color = rating >= 9.5 ? "#22c55e" : rating >= 9.0 ? "#84cc16" : "#eab308";
  return (
    <span
      style={{
        padding: "2px 8px",
        borderRadius: "999px",
        fontSize: "11px",
        fontWeight: 700,
        background: color + "1e",
        color,
        border: `1px solid ${color}44`,
        display: "inline-flex",
        alignItems: "center",
        gap: "3px",
        flexShrink: 0,
      }}
    >
      ★ {rating}
    </span>
  );
}

function Badge({ text, gold }: { text: string; gold?: boolean }) {
  return (
    <span
      style={{
        padding: "2px 8px",
        borderRadius: "999px",
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        flexShrink: 0,
        background: gold ? "rgba(212,175,55,0.18)" : "rgba(255,255,255,0.07)",
        color: gold ? "#d4af37" : "#94a3b8",
        border: gold ? "1px solid rgba(212,175,55,0.4)" : "1px solid rgba(255,255,255,0.1)",
      }}
    >
      {text}
    </span>
  );
}

function FeatureChip({ feature }: { feature: string }) {
  const cfg = FEAT[feature];
  if (!cfg) return null;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
        padding: "3px 9px",
        borderRadius: "999px",
        fontSize: "11px",
        fontWeight: 500,
        background: cfg.bg,
        color: cfg.color,
        border: `1px solid ${cfg.color}33`,
        flexShrink: 0,
      }}
    >
      <span style={{ fontSize: "10px" }}>{cfg.icon}</span>
      {feature}
    </span>
  );
}

function PromoCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };
  return (
    <motion.button
      onClick={copy}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "5px 12px",
        borderRadius: "8px",
        fontSize: "12px",
        fontWeight: 700,
        cursor: "pointer",
        background: copied ? "rgba(34,197,94,0.1)" : "rgba(212,175,55,0.08)",
        color: copied ? "#22c55e" : "#d4af37",
        border: `2px dashed ${copied ? "rgba(34,197,94,0.5)" : "rgba(212,175,55,0.5)"}`,
        transition: "all 0.2s ease",
      }}
    >
      <span>{copied ? "✓" : "🏷"}</span>
      <span style={{ fontFamily: "monospace", letterSpacing: "0.06em" }}>
        {copied ? "Copied!" : code}
      </span>
      {!copied && (
        <span style={{ opacity: 0.45, fontSize: "10px" }}>copy</span>
      )}
    </motion.button>
  );
}

function CTAButtons({ playUrl, reviewUrl, column }: {
  playUrl: string;
  reviewUrl: string;
  column?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: column ? "column" : "row",
        gap: "8px",
        flexShrink: 0,
      }}
    >
      <motion.a
        href={playUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.97 }}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "5px",
          padding: "8px 18px",
          borderRadius: "10px",
          fontSize: "13px",
          fontWeight: 700,
          cursor: "pointer",
          background: "linear-gradient(135deg, #d4af37 0%, #c9a227 55%, #b8860b 100%)",
          color: "#0f172a",
          textDecoration: "none",
          boxShadow: "0 4px 14px rgba(212,175,55,0.25)",
          whiteSpace: "nowrap",
          minWidth: column ? "110px" : "auto",
          transition: "box-shadow 0.2s ease, filter 0.2s ease",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.boxShadow = "0 6px 20px rgba(212,175,55,0.45)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.boxShadow = "0 4px 14px rgba(212,175,55,0.25)")
        }
      >
        Play Now <span style={{ fontSize: "11px" }}>↗</span>
      </motion.a>

      <motion.a
        href={reviewUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileTap={{ scale: 0.97 }}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "8px 16px",
          borderRadius: "10px",
          fontSize: "13px",
          fontWeight: 500,
          cursor: "pointer",
          background: "rgba(255,255,255,0.05)",
          color: "#94a3b8",
          border: "1px solid rgba(255,255,255,0.12)",
          textDecoration: "none",
          whiteSpace: "nowrap",
          minWidth: column ? "110px" : "auto",
          transition: "border-color 0.2s ease, color 0.2s ease, background 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "rgba(212,175,55,0.45)";
          e.currentTarget.style.color = "#d4af37";
          e.currentTarget.style.background = "rgba(212,175,55,0.06)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
          e.currentTarget.style.color = "#94a3b8";
          e.currentTarget.style.background = "rgba(255,255,255,0.05)";
        }}
      >
        Review
      </motion.a>
    </div>
  );
}

/* ─── Banner image ───────────────────────────────── */

function BannerImage({
  imageUrl,
  name,
  rank,
  colors,
  isTop1,
}: {
  imageUrl: string;
  name: string;
  rank: number;
  colors: [string, string];
  isTop1: boolean;
}) {
  const [err, setErr] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "110px",
        overflow: "hidden",
        flexShrink: 0,
        background: `linear-gradient(135deg, ${colors[0]}55, ${colors[1]}33)`,
      }}
    >
      {!err ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={name}
          onError={() => setErr(true)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "2.5rem",
            fontWeight: 900,
            color: "rgba(255,255,255,0.18)",
            letterSpacing: "0.08em",
          }}
        >
          {name.slice(0, 2).toUpperCase()}
        </div>
      )}

      {/* Bottom fade into card body */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isTop1
            ? "linear-gradient(to bottom, transparent 20%, rgba(12,23,40,0.6) 75%, rgba(12,23,40,0.97) 100%)"
            : "linear-gradient(to bottom, transparent 20%, rgba(10,17,32,0.6) 75%, rgba(10,17,32,0.97) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Rank pill — bottom-left */}
      <div
        style={{
          position: "absolute",
          bottom: "10px",
          left: "14px",
          zIndex: 2,
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            padding: "3px 10px",
            borderRadius: "999px",
            fontSize: "11px",
            fontWeight: 900,
            backdropFilter: "blur(8px)",
            background: isTop1
              ? "linear-gradient(135deg, #d4af37, #b8860b)"
              : "rgba(0,0,0,0.5)",
            color: isTop1 ? "#0f172a" : "rgba(255,255,255,0.65)",
            border: isTop1 ? "none" : "1px solid rgba(255,255,255,0.14)",
          }}
        >
          #{rank} {name}
        </span>
      </div>
    </div>
  );
}

/* ─── Main card ──────────────────────────────────── */

interface Props {
  casino: OnlineCasino;
  animDelay?: number;
}

export default function OnlineCasinoCard({ casino, animDelay = 0 }: Props) {
  const isTop1 = casino.rank === 1;
  const isTop3 = casino.rank <= 3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.52,
        delay: animDelay / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      style={{
        position: "relative",
        borderRadius: "18px",
        overflow: "hidden",
        background: isTop1
          ? "linear-gradient(155deg, #121f38 0%, #0c1728 60%, #0a1020 100%)"
          : "linear-gradient(155deg, #0d1a2c 0%, #0a1120 100%)",
        border: isTop1
          ? "1px solid rgba(212,175,55,0.45)"
          : "1px solid rgba(255,255,255,0.08)",
        boxShadow: isTop1
          ? "0 8px 40px rgba(0,0,0,0.55), 0 0 30px rgba(212,175,55,0.1)"
          : "0 4px 24px rgba(0,0,0,0.4)",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = isTop1
          ? "rgba(212,175,55,0.7)"
          : "rgba(212,175,55,0.4)";
        el.style.boxShadow = isTop1
          ? "0 12px 48px rgba(0,0,0,0.6), 0 0 40px rgba(212,175,55,0.2)"
          : "0 8px 36px rgba(0,0,0,0.55), 0 0 20px rgba(212,175,55,0.1)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = isTop1
          ? "rgba(212,175,55,0.45)"
          : "rgba(255,255,255,0.08)";
        el.style.boxShadow = isTop1
          ? "0 8px 40px rgba(0,0,0,0.55), 0 0 30px rgba(212,175,55,0.1)"
          : "0 4px 24px rgba(0,0,0,0.4)";
      }}
    >
      {/* ── Banner image ───────────────────────────── */}
      <BannerImage
        imageUrl={casino.imageUrl}
        name={casino.name}
        rank={casino.rank}
        colors={casino.brandColors}
        isTop1={isTop1}
      />

      {/* Top gold shimmer line for #1 — sits above image */}
      {isTop1 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "2px",
            background:
              "linear-gradient(90deg, transparent 0%, #d4af37 35%, #f5d060 50%, #d4af37 65%, transparent 100%)",
            zIndex: 4,
          }}
        />
      )}

      {/* ── Grid layout ── */}
      <div className="oc-grid" style={{ position: "relative", zIndex: 1 }}>

        {/* Rank */}
        <div className="oc-rank-cell">
          <RankBadge rank={casino.rank} />
        </div>

        {/* Logo */}
        <div className="oc-logo-cell">
          <LogoBox
            logoUrl={casino.logoUrl}
            name={casino.name}
            colors={casino.brandColors}
          />
        </div>

        {/* Content */}
        <div className="oc-content-cell" style={{ minWidth: 0 }}>
          {/* Name row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "7px",
              marginBottom: "8px",
            }}
          >
            <h3
              style={{
                fontSize: "1rem",
                fontWeight: 800,
                color: "#ffffff",
                lineHeight: 1.2,
                whiteSpace: "nowrap",
              }}
            >
              {casino.name}
            </h3>
            <RatingPill rating={casino.rating} />
            {casino.badge && (
              <Badge text={casino.badge} gold={isTop1} />
            )}
          </div>

          {/* Bonus */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "5px 12px",
              borderRadius: "8px",
              background: "rgba(212,175,55,0.07)",
              border: "1px solid rgba(212,175,55,0.18)",
              marginBottom: "10px",
              maxWidth: "100%",
              overflow: "hidden",
            }}
          >
            <span
              style={{
                fontSize: "10px",
                fontWeight: 600,
                color: "rgba(212,175,55,0.6)",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                flexShrink: 0,
              }}
            >
              {casino.bonusType}
            </span>
            <span style={{ color: "#888", fontSize: "10px", flexShrink: 0 }}>·</span>
            <span
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#f0d060",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {casino.bonus}
            </span>
          </div>

          {/* Promo code */}
          {casino.promoCode && (
            <div style={{ marginBottom: "10px" }}>
              <PromoCodeButton code={casino.promoCode} />
            </div>
          )}

          {/* Feature chips */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "5px",
              marginBottom: "2px",
            }}
          >
            {casino.features.map((f) => (
              <FeatureChip key={f} feature={f} />
            ))}
          </div>

          {/* Mobile CTA buttons */}
          <div className="oc-mobile-actions" style={{ marginTop: "14px", gap: "8px" }}>
            <CTAButtons playUrl={casino.playUrl} reviewUrl={casino.reviewUrl} />
          </div>
        </div>

        {/* Desktop CTA buttons (right column) */}
        <div
          className="oc-desktop-actions-cell oc-desktop-actions"
          style={{ flexDirection: "column", gap: "8px", alignSelf: "center" }}
        >
          <CTAButtons
            playUrl={casino.playUrl}
            reviewUrl={casino.reviewUrl}
            column
          />
        </div>
      </div>
    </motion.div>
  );
}
