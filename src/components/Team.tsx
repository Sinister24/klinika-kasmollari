import { useLanguage } from '../contexts/LanguageContext'
import { MobileCarousel } from './ui/MobileCarousel'

const doctors = [
  { key: 'ylli',   img: '/images/dr-ylli.jpg'   },
  { key: 'lorena', img: '/images/dr-lorena.jpg' },
  { key: 'enea',   img: '/images/dr-enea.jpg'   },
]

export default function Team() {
  const { t } = useLanguage()

  return (
    <section id="team" className="relative py-16 sm:py-24 lg:py-28 bg-white overflow-x-clip">
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none"
           style={{background:'radial-gradient(circle,rgba(43,196,180,0.08) 0%,transparent 70%)',transform:'translate(-30%,30%)'}} />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <span className="section-label">{t.team.badge}</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-slate-900 mb-3 sm:mb-4">{t.team.title}</h2>
          <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">{t.team.subtitle}</p>
        </div>

        <MobileCarousel
          itemCount={doctors.length}
          breakpoint="md"
          gridClassName="md:grid md:grid-cols-3 md:gap-5 lg:gap-8"
        >
          {doctors.map((doc) => {
            const info = t.team.doctors[doc.key as keyof typeof t.team.doctors]
            return (
              <div
                key={doc.key}
                className="w-[82vw] max-w-[330px] shrink-0 snap-start md:w-auto md:max-w-none group relative transition-transform duration-300 md:hover:-translate-y-2"
              >
                <div className="glass bg-white rounded-3xl overflow-hidden transition-all duration-500 hover:border-teal-500/40 hover:shadow-[0_15px_40px_rgba(43,196,180,.15)] border border-teal-500/20 shadow-sm h-full">
                  
                  {/* Portrait photo */}
                  <div className="relative h-64 md:h-52 lg:h-72 overflow-hidden bg-slate-50">
                    <img src={doc.img} alt={info.name} loading="lazy" decoding="async" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0" style={{background:'linear-gradient(to top, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.2) 35%, transparent 100%)'}} />
                    <div className="absolute top-4 right-4 glass-strong bg-white/90 px-3 py-1 rounded-full shadow-sm border border-teal-500/20">
                      <span className="text-teal-700 text-xs font-semibold">{info.role.split(' ')[0]}</span>
                    </div>
                  </div>

                  {/* Doctor Info */}
                  <div className="p-5 sm:p-6 -mt-3 relative z-10">
                    <h3 className="font-display font-bold text-slate-900 text-lg sm:text-xl mb-1">{info.name}</h3>
                    <p className="text-teal-600 text-sm font-semibold mb-2.5 sm:mb-3">{info.role}</p>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{info.desc}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </MobileCarousel>

        {/* Action Surgery Banner */}
        <div className="mt-10 sm:mt-16 relative rounded-3xl overflow-hidden h-52 sm:h-72 group shadow-xl">
          <img src="/images/surgery-team.jpg" alt="Team at work" loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 flex items-end p-5 sm:p-8"
               style={{background:'linear-gradient(to top, rgba(15,23,42,.92) 0%, rgba(15,23,42,.35) 60%, transparent 100%)'}}>
            <div>
              <p className="text-teal-400 text-[11px] sm:text-xs font-semibold uppercase tracking-widest mb-1 sm:mb-1.5">The Kasmollari Medical Team</p>
              <p className="text-white font-display font-bold text-xl sm:text-2xl md:text-3xl">Collaborative Precision for Lifelong Smiles</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
