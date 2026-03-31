import AnimatedSection from './AnimatedSection'

const models = [
  {
    title: 'Spline Regression',
    desc: 'Interpretable baseline capturing nonlinear pick-value curves. More expressive than linear regression while remaining easy to visualize.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 38 C14 36, 18 12, 24 14 C30 16, 34 30, 42 10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'XGBoost',
    desc: 'Gradient-boosted trees handling mixed feature types, missingness, and nonlinear relationships. Built-in regularization prevents overfitting on medium-sized data.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="24" cy="8" r="4" />
        <circle cx="14" cy="22" r="4" />
        <circle cx="34" cy="22" r="4" />
        <circle cx="8" cy="36" r="3" />
        <circle cx="20" cy="36" r="3" />
        <circle cx="28" cy="36" r="3" />
        <circle cx="40" cy="36" r="3" />
        <path d="M24 12v6M16 25l-5 8M18 25l0 8M30 25l5 8M32 25l-2 8" />
      </svg>
    ),
  },
  {
    title: 'LSTM Neural Network',
    desc: 'Sequence-based deep learning model capturing temporal structure, regime changes from rule shifts, and era-dependent patterns in player valuation.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="16" width="10" height="16" rx="2" />
        <rect x="19" y="16" width="10" height="16" rx="2" />
        <rect x="34" y="16" width="10" height="16" rx="2" />
        <path d="M14 24h5M29 24h5" />
        <path d="M9 16v-4h30v4M9 32v4h30v-4" strokeDasharray="3 2" />
      </svg>
    ),
  },
]

export default function Methodology() {
  return (
    <section id="methodology" className="py-24 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="max-w-5xl mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center">
            <span className="gradient-text">Methodology</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {models.map((m, i) => (
            <AnimatedSection key={m.title} delay={i * 0.15}>
              <div className="glass-card p-6 h-full flex flex-col">
                <div className="text-orange-400 mb-4">{m.icon}</div>
                <h3 className="text-lg font-bold text-white mb-3">{m.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed flex-1">{m.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.5}>
          <p className="text-center text-sm text-gray-500 mt-10 max-w-2xl mx-auto">
            All models are evaluated using walk-forward backtesting by draft year, reporting
            MAE, RMSE, Spearman correlation, and bootstrap prediction intervals.
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
