function DLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="28" height="28">
      <defs>
        <linearGradient id="footerGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff6b2b" />
          <stop offset="100%" stopColor="#ffc266" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="#141414" />
      <text
        x="16" y="23"
        textAnchor="middle"
        fontFamily="Arial Black, Arial, sans-serif"
        fontWeight="900"
        fontSize="20"
        fill="url(#footerGrad)"
      >
        D
      </text>
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 text-center">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-center mb-3">
          <DLogo />
        </div>
        <p className="text-sm text-gray-500">
          <span className="gradient-text font-semibold">DraftSight</span> — Data Science Capstone Project
        </p>
        <p className="text-xs text-gray-600 mt-2">UC Irvine, 2026</p>
      </div>
    </footer>
  )
}
