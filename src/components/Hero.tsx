'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import Image from 'next/image'

const features = ['2 osoby', 'Min. 2 noci', 'Bílé Karpaty', 'Eko pobyt']

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef   = useRef<HTMLDivElement>(null)
  const spacerRef    = useRef<HTMLDivElement>(null)   // invisible placeholder in content layout
  const h1Ref        = useRef<HTMLDivElement>(null)   // the ONE animated heading
  const initFontRef  = useRef(128)

  // Position the single h1 exactly over the invisible spacer in the content layout
  useLayoutEffect(() => {
    const sync = () => {
      if (!spacerRef.current || !h1Ref.current) return
      const rect     = spacerRef.current.getBoundingClientRect()
      const fontSize = parseFloat(window.getComputedStyle(spacerRef.current).fontSize)
      initFontRef.current          = fontSize
      h1Ref.current.style.top      = `${rect.top + rect.height / 2}px`
      h1Ref.current.style.fontSize = `${fontSize}px`
    }
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current
      if (!el || !h1Ref.current || !contentRef.current) return

      const scrollZone = el.offsetHeight - window.innerHeight
      const p          = Math.max(0, Math.min(1, window.scrollY / scrollZone))

      // Label, desc, pills, CTA — fade out fast
      contentRef.current.style.opacity = `${Math.max(0, 1 - p * 7)}`

      // Single h1: grows, sinks like a sunset, fades to min 30% opacity
      const targetFont = window.innerWidth / 5.8   // fills ~viewport width for 10 chars
      const fontPx     = initFontRef.current + (targetFont - initFontRef.current) * p
      const sinkVh     = p * 25                    // drifts 25 vh downward into the ground

      h1Ref.current.style.fontSize  = `${fontPx}px`
      h1Ref.current.style.opacity   = `${Math.max(0.3, 1 - p * 1.5)}`
      h1Ref.current.style.transform = `translate(-50%, calc(-50% + ${sinkVh}vh))`
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div ref={containerRef} style={{ height: '220vh' }}>
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* Layer 1 — background photo */}
        <Image
          src="/hero.png"
          alt="Hoštětínská maringotka pod hvězdnou oblohou"
          fill priority quality={90}
          className="object-cover object-center"
        />

        {/* Layer 2 — THE single animated heading (below foreground so it sinks behind it) */}
        <div
          ref={h1Ref}
          aria-label="Maringotka"
          className="absolute left-1/2 whitespace-nowrap font-light uppercase text-white pointer-events-none select-none"
          style={{
            zIndex: 10,
            fontFamily: 'var(--font-cormorant)',
            letterSpacing: '-0.01em',
            lineHeight: 1,
            transform: 'translate(-50%, -50%)',
          }}
        >
          Maringotka
        </div>

        {/* Layer 3 — transparent foreground PNG: sky is transparent, ground/wagon is opaque
            This masks the heading as it sinks — creates the sunset effect */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 20 }}>
          <Image
            src="/hero-foreground.png"
            alt=""
            fill quality={90}
            className="object-cover object-center"
          />
        </div>

        {/* Layer 4 — rest of hero content (no heading text here — just the spacer placeholder) */}
        <div
          ref={contentRef}
          className="absolute inset-0 flex h-full items-center justify-center px-8"
          style={{ zIndex: 30 }}
        >
          <div className="text-white text-center">

            <p
              className="text-sm tracking-[0.3em] uppercase leading-none mb-3 text-white/70 font-light"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              Hoštětínská
            </p>

            {/* Invisible spacer — same size as the h1, keeps layout spacing intact.
                The real heading lives in Layer 2 above, positioned over this via JS. */}
            <div
              ref={spacerRef}
              className="text-[6rem] sm:text-[8rem] mb-5 invisible select-none pointer-events-none"
              aria-hidden
              style={{ lineHeight: 1 }}
            >
              Maringotka
            </div>

            <div className="flex justify-center mb-5">
              <div className="w-16 h-px bg-white/40" />
            </div>

            <p
              className="text-xs tracking-[0.25em] uppercase text-white/60 mb-4"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              Hostětín · Bílé Karpaty
            </p>

            <p
              className="text-base sm:text-lg font-light leading-relaxed text-white/85 mb-8 max-w-2xl mx-auto"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              Maringotka na kopci uprostřed ovocného sadu s úžasným výhledem na krajinu.
              <br />
              Ticho přírody, ekologický pobyt a hvězdné nebe nad hlavou v srdci Bílých Karpat.
            </p>

            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {features.map((f) => (
                <span
                  key={f}
                  className="text-xs tracking-wide border border-white/30 text-white/70 px-3 py-1 rounded-full backdrop-blur-sm"
                  style={{ fontFamily: 'var(--font-dm-sans)' }}
                >
                  {f}
                </span>
              ))}
            </div>

            <a
              href="#rezervace"
              className="inline-block border border-white text-white text-sm tracking-[0.15em] uppercase px-10 py-3.5 rounded-full transition-all duration-300 hover:bg-white hover:text-slate-900"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              Rezervovat pobyt
            </a>
          </div>
        </div>

        {/* GPS */}
        <div className="absolute bottom-8 left-8 sm:left-14" style={{ zIndex: 40 }}>
          <p
            className="text-[0.65rem] tracking-[0.3em] uppercase text-white/35"
            style={{ fontFamily: 'var(--font-dm-sans)' }}
          >
            48°56′N · 17°48′E
          </p>
        </div>

      </div>
    </div>
  )
}
