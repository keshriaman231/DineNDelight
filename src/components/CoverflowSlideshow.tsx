import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Slide {
  src: string
  title: string
  subtitle: string
}

interface CoverflowSlideshowProps {
  slides: Slide[]
  autoPlay?: boolean
  interval?: number
}

export default function CoverflowSlideshow({ slides, autoPlay = true, interval = 4000 }: CoverflowSlideshowProps) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const touchStartX = useRef(0)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % slides.length)
  }, [slides.length])

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length)
  }, [slides.length])

  useEffect(() => {
    if (!autoPlay || paused) return
    const timer = setInterval(next, interval)
    return () => clearInterval(timer)
  }, [autoPlay, paused, next, interval])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 50) {
      if (delta > 0) prev()
      else next()
    }
  }

  if (isMobile) {
    return (
      <div
        className="relative w-full h-[400px] overflow-hidden rounded-2xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 100, rotateY: 25, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, x: -100, rotateY: -25, scale: 0.9 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-0"
            style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
          >
            <img src={slides[active].src} alt={slides[active].title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-transparent to-gold/10" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-display text-2xl font-bold text-cream">{slides[active].title}</h3>
              <p className="text-cream/70 text-sm font-body mt-1">{slides[active].subtitle}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all ${i === active ? 'w-8 bg-gold' : 'w-2 bg-cream/30'}`}
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      className="relative w-full h-[500px] flex items-center justify-center overflow-hidden"
      style={{ perspective: '1200px' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <div className="relative w-full h-full flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
        {slides.map((slide, i) => {
          const offset = i - active
          const absOffset = Math.abs(offset)
          const isActive = offset === 0

          if (absOffset > 2) return null

          const x = offset * 280
          const rotateY = offset * -35
          const scale = isActive ? 1 : Math.max(0.7, 1 - absOffset * 0.15)
          const opacity = absOffset > 1 ? 0.3 : 1 - absOffset * 0.3
          const zIndex = 10 - absOffset
          const blur = isActive ? 0 : Math.min(absOffset * 3, 6)

          return (
            <motion.div
              key={i}
              className="absolute cursor-pointer"
              style={{
                width: '420px',
                height: '320px',
                zIndex,
              }}
              animate={{
                x,
                rotateY,
                scale,
                opacity,
                filter: `blur(${blur}px)`,
              }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              onClick={() => setActive(i)}
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden gold-border shadow-2xl">
                <img src={slide.src} alt={slide.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
                {/* Gold tinted overlay on edges */}
                <div className="absolute inset-0 bg-gradient-to-r from-gold/15 via-transparent to-gold/15" />
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="absolute bottom-0 left-0 right-0 p-6"
                  >
                    <h3 className="font-display text-2xl font-bold text-cream text-shadow-gold">{slide.title}</h3>
                    <p className="text-cream/70 text-sm font-body mt-1">{slide.subtitle}</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Arrow Controls */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full glass-card flex items-center justify-center text-gold hover:bg-gold/20 transition-all hover:scale-110"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full glass-card flex items-center justify-center text-gold hover:bg-gold/20 transition-all hover:scale-110"
      >
        <ChevronRight size={24} />
      </button>

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all ${i === active ? 'w-8 bg-gold' : 'w-2 bg-cream/30 hover:bg-cream/50'}`}
          />
        ))}
      </div>
    </div>
  )
}
