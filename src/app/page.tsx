"use client";
import { useState, useMemo, useEffect } from "react";
import Navbar from "@/components/Navbar";
import FilterBar from "@/components/FilterBar";
import CasinoGrid from "@/components/CasinoGrid";
import OnlineCasinoCard from "@/components/OnlineCasinoCard";
import ResponsibleGamingNotice from "@/components/ResponsibleGamingNotice";
import Footer from "@/components/Footer";
import { casinos } from "@/data/casinos";
import { onlineCasinos } from "@/data/onlineCasinos";
import { filterCasinos } from "@/lib/utils";
import { FilterState } from "@/types/casino";

const defaultFilters: FilterState = {
  search: "",
  region: "",
  casinoType: "",
  amenities: [],
  minRating: 0,
};

const stats = [
  { value: "15+", label: "Land Casinos" },
  { value: "6", label: "Online Casinos" },
  { value: "500+", label: "Reviews" },
  { value: "9", label: "Regions" },
];

export default function HomePage() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => filterCasinos(casinos, filters), [filters]);
  const handleSearch = (q: string) => setFilters((f) => ({ ...f, search: q }));
  const handleReset = () => setFilters(defaultFilters);
  const hasActiveFilters =
    filters.region ||
    filters.casinoType ||
    filters.amenities.length > 0 ||
    filters.minRating > 0 ||
    filters.search;

  return (
    <div style={{ backgroundColor: "#060c18", minHeight: "100vh" }}>
      <Navbar onSearch={handleSearch} showSearch />

      {/* ═══════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden"
        style={{ paddingTop: "72px", paddingBottom: "80px" }}
      >
        {/* Background: gold radial glow + subtle dot grid */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 100% 55% at 50% -5%, rgba(212,175,55,0.14) 0%, transparent 65%), #060c18",
          }}
        />
        {/* Dot grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(212,175,55,0.07) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 75%)",
          }}
        />

        {/* Decorative blobs — no blur artifacts */}
        <div
          className="absolute rounded-full"
          style={{
            width: "320px",
            height: "320px",
            top: "-80px",
            right: "-60px",
            background: "radial-gradient(circle, rgba(212,175,55,0.07) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: "260px",
            height: "260px",
            bottom: "-40px",
            left: "-40px",
            background: "radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          className="relative anim-fade-in"
          style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 16px", textAlign: "center" }}
        >
          {/* Live badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full mb-5"
            style={{
              padding: "6px 16px",
              background: "rgba(212,175,55,0.08)",
              border: "1px solid rgba(212,175,55,0.3)",
              fontSize: "11px",
              fontWeight: 700,
              color: "#d4af37",
              letterSpacing: "0.08em",
            }}
          >
            <span
              className="rounded-full"
              style={{
                width: "7px",
                height: "7px",
                background: "#22c55e",
                display: "inline-block",
                animation: "pulse 2s cubic-bezier(0.4,0,0.6,1) infinite",
              }}
            />
            PHILIPPINES CASINO DIRECTORY · 21+ ONLY
          </div>

          {/* Headline */}
          <h1
            className="anim-fade-up font-black text-white"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 3.75rem)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              marginBottom: "20px",
              animationDelay: "80ms",
            }}
          >
            Find the Best Casinos
            <br />
            <span className="text-gold-gradient">Across the Philippines</span>
          </h1>

          {/* Subheading */}
          <p
            className="anim-fade-up"
            style={{
              color: "#94a3b8",
              fontSize: "1.05rem",
              maxWidth: "540px",
              margin: "0 auto 36px",
              lineHeight: 1.65,
              animationDelay: "150ms",
            }}
          >
            Browse locations, ratings, reviews, amenities, and top bonuses for
            online and land-based casinos.
          </p>

          {/* Search bar */}
          <div
            className="anim-fade-up"
            style={{
              maxWidth: "600px",
              margin: "0 auto 28px",
              animationDelay: "220ms",
            }}
          >
            <div
              className="flex items-center rounded-2xl overflow-hidden"
              style={{
                background: "#0d1e36",
                border: "1px solid rgba(212,175,55,0.25)",
                boxShadow: "0 0 30px rgba(212,175,55,0.08)",
              }}
            >
              <span style={{ paddingLeft: "18px", fontSize: "16px", color: "#4b5563", flexShrink: 0 }}>
                🔍
              </span>
              <input
                type="text"
                value={filters.search}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search by casino name, city, amenities..."
                style={{
                  flex: 1,
                  padding: "15px 14px",
                  background: "transparent",
                  color: "#f1f5f9",
                  fontSize: "0.95rem",
                  outline: "none",
                  border: "none",
                }}
              />
              <button
                className="btn-gold rounded-xl m-2 flex-shrink-0"
                style={{ padding: "9px 20px", fontSize: "13px" }}
                onClick={() => {}}
              >
                Search
              </button>
            </div>
          </div>

          {/* Responsible gaming */}
          <div
            className="anim-fade-up flex justify-center"
            style={{ animationDelay: "280ms" }}
          >
            <ResponsibleGamingNotice variant="inline" />
          </div>

          {/* Stats row */}
          <div
            className="anim-fade-up flex flex-wrap justify-center"
            style={{ gap: "32px", marginTop: "48px", animationDelay: "350ms" }}
          >
            {stats.map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div
                  className="font-black"
                  style={{ fontSize: "1.65rem", color: "#d4af37", lineHeight: 1.1 }}
                >
                  {s.value}
                </div>
                <div style={{ fontSize: "11px", color: "#64748b", marginTop: "4px", letterSpacing: "0.04em" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          ONLINE CASINOS
      ═══════════════════════════════════════════════ */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 16px 16px" }}>
        {/* Section header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
              <span
                style={{
                  width: "4px",
                  height: "22px",
                  borderRadius: "2px",
                  background: "linear-gradient(180deg, #d4af37, #b8860b)",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#d4af37",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                Featured
              </span>
            </div>
            <h2 style={{ fontSize: "clamp(1.3rem, 3vw, 1.8rem)", fontWeight: 900, color: "#fff", lineHeight: 1.2 }}>
              Top Online Casinos in the Philippines
            </h2>
            <p style={{ color: "#64748b", fontSize: "13px", marginTop: "4px" }}>
              Reviewed &amp; ranked · Exclusive promo codes available
            </p>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "7px 14px",
              borderRadius: "10px",
              background: "#0d1628",
              border: "1px solid rgba(255,255,255,0.08)",
              fontSize: "12px",
              color: "#64748b",
            }}
          >
            <span style={{ color: "#22c55e", fontSize: "8px" }}>●</span>
            PAGCOR Licensed Operators
          </div>
        </div>

        {/* Online casino cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {onlineCasinos.map((oc, i) => (
            <OnlineCasinoCard
              key={oc.id}
              casino={oc}
              animDelay={i * 80}
            />
          ))}
        </div>

        {/* Bonus info */}
        <div
          className="anim-fade-up"
          style={{
            marginTop: "20px",
            borderRadius: "16px",
            background: "#0d1628",
            border: "1px solid rgba(255,255,255,0.07)",
            padding: "24px",
            animationDelay: "500ms",
          }}
        >
          <h3 style={{ color: "#fff", fontWeight: 700, marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            <span>🎁</span> Claim These PH Online Casino Bonuses
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >
            {[
              {
                icon: "🎉",
                title: "Welcome Bonus",
                desc: "For new players. Match bonus increases your first deposit — giving you extra funds to explore the platform.",
              },
              {
                icon: "🔄",
                title: "Reload Bonus",
                desc: "For returning players. Reload bonuses on subsequent deposits extend playtime and maximize your budget.",
              },
              {
                icon: "🎰",
                title: "Free Spins",
                desc: "Try slot games without using your balance. Look for packages that bundle free spins with match bonuses.",
              },
            ].map((item) => (
              <div key={item.title} style={{ display: "flex", gap: "12px" }}>
                <span style={{ fontSize: "22px", flexShrink: 0, marginTop: "2px" }}>
                  {item.icon}
                </span>
                <div>
                  <p style={{ color: "#fff", fontSize: "13px", fontWeight: 600, marginBottom: "4px" }}>
                    {item.title}
                  </p>
                  <p style={{ color: "#64748b", fontSize: "12px", lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: "16px" }}>
          <ResponsibleGamingNotice variant="banner" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          LAND-BASED DIRECTORY
      ═══════════════════════════════════════════════ */}
      <section
        style={{ maxWidth: "1280px", margin: "0 auto", padding: "32px 16px 64px" }}
      >
        {/* Section header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
              <span
                style={{
                  width: "4px",
                  height: "22px",
                  borderRadius: "2px",
                  background: "linear-gradient(180deg, #d4af37, #b8860b)",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#d4af37",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                Directory
              </span>
            </div>
            <h2 style={{ fontSize: "clamp(1.3rem, 3vw, 1.8rem)", fontWeight: 900, color: "#fff", lineHeight: 1.2 }}>
              Land-Based Casinos in the Philippines
            </h2>
            <p style={{ color: "#64748b", fontSize: "13px", marginTop: "4px" }}>
              Showing{" "}
              <span style={{ color: "#fff", fontWeight: 600 }}>
                {loading ? "…" : filtered.length}
              </span>{" "}
              casino{filtered.length !== 1 ? "s" : ""}
              {hasActiveFilters && (
                <button
                  onClick={handleReset}
                  style={{
                    marginLeft: "8px",
                    color: "#d4af37",
                    textDecoration: "underline",
                    fontSize: "12px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Clear filters
                </button>
              )}
            </p>
          </div>

          {/* Mobile filter toggle */}
          <button
            onClick={() => setFilterOpen((o) => !o)}
            className="btn-outline rounded-xl"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "8px 14px",
              fontSize: "13px",
            }}
          >
            <span>⚙</span>
            {filterOpen ? "Hide Filters" : "Filters"}
          </button>
        </div>

        {/* Layout: sidebar + grid */}
        <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
          {/* Filter sidebar — always shown on md+, toggle on mobile */}
          <div
            style={{
              width: "240px",
              flexShrink: 0,
              display: filterOpen ? "block" : "none",
            }}
            className="md-show"
          >
            <FilterBar filters={filters} onChange={setFilters} onReset={handleReset} />
          </div>

          {/* Casino grid */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <CasinoGrid casinos={filtered} loading={loading} onReset={handleReset} />
          </div>
        </div>
      </section>

      <Footer />

      {/* Inline style to always show sidebar on wider screens */}
      <style>{`
        @media (min-width: 768px) {
          .md-show { display: block !important; }
        }
      `}</style>
    </div>
  );
}
