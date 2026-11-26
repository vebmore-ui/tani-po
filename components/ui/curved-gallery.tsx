"use client"

import * as React from "react"
import Link from "next/link"
import { GALLERY_EXHIBITS, type Artwork } from "@/lib/gallery-data"

// Deterministic 2-decimal rounding (normalizing -0 -> 0) prevents SSR/CSSOM hydration float mismatches
const r2 = (n: number) => {
  const rounded = Math.round(n * 100) / 100
  return Object.is(rounded, -0) ? 0 : rounded
}

export default function CurvedGallery() {
  const scrollTrackRef = React.useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = React.useState(0.02)
  const targetProgressRef = React.useRef(0.02)
  const [activeArtwork, setActiveArtwork] = React.useState<Artwork | null>(null)

  // Substantially longer 180-degree C-shaped architectural corridor
  const radius = 1280
  const corridorWidth = 380
  const wallHeight = 320
  const startAngle = -Math.PI / 2 // -90deg
  const totalSweep = Math.PI // Full 180deg C-curve
  const segmentCount = 144
  const segmentAngle = totalSweep / segmentCount
  const halfWidth = corridorWidth / 2
  const innerRadius = radius - halfWidth
  const outerRadius = radius + halfWidth
  const perspectivePx = 760
  const cameraZOffset = 620 // Places visitor physically inside the corridor (140px ahead of eye)
  const floorSegmentLength = r2(2 * outerRadius * Math.sin(segmentAngle / 2) + 2)

  // Parametric centerline:
  // x = R sin(a), z = R cos(a) - R -> Tangent T = (cos a, 0, -sin a), Outward radial normal N = (sin a, 0, cos a)
  const getCurvePoint = React.useCallback(
    (t: number, clamp = true) => {
      const effectiveT = clamp ? Math.max(0, Math.min(1, t)) : t
      const angle = startAngle + effectiveT * totalSweep
      const angleDeg = (angle * 180) / Math.PI
      return {
        x: r2(radius * Math.sin(angle)),
        z: r2(radius * Math.cos(angle) - radius),
        angle,
        angleDeg: r2(angleDeg),
        normalX: Math.sin(angle),
        normalZ: Math.cos(angle),
        // CSS rotateY angle aligning local +X to forward curve tangent T and +Z to outward normal N
        worldRotateY: r2(90 - angleDeg),
      }
    },
    [radius, startAngle, totalSweep]
  )

  const getWallPoint = React.useCallback(
    (t: number, wall: Artwork["wall"], inset = 0) => {
      const point = getCurvePoint(t)
      const radialOffset = wall === "left" ? -halfWidth + inset : halfWidth - inset
      return {
        x: r2(point.x + point.normalX * radialOffset),
        z: r2(point.z + point.normalZ * radialOffset),
        // Left (inner) wall front (+Z) faces +N -> rotateY(angleDeg)
        // Right (outer) wall front (+Z) faces -N -> rotateY(angleDeg + 180)
        rotateYDeg: r2(wall === "left" ? point.angleDeg : point.angleDeg + 180),
      }
    },
    [getCurvePoint, halfWidth]
  )

  // Sync page vertical scroll position with curved corridor walk progress (0.02 -> 0.91)
  React.useEffect(() => {
    const syncFromScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      if (maxScroll <= 0) return
      const raw = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      targetProgressRef.current = 0.02 + raw * 0.89
      window.dispatchEvent(new Event("gallery-camera-wake"))
    }

    window.addEventListener("scroll", syncFromScroll, { passive: true })
    syncFromScroll()
    return () => window.removeEventListener("scroll", syncFromScroll)
  }, [])

  // Smoothly ease camera along C-path towards scroll target
  React.useEffect(() => {
    let rafId = 0
    let current = targetProgressRef.current
    const tick = () => {
      const diff = targetProgressRef.current - current
      if (Math.abs(diff) < 0.0003) {
        current = targetProgressRef.current
        setProgress(current)
        rafId = 0
        return
      }
      current += diff * 0.14
      setProgress(current)
      rafId = requestAnimationFrame(tick)
    }
    const wake = () => {
      if (!rafId) rafId = requestAnimationFrame(tick)
    }
    window.addEventListener("gallery-camera-wake", wake)
    return () => {
      window.removeEventListener("gallery-camera-wake", wake)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  // Helper to scroll page smoothly to a gallery path position (0.02..0.91)
  const scrollToGalleryPosition = React.useCallback((targetT: number) => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
    if (maxScroll <= 0) return
    const clampedRaw = Math.min(1, Math.max(0, (targetT - 0.02) / 0.89))
    window.scrollTo({ top: clampedRaw * maxScroll, behavior: "smooth" })
  }, [])

  // Keyboard navigation (Arrow keys step scroll, Escape closes active poster popup)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeArtwork) {
        if (e.key === "Escape") setActiveArtwork(null)
        return
      }
      const step = (document.documentElement.scrollHeight - window.innerHeight) * 0.07
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault()
        window.scrollBy({ top: step, behavior: "smooth" })
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault()
        window.scrollBy({ top: -step, behavior: "smooth" })
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeArtwork])

  // Camera coordinates at human eye level inside the 320px-tall hallway
  const cam = getCurvePoint(progress)
  const camY = -155

  // Precompute all 144 C-curve wall/floor/ceiling segments
  const segments = React.useMemo(() => {
    const leftSegLen = r2(2 * innerRadius * Math.sin(segmentAngle / 2) + 2)
    const rightSegLen = r2(2 * outerRadius * Math.sin(segmentAngle / 2) + 2)
    return Array.from({ length: segmentCount }).map((_, i) => {
      const s = (i + 0.5) / segmentCount
      const point = getCurvePoint(s)
      const leftX = r2(innerRadius * point.normalX)
      const leftZ = r2(innerRadius * point.normalZ - radius)
      const rightX = r2(outerRadius * point.normalX)
      const rightZ = r2(outerRadius * point.normalZ - radius)

      return {
        index: i,
        s,
        angleDeg: point.angleDeg,
        left: {
          x: leftX,
          z: leftZ,
          length: leftSegLen,
        },
        right: {
          x: rightX,
          z: rightZ,
          length: rightSegLen,
        },
        center: { x: point.x, z: point.z },
      }
    })
  }, [innerRadius, outerRadius, radius, segmentCount, segmentAngle, getCurvePoint])

  // Verify camera remains strictly centered inside hallway bounds across entire curve
  const cameraClearances = React.useMemo(
    () =>
      Array.from({ length: 101 }, (_, index) => {
        const t = index / 100
        const point = getCurvePoint(t)
        const left = getWallPoint(t, "left")
        const right = getWallPoint(t, "right")
        return {
          left: Math.hypot(point.x - left.x, point.z - left.z),
          right: Math.hypot(point.x - right.x, point.z - right.z),
        }
      }),
    [getCurvePoint, getWallPoint]
  )

  // Entrance end-wall placed behind camera eye (-0.05) and only rendered if in front of frustum;
  // finish end-wall cleanly closes the far end of the corridor at t = 1
  const startCapT = -0.05
  const startCap = getCurvePoint(startCapT, false)
  const endCap = getCurvePoint(1)

  // Only keep segments beside & ahead of the eye frustum to avoid behind-lens CSS 3D quad inversion
  const minVisibleS = progress - 0.032

  return (
    <div
      ref={scrollTrackRef}
      className="relative w-full h-[760vh] bg-[#6b7280]"
    >
      {/* Fixed/Sticky Full-Viewport Hallway Experience */}
      <div className="sticky top-0 w-full h-screen bg-[#6b7280] text-[#1c1d20] overflow-hidden select-none flex flex-col justify-between">
        {/* Top Header */}
        <header className="relative z-30 flex items-center justify-between px-6 sm:px-10 py-4 bg-white/85 backdrop-blur-md border-b border-black/10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#1c1d20] hover:text-[#fa5e13] transition-colors"
          >
            <span>←</span>
            <span>Exit to Homepage</span>
          </Link>

          <div className="flex flex-col items-center">
            <span
              className="text-lg sm:text-xl tracking-[0.2em] text-[#1c1d20] uppercase"
              style={{ fontFamily: "'Bebas Neue', 'Bebas Neue Fallback', sans-serif" }}
            >
              Curved Wing · C-Corridor Exhibition
            </span>
            <span className="text-[10px] sm:text-xs font-mono text-black/55 uppercase tracking-widest">
              180° Architectural Walk
            </span>
          </div>

          <div className="text-right">
            <span className="font-mono text-xs font-semibold text-[#fa5e13]">
              {Math.round(progress * 100)}%
            </span>
            <span className="text-[10px] sm:text-xs text-black/50 ml-1">JOURNEY</span>
          </div>
        </header>

        {/* 3D PERSPECTIVE VIEWPORT */}
        <div
          aria-label="Curved C-shaped gallery corridor. Scroll down to walk forward, scroll up to walk back."
          data-testid="gallery-viewport"
          data-journey-progress={progress.toFixed(3)}
          data-camera-heading={cam.worldRotateY.toFixed(2)}
          data-camera-left-clearance={cameraClearances[Math.round(progress * 100)].left.toFixed(2)}
          data-camera-right-clearance={cameraClearances[Math.round(progress * 100)].right.toFixed(2)}
          className="relative flex-1 w-full h-full overflow-hidden flex items-center justify-center bg-[#525866]"
          style={{ perspective: `${perspectivePx}px` }}
        >
          {/* WORLD CONTAINER */}
          <div
            className="relative w-0 h-0"
            data-camera-heading={cam.worldRotateY.toFixed(2)}
            style={{
              transformStyle: "preserve-3d",
              transform: `translateZ(${cameraZOffset}px) rotateY(${r2(cam.worldRotateY)}deg) translate3d(${r2(-cam.x)}px, ${r2(-camY)}px, ${r2(-cam.z)}px)`,
            }}
          >
            {/* RED WALKING PATH / FLOOR (Debug & spatial contrast guide per spec) */}
            {segments.map((seg) => {
              if (seg.s < minVisibleS) return null
              return (
                <div
                  key={`floor-${seg.index}`}
                  aria-hidden="true"
                  data-corridor-floor="true"
                  className="absolute"
                  style={{
                    left: `${r2(-floorSegmentLength / 2)}px`,
                    top: `${-corridorWidth / 2}px`,
                    width: `${floorSegmentLength}px`,
                    height: `${corridorWidth}px`,
                    backgroundColor: seg.index % 2 === 0 ? "#dc2626" : "#b91c1c",
                    borderLeft: "1px solid rgba(127, 29, 29, 0.45)",
                    transformOrigin: "50% 50%",
                    transform: `translate3d(${seg.center.x}px, 0px, ${seg.center.z}px) rotateY(${seg.angleDeg}deg) rotateX(90deg)`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  {/* Darker red edge borders + center runner guide line along the red path */}
                  <div className="absolute inset-x-0 top-0 h-4 bg-[#7f1d1d]/70" />
                  <div className="absolute inset-x-0 bottom-0 h-4 bg-[#7f1d1d]/70" />
                  <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#fca5a5]/45" />
                </div>
              )
            })}

            {/* ENCLOSED CEILING */}
            {segments.map((seg) => {
              if (seg.s < minVisibleS) return null
              return (
                <div
                  key={`ceiling-${seg.index}`}
                  aria-hidden="true"
                  className="absolute bg-[#d1d5db] border-l border-black/10"
                  style={{
                    left: `${r2(-floorSegmentLength / 2)}px`,
                    top: `${-corridorWidth / 2}px`,
                    width: `${floorSegmentLength}px`,
                    height: `${corridorWidth}px`,
                    transformOrigin: "50% 50%",
                    transform: `translate3d(${seg.center.x}px, -${wallHeight}px, ${seg.center.z}px) rotateY(${seg.angleDeg}deg) rotateX(-90deg)`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <div className="absolute inset-x-0 top-1/2 h-[6px] -translate-y-1/2 bg-[#f3f4f6]" />
                </div>
              )
            })}

            {/* LEFT GREY CONTINUOUS WALL (Inner C-Curve) */}
            {segments.map((seg) => {
              if (seg.s < minVisibleS) return null
              return (
                <div
                  key={`left-wall-${seg.index}`}
                  aria-hidden="true"
                  data-corridor-wall="left"
                  className="absolute"
                  style={{
                    left: `${r2(-seg.left.length / 2)}px`,
                    top: `${-wallHeight / 2}px`,
                    width: `${seg.left.length}px`,
                    height: `${wallHeight}px`,
                    backgroundColor: seg.index % 2 === 0 ? "#9ca3af" : "#939aa6",
                    borderRight: "1px solid rgba(55, 65, 81, 0.25)",
                    transformOrigin: "50% 50%",
                    transform: `translate3d(${seg.left.x}px, -${wallHeight / 2}px, ${seg.left.z}px) rotateY(${seg.angleDeg}deg)`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  {/* Baseboard molding where grey wall meets red path */}
                  <div className="absolute inset-x-0 bottom-0 h-3 bg-[#4b5563]" />
                </div>
              )
            })}

            {/* RIGHT GREY CONTINUOUS WALL (Outer C-Curve) */}
            {segments.map((seg) => {
              if (seg.s < minVisibleS) return null
              return (
                <div
                  key={`right-wall-${seg.index}`}
                  aria-hidden="true"
                  data-corridor-wall="right"
                  className="absolute"
                  style={{
                    left: `${r2(-seg.right.length / 2)}px`,
                    top: `${-wallHeight / 2}px`,
                    width: `${seg.right.length}px`,
                    height: `${wallHeight}px`,
                    backgroundColor: seg.index % 2 === 0 ? "#88909c" : "#808894",
                    borderRight: "1px solid rgba(55, 65, 81, 0.25)",
                    transformOrigin: "50% 50%",
                    transform: `translate3d(${seg.right.x}px, -${wallHeight / 2}px, ${seg.right.z}px) rotateY(${r2(seg.angleDeg + 180)}deg)`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <div className="absolute inset-x-0 bottom-0 h-3 bg-[#374151]" />
                </div>
              )
            })}

            {/* START & END ARCHITECTURAL ENCLOSURE WALLS */}
            {startCapT >= minVisibleS && (
              <div
                aria-hidden="true"
                className="absolute bg-[#6b7280]"
                style={{
                  left: `${-corridorWidth / 2}px`,
                  top: `${-wallHeight / 2}px`,
                  width: `${corridorWidth}px`,
                  height: `${wallHeight}px`,
                  transformOrigin: "50% 50%",
                  transform: `translate3d(${startCap.x}px, -${wallHeight / 2}px, ${startCap.z}px) rotateY(${r2(startCap.angleDeg + 90)}deg)`,
                  backfaceVisibility: "hidden",
                }}
              />
            )}
            <div
              aria-hidden="true"
              className="absolute bg-[#6b7280] border-b-[12px] border-[#374151] flex items-center justify-center"
              style={{
                left: `${-corridorWidth / 2}px`,
                top: `${-wallHeight / 2}px`,
                width: `${corridorWidth}px`,
                height: `${wallHeight}px`,
                transformOrigin: "50% 50%",
                transform: `translate3d(${endCap.x}px, -${wallHeight / 2}px, ${endCap.z}px) rotateY(${r2(endCap.angleDeg - 90)}deg)`,
                backfaceVisibility: "hidden",
              }}
            >
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-white/85">
                End of Exhibition
              </span>
            </div>

            {/* EXHIBITION POSTERS ATTACHED TO CURVED WALLS FACING INWARD */}
            {GALLERY_EXHIBITS.map((artwork) => {
              if (artwork.position < minVisibleS) return null
              const mount = getWallPoint(artwork.position, artwork.wall, 10)
              const isLandscape = artwork.aspectRatio === "landscape"
              const isSquare = artwork.aspectRatio === "square"
              const frameW = isLandscape ? 148 : isSquare ? 112 : 102
              const frameH = isLandscape ? 104 : isSquare ? 112 : 144

              return (
                <button
                  key={artwork.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveArtwork(artwork)
                  }}
                  aria-label={`Inspect exhibit: ${artwork.title}`}
                  className="group absolute cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#fa5e13]"
                  style={{
                    left: `${-frameW / 2}px`,
                    top: `${-frameH / 2}px`,
                    width: `${frameW}px`,
                    height: `${frameH}px`,
                    transformOrigin: "50% 50%",
                    transform: `translate3d(${mount.x}px, -162px, ${mount.z}px) rotateY(${mount.rotateYDeg}deg)`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <div className="pointer-events-none relative flex h-full w-full flex-col items-center justify-between rounded-[1px] border-2 border-[#1f2937] bg-white p-2 shadow-[0_14px_26px_rgba(0,0,0,0.32)] transition-[border-color,box-shadow] duration-150 group-hover:border-[#fa5e13] group-hover:shadow-[0_0_0_2px_rgba(250,94,19,0.4),0_14px_26px_rgba(0,0,0,0.38)] sm:p-2.5">
                    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden border border-black/15 bg-[#f9fafb] p-2 text-center">
                      {artwork.imagePath ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={artwork.imagePath}
                          alt={artwork.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full select-none flex-col items-center justify-between border border-dashed border-black/20 bg-[#f3f4f6] px-1.5 py-2">
                          <span className="font-mono text-[6px] uppercase tracking-widest text-black/45">
                            {artwork.category}
                          </span>
                          <div className="my-auto flex flex-col items-center">
                            <span
                              className="text-xs uppercase leading-tight tracking-wide text-[#1c1d20]"
                              style={{ fontFamily: "'Bebas Neue', 'Bebas Neue Fallback', sans-serif" }}
                            >
                              {artwork.title}
                            </span>
                            <span className="mt-1 font-mono text-[5.5px] uppercase tracking-widest text-[#fa5e13]">
                              Artwork Slot
                            </span>
                          </div>
                          <span className="font-mono text-[5.5px] text-black/35">
                            {artwork.dimensions}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[1px] border border-black/15 bg-white px-2 py-0.5 shadow-xs transition-colors duration-150 group-hover:border-[#fa5e13]">
                      <span className="font-mono text-[6.5px] uppercase tracking-wider text-[#1c1d20] transition-colors duration-150 group-hover:text-[#fa5e13]">
                        {artwork.title}
                      </span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* FOOTER NAVIGATION & C-CURVE PROGRESS */}
        <footer className="relative z-30 flex items-center justify-between px-6 sm:px-10 py-3.5 bg-white/85 backdrop-blur-md border-t border-black/10">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToGalleryPosition(Math.max(0.02, progress - 0.12))}
              className="rounded-full border border-black/15 bg-white px-3.5 py-1 text-xs font-semibold hover:bg-black/5 active:scale-95 transition-all"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => scrollToGalleryPosition(Math.min(0.91, progress + 0.12))}
              className="rounded-full border border-black/15 bg-white px-3.5 py-1 text-xs font-semibold hover:bg-black/5 active:scale-95 transition-all"
            >
              Forward →
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <span className="text-xs font-mono text-black/65 uppercase tracking-wider">
              Scroll page to walk through C-shaped hallway
            </span>
            <div className="relative w-40 h-2 bg-black/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#fa5e13] rounded-full transition-all duration-100 ease-out"
                style={{ width: `${r2(progress * 100)}%` }}
              />
            </div>
          </div>

          <div className="text-xs font-mono text-black/65">
            <span>{GALLERY_EXHIBITS.length} Artwork Slots</span>
          </div>
        </footer>

        {/* LARGE ARTWORK POPUP LIGHTBOX */}
        {activeArtwork && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeArtwork.title} presentation`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setActiveArtwork(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-black/15 bg-white shadow-2xl md:flex-row max-h-[92vh]"
            >
              <button
                type="button"
                onClick={() => setActiveArtwork(null)}
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-sm font-bold text-[#1c1d20] shadow-sm transition-colors hover:bg-[#fee299]"
                aria-label="Close presentation"
              >
                ✕
              </button>

              {/* Large Museum Frame Stage */}
              <div className="flex flex-1 items-center justify-center border-b border-black/10 bg-[#eceef2] p-6 sm:p-12 md:border-b-0 md:border-r min-h-[45vh]">
                <div
                  className={`relative flex items-center justify-center border-4 border-[#1f2937] bg-white p-4 sm:p-5 shadow-2xl ${
                    activeArtwork.aspectRatio === "landscape"
                      ? "w-full max-w-xl aspect-[4/3]"
                      : activeArtwork.aspectRatio === "square"
                      ? "w-72 h-72 sm:w-96 sm:h-96"
                      : "w-64 h-96 sm:w-80 sm:h-[460px]"
                  }`}
                >
                  <div className="flex h-full w-full flex-col items-center justify-between overflow-hidden border border-black/10 bg-[#fbfbfb] p-5 text-center">
                    {activeArtwork.imagePath ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={activeArtwork.imagePath}
                        alt={activeArtwork.title}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-between border border-dashed border-black/20 bg-[#f4f5f8] p-6">
                        <span className="font-mono text-xs uppercase tracking-widest text-[#fa5e13]">
                          {activeArtwork.category}
                        </span>
                        <div className="my-auto flex flex-col items-center">
                          <div
                            className="text-2xl font-black uppercase leading-tight text-[#1c1d20] sm:text-4xl"
                            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                          >
                            {activeArtwork.title}
                          </div>
                          <span className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-black/45">
                            Empty Design Slot · {activeArtwork.year}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-black/45">
                          {activeArtwork.dimensions} · {activeArtwork.medium}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Exhibition Details */}
              <div className="flex w-full flex-col justify-between bg-white p-6 sm:p-9 md:w-88">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fa5e13]">
                    {activeArtwork.category}
                  </span>

                  <h3
                    className="mt-2 text-2xl font-black uppercase leading-tight text-[#1c1d20] sm:text-3xl"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    {activeArtwork.title}
                  </h3>

                  <div className="mt-4 flex flex-col gap-2 border-t border-black/10 pt-4 font-mono text-xs text-black/70">
                    <div>
                      <span className="text-black/40">YEAR:</span> {activeArtwork.year}
                    </div>
                    <div>
                      <span className="text-black/40">DIMENSIONS:</span> {activeArtwork.dimensions}
                    </div>
                    <div>
                      <span className="text-black/40">MEDIUM:</span> {activeArtwork.medium}
                    </div>
                    <div>
                      <span className="text-black/40">WALL:</span> {activeArtwork.wall.toUpperCase()} CURVE WALL
                    </div>
                  </div>

                  <p className="mt-6 text-xs leading-relaxed text-black/80 sm:text-sm">
                    {activeArtwork.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-4">
                  <span className="font-mono text-[10px] text-black/45">
                    PRESS ESC TO CLOSE
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveArtwork(null)}
                    className="rounded-full bg-[#1c1d20] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#fa5e13]"
                  >
                    Close Exhibit
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
