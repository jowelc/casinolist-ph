"use client";
import { useState } from "react";
import Link from "next/link";
import RatingStars from "./RatingStars";
import AmenityChip from "./AmenityChip";
import { Casino } from "@/types/casino";
import { formatRating } from "@/lib/utils";

interface CasinoCardProps {
  casino: Casino;
  animDelay?: number;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function CasinoCard({ casino, animDelay = 0 }: CasinoCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <>
      <style>{`
        .cc-${casino.id}:hover { border-color: rgba(212,175,55,0.45) !important; box-shadow: 0 12px 36px rgba(0,0,0,0.55), 0 0 0 1px rgba(212,175,55,0.2) !important; transform: translateY(-4px); }
        .cc-${casino.id}:hover .cc-img { transform: scale(1.06); }
        .cc-${casino.id}:hover .cc-title { color: #d4af37 !important; }
        .cc-${casino.id} .cc-img { transition: transform 0.5s cubic-bezier(0.22,1,0.36,1); }
      `}</style>

      <div
        className={`cc-${casino.id} anim-fade-up`}
        style={{
          animationDelay: `${animDelay}ms`,
          borderRadius: "18px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(160deg, #0d1a2c 0%, #0a1120 100%)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
          transition: "border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        {/* ── Image area ───────────────────────── */}
        <div
          style={{
            position: "relative",   /* must be inline — not relying on Tailwind */
            overflow: "hidden",
            height: "185px",
            flexShrink: 0,
            background: "#09111f",
          }}
        >
          {!imgError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="cc-img"
              src={casino.imageUrl}
              alt={casino.name}
              onError={() => setImgError(true)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",  /* inline — not relying on Tailwind */
                display: "block",
              }}
            />
          ) : (
            /* Fallback when image fails */
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, #0d1a2c 0%, #162438 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "14px",
                  background: "rgba(212,175,55,0.15)",
                  border: "1px solid rgba(212,175,55,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.25rem",
                  fontWeight: 900,
                  color: "#d4af37",
                }}
              >
                {getInitials(casino.name)}
              </div>
            </div>
          )}

          {/* Dark gradient overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(6,12,24,0.9) 0%, rgba(6,12,24,0.1) 55%, transparent 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Type badge */}
          <div style={{ position: "absolute", top: "12px", left: "12px" }}>
            <span
              style={{
                padding: "4px 10px",
                borderRadius: "8px",
                fontSize: "11px",
                fontWeight: 700,
                background: "rgba(6,12,24,0.82)",
                color: "#d4af37",
                border: "1px solid rgba(212,175,55,0.35)",
                backdropFilter: "blur(8px)",
              }}
            >
              {casino.casinoType}
            </span>
          </div>

          {/* Rating badge */}
          <div style={{ position: "absolute", top: "12px", right: "12px" }}>
            <span
              style={{
                padding: "4px 9px",
                borderRadius: "8px",
                fontSize: "11px",
                fontWeight: 700,
                background: "rgba(6,12,24,0.82)",
                color: "#f5d060",
                border: "1px solid rgba(212,175,55,0.25)",
                backdropFilter: "blur(8px)",
                display: "flex",
                alignItems: "center",
                gap: "3px",
              }}
            >
              ★ {formatRating(casino.rating)}
            </span>
          </div>

          {/* City */}
          <div
            style={{
              position: "absolute",
              bottom: "10px",
              left: "12px",
              fontSize: "11px",
              color: "rgba(255,255,255,0.75)",
            }}
          >
            📍 {casino.city}
          </div>
        </div>

        {/* ── Content ──────────────────────────── */}
        <div
          style={{
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            flex: 1,
          }}
        >
          <h3
            className="cc-title"
            style={{
              fontWeight: 800,
              fontSize: "0.95rem",
              color: "#ffffff",
              lineHeight: 1.3,
              marginBottom: "6px",
              transition: "color 0.2s ease",
            }}
          >
            {casino.name}
          </h3>

          {/* Stars + meta */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              marginBottom: "10px",
              flexWrap: "wrap",
            }}
          >
            <RatingStars rating={casino.rating} size="sm" />
            <span style={{ fontSize: "11px", color: "#64748b" }}>
              ({casino.reviewCount})
            </span>
            <span style={{ fontSize: "11px", color: "#1f2937" }}>·</span>
            <span style={{ fontSize: "11px", color: "#64748b" }}>
              {casino.region}
            </span>
          </div>

          <p
            className="line-clamp-2"
            style={{
              fontSize: "12px",
              color: "#94a3b8",
              lineHeight: 1.65,
              marginBottom: "12px",
              flex: 1,
            }}
          >
            {casino.shortDescription}
          </p>

          {/* Amenity chips */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "5px",
              marginBottom: "14px",
            }}
          >
            {casino.amenities.slice(0, 3).map((a) => (
              <AmenityChip key={a} amenity={a} small />
            ))}
            {casino.amenities.length > 3 && (
              <span style={{ fontSize: "11px", color: "#374151", alignSelf: "center" }}>
                +{casino.amenities.length - 3}
              </span>
            )}
          </div>

          <Link
            href={`/casinos/${casino.id}`}
            style={{
              display: "block",
              textAlign: "center",
              padding: "10px 0",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #d4af37, #c9a227, #b8860b)",
              color: "#0f172a",
              fontWeight: 700,
              fontSize: "13px",
              textDecoration: "none",
              boxShadow: "0 3px 12px rgba(212,175,55,0.2)",
              transition: "filter 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.filter = "brightness(1.1)";
              e.currentTarget.style.boxShadow = "0 5px 18px rgba(212,175,55,0.38)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.filter = "";
              e.currentTarget.style.boxShadow = "0 3px 12px rgba(212,175,55,0.2)";
            }}
          >
            View Details →
          </Link>
        </div>
      </div>
    </>
  );
}
