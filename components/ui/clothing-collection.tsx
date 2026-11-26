"use client"

import * as React from "react"
import "@/components/ui/clothing-collection.css"
import { CLOTHING_PRODUCTS, type ClothingProduct } from "@/lib/clothing-products"

const FABRIC_COLORS = ["#1e2436", "#202124", "#cbc4b7", "#f5f2eb"]

function GarmentShape({ color, id }: { color: string; id: string }) {
  return (
    <svg viewBox="0 0 360 440" aria-hidden="true" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}-cloth`} x1="0.1" y1="0" x2="0.92" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".18" />
        </linearGradient>
      </defs>
      <path d="M134 36 C155 24 205 24 226 36 C214 66 146 66 134 36 Z" fill="#8f897d" opacity=".48" />
      <path d="M114 43 C90 52 70 64 56 84 C44 108 36 138 30 166 L84 188 C92 170 96 154 99 144 Z" fill={color} stroke="#747068" strokeOpacity=".34" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M246 43 C270 52 290 64 304 84 C316 108 324 138 330 166 L276 188 C268 170 264 154 261 144 Z" fill={color} stroke="#747068" strokeOpacity=".34" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M134 36 C150 64 210 64 226 36 L248 44 C260 80 263 118 264 148 C264 226 266 312 269 384 C216 394 144 394 91 384 C94 312 96 226 96 148 C97 118 100 80 112 44 Z" fill={color} stroke="#747068" strokeOpacity=".34" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M134 36 C150 64 210 64 226 36 L248 44 C260 80 263 118 264 148 C264 226 266 312 269 384 C216 394 144 394 91 384 C94 312 96 226 96 148 C97 118 100 80 112 44 Z" fill={`url(#${id}-cloth)`} />
    </svg>
  )
}

/** Realistic top chrome hook wrapping directly over the steel rail crossbar */
function RailHookSvg() {
  return (
    <svg viewBox="0 0 60 34" aria-hidden="true" className="h-[26px] w-[46px] overflow-visible sm:h-[30px] sm:w-[52px]">
      <defs>
        <linearGradient id="hook-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#b7b4ac" />
          <stop offset="1" stopColor="#5e5b55" />
        </linearGradient>
      </defs>
      <path
        d="M30 28 V17 C30 14 35 12 36 8 C37 3.5 33.5 1 29.5 1.5 C25 2 23 6 24.5 9.5"
        fill="none"
        stroke="url(#hook-steel)"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      <path
        d="M30 28 V17 C30 14 35 12 36 8 C37 3.5 33.5 1 29.5 1.5"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.7"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <rect x="27" y="25" width="6" height="5" rx="1.5" fill="#77746d" stroke="#cfccc4" strokeWidth="0.7" />
    </svg>
  )
}

/** Sculpted boutique wooden/matte shoulder hanger tucked cleanly inside the T-shirt neckline */
function TeeHangerBody({ warm = true }: { warm?: boolean }) {
  return (
    <svg viewBox="0 0 180 46" aria-hidden="true" className="h-[34px] w-[90px] overflow-visible sm:h-[40px] sm:w-[112px]">
      <defs>
        <linearGradient id={warm ? "hanger-wood-a" : "hanger-wood-b"} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor={warm ? "#8e6d4d" : "#44423e"} />
          <stop offset="0.32" stopColor={warm ? "#b89068" : "#67645e"} />
          <stop offset="0.52" stopColor={warm ? "#9a7654" : "#514e49"} />
          <stop offset="0.82" stopColor={warm ? "#7c5c3f" : "#3a3834"} />
          <stop offset="1" stopColor={warm ? "#624830" : "#282724"} />
        </linearGradient>
      </defs>
      <path
        d="M90 3 C96 3 102 6 108 11 L169 38 C173 40 172 44 167 44 C161 44 156 42 150 39 L104 21 C95 17 85 17 76 21 L30 39 C24 42 19 44 13 44 C8 44 7 40 11 38 L72 11 C78 6 84 3 90 3 Z"
        fill={`url(#${warm ? "hanger-wood-a" : "hanger-wood-b"})`}
        stroke={warm ? "#5b4129" : "#22211e"}
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <path
        d="M16 39 L74 13 C83 9 97 9 106 13 L164 39"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.28"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  )
}

function Garment({
  project,
  index,
  focused,
  selected,
  isFlipped,
  onSelect,
  onInspect,
  onHover,
  neighborShift,
  brushShift,
  itemRef,
}: {
  project: ClothingProduct
  index: number
  focused: boolean
  selected: boolean
  isFlipped: boolean
  onSelect: (project: ClothingProduct) => void
  onInspect: (project: ClothingProduct) => void
  onHover: (id: string | null) => void
  neighborShift: number
  brushShift: number
  itemRef?: (el: HTMLButtonElement | null) => void
}) {
  const placeholderColor = FABRIC_COLORS[index % FABRIC_COLORS.length]
  const hasBackImage = Boolean(project.backImagePath)

  return (
    <button
      ref={itemRef}
      type="button"
      onClick={() => onSelect(project)}
      onDoubleClick={() => onInspect(project)}
      onPointerEnter={() => onHover(project.id)}
      onFocus={() => onHover(project.id)}
      onBlur={() => onHover(null)}
      aria-label={`Select ${project.name}`}
      aria-pressed={selected}
      className={`collection-product group relative flex h-[258px] min-w-0 flex-1 flex-col items-center justify-between focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fa5e13] sm:h-[312px] ${
        focused ? "is-focused" : ""
      } ${selected ? "is-selected" : ""}`}
      style={
        {
          "--garment-index": index,
          "--neighbor-shift": `${neighborShift}px`,
          "--rail-brush-shift": `${brushShift}px`,
        } as React.CSSProperties
      }
    >
      {/* Cohesive Hang Assembly pivoted from top hook — faces sideways by default, turns toward screen on focus */}
      <span className="garment-hang-pivot">
        <span className="relative z-[6] -mb-[10px] block leading-none sm:-mb-[12px]">
          <RailHookSvg />
        </span>

        <span className="relative z-[1] -mb-[30px] block leading-none sm:-mb-[36px]">
          <TeeHangerBody warm={index % 2 === 0} />
        </span>

        <span
          className={`garment-body relative block h-[182px] w-full max-w-[156px] sm:h-[228px] sm:max-w-[196px] ${
            isFlipped && hasBackImage ? "is-flipped" : ""
          }`}
        >
          <span className="garment-face garment-cloth-layer relative block h-full w-full">
            {project.imagePath ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.imagePath}
                alt={project.name}
                draggable={false}
                className="h-full w-full object-contain object-top"
              />
            ) : (
              <GarmentShape color={placeholderColor} id={project.id} />
            )}
          </span>

          {hasBackImage && project.backImagePath && (
            <span className="garment-face-back block h-full w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.backImagePath}
                alt={`${project.name} back view`}
                draggable={false}
                className="h-full w-full object-contain object-top"
              />
            </span>
          )}
        </span>
      </span>

      {/* Minimal portfolio caption anchored along horizontal rack baseline */}
      <span
        className={`mt-auto flex flex-col items-center pt-2 transition-opacity duration-200 ${
          selected || focused ? "opacity-100" : "opacity-65 group-hover:opacity-100"
        }`}
      >
        <span
          className={`max-w-full truncate text-[10px] font-bold uppercase tracking-[0.09em] sm:text-[11px] ${
            selected ? "text-[#fa5e13]" : "text-[#1f1d1a]"
          }`}
        >
          {project.name}
        </span>
        <span className="mt-0.5 text-[8px] font-medium uppercase tracking-[0.2em] text-black/45">
          {project.category}
        </span>
      </span>
    </button>
  )
}

function DesignCaseStudyModal({
  project,
  index,
  projects,
  initialShowBack = false,
  onNavigate,
  onClose,
}: {
  project: ClothingProduct
  index: number
  projects: ClothingProduct[]
  initialShowBack?: boolean
  onNavigate: (project: ClothingProduct) => void
  onClose: () => void
}) {
  const [showBack, setShowBack] = React.useState(initialShowBack && Boolean(project.backImagePath))
  const hasBackImage = Boolean(project.backImagePath)

  React.useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
      if (event.key === "ArrowRight" && projects.length > 1) {
        const idx = projects.findIndex((p) => p.id === project.id)
        onNavigate(projects[(idx + 1) % projects.length])
      }
      if (event.key === "ArrowLeft" && projects.length > 1) {
        const idx = projects.findIndex((p) => p.id === project.id)
        onNavigate(projects[(idx - 1 + projects.length) % projects.length])
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [onClose, onNavigate, project.id, projects])

  const activeImage = showBack && project.backImagePath ? project.backImagePath : project.imagePath

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#141312]/72 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} design inspection`}
        className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-auto border border-black/10 bg-[#f7f5f0] shadow-2xl md:grid-cols-[1.15fr_.85fr]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close design inspection"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-black/10 bg-white text-xl text-[#25231f] transition-colors hover:bg-[#fee299]"
        >
          ×
        </button>

        {/* Detailed Artwork Presentation */}
        <div className="relative flex min-h-[38vh] flex-col items-center justify-center bg-[#ece9e2] p-8 md:min-h-[560px]">
          {activeImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={activeImage}
              alt={`${project.name}${showBack && hasBackImage ? " back view" : " front view"}`}
              className="max-h-[60vh] max-w-full object-contain drop-shadow-[0_22px_24px_rgba(20,19,18,0.22)]"
            />
          ) : (
            <div className="h-[300px] w-[240px] sm:h-[400px] sm:w-[320px]">
              <GarmentShape color={FABRIC_COLORS[index % FABRIC_COLORS.length]} id={`${project.id}-preview`} />
            </div>
          )}

          {hasBackImage && (
            <div className="mt-6 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowBack(false)}
                className={`border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  !showBack
                    ? "border-[#141312] bg-[#141312] text-white"
                    : "border-black/20 bg-white/75 text-[#141312] hover:bg-white"
                }`}
              >
                Front
              </button>
              <button
                type="button"
                onClick={() => setShowBack(true)}
                className={`border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  showBack
                    ? "border-[#141312] bg-[#141312] text-white"
                    : "border-black/20 bg-white/75 text-[#141312] hover:bg-white"
                }`}
              >
                Back
              </button>
            </div>
          )}
        </div>

        {/* Design Case-Study Metadata */}
        <div className="flex flex-col justify-between p-7 sm:p-10">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="text-sm uppercase tracking-[0.24em] text-[#fa5e13]"
                style={{ fontFamily: "'Bebas Neue', 'Bebas Neue Fallback', sans-serif" }}
              >
                {project.category}
              </span>
              <span className="text-xs text-black/30">·</span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-black/60">
                {project.projectType}
              </span>
            </div>

            <h2
              className="mt-3 text-3xl font-black uppercase tracking-tight sm:text-4xl"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              {project.name}
            </h2>

            <p className="mt-5 border-t border-black/15 pt-4 text-sm leading-relaxed text-[#141312]/85">
              {project.description}
            </p>

            {project.elements.length > 0 && (
              <div className="mt-6">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-black/50">
                  Design Elements
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.elements.map((element) => (
                    <span
                      key={element}
                      className="border border-black/12 bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#141312]/80"
                    >
                      {element}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.software && project.software.length > 0 && (
              <div className="mt-5">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-black/50">
                  Software Used
                </p>
                <p className="mt-1.5 font-mono text-xs text-[#141312]/80">
                  {project.software.join(" · ")}
                </p>
              </div>
            )}

            {project.isPlaceholder && (
              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-black/45">
                Studio mockup slot · artwork to be placed
              </p>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5">
            {projects.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const idx = projects.findIndex((p) => p.id === project.id)
                    onNavigate(projects[(idx - 1 + projects.length) % projects.length])
                  }}
                  aria-label="Previous design"
                  className="border border-black/20 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:border-[#141312] hover:bg-black/5"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = projects.findIndex((p) => p.id === project.id)
                    onNavigate(projects[(idx + 1) % projects.length])
                  }}
                  aria-label="Next design"
                  className="border border-black/20 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:border-[#141312] hover:bg-black/5"
                >
                  Next →
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="border border-[#141312] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-[#141312] hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ClothingCollection({
  progress = 1,
  reducedMotion = false,
}: {
  progress?: number
  reducedMotion?: boolean
}) {
  const [selected, setSelected] = React.useState<ClothingProduct | null>(null)
  const [modalProject, setModalProject] = React.useState<ClothingProduct | null>(null)
  const [hovered, setHovered] = React.useState<string | null>(null)
  const [flippedIds, setFlippedIds] = React.useState<Record<string, boolean>>({})
  const [railBrushOffset, setRailBrushOffset] = React.useState(0)
  const [connectorPercent, setConnectorPercent] = React.useState<number | null>(null)

  const railShellRef = React.useRef<HTMLDivElement | null>(null)
  const railProductsRef = React.useRef<HTMLDivElement | null>(null)
  const itemRefs = React.useRef<Record<string, HTMLButtonElement | null>>({})
  const pointerDownXRef = React.useRef<number | null>(null)
  const didDragRef = React.useRef(false)
  const touchStartXRef = React.useRef<number | null>(null)

  const focusId = hovered ?? selected?.id ?? null
  const focusedIndex = focusId ? CLOTHING_PRODUCTS.findIndex((project) => project.id === focusId) : -1

  // Keep hairline connector centered directly underneath whichever garment is selected
  const updateConnectorPosition = React.useCallback(() => {
    if (!selected || !railShellRef.current) {
      setConnectorPercent(null)
      return
    }
    const itemEl = itemRefs.current[selected.id]
    if (!itemEl || itemEl.offsetParent === null) {
      setConnectorPercent(null)
      return
    }
    const shellRect = railShellRef.current.getBoundingClientRect()
    const itemRect = itemEl.getBoundingClientRect()
    if (shellRect.width <= 0) return
    const centerPx = itemRect.left + itemRect.width / 2 - shellRect.left
    const clampedPct = Math.min(94, Math.max(6, (centerPx / shellRect.width) * 100))
    setConnectorPercent(clampedPct)
  }, [selected])

  React.useEffect(() => {
    updateConnectorPosition()
    window.addEventListener("resize", updateConnectorPosition)
    const productsEl = railProductsRef.current
    productsEl?.addEventListener("scroll", updateConnectorPosition, { passive: true })
    return () => {
      window.removeEventListener("resize", updateConnectorPosition)
      productsEl?.removeEventListener("scroll", updateConnectorPosition)
    }
  }, [updateConnectorPosition, progress])

  // Cursor proximity along the rail: turns nearest shirt smoothly toward the viewer even in gaps
  const handleRailMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const clientX = event.clientX
    let nearestId: string | null = null
    let nearestDist = Infinity
    for (const project of CLOTHING_PRODUCTS) {
      const el = itemRefs.current[project.id]
      if (!el) continue
      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const dist = Math.abs(clientX - centerX)
      if (dist < nearestDist) {
        nearestDist = dist
        nearestId = project.id
      }
    }
    if (nearestId && nearestDist < 170) {
      setHovered(nearestId)
    } else {
      setHovered(null)
    }
  }

  const handleSelectProject = (project: ClothingProduct) => {
    if (didDragRef.current) {
      didDragRef.current = false
      return
    }
    if (selected?.id === project.id) {
      setModalProject(project)
      return
    }
    setSelected(project)
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return
    pointerDownXRef.current = event.clientX
    didDragRef.current = false
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerDownXRef.current === null || reducedMotion) return
    const deltaX = event.clientX - pointerDownXRef.current
    if (Math.abs(deltaX) > 7) {
      didDragRef.current = true
    }
    const clampedOffset = Math.max(-28, Math.min(28, deltaX * 0.24))
    setRailBrushOffset(clampedOffset)
  }

  const finishPointerBrush = () => {
    if (pointerDownXRef.current === null) return
    if (Math.abs(railBrushOffset) > 13) {
      const currentIdx = Math.max(0, CLOTHING_PRODUCTS.findIndex((project) => project.id === (selected?.id ?? hovered)))
      const step = railBrushOffset < 0 ? 1 : -1
      const nextIdx = (currentIdx + step + CLOTHING_PRODUCTS.length) % CLOTHING_PRODUCTS.length
      setSelected(CLOTHING_PRODUCTS[nextIdx])
    }
    pointerDownXRef.current = null
    setRailBrushOffset(0)
    window.setTimeout(() => {
      didDragRef.current = false
    }, 50)
  }

  const setProjectSide = (projectId: string, showBack: boolean) => {
    setFlippedIds((prev) => ({ ...prev, [projectId]: showBack }))
  }

  const computeNeighborShift = (index: number) => {
    if (focusedIndex === -1 || index === focusedIndex) return 0
    const delta = index - focusedIndex
    const sign = delta < 0 ? -1 : 1
    const absDelta = Math.abs(delta)
    if (absDelta === 1) return sign * 52
    if (absDelta === 2) return sign * 28
    return sign * 12
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-center bg-[#f7f5f0] text-[#141312]">
      <section
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-center px-4 py-6 sm:px-8 sm:py-10 md:px-12 lg:px-20"
        aria-labelledby="collection-title"
      >
        {/* Editorial Portfolio Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span
              className="text-sm uppercase tracking-[0.25em] text-[#fa5e13]"
              style={{ fontFamily: "'Bebas Neue', 'Bebas Neue Fallback', sans-serif" }}
            >
              Apparel &amp; Merch Graphics
            </span>
            <h2
              id="collection-title"
              className="mt-1.5 text-5xl font-black uppercase leading-[0.86] tracking-[-0.055em] sm:text-7xl lg:text-8xl"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              Selected Works
            </h2>
            <p className="mt-3 text-sm text-black/60 sm:text-base">
              Apparel &amp; jersey graphic direction suspended on the studio rack.
            </p>
          </div>

          <div className="self-start border-b border-black/15 pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-black/55 sm:self-auto">
            0{CLOTHING_PRODUCTS.length} Design Projects
          </div>
        </div>

        {/* Physical Clothing Rail Stage */}
        <div
          ref={railShellRef}
          className="collection-rail-shell relative mt-8 sm:mt-12"
          aria-label="Interactive apparel graphics rail"
          onMouseMove={handleRailMouseMove}
          onMouseLeave={() => setHovered(null)}
        >
          <div className="rail-upright rail-upright-left" aria-hidden="true" />
          <div className="rail-upright rail-upright-right" aria-hidden="true" />
          <div className="rail-crossbar" aria-hidden="true">
            <span className="rail-highlight" />
          </div>
          <div className="rail-cap rail-cap-left" aria-hidden="true" />
          <div className="rail-cap rail-cap-right" aria-hidden="true" />
          <div className="rail-foot-plate rail-foot-left" aria-hidden="true" />
          <div className="rail-foot-plate rail-foot-right" aria-hidden="true" />

          <div
            ref={railProductsRef}
            className="rail-products"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointerBrush}
            onPointerLeave={finishPointerBrush}
            onPointerCancel={finishPointerBrush}
            onTouchStart={(event) => {
              touchStartXRef.current = event.touches[0].clientX
            }}
            onTouchEnd={(event) => {
              if (touchStartXRef.current !== null) {
                const diff = event.changedTouches[0].clientX - touchStartXRef.current
                if (Math.abs(diff) > 65 && selected) {
                  const direction = diff < 0 ? 1 : -1
                  const curIdx = Math.max(0, CLOTHING_PRODUCTS.findIndex((project) => project.id === selected.id))
                  setSelected(CLOTHING_PRODUCTS[(curIdx + direction + CLOTHING_PRODUCTS.length) % CLOTHING_PRODUCTS.length])
                }
              }
              touchStartXRef.current = null
            }}
          >
            {CLOTHING_PRODUCTS.map((project, index) => (
              <Garment
                key={project.id}
                project={project}
                index={index}
                focused={focusedIndex === index}
                selected={selected?.id === project.id}
                isFlipped={Boolean(flippedIds[project.id])}
                onSelect={handleSelectProject}
                onInspect={(item) => setModalProject(item)}
                onHover={setHovered}
                neighborShift={computeNeighborShift(index)}
                brushShift={railBrushOffset}
                itemRef={(el) => {
                  itemRefs.current[project.id] = el
                }}
              />
            ))}
          </div>

          <span className="rail-floor-shadow" aria-hidden="true" />

          {!selected && (
            <p className="rail-hint">
              Move cursor near a garment to turn it forward · click to inspect the design study
            </p>
          )}
        </div>

        {/* Selected Design-Project Case-Study Panel (Non-Commercial Portfolio Layout) */}
        {selected ? (
          <div className="relative mt-3 pt-5">
            {connectorPercent !== null && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 hidden h-5 w-px -translate-x-1/2 bg-[#fa5e13]/75 transition-all duration-300 md:block"
                style={{ left: `${connectorPercent}%` }}
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#fa5e13]" />
              </div>
            )}

            <div className="mx-auto flex w-full flex-col justify-between gap-5 border border-black/12 bg-white/90 px-5 py-5 shadow-sm backdrop-blur-sm lg:flex-row lg:items-center lg:px-7">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span
                    className="text-xs uppercase tracking-[0.22em] text-[#fa5e13]"
                    style={{ fontFamily: "'Bebas Neue', 'Bebas Neue Fallback', sans-serif" }}
                  >
                    {selected.category}
                  </span>
                  <span className="text-xs text-black/25">·</span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-black/60">
                    {selected.projectType}
                  </span>
                  {selected.isPlaceholder && (
                    <span className="border border-black/10 bg-[#f7f5f0] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-black/50">
                      Studio Mockup Slot
                    </span>
                  )}
                </div>

                <div className="mt-1.5 flex flex-col gap-2 lg:flex-row lg:items-baseline lg:gap-5">
                  <h3
                    className="shrink-0 text-xl font-black uppercase tracking-tight text-[#141312] sm:text-2xl"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    {selected.name}
                  </h3>
                  <p className="max-w-2xl text-xs leading-relaxed text-[#141312]/75 sm:text-sm">
                    {selected.description}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {selected.elements.map((element) => (
                    <span
                      key={element}
                      className="border border-black/10 bg-[#f7f5f0] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#141312]/75"
                    >
                      {element}
                    </span>
                  ))}
                  {selected.software && selected.software.length > 0 && (
                    <span className="ml-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#fa5e13]">
                      Tools: {selected.software.join(" · ")}
                    </span>
                  )}
                </div>
              </div>

              {/* Portfolio Actions: FRONT / BACK + INSPECT DESIGN + CLEAR */}
              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                {Boolean(selected.backImagePath) && (
                  <div
                    role="group"
                    aria-label="Toggle front and back artwork"
                    className="inline-flex border border-[#fa5e13]/40 bg-[#fee299]"
                  >
                    <button
                      type="button"
                      onClick={() => setProjectSide(selected.id, false)}
                      aria-pressed={!flippedIds[selected.id]}
                      className={`px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors ${
                        !flippedIds[selected.id]
                          ? "bg-[#fa5e13] text-white"
                          : "text-[#fa5e13] hover:bg-[#fa5e13]/10"
                      }`}
                    >
                      Front
                    </button>
                    <button
                      type="button"
                      onClick={() => setProjectSide(selected.id, true)}
                      aria-pressed={Boolean(flippedIds[selected.id])}
                      className={`px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors ${
                        flippedIds[selected.id]
                          ? "bg-[#fa5e13] text-white"
                          : "text-[#fa5e13] hover:bg-[#fa5e13]/10"
                      }`}
                    >
                      Back
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setModalProject(selected)}
                  className="bg-[#141312] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#fee299] transition-colors hover:bg-[#fa5e13] hover:text-white"
                >
                  Inspect Design
                </button>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Clear selected design"
                  className="border border-black/15 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-black/60 transition-colors hover:border-[#141312] hover:text-[#141312]"
                >
                  Clear ×
                </button>
              </div>
            </div>
          </div>
        ) : null}

        <div className="mt-5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-black/40 sm:mt-6">
          <span>{CLOTHING_PRODUCTS.length} apparel projects</span>
          <span className="hidden sm:inline">Double-click any garment or select Inspect Design for case-study view</span>
        </div>
      </section>

      {modalProject && (
        <DesignCaseStudyModal
          key={modalProject.id}
          project={modalProject}
          index={CLOTHING_PRODUCTS.findIndex((project) => project.id === modalProject.id)}
          projects={CLOTHING_PRODUCTS}
          initialShowBack={Boolean(flippedIds[modalProject.id])}
          onNavigate={(nextProject) => {
            setSelected(nextProject)
            setModalProject(nextProject)
          }}
          onClose={() => setModalProject(null)}
        />
      )}
    </div>
  )
}
