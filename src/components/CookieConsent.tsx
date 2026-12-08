import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react'
import { useCookieConsent } from '../contexts/CookieContext'
import { useLanguage } from '../contexts/LanguageContext'

export default function CookieConsent() {
  const { t } = useLanguage()
  const {
    consent,
    showBanner,
    showSettingsModal,
    acceptAll,
    acceptEssentialOnly,
    savePreferences,
    openSettings,
    closeSettings,
  } = useCookieConsent()

  const [mapsEnabled, setMapsEnabled] = useState(consent?.mapsAndExternal ?? true)

  useEffect(() => {
    if (showSettingsModal) {
      setMapsEnabled(consent ? consent.mapsAndExternal : true)
    }
  }, [showSettingsModal, consent])

  useEffect(() => {
    if (!showSettingsModal) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSettings()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [showSettingsModal, closeSettings])

  return (
    <>
      {/* Sleek Bottom-Left Cookie Banner (leaves room on bottom-right for floating WhatsApp & Instagram buttons) */}
      <AnimatePresence>
        {showBanner && (
          <motion.aside
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            role="dialog"
            aria-label={t.cookies.bannerTitle}
            className="fixed bottom-4 left-4 right-20 sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-md z-[999] glass-strong bg-white/95 rounded-2xl p-4 sm:p-5 border border-teal-500/25 shadow-[0_18px_45px_rgba(15,23,42,0.14)]"
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl gradient-teal flex items-center justify-center shrink-0 shadow-sm text-white mt-0.5">
                <Cookie size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-slate-900 text-sm mb-1">
                  {t.cookies.bannerTitle}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-3.5">
                  {t.cookies.bannerText}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={acceptAll}
                    className="gradient-teal text-white font-semibold text-xs px-4 py-2 rounded-full shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                  >
                    {t.cookies.acceptAll}
                  </button>
                  <button
                    type="button"
                    onClick={acceptEssentialOnly}
                    className="bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-semibold text-xs px-3.5 py-2 rounded-full transition-colors cursor-pointer"
                  >
                    {t.cookies.essentialOnly}
                  </button>
                  <button
                    type="button"
                    onClick={openSettings}
                    className="inline-flex items-center gap-1 text-teal-700 hover:text-teal-800 font-semibold text-xs px-2 py-1.5 rounded-full hover:bg-teal-50 transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal size={12} />
                    {t.cookies.customize}
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Cookie Preferences Modal */}
      <AnimatePresence>
        {showSettingsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[1050] bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeSettings}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-modal-title"
              onClick={e => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 border border-teal-500/25 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={closeSettings}
                aria-label="Close"
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>

              <div className="flex items-center gap-3 mb-3 pr-8">
                <div className="w-10 h-10 rounded-xl gradient-teal flex items-center justify-center text-white shadow-sm shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <h2 id="cookie-modal-title" className="font-display font-bold text-slate-900 text-lg sm:text-xl">
                  {t.cookies.modalTitle}
                </h2>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5">
                {t.cookies.modalDesc}
              </p>

              <div className="space-y-3 mb-6">
                {/* Essential cookies (always enabled) */}
                <div className="rounded-2xl bg-teal-50/60 border border-teal-500/20 p-4">
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span className="font-display font-semibold text-slate-900 text-sm">
                      {t.cookies.essentialTitle}
                    </span>
                    <span className="text-[11px] font-bold text-teal-700 bg-teal-100/90 px-2.5 py-0.5 rounded-full shrink-0">
                      {t.cookies.alwaysActive}
                    </span>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {t.cookies.essentialDesc}
                  </p>
                </div>

                {/* External / Google Maps cookies toggle */}
                <div
                  onClick={() => setMapsEnabled(v => !v)}
                  className="block rounded-2xl bg-slate-50 border border-slate-200 p-4 cursor-pointer hover:border-teal-500/35 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span id="cookie-external-label" className="font-display font-semibold text-slate-900 text-sm">
                      {t.cookies.externalTitle}
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={mapsEnabled}
                      aria-labelledby="cookie-external-label"
                      onClick={(e) => {
                        e.stopPropagation()
                        setMapsEnabled(v => !v)
                      }}
                      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                        mapsEnabled ? 'bg-teal-500' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                          mapsEnabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {t.cookies.externalDesc}
                  </p>
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => savePreferences(mapsEnabled)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-colors cursor-pointer"
                >
                  {t.cookies.savePreferences}
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="btn-primary text-xs sm:text-sm py-2.5 px-6 text-center"
                >
                  {t.cookies.acceptAll}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
