import AnimatedSection from './AnimatedSection'

const stages = [
  'Data Ingestion',
  'Feature Engineering',
  'Model Training',
  'Backtesting & Trade Analysis',
]

export default function Overview() {
  return (
    <section id="overview" className="py-24 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="max-w-4xl mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center">
            Project <span className="gradient-text">Overview</span>
          </h2>
        </AnimatedSection>

        <div className="space-y-6 text-gray-400 leading-relaxed">
          <AnimatedSection delay={0.1}>
            <p>
              DraftSight is a data-driven system that predicts the expected 2-year return on
              investment of NFL draft picks using only player, team, and league information
              available on draft night. While numerous metrics exist for evaluating draft pick
              returns, such as weighted career value, we focus specifically on a 2-year window
              — reflecting the modern NFL's unprecedented pressure on teams to win now, with
              lower fan and ownership patience than ever before.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p>
              Our approach is three-fold: first, we build a comprehensive database linking draft
              picks, seasonal player statistics, and trade data from the nflverse ecosystem
              (nflreadr and nflfastR). Second, we train and compare interpretable baselines —
              including spline regression and XGBoost — alongside a high-capacity LSTM neural
              network to predict expected value with uncertainty quantification. Third, we
              validate all models using walk-forward, time-aware backtesting by draft year to
              reflect era drift and avoid data leakage.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <p>
              The final deliverable extends beyond prediction: we apply our pick-value model to
              evaluate draft-pick trade fairness, comparing the total expected early-career
              value each team receives in a trade. This produces a net value score that
              quantifies which side benefits more, enabling data-driven analysis of both
              historical and future trades. The system includes a trade calculator dashboard,
              pick value curves with uncertainty bands by era, and error breakdowns by position
              group and draft range.
            </p>
          </AnimatedSection>
        </div>

        {/* Pipeline diagram */}
        <AnimatedSection delay={0.4}>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {stages.map((stage, i) => (
              <div key={stage} className="flex items-center gap-3 sm:gap-4">
                <div className="glass-card px-4 py-3 text-xs sm:text-sm font-medium text-gray-300 text-center min-w-[120px]">
                  {stage}
                </div>
                {i < stages.length - 1 && (
                  <svg
                    className="w-5 h-5 text-orange-500 shrink-0 hidden sm:block"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
