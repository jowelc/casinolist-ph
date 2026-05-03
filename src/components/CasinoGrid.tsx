import CasinoCard from "./CasinoCard";
import EmptyState from "./EmptyState";
import { Casino } from "@/types/casino";

interface CasinoGridProps {
  casinos: Casino[];
  loading?: boolean;
  onReset?: () => void;
}

function SkeletonCard() {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ border: "1px solid rgba(255,255,255,0.07)", background: "#0d1628" }}
    >
      <div className="skeleton" style={{ height: "180px" }} />
      <div className="p-4" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <div className="skeleton rounded-lg" style={{ height: "15px", width: "65%" }} />
        <div className="skeleton rounded-lg" style={{ height: "12px", width: "50%" }} />
        <div className="skeleton rounded-lg" style={{ height: "12px", width: "100%" }} />
        <div className="skeleton rounded-lg" style={{ height: "12px", width: "80%" }} />
        <div style={{ display: "flex", gap: "6px" }}>
          <div className="skeleton rounded-full" style={{ height: "20px", width: "60px" }} />
          <div className="skeleton rounded-full" style={{ height: "20px", width: "74px" }} />
          <div className="skeleton rounded-full" style={{ height: "20px", width: "52px" }} />
        </div>
        <div className="skeleton rounded-xl" style={{ height: "38px" }} />
      </div>
    </div>
  );
}

export default function CasinoGrid({ casinos, loading = false, onReset }: CasinoGridProps) {
  if (loading) {
    return (
      <div
        className="grid gap-5"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))" }}
      >
        {Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (casinos.length === 0) {
    return <EmptyState onReset={onReset} />;
  }

  return (
    <div
      className="grid gap-5"
      style={{ gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))" }}
    >
      {casinos.map((casino, i) => (
        <CasinoCard key={casino.id} casino={casino} animDelay={i * 55} />
      ))}
    </div>
  );
}
