"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password.trim()) {
      setError("Please enter your username and password.");
      return;
    }
    setLoading(true);
    // Mock authentication — replace with NextAuth / Spring Boot JWT
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    // Mock success: any username/password works
    router.push("/");
  };

  const handleSocialLogin = (provider: string) => {
    // Replace with NextAuth signIn(provider) or OAuth redirect
    alert(`${provider} login — connect OAuth provider to enable this.`);
  };

  const inputClass = "w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 border border-gray-700 focus:outline-none focus:border-yellow-500 transition-colors text-sm";
  const inputStyle = { backgroundColor: "#111827" };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12" style={{ backgroundColor: "#080e1a" }}>
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="text-3xl">🎴</span>
            <span className="text-2xl font-bold" style={{ color: "#d4af37" }}>CasinoList PH</span>
          </Link>
          <p className="text-gray-400 text-sm mt-2">Discover casinos across the Philippines.</p>
        </div>

        <div className="rounded-2xl border border-gray-800 p-8" style={{ backgroundColor: "#0d1628" }}>
          <h1 className="text-xl font-bold text-white mb-1 text-center">Welcome back</h1>
          <p className="text-gray-400 text-sm text-center mb-6">Login to leave reviews and ratings.</p>

          {/* Social login */}
          <div className="space-y-3 mb-6">
            <button
              onClick={() => handleSocialLogin("Google")}
              className="w-full flex items-center justify-center gap-3 py-2.5 rounded-lg border border-gray-700 text-sm font-medium text-gray-300 hover:border-gray-500 hover:text-white transition-colors"
              style={{ backgroundColor: "#111827" }}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
            <button
              onClick={() => handleSocialLogin("Facebook")}
              className="w-full flex items-center justify-center gap-3 py-2.5 rounded-lg border border-gray-700 text-sm font-medium text-gray-300 hover:border-gray-500 hover:text-white transition-colors"
              style={{ backgroundColor: "#111827" }}
            >
              <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Continue with Facebook
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gray-700" />
            <span className="text-gray-500 text-xs">or</span>
            <div className="flex-1 h-px bg-gray-700" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Username or Email</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username or email"
                className={inputClass}
                style={inputStyle}
                autoComplete="username"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className={inputClass}
                style={inputStyle}
                autoComplete="current-password"
              />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-sm transition-all disabled:opacity-60"
              style={{ backgroundColor: "#d4af37", color: "#0f172a" }}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-center text-xs text-gray-500 mt-4">
            Don&apos;t have an account?{" "}
            <button className="text-yellow-400 hover:text-yellow-300" onClick={() => alert("Registration — connect to backend to enable.")}>
              Sign up
            </button>
          </p>
        </div>

        <p className="text-center text-xs text-gray-600 mt-6">
          ⚠ Must be 21 years or older to use this platform. Please gamble responsibly.
        </p>

        <div className="text-center mt-4">
          <Link href="/" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
            ← Back to casinos
          </Link>
        </div>
      </div>
    </div>
  );
}
