import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'

const SWIPE_LABELS = {
  sq: 'Rrëshqit',
  en: 'Swipe',
  it: 'Scorri',
  de: 'Wischen',
  es: 'Desliza',
} as const

interface MobileCarouselProps {
  children: React.ReactNode
  itemCount: number
  gridClassName: string
  breakpoint?: 'sm' | 'md'
  hintText?: string
  className?: string
}

/**
 * Renders children as a native horizontal snap-carousel on mobile viewports
 * and automatically switches to a CSS Grid on larger screens.
 */
export function MobileCarousel({
  children,
  itemCount,
  gridClassName,
  breakpoint = 'sm',
  hintText,
  className = '',
}: MobileCarouselProps) {
  const { language } = useLanguage()
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const label = hintText ?? SWIPE_LABELS[language]

  const hideControlsClass = breakpoint === 'md' ? 'md:hidden' : 'sm:hidden'
  const resetTrackClass =
    breakpoint === 'md'
      ? 'md:overflow-visible md:mx-0 md:px-0 md:pb-0 md:snap-none'
      : 'sm:overflow-visible sm:mx-0 sm:px-0 sm:pb-0 sm:snap-none'

  const updateActiveIndex = useCallback(() => {
    const el = trackRef.current
    if (!el || itemCount <= 1) return
    const firstChild = el.firstElementChild as HTMLElement | null
    if (!firstChild) return
    const step = firstChild.offsetWidth + 16 // gap-4 = 16px
    if (step <= 0) return
    const maxScroll = el.scrollWidth - el.clientWidth
    if (maxScroll > 0 && el.scrollLeft >= maxScroll - 8) {
      setActiveIndex(itemCount - 1)
      return
    }
    const idx = Math.round(el.scrollLeft / step)
    setActiveIndex(Math.min(itemCount - 1, Math.max(0, idx)))
  }, [itemCount])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    let rafId = 0
    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0
          updateActiveIndex()
        })
      }
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      el.removeEventListener('scroll', onScroll)
    }
  }, [updateActiveIndex])

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current
    if (!el) return
    const firstChild = el.firstElementChild as HTMLElement | null
    const step = (firstChild?.offsetWidth ?? 260) + 16
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <div className={className}>
      <div
        ref={trackRef}
        className={`flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-6 px-6 pb-3 no-scrollbar overscroll-x-contain ${resetTrackClass} ${gridClassName}`}
      >
        {children}
      </div>

      {/* Compact mobile swipe indicator & arrow buttons */}
      {itemCount > 1 && (
        <div className={`flex items-center justify-between mt-3 ${hideControlsClass}`}>
          <span className="text-[11px] font-medium text-slate-500 tracking-wide">
            {label} • {activeIndex + 1} / {itemCount}
          </span>

          <div className="flex items-center gap-1.5">
            {itemCount <= 6 && (
              <div className="flex items-center gap-1 mr-2">
                {Array.from({ length: itemCount }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      idx === activeIndex ? 'w-4 bg-teal-500' : 'w-1.5 bg-teal-500/25'
                    }`}
                  />
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={activeIndex === 0}
              aria-label="Previous slide"
              className="w-8 h-8 rounded-full bg-white border border-teal-500/25 text-teal-700 flex items-center justify-center shadow-sm disabled:opacity-35 active:scale-95 transition-all"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={activeIndex >= itemCount - 1}
              aria-label="Next slide"
              className="w-8 h-8 rounded-full bg-white border border-teal-500/25 text-teal-700 flex items-center justify-center shadow-sm disabled:opacity-35 active:scale-95 transition-all"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
