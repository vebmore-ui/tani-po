"use client"

import * as React from "react"
import Link from "next/link"
import { GALLERY_EXHIBITS, type Artwork } from "@/lib/gallery-data"

export default function CurvedGallery() {
  const [progress, setProgress] = React.useState(0.08)
  const targetProgressRef = React.useRef(0.08)
  const [activeArtwork, setActiveArtwork] = React.useState<Artwork | null>(null)
  const isInteractingRef = React.useRef(false)

  // C-curve geometry parameters
  const R = 1100 // Radius of curvature in px
  const corridorWidth = 340 // Hallway width in px
  const wallHeight = 290 // Height of walls in px
  const startAngle = -68 * (Math.PI / 180) // -68 deg in radians
  const totalSweep = 136 * (Math.PI / 180) // 136 deg in radians (prominent C-shape)

  // Calculate position along curve
  const getCurvePoint = (t: number) => {
    const angle = startAngle + t * totalSweep
    const x = R * Math.sin(angle)
    const z = R * Math.cos(angle) - R
    // Tangent angle in degrees
    const headingDeg = (angle * 180) / Math.PI
    return { x, z, angle, headingDeg }
  }

  // Smooth lerp loop for walking movement
  React.useEffect(() => {
    let rafId: number
    const tick = () => {
      // Lerp camera progress towards target
      setProgress((prev) => {
        const diff = targetProgressRef.current - prev
        if (Math.abs(diff) < 0.0001) return targetProgressRef.current
        return prev + diff * 0.09
      })
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  // Wheel scroll navigation
  const handleWheel = (e: React.WheelEvent) => {
    if (activeArtwork) return
    const delta = e.deltaY * 0.00045
    targetProgressRef.current = Math.max(0.02, Math.min(0.98, targetProgressRef.current + delta))
  }

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeArtwork) {
        if (e.key === "Escape") setActiveArtwork(null)
        return
      }
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault()
        targetProgressRef.current = Math.min(0.98, targetProgressRef.current + 0.06)
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault()
        targetProgressRef.current = Math.max(0.02, targetProgressRef.current - 0.06)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeArtwork])

  // Touch drag navigation
  const touchStartYRef = React.useRef(0)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0].clientY
  }
  const handleTouchMove = (e: React.TouchEvent) => {
    if (activeArtwork) return
    const currentY = e.touches[0].clientY
    const deltaY = (touchStartYRef.current - currentY) * 0.00075
    targetProgressRef.current = Math.max(0.02, Math.min(0.98, targetProgressRef.current + deltaY))
    touchStartYRef.current = currentY
  }

  // Current camera transforms
  const cam = getCurvePoint(progress)
  const camY = 0 // eye level in hallway

  // Generate wall segments along the C-curve
  const segmentCount = 18
  const segments = React.useMemo(() => {
    return Array.from({ length: segmentCount }).map((_, i) => {
      const s = (i + 0.5) / segmentCount
      const point = getCurvePoint(s)
      const normalAngle = point.angle

      // Left Wall (Inner Curve)
      const leftDist = R - corridorWidth / 2
      const leftX = leftDist * Math.sin(normalAngle)
      const leftZ = leftDist * Math.cos(normalAngle) - R

      // Right Wall (Outer Curve)
      const rightDist = R + corridorWidth / 2
      const rightX = rightDist * Math.sin(normalAngle)
      const rightZ = rightDist * Math.cos(normalAngle) - R

      const rotY = (normalAngle * 180) / Math.PI

      return {
        index: i,
        s,
        rotY,
        left: { x: leftX, z: leftZ },
        right: { x: rightX, z: rightZ },
        center: { x: point.x, z: point.z },
      }
    })
  }, [])

  return (
    <div
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      className="relative w-full h-screen bg-[#f3f4f6] text-[#1c1d20] overflow-hidden select-none flex flex-col justify-between"
    >
      {/* Top Header / Exhibition Navigation Bar */}
      <header className="relative z-30 flex items-center justify-between px-6 sm:px-10 py-5 bg-white/70 backdrop-blur-md border-b border-black/5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#1c1d20] hover:text-[#fa5e13] transition-colors"
        >
          <span>←</span>
          <span>Exit to Homepage</span>
        </Link>

        <div className="flex flex-col items-center">
          <span className="font-['Bebas_Neue',sans-serif] text-lg sm:text-xl tracking-[0.2em] text-[#1c1d20] uppercase">
            Curved Wing · Gallery Exhibition
          </span>
          <span className="text-[10px] sm:text-xs font-mono text-black/50 uppercase tracking-widest">
            Physical C-Corridor Experience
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
        className="relative flex-1 w-full h-full overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing"
        style={{ perspective: "950px" }}
      >
        {/* WORLD CONTAINER */}
        <div
          className="relative w-0 h-0 transition-transform duration-75 ease-out"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${-cam.headingDeg}deg) translate3d(${-cam.x}px, ${-camY}px, ${-cam.z}px)`,
          }}
        >
          {/* FLOOR PANELS (Architectural light-grey floor with joints) */}
          {segments.map((seg) => (
            <div
              key={`floor-${seg.index}`}
              className="absolute bg-[#e3e5e9] border-t border-b border-black/10"
              style={{
                width: corridorWidth + 12,
                height: 140,
                transform: `translate3d(${seg.center.x - corridorWidth / 2}px, 140px, ${seg.center.z - 70}px) rotateY(${seg.rotY}deg) rotateX(90deg)`,
                boxShadow: "inset 0 0 25px rgba(0,0,0,0.06)",
              }}
            >
              {/* Floor joint architectural line */}
              <div className="absolute inset-x-0 top-1/2 h-[1px] bg-black/10" />
            </div>
          ))}

          {/* CEILING PANELS (Off-white with recessed lighting tracks) */}
          {segments.map((seg) => (
            <div
              key={`ceil-${seg.index}`}
              className="absolute bg-[#fafafa] border-t border-b border-black/5"
              style={{
                width: corridorWidth + 12,
                height: 140,
                transform: `translate3d(${seg.center.x - corridorWidth / 2}px, -140px, ${seg.center.z - 70}px) rotateY(${seg.rotY}deg) rotateX(-90deg)`,
                boxShadow: "inset 0 -10px 30px rgba(0,0,0,0.03)",
              }}
            >
              {/* Recessed linear track lighting */}
              <div className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-[#ffffff] shadow-[0_0_12px_rgba(255,255,255,0.8)] border-x border-black/10" />
            </div>
          ))}

          {/* INNER CURVE WALL (Left Wall) */}
          {segments.map((seg) => (
            <div
              key={`left-wall-${seg.index}`}
              className="absolute bg-[#f4f5f7] border-l border-r border-black/5"
              style={{
                width: 140,
                height: wallHeight,
                transformOrigin: "center center",
                transform: `translate3d(${seg.left.x - 70}px, -${wallHeight / 2}px, ${seg.left.z}px) rotateY(${seg.rotY + 90}deg)`,
                boxShadow: "inset 0 0 40px rgba(0,0,0,0.04)",
              }}
            >
              {/* Baseboard architectural trim */}
              <div className="absolute bottom-0 inset-x-0 h-4 bg-[#cfd2d7] border-t border-black/10" />
            </div>
          ))}

          {/* OUTER CURVE WALL (Right Wall) */}
          {segments.map((seg) => (
            <div
              key={`right-wall-${seg.index}`}
              className="absolute bg-[#eceef2] border-l border-r border-black/5"
              style={{
                width: 155,
                height: wallHeight,
                transformOrigin: "center center",
                transform: `translate3d(${seg.right.x - 77}px, -${wallHeight / 2}px, ${seg.right.z}px) rotateY(${seg.rotY - 90}deg)`,
                boxShadow: "inset 0 0 40px rgba(0,0,0,0.05)",
              }}
            >
              {/* Baseboard architectural trim */}
              <div className="absolute bottom-0 inset-x-0 h-4 bg-[#c8cbd1] border-t border-black/10" />
            </div>
          ))}

          {/* ARTWORK DISPLAY FRAMES */}
          {GALLERY_EXHIBITS.map((artwork) => {
            const point = getCurvePoint(artwork.position)
            const normalAngle = point.angle
            const isLeft = artwork.wall === "left"
            const dist = isLeft ? R - corridorWidth / 2 + 3 : R + corridorWidth / 2 - 3
            const frameX = dist * Math.sin(normalAngle)
            const frameZ = dist * Math.cos(normalAngle) - R
            const frameRotY = (normalAngle * 180) / Math.PI + (isLeft ? 90 : -90)

            const isLandscape = artwork.aspectRatio === "landscape"
            const isSquare = artwork.aspectRatio === "square"
            const frameW = isLandscape ? 130 : isSquare ? 100 : 90
            const frameH = isLandscape ? 90 : isSquare ? 100 : 130

            return (
              <div
                key={artwork.id}
                onClick={(e) => {
                  e.stopPropagation()
                  targetProgressRef.current = artwork.position
                  setActiveArtwork(artwork)
                }}
                className="absolute group cursor-pointer transition-transform duration-300 hover:scale-[1.03]"
                style={{
                  width: frameW,
                  height: frameH,
                  transformOrigin: "center center",
                  transform: `translate3d(${frameX - frameW / 2}px, -${frameH / 2 + 5}px, ${frameZ}px) rotateY(${frameRotY}deg)`,
                }}
              >
                {/* Wall Spotlight Glow above frame */}
                <div
                  aria-hidden="true"
                  className="absolute -top-12 left-1/2 -translate-x-1/2 w-20 h-16 bg-white/40 rounded-full blur-md pointer-events-none"
                />

                {/* Museum Frame: Charcoal frame border with beveled edge & drop shadow */}
                <div className="relative w-full h-full bg-white border-2 border-[#2b2b2b] rounded-[1px] p-2 sm:p-2.5 shadow-[0_12px_24px_rgba(0,0,0,0.14),0_2px_6px_rgba(0,0,0,0.08)] flex flex-col items-center justify-between">
                  {/* Passe-Partout / Matting Border */}
                  <div className="relative w-full h-full bg-[#fbfbfb] border border-black/10 flex flex-col items-center justify-center p-2 text-center overflow-hidden">
                    {artwork.imagePath ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={artwork.imagePath}
                        alt={artwork.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      // Authentic minimalist architectural typographic placeholder (ready for actual designs)
                      <div className="w-full h-full flex flex-col items-center justify-between py-1.5 px-1 border border-black/5 bg-[#f6f7f9]/80 select-none">
                        <span className="font-mono text-[6.5px] uppercase tracking-widest text-black/40">
                          {artwork.category}
                        </span>
                        <div className="flex flex-col items-center my-auto">
                          <span className="font-['Bebas_Neue',sans-serif] text-xs text-[#1c1d20] leading-none uppercase tracking-wide">
                            {artwork.title}
                          </span>
                          <span className="font-mono text-[6px] text-[#fa5e13] mt-0.5">
                            {artwork.year}
                          </span>
                        </div>
                        <span className="font-mono text-[5.5px] text-black/30">
                          {artwork.dimensions}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Museum Wall Plaque below frame */}
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white/90 border border-black/10 px-2 py-0.5 rounded-[1px] shadow-xs whitespace-nowrap opacity-80 group-hover:opacity-100 transition-opacity">
                    <span className="font-mono text-[6px] tracking-wider uppercase text-[#1c1d20]">
                      {artwork.title}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* FOOTER CONTROLS & CURVED CORRIDOR MINIMAP / PROGRESS */}
      <footer className="relative z-30 flex items-center justify-between px-6 sm:px-10 py-4 bg-white/70 backdrop-blur-md border-t border-black/5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              targetProgressRef.current = Math.max(0.02, targetProgressRef.current - 0.12)
            }}
            className="rounded-full border border-black/15 bg-white px-3 py-1 text-xs font-semibold hover:bg-black/5 active:scale-95 transition-all"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => {
              targetProgressRef.current = Math.min(0.98, targetProgressRef.current + 0.12)
            }}
            className="rounded-full border border-black/15 bg-white px-3 py-1 text-xs font-semibold hover:bg-black/5 active:scale-95 transition-all"
          >
            Next →
          </button>
        </div>

        {/* C-Curve Interactive Minimap Visualizer */}
        <div className="hidden sm:flex items-center gap-4">
          <span className="text-xs font-mono text-black/60 uppercase tracking-wider">
            Scroll or drag to walk through C-curve
          </span>
          <div className="relative w-36 h-2 bg-black/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#fa5e13] rounded-full transition-all duration-100 ease-out"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>

        <div className="text-xs font-mono text-black/60">
          <span>7 Exhibits Installed</span>
        </div>
      </footer>

      {/* DETAILED ARTWORK MODAL (When cursor clicks a poster, you face towards it and poster is centered on screen with details) */}
      {activeArtwork && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 sm:p-8 animate-in fade-in duration-300"
          onClick={() => setActiveArtwork(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-white border border-black/10 rounded-sm shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveArtwork(null)}
              className="absolute top-4 right-4 z-20 h-8 w-8 rounded-full bg-black/10 hover:bg-black/20 text-[#1c1d20] flex items-center justify-center font-bold text-sm transition-colors"
              aria-label="Close presentation"
            >
              ✕
            </button>

            {/* Poster Centered in Museum Framing */}
            <div className="flex-1 bg-[#eceef2] p-6 sm:p-10 flex items-center justify-center border-b md:border-b-0 md:border-r border-black/10">
              <div
                className={`relative bg-white border-4 border-[#2b2b2b] p-3 sm:p-4 shadow-xl flex items-center justify-center ${
                  activeArtwork.aspectRatio === "landscape"
                    ? "w-full aspect-[4/3]"
                    : activeArtwork.aspectRatio === "square"
                    ? "w-64 h-64 sm:w-72 sm:h-72"
                    : "w-56 h-80 sm:w-64 sm:h-92"
                }`}
              >
                <div className="w-full h-full bg-[#fbfbfb] border border-black/10 flex flex-col items-center justify-between p-4 text-center overflow-hidden">
                  {activeArtwork.imagePath ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={activeArtwork.imagePath}
                      alt={activeArtwork.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full border border-black/10 bg-[#f4f5f8] flex flex-col items-center justify-between p-6">
                      <span className="font-mono text-xs uppercase tracking-widest text-[#fa5e13]">
                        {activeArtwork.category}
                      </span>
                      <div className="flex flex-col items-center my-auto">
                        <div
                          className="text-2xl sm:text-3xl font-black uppercase text-[#1c1d20] leading-tight"
                          style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                        >
                          {activeArtwork.title}
                        </div>
                        <span className="font-mono text-xs text-black/50 mt-1">
                          {activeArtwork.year}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-black/40">
                        {activeArtwork.dimensions} · {activeArtwork.medium}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Exhibition Wall Plaque Details Column */}
            <div className="w-full md:w-80 p-6 sm:p-8 flex flex-col justify-between bg-white">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#fa5e13] font-bold">
                  {activeArtwork.category}
                </span>

                <h3
                  className="mt-2 text-2xl sm:text-3xl font-black uppercase text-[#1c1d20] leading-tight"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  {activeArtwork.title}
                </h3>

                <div className="mt-4 pt-4 border-t border-black/10 flex flex-col gap-2 text-xs font-mono text-black/70">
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
                    <span className="text-black/40">LOCATION:</span> {activeArtwork.wall.toUpperCase()} WING
                  </div>
                </div>

                <p className="mt-6 text-xs sm:text-sm text-black/80 leading-relaxed font-sans">
                  {activeArtwork.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-black/10 flex items-center justify-between">
                <span className="text-[10px] font-mono text-black/40">
                  PRESS ESC TO RESUME WALK
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArtwork(null)}
                  className="rounded-full bg-[#1c1d20] text-white px-4 py-1.5 text-xs font-semibold hover:bg-[#fa5e13] transition-colors"
                >
                  Close Exhibit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
