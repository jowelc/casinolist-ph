interface EmptyStateProps {
  title?: string;
  description?: string;
  onReset?: () => void;
}

export default function EmptyState({
  title = "No casinos found",
  description = "Try adjusting your search or filters to find what you are looking for.",
  onReset,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="text-6xl mb-4">🎴</div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400 max-w-sm mb-6">{description}</p>
      {onReset && (
        <button
          onClick={onReset}
          className="px-6 py-2 rounded-lg font-medium transition-colors"
          style={{ backgroundColor: "#d4af37", color: "#0f172a" }}
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}
