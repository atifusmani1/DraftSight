import { useState } from 'react'

export default function DraftCard() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12
    setTilt({ x, y })
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 })
  }

  return (
    <div
      className="animate-float"
      style={{ perspective: '800px' }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="card-glow glass-card w-72 sm:w-80 p-6 transition-transform duration-200 ease-out cursor-default"
        style={{
          transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
          border: '1px solid rgba(255, 154, 68, 0.25)',
        }}
      >
        {/* Top accent bar */}
        <div className="h-1 w-full rounded-full bg-gradient-to-r from-orange-500 via-orange-400 to-amber-400 mb-5" />

        {/* Player silhouette */}
        <div className="flex justify-center mb-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-500/20 to-orange-400/5 border border-orange-500/20 flex items-center justify-center">
            <svg
              viewBox="0 0 64 64"
              className="w-14 h-14 text-orange-400/60"
              fill="currentColor"
            >
              <ellipse cx="32" cy="18" rx="10" ry="12" />
              <path d="M12 56c0-14 8-22 20-22s20 8 20 22" />
              {/* Helmet hint */}
              <path d="M22 14c0-8 4-14 10-14s10 6 10 14" opacity="0.3" />
            </svg>
          </div>
        </div>

        {/* Name */}
        <h3 className="text-center text-lg font-bold text-white tracking-wide">
          DRAFT PICK #7
        </h3>
        <div className="flex justify-center gap-3 mt-2 text-xs text-gray-400">
          <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">QB</span>
          <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">Team: —</span>
        </div>

        {/* ROI Badge */}
        <div className="mt-5 rounded-xl bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/20 p-3 text-center pulse-glow">
          <p className="text-[10px] uppercase tracking-widest text-orange-300/70 mb-1">
            Projected 2-Year ROI
          </p>
          <p className="text-3xl font-black gradient-text">1.84</p>
        </div>

        {/* Draft details */}
        <div className="mt-4 pt-4 border-t border-white/5 text-center text-xs text-gray-500 space-y-1">
          <p>Round 1 &middot; Age 22</p>
          <p>College: Ohio State</p>
        </div>
      </div>
    </div>
  )
}
