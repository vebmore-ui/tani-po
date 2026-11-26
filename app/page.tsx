"use client"

import * as React from "react"
import LanyardBadge from "@/components/ui/lanyard-badge"
import FallingLeaves from "@/components/ui/falling-leaves"
import Preloader from "@/components/ui/preloader"
import BotanicalPlants from "@/components/ui/botanical-plants"
import FilmReel from "@/components/ui/film-reel"
import ClothingCollection from "@/components/ui/clothing-collection"
import Image from "next/image"

export default function Home() {
  const reelViewportRef = React.useRef<HTMLDivElement | null>(null)
  const collectionTransitionRef = React.useRef<HTMLDivElement | null>(null)
  const [idPullRatio, setIdPullRatio] = React.useState(0)
  const [reelVisible, setReelVisible] = React.useState(false)
  const [collectionProgress, setCollectionProgress] = React.useState(0)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updateReducedMotion = () => setReducedMotion(motionPreference.matches)
    updateReducedMotion()
    motionPreference.addEventListener("change", updateReducedMotion)

    let animationFrame = 0
    let stageAnchor = 0
    let stageTravel = 1

    const measureStage = () => {
      const stage = collectionTransitionRef.current
      if (!stage) return
      stageAnchor = stage.getBoundingClientRect().top + window.scrollY
      stageTravel = Math.max(1, stage.offsetHeight - window.innerHeight)
    }

    const handleScroll = () => {
      if (animationFrame) return
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0
        const scrollY = window.scrollY
        const stage = collectionTransitionRef.current
        if (!stage) return

        // Progress = 0 while on Hero and until About docks at top of viewport
        const totalProgress = Math.min(1, Math.max(0, (scrollY - stageAnchor) / stageTravel))

        // 1. Keep ID card hanging while scrolling from Hero until inside About; then pull UP cleanly
        const pull = Math.min(1, Math.max(0, (totalProgress - 0.02) / 0.14))
        setIdPullRatio((prev) => (Math.abs(prev - pull) > 0.002 ? pull : prev))

        // 2. As ID card clears upward, bring Film Reel up from bottom and roll frames 01..07
        const reelEnter = Math.min(1, Math.max(0, (totalProgress - 0.14) / 0.14))
        const reelRoll = Math.min(1, Math.max(0, (totalProgress - 0.28) / 0.38))
        setReelVisible(reelEnter > 0.01)

        const reelViewport = reelViewportRef.current
        if (reelViewport) {
          const reelTrack = reelViewport.firstElementChild as HTMLElement | null
          const finale = reelViewport.querySelector<HTMLElement>("[data-film-finale]")
          if (reelTrack && finale) {
            const viewH = reelViewport.clientHeight || window.innerHeight
            const entryOffsetPx = (1 - reelEnter) * (viewH + 60)
            const finaleCenterShift = finale.offsetTop + finale.offsetHeight / 2 - viewH / 2
            const maxTrackShift = Math.max(0, reelTrack.scrollHeight - viewH)
            const finaleShift = Math.min(maxTrackShift, Math.max(0, finaleCenterShift))
            const rollOffsetPx = -reelRoll * finaleShift
            reelTrack.style.transform = `translate3d(0, ${entryOffsetPx + rollOffsetPx}px, 0)`
            reelViewport.style.opacity = reelEnter <= 0.01 ? "0" : "1"
            reelViewport.dataset.scrollProgress = reelRoll.toString()
          }
        }

        // 3. Immediately after reel finishes (0.66 -> 1), slide About LEFT & Clothing IN FROM RIGHT
        const nextCollectionProgress = Math.min(
          1,
          Math.max(0, (totalProgress - 0.66) / 0.34)
        )
        stage.style.setProperty("--collection-progress", nextCollectionProgress.toFixed(4))
        stage.dataset.transitionProgress = nextCollectionProgress.toFixed(4)
        setCollectionProgress((current) =>
          Math.abs(current - nextCollectionProgress) > 0.002 ? nextCollectionProgress : current
        )
      })
    }

    const resizeObserver = new ResizeObserver(() => {
      measureStage()
      handleScroll()
    })
    if (collectionTransitionRef.current) resizeObserver.observe(collectionTransitionRef.current)

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", measureStage)
    window.addEventListener("resize", handleScroll)
    measureStage()
    handleScroll()

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", measureStage)
      window.removeEventListener("resize", handleScroll)
      motionPreference.removeEventListener("change", updateReducedMotion)
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  const idCardTranslateY = -idPullRatio * 135
  const idCardOpacity = Math.max(0, 1 - idPullRatio * 1.25)
  const idCardHidden = idPullRatio >= 0.98

  return (
    <main className="relative w-full overflow-x-clip bg-[#fa5e13]">
      <Preloader />

      {/* Pinned Interactive Lanyard Badge — stays visible across Hero and arrival into About, then pulls up */}
      <div
        className={`pointer-events-none fixed inset-0 z-30 ${idCardHidden ? "hidden" : "block"}`}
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
            <div className="relative flex h-full w-full items-center justify-center bg-black">
              <Image
                src="/id-card-front.png"
                alt="Tanisha Chatterjee — Graphic Designer & Creative Technologist"
                fill
                sizes="260px"
                loading="eager"
                className="pointer-events-none select-none object-cover"
                draggable={false}
              />
              <span className="sr-only">Linked badge image</span>
            </div>
          }
          back={
            <div className="relative flex h-full w-full items-center justify-center bg-black">
              <Image
                src="/id-card-back.png"
                alt="Tanisha Chatterjee — LinkedIn QR Code"
                fill
                sizes="260px"
                className="pointer-events-none select-none object-cover"
                draggable={false}
              />
              <span className="sr-only">QR code image</span>
            </div>
          }
        />
      </div>

      {/* SECTION 01: HERO */}
      <section className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#fa5e13]">
        <FallingLeaves />
        <div className="pointer-events-auto relative z-10 flex min-h-screen w-full max-w-4xl select-none flex-col justify-center px-8 pb-16 pt-36 sm:px-14 sm:pt-40 lg:px-20 lg:pt-32 xl:px-28">
          <h1
            className="flex flex-col text-6xl font-black uppercase leading-[0.88] tracking-[-0.03em] text-[#fee299] sm:text-7xl md:text-8xl lg:text-[7.5rem] xl:text-[9rem]"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            {/* GRAPH[I]C — thickness w-[0.24em] */}
            <span className="flex items-center">
              <span>GRAPH</span>
              <span
                className="relative mx-[0.04em] inline-flex h-[0.74em] w-[0.24em] shrink-0 translate-y-[-0.01em] select-none items-center justify-center rounded-[1px] bg-[#fee299]"
                aria-label="I"
              >
                <span className="pointer-events-none absolute bottom-0 left-1/2 top-0 w-[1.5px] -translate-x-1/2 bg-black/90" />
                <span className="pointer-events-none absolute bottom-[22%] left-1/2 flex -translate-x-1/2 animate-mouse-oscillate flex-col items-center">
                  <span className="relative flex h-[0.18em] w-[0.14em] flex-col items-center justify-start rounded-[0.05em] bg-[#235740] pt-[0.02em] shadow-sm">
                    <span className="absolute left-1/2 top-0 h-[0.07em] w-[0.8px] -translate-x-1/2 bg-black/40" />
                    <span className="relative z-10 h-[0.05em] w-[0.03em] rounded-full bg-white shadow-xs" />
                  </span>
                </span>
              </span>
              <span>C</span>
            </span>

            {/* DES[I]GNER — identical thickness w-[0.24em], Bebas Neue SCROLL SCROLL ticker */}
            <span className="flex items-center">
              <span>DES</span>
              <span
                className="relative mx-[0.04em] inline-flex h-[0.74em] w-[0.24em] shrink-0 translate-y-[-0.01em] select-none items-center justify-center overflow-hidden rounded-[1px] bg-[#fee299]"
                aria-label="I"
              >
                <span className="pointer-events-none absolute left-0 right-0 top-0 flex animate-vertical-ticker select-none flex-col items-center">
                  <span className="flex flex-col items-center gap-[0.22em] pb-[0.22em]">
                    <span
                      className="inline-block rotate-180 whitespace-nowrap text-[0.2em] font-normal uppercase leading-none tracking-[0.12em] text-[#fa5e13]"
                      style={{
                        fontFamily: "'Bebas Neue', 'Bebas Neue Fallback', sans-serif",
                        writingMode: "vertical-rl",
                      }}
                    >
                      SCROLL
                    </span>
                    <span
                      className="inline-block rotate-180 whitespace-nowrap text-[0.2em] font-normal uppercase leading-none tracking-[0.12em] text-[#fa5e13]"
                      style={{
                        fontFamily: "'Bebas Neue', 'Bebas Neue Fallback', sans-serif",
                        writingMode: "vertical-rl",
                      }}
                    >
                      SCROLL
                    </span>
                  </span>
                  <span className="flex flex-col items-center gap-[0.22em] pb-[0.22em]">
                    <span
                      className="inline-block rotate-180 whitespace-nowrap text-[0.2em] font-normal uppercase leading-none tracking-[0.12em] text-[#fa5e13]"
                      style={{
                        fontFamily: "'Bebas Neue', 'Bebas Neue Fallback', sans-serif",
                        writingMode: "vertical-rl",
                      }}
                    >
                      SCROLL
                    </span>
                    <span
                      className="inline-block rotate-180 whitespace-nowrap text-[0.2em] font-normal uppercase leading-none tracking-[0.12em] text-[#fa5e13]"
                      style={{
                        fontFamily: "'Bebas Neue', 'Bebas Neue Fallback', sans-serif",
                        writingMode: "vertical-rl",
                      }}
                    >
                      SCROLL
                    </span>
                  </span>
                </span>
              </span>
              <span>GNER</span>
            </span>
          </h1>
          <p className="mt-8 max-w-2xl text-base font-normal italic tracking-wide text-[#fee299] sm:text-lg lg:text-xl">
            Designed to show up—on walls, on people, and on screen
          </p>
        </div>
      </section>

      {/* SECTION 02 (ABOUT) & SECTION 03 (THE COLLECTION) UNIFIED STICKY STAGE */}
      <div
        ref={collectionTransitionRef}
        data-testid="collection-transition"
        data-transition-progress="0"
        className="relative z-20 h-[360vh] w-full bg-[#fee299]"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* About Section sliding LEFT on --collection-progress */}
          <section
            aria-label="About"
            className="collection-transition absolute inset-0 z-10 flex h-full w-full flex-col items-center justify-between gap-8 overflow-hidden border-r border-[#141312]/10 bg-[#fee299] px-8 py-8 text-[#141312] shadow-[16px_0_40px_rgba(20,19,18,0.08)] sm:gap-12 sm:px-14 lg:flex-row lg:px-16 lg:py-12 xl:px-24"
            style={{ "--collection-progress": collectionProgress } as React.CSSProperties}
          >
            <BotanicalPlants />

            {/* Left Column: Orange ABOUT title + single italic editorial serif paragraph */}
            <div className="relative z-10 flex h-full w-full select-none flex-col justify-center pb-16 pt-4 sm:pb-20 sm:pt-6 lg:w-[48%] xl:w-[46%]">
              <h2
                className="text-7xl font-black uppercase leading-[0.88] tracking-tight text-[#fa5e13] sm:text-8xl md:text-9xl"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                About
              </h2>
              <p
                className="mt-7 max-w-lg text-lg font-normal italic leading-relaxed text-[#141312]/90 sm:mt-9 sm:text-xl md:text-[1.45rem]"
                style={{ fontFamily: "var(--font-serif-editorial), Georgia, serif" }}
              >
                Design is not merely visual communication — it is a tactile, spatial, and cognitive encounter, crafted to resonate across walls, apparel, and screen with an uncompromising typographic voice.
              </p>
            </div>

            {/* Right Column: Film Reel viewport (overflow-hidden so wheel events ALWAYS scroll main page!) */}
            <div
              ref={reelViewportRef}
              className="relative z-20 flex h-[78vh] max-h-[760px] w-full flex-col items-center overflow-hidden rounded-2xl sm:h-[82vh] lg:w-[46%] xl:w-[44%]"
              style={{
                opacity: reelVisible ? 1 : 0,
                pointerEvents: reelVisible ? "auto" : "none",
              }}
            >
              <FilmReel />
            </div>
          </section>

          {/* The Clothing Collection entering from RIGHT locked to --collection-progress */}
          <div
            className="collection-rack absolute inset-0 z-20 overflow-y-auto no-scrollbar"
            style={
              {
                "--collection-progress": collectionProgress,
                opacity: collectionProgress > 0.005 ? Math.min(1, 0.35 + collectionProgress * 1.35) : 0,
                pointerEvents: collectionProgress > 0.35 ? "auto" : "none",
              } as React.CSSProperties
            }
          >
            <ClothingCollection progress={collectionProgress} reducedMotion={reducedMotion} />
          </div>
        </div>
      </div>
    </main>
  )
}
