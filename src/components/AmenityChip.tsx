interface AmenityChipProps {
  amenity: string;
  small?: boolean;
}

const amenityIcons: Record<string, string> = {
  Hotel: "🏨",
  Restaurants: "🍽️",
  Parking: "🅿️",
  "Live Entertainment": "🎭",
  "VIP Rooms": "👑",
  "Table Games": "🃏",
  "Slot Machines": "🎰",
  Shopping: "🛍️",
};

export default function AmenityChip({ amenity, small = false }: AmenityChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 bg-navy-800 border border-gold-400/30 text-gold-300 rounded-full font-medium ${
        small ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-xs"
      }`}
      style={{ backgroundColor: "rgba(15,23,42,0.8)", borderColor: "rgba(212,175,55,0.3)", color: "#d4af37" }}
    >
      <span>{amenityIcons[amenity] ?? "✦"}</span>
      {amenity}
    </span>
  );
}
