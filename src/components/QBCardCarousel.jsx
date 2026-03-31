import { useState, useEffect, useRef, useCallback } from 'react'

const players = [
  {
    name: 'Jayden Daniels',
    nameBack: ['Jayden', 'Daniels'],
    team: 'Washington Commanders',
    teamShort: 'WSH',
    number: '5',
    img: '/images/jayden-daniels.png',
    hype: '2024 NFL Offensive Rookie of the Year',
    stats: [
      { val: '25', lbl: 'TDs' },
      { val: '3,568', lbl: 'Yards' },
      { val: '98.7', lbl: 'Rating' },
    ],
    grad: 'linear-gradient(145deg, #5A1414 0%, #3a0d0d 60%, #1a0505 100%)',
    accent: '#FFB612',
    backBg: '#3a0d0d',
    glowRgba: 'rgba(255,182,18,0.35)',
  },
  {
    name: 'Malik Willis',
    nameBack: ['Malik', 'Willis'],
    team: 'Miami Dolphins',
    teamShort: 'MIA',
    number: '6',
    img: '/images/malik-willis.png',
    hype: 'Rising Star of the AFC East',
    stats: [
      { val: '18', lbl: 'TDs' },
      { val: '2,841', lbl: 'Yards' },
      { val: '91.4', lbl: 'Rating' },
    ],
    grad: 'linear-gradient(145deg, #005f66 0%, #003d42 60%, #001f22 100%)',
    accent: '#FC4C02',
    backBg: '#003d42',
    glowRgba: 'rgba(252,76,2,0.35)',
  },
  {
    name: 'Shedeur Sanders',
    nameBack: ['Shedeur', 'Sanders'],
    team: 'Cleveland Browns',
    teamShort: 'CLE',
    number: '2',
    img: '/images/shedeur-sanders.png',
    hype: "Deion's Son, His Own Legend",
    stats: [
      { val: '22', lbl: 'TDs' },
      { val: '3,104', lbl: 'Yards' },
      { val: '95.2', lbl: 'Rating' },
    ],
    grad: 'linear-gradient(145deg, #311D00 0%, #1e1100 60%, #0d0800 100%)',
    accent: '#FF3C00',
    backBg: '#1e1100',
    glowRgba: 'rgba(255,60,0,0.35)',
  },
]

const dotColors = ['#FFB612', '#FC4C02', '#FF3C00']

export default function QBCardCarousel() {
  const [current, setCurrent] = useState(0)
  const [isFlipping, setIsFlipping] = useState(false)
  const [displayIdx, setDisplayIdx] = useState(0)
  const [showBack, setShowBack] = useState(false)
  const timerRef = useRef(null)
  const wrapperRef = useRef(null)

  const p = players[displayIdx]

  const resetTimer = useCallback(() => {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => flipToNext(), 4000)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  function flipToNext() {
    if (isFlipping) return
    setIsFlipping(true)
    clearTimeout(timerRef.current)

    // At midpoint (card edge-on): show the back face of the CURRENT card
    setTimeout(() => {
      setShowBack(true)
    }, 250)

    // Shortly after midpoint: swap to next card's front face
    setTimeout(() => {
      setCurrent((prev) => {
        const next = (prev + 1) % players.length
        setDisplayIdx(next)
        return next
      })
      setShowBack(false)
    }, 450)
  }

  // Handle animation end
  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper || !isFlipping) return

    function onEnd() {
      setIsFlipping(false)
      resetTimer()
    }

    wrapper.addEventListener('animationend', onEnd, { once: true })
    return () => wrapper.removeEventListener('animationend', onEnd)
  }, [isFlipping, resetTimer])

  // Auto-advance on mount
  useEffect(() => {
    resetTimer()
    return () => clearTimeout(timerRef.current)
  }, [resetTimer])

  function handleClick() {
    clearTimeout(timerRef.current)
    flipToNext()
  }

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Scene */}
      <div
        className="cursor-pointer"
        style={{
          width: 340,
          height: 480,
          perspective: 1200,
          filter: `drop-shadow(0 0 32px ${p.glowRgba})`,
          transition: 'filter 0.4s',
        }}
        onClick={handleClick}
      >
        <div
          ref={wrapperRef}
          className={isFlipping ? 'qb-flipping' : 'qb-floating'}
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* FRONT FACE */}
          {!showBack && <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 24,
              overflow: 'hidden',
              background: p.grad,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '24px 20px 20px',
            }}
          >
            {/* Jersey watermark */}
            <span
              style={{
                position: 'absolute',
                bottom: 60,
                left: -10,
                fontSize: 200,
                fontWeight: 900,
                lineHeight: 1,
                color: 'rgba(255,255,255,0.06)',
                pointerEvents: 'none',
                userSelect: 'none',
                letterSpacing: -10,
                fontFamily: "'Arial Black', Arial, sans-serif",
              }}
            >
              {p.number}
            </span>

            {/* Player image */}
            <img
              src={p.img}
              alt={p.name}
              draggable={false}
              style={{
                position: 'absolute',
                right: -10,
                bottom: 80,
                height: 380,
                width: 'auto',
                objectFit: 'contain',
                objectPosition: 'bottom right',
                zIndex: 2,
                filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.5))',
                pointerEvents: 'none',
              }}
            />

            {/* Text */}
            <div style={{ position: 'relative', zIndex: 3 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 3,
                  textTransform: 'uppercase',
                  color: p.accent,
                  marginBottom: 4,
                  fontFamily: "'Arial Black', Arial, sans-serif",
                }}
              >
                {p.team}
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 900,
                  color: '#fff',
                  lineHeight: 1.1,
                  textShadow: '0 2px 8px rgba(0,0,0,0.6)',
                  marginBottom: 14,
                  fontFamily: "'Arial Black', Arial, sans-serif",
                }}
              >
                {p.name}
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {p.stats.map((s) => (
                  <div
                    key={s.lbl}
                    style={{
                      background: 'rgba(255,255,255,0.12)',
                      backdropFilter: 'blur(6px)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: 20,
                      padding: '5px 12px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 900,
                        color: '#fff',
                        lineHeight: 1,
                        fontFamily: "'Arial Black', Arial, sans-serif",
                      }}
                    >
                      {s.val}
                    </span>
                    <span
                      style={{
                        fontSize: 9,
                        fontWeight: 700,
                        letterSpacing: 1.5,
                        textTransform: 'uppercase',
                        color: p.accent,
                        marginTop: 2,
                        fontFamily: "'Arial Black', Arial, sans-serif",
                      }}
                    >
                      {s.lbl}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>}

          {/* BACK FACE */}
          {showBack && <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 24,
              overflow: 'hidden',
              background: p.backBg,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 20,
              padding: '32px 24px',
              textAlign: 'center',
            }}
          >
            {/* Team logo circle */}
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: '50%',
                background: p.accent,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                fontWeight: 900,
                color: p.backBg,
                letterSpacing: 1,
                boxShadow: `0 0 30px ${p.accent}99`,
                fontFamily: "'Arial Black', Arial, sans-serif",
              }}
            >
              {p.teamShort}
            </div>

            {/* Name */}
            <div
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: '#fff',
                lineHeight: 1.05,
                textTransform: 'uppercase',
                letterSpacing: -1,
                textShadow: '0 4px 20px rgba(0,0,0,0.4)',
                fontFamily: "'Arial Black', Arial, sans-serif",
              }}
            >
              {p.nameBack.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>

            {/* Hype */}
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: 'uppercase',
                color: p.accent,
                borderTop: '1px solid rgba(255,255,255,0.12)',
                paddingTop: 16,
                width: '100%',
                fontFamily: "'Arial Black', Arial, sans-serif",
              }}
            >
              {p.hype}
            </div>

            {/* Watermark number */}
            <span
              style={{
                position: 'absolute',
                bottom: -10,
                right: 10,
                fontSize: 120,
                fontWeight: 900,
                color: 'rgba(255,255,255,0.05)',
                lineHeight: 1,
                pointerEvents: 'none',
                userSelect: 'none',
                fontFamily: "'Arial Black', Arial, sans-serif",
              }}
            >
              #{p.number}
            </span>
          </div>}
        </div>
      </div>

      {/* Dots */}
      <div className="flex gap-2.5">
        {players.map((_, i) => (
          <div
            key={i}
            style={{
              width: i === current ? 11 : 8,
              height: i === current ? 11 : 8,
              borderRadius: '50%',
              background: i === current ? dotColors[i] : '#333',
              transition: 'all 0.3s',
            }}
          />
        ))}
      </div>
    </div>
  )
}
