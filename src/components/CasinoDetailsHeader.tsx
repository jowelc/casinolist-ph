import Link from "next/link";
import RatingStars from "./RatingStars";
import AmenityChip from "./AmenityChip";
import { Casino } from "@/types/casino";
import { formatRating } from "@/lib/utils";

interface CasinoDetailsHeaderProps {
  casino: Casino;
}

export default function CasinoDetailsHeader({ casino }: CasinoDetailsHeaderProps) {
  return (
    <div>
      {/* Cover image — fully inline to avoid Tailwind fill issues */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          height: "clamp(240px, 40vw, 400px)",
          background: "#09111f",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={casino.coverImageUrl}
          alt={casino.name}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />

        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(6,12,24,0.92) 0%, rgba(6,12,24,0.3) 50%, transparent 100%)",
          }}
        />

        {/* Content overlay */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "24px 16px",
          }}
        >
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "8px",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  padding: "3px 10px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  fontWeight: 700,
                  background: "rgba(212,175,55,0.9)",
                  color: "#0f172a",
                }}
              >
                {casino.casinoType}
              </span>
              <span style={{ color: "#94a3b8", fontSize: "11px" }}>•</span>
              <span style={{ color: "#94a3b8", fontSize: "12px" }}>{casino.region}</span>
            </div>

            <h1
              style={{
                fontSize: "clamp(1.6rem, 5vw, 2.5rem)",
                fontWeight: 900,
                color: "#fff",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                marginBottom: "10px",
              }}
            >
              {casino.name}
            </h1>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <RatingStars rating={casino.rating} size="md" />
                <span style={{ color: "#d4af37", fontWeight: 700, fontSize: "1.1rem" }}>
                  {formatRating(casino.rating)}
                </span>
                <span style={{ color: "#64748b", fontSize: "13px" }}>
                  ({casino.reviewCount} reviews)
                </span>
              </div>
              <span style={{ color: "#1f2937", fontSize: "12px" }}>•</span>
              <span style={{ color: "#94a3b8", fontSize: "13px" }}>
                📍 {casino.city}, Philippines
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Amenities + breadcrumb */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "20px 16px" }}>
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "14px" }}
        >
          {casino.amenities.map((a) => (
            <AmenityChip key={a} amenity={a} />
          ))}
        </div>
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "13px",
            color: "#64748b",
          }}
        >
          <Link
            href="/"
            style={{
              color: "#64748b",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#d4af37")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
          >
            Home
          </Link>
          <span>›</span>
          <span style={{ color: "#94a3b8" }}>{casino.name}</span>
        </nav>
      </div>
    </div>
  );
}
