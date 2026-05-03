"use client";
import { FilterState, Region, CasinoType, Amenity } from "@/types/casino";

const REGIONS: Region[] = [
  "Metro Manila", "Pampanga", "Cebu", "Ilocos Norte",
  "Cavite", "Batangas", "Rizal", "Clark Freeport Zone", "Entertainment City",
];

const CASINO_TYPES: CasinoType[] = [
  "Integrated Resort", "Hotel Casino", "Resort Casino", "Electronic Gaming",
];

const AMENITIES: Amenity[] = [
  "Hotel", "Restaurants", "Parking", "Live Entertainment",
  "VIP Rooms", "Table Games", "Slot Machines", "Shopping",
];

interface FilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onReset: () => void;
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "10px",
  fontWeight: 700,
  color: "#64748b",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  marginBottom: "8px",
};

const selectStyle: React.CSSProperties = {
  width: "100%",
  padding: "9px 12px",
  borderRadius: "10px",
  background: "#09111f",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "#f1f5f9",
  fontSize: "13px",
  outline: "none",
  appearance: "none",
  cursor: "pointer",
};

export default function FilterBar({ filters, onChange, onReset }: FilterBarProps) {
  const hasFilters =
    filters.region || filters.casinoType || filters.amenities.length > 0 || filters.minRating > 0;

  return (
    <div
      style={{
        borderRadius: "16px",
        border: "1px solid rgba(255,255,255,0.08)",
        background: "#0d1628",
        padding: "16px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
        <span style={{ fontSize: "12px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          Filters
        </span>
        {hasFilters && (
          <button
            onClick={onReset}
            style={{ fontSize: "11px", color: "#d4af37", background: "none", border: "none", cursor: "pointer" }}
          >
            Clear all
          </button>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {/* Region */}
        <div>
          <label style={labelStyle}>Region</label>
          <select
            value={filters.region}
            onChange={(e) => onChange({ ...filters, region: e.target.value as Region | "" })}
            style={selectStyle}
          >
            <option value="">All Regions</option>
            {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        {/* Casino type */}
        <div>
          <label style={labelStyle}>Casino Type</label>
          <select
            value={filters.casinoType}
            onChange={(e) => onChange({ ...filters, casinoType: e.target.value as CasinoType | "" })}
            style={selectStyle}
          >
            <option value="">All Types</option>
            {CASINO_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* Min rating */}
        <div>
          <label style={labelStyle}>Minimum Rating</label>
          <div style={{ display: "flex", gap: "6px" }}>
            {([0, 3, 4, 4.5] as const).map((r) => {
              const active = filters.minRating === r;
              return (
                <button
                  key={r}
                  onClick={() => onChange({ ...filters, minRating: r })}
                  style={{
                    flex: 1,
                    padding: "7px 4px",
                    borderRadius: "8px",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer",
                    background: active ? "rgba(212,175,55,0.12)" : "#09111f",
                    border: `1px solid ${active ? "rgba(212,175,55,0.55)" : "rgba(255,255,255,0.1)"}`,
                    color: active ? "#d4af37" : "#64748b",
                    transition: "all 0.15s ease",
                  }}
                >
                  {r === 0 ? "Any" : `${r}+`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Amenities */}
        <div>
          <label style={labelStyle}>Amenities</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
            {AMENITIES.map((a) => {
              const active = filters.amenities.includes(a);
              return (
                <button
                  key={a}
                  onClick={() =>
                    onChange({
                      ...filters,
                      amenities: active
                        ? filters.amenities.filter((x) => x !== a)
                        : [...filters.amenities, a],
                    })
                  }
                  style={{
                    padding: "7px 8px",
                    borderRadius: "8px",
                    fontSize: "11px",
                    fontWeight: 500,
                    textAlign: "left",
                    cursor: "pointer",
                    background: active ? "rgba(212,175,55,0.1)" : "#09111f",
                    border: `1px solid ${active ? "rgba(212,175,55,0.45)" : "rgba(255,255,255,0.09)"}`,
                    color: active ? "#d4af37" : "#64748b",
                    transition: "all 0.15s ease",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {a}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
