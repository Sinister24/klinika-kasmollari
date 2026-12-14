import { useLanguage } from '../contexts/LanguageContext'
import { MobileCarousel } from './ui/MobileCarousel'

const cases = [
  { img: '/images/case-ba-1.jpg' },
  { img: '/images/case-ba-2.jpg' },
  { img: '/images/before-after-zirconia-2.jpg' },
  { img: '/images/case-ba-new.jpg' },
]

const clinicEnvironment = [
  // Top row on desktop (lg+): 3 square photos; uniform 1:1 on mobile & tablet 2-col grid
  {
    src: '/images/doctors-xray-analysis.jpg',
    title: 'Advanced Digital Diagnostics',
    subtitle: 'Precision imaging & treatment planning',
    desktopAspect: 'lg:aspect-square',
  },
  {
    src: '/images/splat-products.jpg',
    title: 'Splat Products',
    subtitle: 'Premium oral care available at our clinic',
    desktopAspect: 'lg:aspect-square',
  },
  {
    src: '/images/case-implant-closeup.jpg',
    title: 'Removable Dental Prosthetics',
    subtitle: 'Precision full-arch removable prostheses',
    desktopAspect: 'lg:aspect-square',
  },
  // Bottom row on desktop (lg+): 3 landscape photos
  {
    src: '/images/clinic-exterior.jpg',
    title: 'Klinika Kasmollari',
    subtitle: 'Rruga 1 Qershori, Pogradec',
    desktopAspect: 'lg:aspect-[4/3]',
  },
  {
    src: '/images/clinic-glass.jpg',
    title: 'Modern Clinic Interior',
    subtitle: 'Welcoming & serene patient lounge',
    desktopAspect: 'lg:aspect-[4/3]',
  },
  {
    src: '/images/treatment-room-1.jpg',
    title: 'Specialized Operatory Suite',
    subtitle: 'Comfort-focused clinical care',
    desktopAspect: 'lg:aspect-[4/3]',
  },
]

const happySmiles = [
  { img: '/images/happy-patient-mirror2.jpg', label: 'Buzëqeshja juaj — krenaria jonë' },
  { img: '/images/happy-client-thumbsup2.jpg', label: 'Happy Patient • Healthy Smile' },
  { img: '/images/happy-client-zgjidhni.jpg', label: 'Zgjidhni më të mirët për shëndetin tuaj dental' },
]

export default function Gallery() {
  const { t } = useLanguage()

  return (
    <section id="gallery" className="relative py-16 sm:py-24 lg:py-28 bg-gradient-to-b from-[#BFECE2] via-[#C8F0E8] to-[#BFECE2] overflow-x-clip border-y border-teal-500/20">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
           style={{ background: 'radial-gradient(circle, rgba(43,196,180,0.07) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <span className="section-label">{t.gallery.badge}</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-slate-900 mb-3 sm:mb-4">{t.gallery.title}</h2>
          <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">{t.gallery.subtitle}</p>
        </div>

        {/* Before/After Zirconia Cases */}
        <MobileCarousel
          itemCount={cases.length}
          breakpoint="md"
          gridClassName="md:grid md:grid-cols-2 md:gap-8"
          className="mb-16 sm:mb-24 lg:mb-28"
        >
          {cases.map((c, i) => (
            <div
              key={i}
              className="w-[82vw] max-w-[330px] shrink-0 snap-start md:w-auto md:max-w-none glass bg-white rounded-3xl overflow-hidden p-3.5 sm:p-4 group transition-all duration-300 md:hover:-translate-y-1.5 hover:border-teal-500/40 hover:shadow-[0_15px_40px_rgba(43,196,180,0.16)] border border-teal-500/20 shadow-md"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-square">
                <img
                  src={c.img}
                  alt={t.gallery.cases[i]?.label || 'Zirconia Case'}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Clean minimal Before / After indicator */}
                <div
                  className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, rgba(15,23,42,.75) 0%, rgba(15,23,42,.15) 35%, transparent 100%)' }}
                >
                  <div className="flex items-center gap-2">
                    <span className="bg-white/25 backdrop-blur-md px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold text-white tracking-wider border border-white/30 uppercase shadow-sm">
                      {t.gallery.before}
                    </span>
                    <span className="text-teal-400 font-bold text-sm">→</span>
                    <span className="bg-teal-500/40 backdrop-blur-md px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold text-teal-200 tracking-wider border border-teal-400/50 uppercase shadow-sm">
                      {t.gallery.after}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </MobileCarousel>

        {/* Photo grid: Inside the Clinic */}
        <div className="mb-16 sm:mb-24 lg:mb-28">
          <div className="flex flex-col items-center mb-8 sm:mb-12 text-center">
            <span className="text-teal-700 text-xs font-semibold tracking-[0.25em] uppercase mb-2">Clinic Environment</span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-slate-900">Modern Clinical Excellence</h3>
            <p className="text-slate-600 text-xs sm:text-sm max-w-lg mt-2">
              Equipped with sterile surgical suites, ergonomic operatory units, and advanced digital imaging in Pogradec.
            </p>
          </div>

          <MobileCarousel
            itemCount={clinicEnvironment.length}
            breakpoint="sm"
            gridClassName="sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6"
          >
            {clinicEnvironment.map((item, i) => (
              <div
                key={i}
                className={`w-[78vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none aspect-square ${item.desktopAspect} relative rounded-2xl overflow-hidden group cursor-pointer glass bg-white border border-teal-500/15 shadow-md transition-transform duration-300 sm:hover:-translate-y-1`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-5"
                  style={{ background: 'linear-gradient(to top, rgba(15,23,42,.92) 0%, rgba(15,23,42,.3) 50%, transparent 100%)' }}
                >
                  <span className="text-white font-display font-semibold text-xs sm:text-sm tracking-wide">{item.title}</span>
                  <span className="text-teal-400 text-[11px] sm:text-xs mt-0.5">{item.subtitle}</span>
                </div>
                <div className="absolute inset-0 ring-0 group-hover:ring-2 ring-teal-500/60 rounded-2xl transition-all duration-300" />
              </div>
            ))}
          </MobileCarousel>
        </div>

        {/* Happy clients strip */}
        <div>
          <div className="flex flex-col items-center mb-6 sm:mb-8 text-center">
            <span className="text-teal-700 text-xs font-semibold tracking-[0.25em] uppercase mb-2">Confidence & Joy</span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">Our Happy Smiles</h3>
          </div>

          <MobileCarousel
            itemCount={happySmiles.length}
            breakpoint="md"
            gridClassName="md:grid md:grid-cols-3 md:gap-6"
          >
            {happySmiles.map((c, i) => (
              <div
                key={i}
                className="w-[80vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none relative rounded-2xl overflow-hidden h-64 sm:h-72 group border border-teal-500/20 shadow-xl transition-transform duration-300 md:hover:-translate-y-1"
              >
                <img
                  src={c.img}
                  alt={c.label}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 flex items-end p-5 sm:p-6"
                  style={{ background: 'linear-gradient(to top, rgba(15,23,42,.88) 0%, transparent 60%)' }}
                >
                  <p className="text-white font-display font-semibold text-base sm:text-lg tracking-wide">{c.label}</p>
                </div>
              </div>
            ))}
          </MobileCarousel>
        </div>
      </div>
    </section>
  )
}
