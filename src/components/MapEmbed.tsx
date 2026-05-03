interface MapEmbedProps {
  latitude: number;
  longitude: number;
  name: string;
}

export default function MapEmbed({ latitude, longitude, name }: MapEmbedProps) {
  return (
    <div className="rounded-xl overflow-hidden border border-gray-800 h-64 relative" style={{ backgroundColor: "#0d1628" }}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <div className="text-4xl">📍</div>
        <div className="text-center">
          <p className="text-white font-medium text-sm">{name}</p>
          <p className="text-gray-400 text-xs mt-1">{latitude.toFixed(4)}, {longitude.toFixed(4)}</p>
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 px-4 py-2 rounded-lg text-sm font-medium border border-yellow-600 transition-colors"
          style={{ color: "#d4af37" }}
        >
          Open in Google Maps ↗
        </a>
        <p className="text-gray-600 text-xs">Google Maps embed — requires API key for live map</p>
      </div>
    </div>
  );
}
