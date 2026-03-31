import AnimatedSection from './AnimatedSection'

const members = [
  { name: 'Brayden Weimholt', initials: 'BW', photo: '/images/Brayden.jfif' },
  { name: 'Atif Usmani', initials: 'AU', photo: '/images/Atif.jfif' },
  { name: 'Arnav Kanekar', initials: 'AK', photo: '/images/Arnav.jfif' },
  { name: 'Andrew Hahm', initials: 'AH', photo: '/images/Andrew.jfif' },
]

export default function Team() {
  return (
    <section id="team" className="py-24 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="max-w-5xl mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center">
            The <span className="gradient-text">Team</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {members.map((m, i) => (
            <AnimatedSection key={m.name} delay={i * 0.1}>
              <div className="glass-card p-6 text-center group">
                <div className="w-24 h-24 mx-auto rounded-full mb-4 overflow-hidden border-2 border-orange-500/20 group-hover:border-orange-500/50 group-hover:scale-105 transition-all duration-300" style={{ boxShadow: '0 0 20px rgba(255,107,43,0.1)' }}>
                  <img
                    src={m.photo}
                    alt={m.name}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                  />
                  <div className="w-full h-full bg-gradient-to-br from-orange-500 to-amber-500 items-center justify-center text-black font-bold text-xl hidden">
                    {m.initials}
                  </div>
                </div>
                <p className="text-sm font-semibold text-white">{m.name}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
