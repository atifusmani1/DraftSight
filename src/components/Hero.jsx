import { motion } from 'framer-motion'
import QBCardCarousel from './QBCardCarousel'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-400/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center pt-24">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-glow-orange gradient-text leading-tight">
            DraftSight
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 mt-4 font-light">
            Data-Driven NFL Draft Pick Valuation
          </p>
          <p className="text-base text-gray-500 mt-3">
            Predicting 2-Year ROI for Smarter Trades
          </p>
          <div className="mt-8 flex gap-4">
            <a
              href="#overview"
              className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-orange-400 text-black font-semibold text-sm hover:brightness-110 transition"
            >
              Learn More
            </a>
            <a
              href="#documents"
              className="inline-block px-6 py-3 rounded-xl border border-orange-500/30 text-orange-400 font-semibold text-sm hover:bg-orange-500/10 transition"
            >
              View Documents
            </a>
          </div>
        </motion.div>

        {/* Right: QB Card Carousel */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="flex justify-center"
        >
          <QBCardCarousel />
        </motion.div>
      </div>
    </section>
  )
}
