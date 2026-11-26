"use client"

import * as React from "react"
import LanyardBadge from "@/components/ui/lanyard-badge"
import FallingLeaves from "@/components/ui/falling-leaves"
import Preloader from "@/components/ui/preloader"
import BotanicalPlants from "@/components/ui/botanical-plants"
import FilmReel from "@/components/ui/film-reel"

export default function Home() {
  const aboutSectionRef = React.useRef<HTMLElement | null>(null)
  const reelViewportRef = React.useRef<HTMLDivElement | null>(null)
  const [idPullRatio, setIdPullRatio] = React.useState(0)

  // Track window scroll and synchronize the Film Reel scroll position
  React.useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const winH = window.innerHeight

      // 1. Pull the ID card up into the ceiling and vanish as user scrolls out of Hero
      const pull = Math.min(1, Math.max(0, scrollY / (winH * 0.65)))
      setIdPullRatio(pull)

      // 2. Synchronize Film Reel scroll position with About section page progress
      if (!aboutSectionRef.current || !reelViewportRef.current) return
      const rect = aboutSectionRef.current.getBoundingClientRect()
      const maxPageScroll = aboutSectionRef.current.offsetHeight - winH
      if (maxPageScroll <= 0) return

      const scrollInside = -rect.top
      const progress = Math.min(1, Math.max(0, scrollInside / maxPageScroll))

      // Direct in-place scroll: maps progress 0..1 to exact scrollHeight range of the reel
      const maxReelScroll = reelViewportRef.current.scrollHeight - reelViewportRef.current.clientHeight
      if (maxReelScroll > 0) {
        reelViewportRef.current.scrollTop = progress * maxReelScroll
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const idCardTranslateY = -idPullRatio * 130 // %
  const idCardOpacity = Math.max(0, 1 - idPullRatio * 1.3)
  const idCardHidden = idPullRatio >= 0.98

  return (
    <main className="relative w-full bg-[#fa5e13] overflow-x-clip">
      {/* Preloader with beige background, orange progress digits, and flowing petals/leaves */}
      <Preloader />

      {/* Layer 3: Pinned Interactive Lanyard Badge (z-30) */}
      {/* Visible on Hero; smoothly pulls up into ceiling and vanishes as you scroll down */}
      <div
        className={`fixed inset-0 z-30 pointer-events-none transition-opacity duration-300 ${
          idCardHidden ? "hidden" : "block"
        }`}
        style={{
          transform: `translate3d(0, ${idCardTranslateY}%, 0)`,
          opacity: idCardOpacity,
          willChange: "transform, opacity",
        }}
      >
        <LanyardBadge
          plainStrap={true}
          strapColor="#fee299"
          cardWidth={260}
          height="100vh"
          flipButton={true}
          front={
            <div className="relative w-full h-full bg-black flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/id-card-front.png"
                alt="Tanisha Chatterjee — Graphic Designer & Creative Technologist"
                className="w-full h-full object-cover select-none pointer-events-none"
                draggable={false}
              />
            </div>
          }
          back={
            <div className="relative w-full h-full bg-black flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/id-card-back.png"
                alt="Tanisha Chatterjee — LinkedIn QR Code"
                className="w-full h-full object-cover select-none pointer-events-none"
                draggable={false}
              />
            </div>
          }
        />
      </div>

      {/* SECTION 1: HOMEPAGE / HERO (Orange Background #fa5e13) */}
      <section className="relative min-h-screen w-full bg-[#fa5e13] overflow-hidden flex flex-col justify-center">
        {/* Falling Leaves System (compact top-left branch & falling leaves contained inside Hero) */}
        <FallingLeaves />

        {/* Text Content Layer (z-10) */}
        <div className="relative z-10 w-full min-h-screen flex flex-col justify-center px-8 sm:px-14 lg:px-20 xl:px-28 pt-36 sm:pt-40 lg:pt-32 pb-16 pointer-events-auto select-none max-w-4xl">
          <h1
            className="font-black text-[#fee299] leading-[0.88] tracking-[-0.03em] uppercase text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] xl:text-[9rem] flex flex-col"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            {/* GRAPHIC with custom 'I' featuring oscillating mouse (Image 8) */}
            <span className="flex items-center">
              <span>GRAPH</span>
              {/* Custom Letter I: Wire + oscillating green mouse */}
              <span
                className="relative shrink-0 inline-flex items-center justify-center align-baseline bg-[#fee299] w-[0.24em] h-[0.74em] mx-[0.04em] select-none rounded-[1px] translate-y-[-0.01em]"
                aria-label="I"
              >
                <span className="absolute top-0 bottom-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-black/90 pointer-events-none" />
                <span className="absolute left-1/2 -translate-x-1/2 bottom-[22%] animate-mouse-oscillate pointer-events-none flex flex-col items-center">
                  <span className="relative w-[0.14em] h-[0.18em] rounded-[0.05em] bg-[#235740] shadow-sm flex flex-col items-center justify-start pt-[0.02em]">
                    <span className="absolute top-0 left-1/2 w-[0.8px] h-[0.07em] -translate-x-1/2 bg-black/40" />
                    <span className="relative z-10 w-[0.03em] h-[0.05em] rounded-full bg-white shadow-xs" />
                  </span>
                </span>
              </span>
              <span>C</span>
            </span>

            {/* DESIGNER: D - E - S - [I] - G - N - E - R */}
            {/* Custom 'I' with Bebas Neue SCROLL rotated sideways and rolling up with NO overlapping */}
            <span className="flex items-center">
              <span>DES</span>
              {/* Custom Letter I: Solid beige bar with generous clearance and crisp Bebas Neue SCROLL */}
              <span
                className="relative shrink-0 inline-flex items-center justify-center align-baseline bg-[#fee299] w-[0.3em] h-[0.74em] mx-[0.08em] select-none rounded-[1px] overflow-hidden translate-y-[-0.01em]"
                aria-label="I"
              >
                <span className="absolute inset-0 flex flex-col items-center justify-around animate-vertical-ticker h-[200%] pointer-events-none select-none">
                  {/* First Cycle */}
                  <span className="h-1/2 w-full flex items-center justify-center py-2">
                    <span
                      className="inline-block -rotate-90 whitespace-nowrap text-[#fa5e13] text-[0.22em] leading-none tracking-[0.16em] uppercase select-none font-normal"
                      style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', Impact, sans-serif" }}
                    >
                      SCROLL
                    </span>
                  </span>
                  {/* Second Cycle for seamless infinite loop */}
                  <span className="h-1/2 w-full flex items-center justify-center py-2">
                    <span
                      className="inline-block -rotate-90 whitespace-nowrap text-[#fa5e13] text-[0.22em] leading-none tracking-[0.16em] uppercase select-none font-normal"
                      style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', Impact, sans-serif" }}
                    >
                      SCROLL
                    </span>
                  </span>
                </span>
              </span>
              <span>GNER</span>
            </span>
          </h1>

          <p className="mt-8 text-[#fee299] text-base sm:text-lg lg:text-xl font-normal italic tracking-wide max-w-2xl">
            Designed to show up—on walls, on people, and on screen
          </p>

          <div className="mt-12 flex items-center gap-3 text-[#fee299]/80 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em]">
            <span className="inline-block animate-bounce">↓</span>
            <span>Scroll down for About</span>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT SECTION (Beige Background #fee299) — THIS IS THE STOP */}
      {/* Pinned sticky section where the film reel scrolls in place through all frames down to the button */}
      <section
        ref={aboutSectionRef}
        className="relative w-full h-[280vh] bg-[#fee299] text-[#141312] z-20"
      >
        {/* Sticky Viewport Container: Locks in view while scrolling through the About section */}
        <div className="sticky top-0 h-screen w-full flex flex-col lg:flex-row items-center justify-between px-8 sm:px-14 lg:px-16 xl:px-24 py-8 lg:py-12 gap-8 sm:gap-12 overflow-hidden">
          {/* Botanical Plants in the same 2D style at bottom left (low-profile + pink blossoms) */}
          <BotanicalPlants />

          {/* Left Column: Big ABOUT Title & Editorial Paragraphs — STAYS LOCKED IN PLACE */}
          <div className="relative z-10 w-full lg:w-[48%] xl:w-[46%] flex flex-col justify-center h-full pt-4 sm:pt-6 pb-12 sm:pb-16 select-none">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[2px] w-8 bg-[#fa5e13]" />
              <span className="font-['Bebas_Neue',sans-serif] text-[#fa5e13] text-lg sm:text-xl tracking-[0.25em] uppercase">
                Section · 02
              </span>
            </div>

            {/* Big ABOUT Title */}
            <h2
              className="text-7xl sm:text-8xl md:text-9xl font-black uppercase tracking-tight text-[#141312] leading-[0.88]"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              About
            </h2>

            {/* Editorial Paragraphs */}
            <div className="mt-8 sm:mt-10 flex flex-col gap-5 sm:gap-6 text-[#141312] max-w-xl">
              <p className="text-xl sm:text-2xl md:text-3xl font-medium leading-snug">
                Design is not merely visual communication — it is a tactile, spatial, and cognitive encounter.
              </p>

              <p className="text-sm sm:text-base md:text-lg text-[#141312]/80 leading-relaxed">
                Every identity, poster, and interactive surface is engineered to resonate across mediums: demanding attention on walls, carrying identity on people, and creating immersion on screen.
              </p>

              <p className="text-sm sm:text-base md:text-lg text-[#141312]/80 leading-relaxed">
                Exploring the tension between physical materiality and digital responsiveness, each project is treated as an artifact — crafted with rigor, intention, and an uncompromising typographic voice.
              </p>
            </div>
          </div>

          {/* Right Column: The ORANGE Film Reel Viewport */}
          {/* Scrolls IN PLACE both automatically as the page scrolls AND directly via mouse wheel/touch */}
          <div
            ref={reelViewportRef}
            className="relative z-20 w-full lg:w-[46%] xl:w-[44%] h-[78vh] sm:h-[82vh] max-h-[760px] overflow-y-auto overflow-x-hidden no-scrollbar rounded-2xl shadow-2xl flex flex-col items-center bg-[#fa5e13]"
          >
            <FilmReel />
          </div>
        </div>
      </section>
    </main>
  )
}
