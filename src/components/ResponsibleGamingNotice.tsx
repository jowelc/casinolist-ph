interface ResponsibleGamingNoticeProps {
  variant?: "banner" | "inline" | "footer";
}

export default function ResponsibleGamingNotice({ variant = "inline" }: ResponsibleGamingNoticeProps) {
  if (variant === "footer") {
    return (
      <div className="text-center text-xs text-gray-400 border-t border-gray-800 pt-4 mt-4">
        <span className="text-yellow-500 font-semibold">⚠ Responsible Gaming: </span>
        For users 21+ only. If gambling causes you distress, seek help at{" "}
        <span className="text-yellow-400">NCMH Crisis Hotline: 1553</span> or{" "}
        <span className="text-yellow-400">PAGCOR Helpline: 1-800-1888-0808</span>.
      </div>
    );
  }

  if (variant === "banner") {
    return (
      <div className="w-full bg-yellow-900/40 border border-yellow-600/40 rounded-lg p-3 flex items-center gap-3">
        <span className="text-yellow-400 text-lg flex-shrink-0">⚠</span>
        <div className="text-sm">
          <span className="text-yellow-300 font-semibold">For users 21+ only. </span>
          <span className="text-yellow-200/80">Please gamble responsibly. </span>
          <span className="text-gray-400">PAGCOR Helpline: 1-800-1888-0808</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-xs text-gray-400">
      <span className="text-yellow-500">⚠</span>
      <span>
        <span className="text-yellow-400 font-medium">21+ only.</span> Gamble responsibly. PAGCOR Helpline: 1-800-1888-0808
      </span>
    </div>
  );
}
