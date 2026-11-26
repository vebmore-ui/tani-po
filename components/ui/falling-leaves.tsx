"use client"

import * as React from "react"

interface Leaf {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  angle: number
  angularVelocity: number
  oscillationSpeed: number
  oscillationPhase: number
  layer: "back" | "front"
  settled: boolean
  restingY: number
  opacity: number
  age: number
  isBlasted: boolean
}

// Flat 2D colors matching the branch and warm beige
const GREEN_COLORS = ["#235740", "#2a674d", "#1c4935", "#327557"]
const BEIGE_COLORS = ["#fee299", "#f5d88c", "#fae7ad", "#eac97b"]

// Specific leaf node positions on the compact branch where leaves detach
const BRANCH_NODES = [
  { x: 25, y: 25 },
  { x: 45, y: 22 },
  { x: 48, y: 55 },
  { x: 72, y: 50 },
  { x: 70, y: 85 },
  { x: 96, y: 80 },
  { x: 98, y: 118 },
  { x: 124, y: 115 },
]

function draw2DLeaf(ctx: CanvasRenderingContext2D, size: number, color: string) {
  const w = size * 0.44
  const h = size * 1.35

  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(0, -h * 0.5)
  ctx.bezierCurveTo(-w * 1.25, -h * 0.2, -w * 1.05, h * 0.3, 0, h * 0.5)
  ctx.bezierCurveTo(w * 1.05, h * 0.3, w * 1.25, -h * 0.2, 0, -h * 0.5)
  ctx.fill()
}

export default function FallingLeaves() {
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const backCanvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const frontCanvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const leavesRef = React.useRef<Leaf[]>([])
  const nextIdRef = React.useRef(1)
  const [isHovered, setIsHovered] = React.useState(false)
  const [shakeCount, setShakeCount] = React.useState(0)
  const [, setPileCount] = React.useState(0)

  // Spawn a 2D leaf directly from one of the leaf nodes on either side of the branch
  const spawnLeaf = React.useCallback(
    (customX?: number, customY?: number, isBlast = false, blastVx = 0, blastVy = 0) => {
      const isGreen = Math.random() < 0.65
      const palette = isGreen ? GREEN_COLORS : BEIGE_COLORS
      const color = palette[Math.floor(Math.random() * palette.length)]
      const size = 14 + Math.random() * 10

      const container = containerRef.current
      const containerH = container ? container.clientHeight : 900

      // Pick an anchor leaf on the branch to fall from
      const node = BRANCH_NODES[Math.floor(Math.random() * BRANCH_NODES.length)]
      const startX = customX !== undefined ? customX : node.x + (Math.random() - 0.5) * 8
      const startY = customY !== undefined ? customY : node.y + (Math.random() - 0.5) * 8

      // Floor resting level within the container
      const restingFloorY = containerH - 12 - Math.random() * 26
      const layer: "back" | "front" = Math.random() < 0.55 ? "back" : "front"

      const leaf: Leaf = {
        id: nextIdRef.current++,
        x: startX,
        y: startY,
        vx: isBlast ? blastVx : (Math.random() - 0.25) * 0.5,
        vy: isBlast ? blastVy : 0.75 + Math.random() * 0.75,
        size,
        color,
        angle: Math.random() * Math.PI * 2,
        angularVelocity: isBlast ? (Math.random() - 0.5) * 0.22 : (Math.random() - 0.5) * 0.035,
        oscillationSpeed: 0.016 + Math.random() * 0.02,
        oscillationPhase: Math.random() * Math.PI * 2,
        layer,
        settled: false,
        restingY: restingFloorY,
        opacity: 1,
        age: 0,
        isBlasted: isBlast,
      }

      leavesRef.current.push(leaf)
    },
    [],
  )

  // When cursor hovers/interacts, trigger multi-directional shake and drop extra leaves
  const handleBranchShake = React.useCallback(() => {
    setIsHovered(true)
    setShakeCount((prev) => prev + 1)
    const extraCount = 4 + Math.floor(Math.random() * 3)
    for (let i = 0; i < extraCount; i++) {
      setTimeout(() => {
        const node = BRANCH_NODES[Math.floor(Math.random() * BRANCH_NODES.length)]
        spawnLeaf(node.x, node.y)
      }, i * 75)
    }
  }, [spawnLeaf])

  // Click on the pile to blast leaves across the floor
  const handlePileBlast = React.useCallback(() => {
    const leaves = leavesRef.current
    const container = containerRef.current
    const containerH = container ? container.clientHeight : 900

    leaves.forEach((l) => {
      if (l.settled) {
        l.settled = false
        l.isBlasted = true
        l.vx = (Math.random() - 0.35) * 22
        l.vy = -Math.random() * 18 - 8
        l.angularVelocity = (Math.random() - 0.5) * 0.3
        l.restingY = containerH - 10 - Math.random() * 30
        l.age = 0
        l.opacity = 1
      }
    })

    for (let i = 0; i < 22; i++) {
      const blastX = 80 + Math.random() * 180
      const blastY = containerH - 25 - Math.random() * 20
      const blastVx = (Math.random() - 0.3) * 25
      const blastVy = -Math.random() * 19 - 7
      spawnLeaf(blastX, blastY, true, blastVx, blastVy)
    }
  }, [spawnLeaf])

  // Continuous background fall + animation loop
  React.useEffect(() => {
    let lastSpawn = Date.now()
    let lastTime = performance.now()
    let rafId: number

    const backCanvas = backCanvasRef.current
    const frontCanvas = frontCanvasRef.current
    const container = containerRef.current
    if (!backCanvas || !frontCanvas || !container) return

    const ctxBack = backCanvas.getContext("2d")
    const ctxFront = frontCanvas.getContext("2d")
    if (!ctxBack || !ctxFront) return

    const resize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      backCanvas.width = w * dpr
      backCanvas.height = h * dpr
      backCanvas.style.width = `${w}px`
      backCanvas.style.height = `${h}px`
      ctxBack.resetTransform?.()
      ctxBack.scale(dpr, dpr)

      frontCanvas.width = w * dpr
      frontCanvas.height = h * dpr
      frontCanvas.style.width = `${w}px`
      frontCanvas.style.height = `${h}px`
      ctxFront.resetTransform?.()
      ctxFront.scale(dpr, dpr)
    }

    resize()
    window.addEventListener("resize", resize)

    // Pre-populate initial pile
    const initialH = container.clientHeight || 900
    for (let i = 0; i < 18; i++) {
      const isGreen = Math.random() < 0.65
      const palette = isGreen ? GREEN_COLORS : BEIGE_COLORS
      const color = palette[Math.floor(Math.random() * palette.length)]
      leavesRef.current.push({
        id: nextIdRef.current++,
        x: 40 + Math.random() * 220,
        y: initialH - 12 - Math.random() * 24,
        vx: 0,
        vy: 0,
        size: 14 + Math.random() * 10,
        color,
        angle: Math.random() * Math.PI * 2,
        angularVelocity: 0,
        oscillationSpeed: 0.02,
        oscillationPhase: Math.random() * Math.PI,
        layer: Math.random() < 0.5 ? "back" : "front",
        settled: true,
        restingY: initialH - 12 - Math.random() * 24,
        opacity: 0.85 + Math.random() * 0.15,
        age: Math.random() * 6,
        isBlasted: false,
      })
    }

    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1)
      lastTime = currentTime

      const W = container.clientWidth
      const H = container.clientHeight

      // Continuous natural leaf shedding every ~1.3s
      const now = Date.now()
      if (now - lastSpawn > 1300) {
        lastSpawn = now
        spawnLeaf()
      }

      ctxBack.clearRect(0, 0, W, H)
      ctxFront.clearRect(0, 0, W, H)

      const leaves = leavesRef.current
      let currentPiled = 0

      for (let i = leaves.length - 1; i >= 0; i--) {
        const leaf = leaves[i]

        if (!leaf.settled) {
          leaf.oscillationPhase += leaf.oscillationSpeed
          const sway = Math.sin(leaf.oscillationPhase) * 0.85

          if (leaf.isBlasted) {
            leaf.x += leaf.vx
            leaf.y += leaf.vy
            leaf.vy += 0.55 // gravity
            leaf.vx *= 0.985
          } else {
            leaf.x += leaf.vx + sway
            leaf.y += leaf.vy
          }

          leaf.angle += leaf.angularVelocity

          if (leaf.y >= leaf.restingY) {
            leaf.y = leaf.restingY
            leaf.settled = true
            leaf.vx = 0
            leaf.vy = 0
            leaf.angularVelocity = 0
            leaf.isBlasted = false
          }
        } else {
          currentPiled++
          leaf.age += dt

          // Slow natural disappearance
          if (leaf.age > 18 || (leaves.length > 50 && leaf.age > 10)) {
            leaf.opacity -= 0.009
          }
        }

        if (leaf.opacity <= 0 || leaf.y > H + 100 || leaf.x < -100 || leaf.x > W + 100) {
          leaves.splice(i, 1)
          continue
        }

        const targetCtx = leaf.layer === "front" ? ctxFront : ctxBack
        targetCtx.save()
        targetCtx.globalAlpha = Math.max(0, leaf.opacity)
        targetCtx.translate(leaf.x, leaf.y)
        targetCtx.rotate(leaf.angle)
        draw2DLeaf(targetCtx, leaf.size, leaf.color)
        targetCtx.restore()
      }

      setPileCount(currentPiled)
      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", resize)
    }
  }, [spawnLeaf])

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none select-none overflow-hidden">
      {/* Background Falling Leaves Canvas (z-[5] - behind the text, scrolls with Hero) */}
      <canvas
        ref={backCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full select-none"
      />

      {/* Foreground Falling Leaves Canvas (z-[15] - in front of the text, scrolls with Hero) */}
      <canvas
        ref={frontCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[15] h-full w-full select-none"
      />

      {/* Top Left Organic Branch — compact length tucked in corner, lush leaves on both sides */}
      <div
        className="absolute top-0 left-0 z-[25] cursor-pointer select-none pointer-events-auto"
        style={{ transformOrigin: "0% 0%" }}
        onMouseEnter={handleBranchShake}
        onMouseMove={handleBranchShake}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleBranchShake}
        title="Hover or click to shake the branch!"
      >
        <div
          key={shakeCount}
          className={
            isHovered
              ? "animate-branch-shake"
              : "animate-branch-breeze"
          }
          style={{ transformOrigin: "0% 0%" }}
        >
          <svg
            viewBox="0 0 160 160"
            className="h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44 lg:h-48 lg:w-48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Shorter, compact curved stem */}
            <path
              d="M -5 -5 Q 35 35 130 135"
              stroke="#1b4533"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* PAIR 1 (Top / Base) */}
            {/* Upper-Left Leaf */}
            <path
              d="M 10 12 C -8 24 -14 46 4 52 C 16 38 18 22 10 12 Z"
              fill="#235740"
            />
            {/* Lower-Right Leaf */}
            <path
              d="M 22 24 C 46 10 65 20 62 40 C 42 44 30 36 22 24 Z"
              fill="#235740"
            />

            {/* PAIR 2 (Mid-High) */}
            {/* Upper-Left Leaf */}
            <path
              d="M 32 38 C 12 50 8 74 26 80 C 38 68 38 52 32 38 Z"
              fill="#235740"
            />
            {/* Lower-Right Leaf */}
            <path
              d="M 46 54 C 74 42 94 56 88 74 C 68 80 54 68 46 54 Z"
              fill="#235740"
            />

            {/* PAIR 3 (Mid-Low) */}
            {/* Upper-Left Leaf */}
            <path
              d="M 58 72 C 34 84 30 108 50 114 C 64 100 66 84 58 72 Z"
              fill="#235740"
            />
            {/* Lower-Right Leaf */}
            <path
              d="M 76 90 C 106 78 124 92 118 112 C 96 116 84 104 76 90 Z"
              fill="#235740"
            />

            {/* PAIR 4 (Near Tip) */}
            {/* Upper-Left Leaf */}
            <path
              d="M 88 106 C 66 116 64 138 82 142 C 94 132 94 118 88 106 Z"
              fill="#235740"
            />
            {/* Lower-Right Leaf */}
            <path
              d="M 106 118 C 130 108 144 122 140 136 C 122 140 112 130 106 118 Z"
              fill="#235740"
            />

            {/* Terminal Tip Leaf */}
            <path
              d="M 124 130 C 142 126 156 138 152 148 C 136 148 128 140 124 130 Z"
              fill="#235740"
            />
          </svg>
        </div>
      </div>

      {/* Interactive Bottom Pile Click Hitbox (z-[16], scrolls with Hero) */}
      <div
        onClick={handlePileBlast}
        role="button"
        tabIndex={0}
        aria-label="Fallen leaves pile. Click to blast leaves across the floor!"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            handlePileBlast()
          }
        }}
        className="absolute bottom-0 left-0 z-[16] h-24 w-80 sm:w-96 cursor-pointer select-none transition-opacity hover:opacity-90 active:scale-95 group pointer-events-auto"
        title="Click the pile to blast leaves across the floor!"
      >
        <div className="absolute bottom-3 left-8 flex items-center gap-2 rounded-full bg-[#1b4533]/60 px-3 py-1 text-xs font-medium text-[#fee299] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 shadow-md">
          <span>🍂 Click to blast the pile!</span>
        </div>
      </div>
    </div>
  )
}
