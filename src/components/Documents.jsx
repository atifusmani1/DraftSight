import { useState } from 'react'
import AnimatedSection from './AnimatedSection'

const docs = [
  {
    title: 'Project Proposal Report',
    file: '/docs/proposal-report.pdf',
    available: true,
  },
  {
    title: 'Proposal Presentation Slides',
    file: '/docs/proposal-slides.pdf',
    available: true,
  },
  {
    title: 'Check-in 1 Slides',
    file: '/docs/Check-in-1-slides.pdf',
    available: true,
  },
]

function PdfIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="8" y="4" width="26" height="36" rx="3" />
      <path d="M34 14h6v26a3 3 0 01-3 3H14" />
      <path d="M14 20h14M14 26h10M14 32h6" strokeLinecap="round" />
    </svg>
  )
}

export default function Documents() {
  const availableIndices = docs.reduce((acc, doc, i) => (doc.available ? [...acc, i] : acc), [])
  const [openSet, setOpenSet] = useState(new Set(availableIndices))

  const isOpen = (i) => openSet.has(i)
  const toggle = (i) => setOpenSet((prev) => {
    const next = new Set(prev)
    next.has(i) ? next.delete(i) : next.add(i)
    return next
  })

  return (
    <section id="documents" className="py-24 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="max-w-4xl mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center">
            Project <span className="gradient-text">Documents</span>
          </h2>
        </AnimatedSection>

        <div className="flex flex-col gap-4">
          {docs.map((doc, i) => (
            <AnimatedSection key={doc.title} delay={i * 0.1}>
              <div className="glass-card overflow-hidden">
                {/* Row header */}
                <div className="flex items-center gap-4 px-6 py-4">
                  <div className="text-orange-400">
                    <PdfIcon />
                  </div>

                  <span className="text-base font-semibold text-white flex-1">{doc.title}</span>

                  {!doc.available && (
                    <span className="px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/30 text-[10px] uppercase tracking-widest text-orange-400 font-semibold">
                      Coming Soon
                    </span>
                  )}

                  {doc.available && (
                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => toggle(i)}
                        className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 hover:border-orange-500/30 hover:text-orange-400 transition"
                      >
                        {isOpen(i) ? 'Close Preview' : 'Preview'}
                      </button>
                      <a
                        href={doc.file}
                        download
                        className="px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-400 text-black text-sm font-semibold hover:brightness-110 transition"
                      >
                        Download
                      </a>
                    </div>
                  )}
                </div>

                {/* Expandable PDF preview */}
                {doc.available && isOpen(i) && (
                  <div className="border-t border-white/5">
                    <iframe
                      src={doc.file}
                      title={doc.title}
                      className="w-full bg-gray-900"
                      style={{ height: '70vh' }}
                    />
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
