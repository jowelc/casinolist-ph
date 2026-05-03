import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{ backgroundColor: "#080e1a" }}>
      <div className="text-6xl mb-4">🎴</div>
      <h1 className="text-3xl font-bold text-white mb-2">Page Not Found</h1>
      <p className="text-gray-400 text-center mb-8">The casino or page you are looking for could not be found.</p>
      <Link href="/" className="px-6 py-3 rounded-lg font-semibold text-sm transition-colors" style={{ backgroundColor: "#d4af37", color: "#0f172a" }}>
        Back to Casino Directory
      </Link>
    </div>
  );
}
