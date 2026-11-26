"use client"

import * as React from "react"

interface FloatingPetal {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  size: number
  type: "leaf" | "petal" | "flower"
  color: string
  angle: number
  angularVelocity: number
}

const PETAL_COLORS = ["#fa5e13", "#ff7a33", "#e0500d", "#235740", "#2d6f52", "#1b4533"]

function drawFlowerOrPetal(ctx: CanvasRenderingContext2D, size: number, type: "leaf" | "petal" | "flower", color: string) {
  ctx.fillStyle = color

  if (type === "flower") {
    // 5-petal flower with center
    const petals = 5
    for (let i = 0; i < petals; i++) {
      ctx.save()
      ctx.rotate((i * Math.PI * 2) / petals)
      ctx.beginPath()
      ctx.ellipse(0, -size * 0.45, size * 0.28, size * 0.45, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
    // Flower center
    ctx.fillStyle = "#fa5e13"
    ctx.beginPath()
    ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2)
    ctx.fill()
  } else if (type === "petal") {
    // Single organic petal
    ctx.beginPath()
    ctx.moveTo(0, -size * 0.5)
    ctx.bezierCurveTo(size * 0.4, -size * 0.2, size * 0.35, size * 0.35, 0, size * 0.5)
    ctx.bezierCurveTo(-size * 0.35, size * 0.35, -size * 0.4, -size * 0.2, 0, -size * 0.5)
    ctx.fill()
  } else {
    // 2D leaf
    const w = size * 0.38
    const h = size * 1.2
    ctx.beginPath()
    ctx.moveTo(0, -h * 0.5)
    ctx.bezierCurveTo(-w * 1.2, -h * 0.15, -w * 0.95, h * 0.3, 0, h * 0.5)
    ctx.bezierCurveTo(w * 0.95, h * 0.3, w * 1.2, -h * 0.15, 0, -h * 0.5)
    ctx.fill()
  }
}

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const [progress, setProgress] = React.useState(0)
  const [isDone, setIsDone] = React.useState(false)
  const [hidden, setHidden] = React.useState(false)

  // Floating particles flowing towards the right
  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let rafId: number
    const w = (canvas.width = window.innerWidth)
    const h = (canvas.height = window.innerHeight)

    const particles: FloatingPetal[] = []
    const types: ("leaf" | "petal" | "flower")[] = ["leaf", "petal", "flower"]

    // Seed particles flowing to the right
    for (let i = 0; i < 35; i++) {
      particles.push({
        id: i,
        x: Math.random() * w,
        y: Math.random() * h,
        vx: 1.8 + Math.random() * 2.5, // moving to the right
        vy: (Math.random() - 0.45) * 0.8,
        size: 14 + Math.random() * 16,
        type: types[Math.floor(Math.random() * types.length)],
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        angle: Math.random() * Math.PI * 2,
        angularVelocity: (Math.random() - 0.5) * 0.04,
      })
    }

    const loop = () => {
      ctx.clearRect(0, 0, w, h)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy + Math.sin(p.x * 0.015) * 0.5
        p.angle += p.angularVelocity

        // Wrap around left to right
        if (p.x > w + 40) {
          p.x = -40
          p.y = Math.random() * h
        }
        if (p.y > h + 40) p.y = -40
        if (p.y < -40) p.y = h + 40

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.angle)
        drawFlowerOrPetal(ctx, p.size, p.type, p.color)
        ctx.restore()
      })

      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)

    return () => cancelAnimationFrame(rafId)
  }, [])

  // Progress counter simulation (smooth count to 100%)
  React.useEffect(() => {
    const start = performance.now()
    const duration = 1800 // 1.8s load

    const timer = setInterval(() => {
      const elapsed = performance.now() - start
      const current = Math.min(100, Math.floor((elapsed / duration) * 100))
      setProgress(current)

      if (current >= 100) {
        clearInterval(timer)
        setTimeout(() => {
          setIsDone(true)
          if (onComplete) onComplete()
          setTimeout(() => setHidden(true), 750)
        }, 250)
      }
    }, 25)

    return () => clearInterval(timer)
  }, [onComplete])

  if (hidden) return null

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#fee299] transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        isDone ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
      aria-label="Loading portfolio"
    >
      {/* Floating Petals, Flowers and Leaves flowing to the right */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
      />

      {/* Center Branding & Progress */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Digits and % */}
        <div
          className="font-['Bebas_Neue',sans-serif] text-[#fa5e13] text-7xl sm:text-9xl md:text-[10rem] font-bold tracking-tight leading-none select-none drop-shadow-xs"
        >
          {progress}
          <span className="text-4xl sm:text-6xl md:text-7xl ml-1">%</span>
        </div>

        {/* Orange Progress Line */}
        <div className="relative mt-4 h-[3px] w-56 sm:w-72 md:w-80 rounded-full bg-[#fa5e13]/25 overflow-hidden">
          <div
            className="h-full bg-[#fa5e13] rounded-full transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-5 text-[#fa5e13] font-semibold text-xs uppercase tracking-[0.28em] select-none">
          Loading Portfolio · 2026
        </p>
      </div>
    </div>
  )
}
