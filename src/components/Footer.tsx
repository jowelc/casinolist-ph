import ResponsibleGamingNotice from "./ResponsibleGamingNotice";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#040910",
        borderTop: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
                style={{ background: "linear-gradient(135deg, #d4af37, #b8860b)" }}
              >
                🎴
              </div>
              <span className="text-lg font-black" style={{ color: "#d4af37" }}>
                CasinoList PH
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              The Philippines&apos; premier casino directory and review platform for adult
              visitors. Covering land-based and online casinos nationwide.
            </p>
            <p
              className="text-xs mt-3 font-medium"
              style={{ color: "rgba(212,175,55,0.6)" }}
            >
              For entertainment and informational purposes only.
            </p>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">
              Directory
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-500">
              <li>
                <Link href="/" className="hover:text-yellow-400 transition-colors">
                  Browse Casinos
                </Link>
              </li>
              <li>
                <Link
                  href="/#online-casinos"
                  className="hover:text-yellow-400 transition-colors"
                >
                  Online Casinos
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-yellow-400 transition-colors">
                  Login / Register
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">
              Responsible Gaming
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-500">
              <li className="flex items-start gap-1.5">
                <span className="text-yellow-500 mt-0.5">⚠</span>
                Must be <strong className="text-gray-400">21+</strong> to visit casinos
              </li>
              <li>
                PAGCOR Helpline:{" "}
                <span className="text-gray-400">1-800-1888-0808</span>
              </li>
              <li>
                NCMH Crisis Line: <span className="text-gray-400">1553</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px mb-6"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(212,175,55,0.15), transparent)",
          }}
        />

        <ResponsibleGamingNotice variant="footer" />

        <div className="text-center text-xs text-gray-700 mt-6">
          © {new Date().getFullYear()} CasinoList PH · Casino directory and review
          platform · No gambling services offered · 21+ only
        </div>
      </div>
    </footer>
  );
}
