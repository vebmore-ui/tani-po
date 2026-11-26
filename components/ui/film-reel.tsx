"use client"

import * as React from "react"
import Link from "next/link"

export interface FilmReelPhoto {
  id: string
  title: string
  category: string
  src: string
  year?: string
}

const REEL_PHOTOS: FilmReelPhoto[] = [
  {
    id: "01",
    title: "Chroma Flux — Visual Identity",
    category: "Brand Systems",
    src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=900&q=80",
    year: "2026",
  },
  {
    id: "02",
    title: "Mono Form — Typographic Study",
    category: "Editorial Design",
    src: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80",
    year: "2025",
  },
  {
    id: "03",
    title: "Folio 26 — Bound Catalog",
    category: "Print & Artifacts",
    src: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=900&q=80",
    year: "2025",
  },
  {
    id: "04",
    title: "Light Matrix — Kinetic Light Space",
    category: "Spatial Installation",
    src: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=900&q=80",
    year: "2026",
  },
  {
    id: "05",
    title: "Terra Packaging — Sustainable Form",
    category: "Tactile Packaging",
    src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    year: "2024",
  },
  {
    id: "06",
    title: "Synapse Motion — 3D Visuals",
    category: "Creative Technology",
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80",
    year: "2026",
  },
]

export default function FilmReel() {
  return (
    <div className="relative block w-full shrink-0 bg-[#fa5e13] rounded-xl shadow-2xl border-4 border-[#d84a07] overflow-visible py-4 px-2 sm:px-3 select-none min-h-max h-max" data-film-track>
      {/* Left Sprocket Perforations Track */}
      <div
        aria-hidden="true"
        className="absolute left-1.5 sm:left-2 top-0 bottom-0 w-3.5 sm:w-4 flex flex-col justify-between py-2 select-none pointer-events-none z-20"
      >
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="w-full h-3 sm:h-3.5 rounded-[2px] bg-[#fee299] shadow-inner mb-2.5"
          />
        ))}
      </div>

      {/* Right Sprocket Perforations Track */}
      <div
        aria-hidden="true"
        className="absolute right-1.5 sm:right-2 top-0 bottom-0 w-3.5 sm:w-4 flex flex-col justify-between py-2 select-none pointer-events-none z-20"
      >
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="w-full h-3 sm:h-3.5 rounded-[2px] bg-[#fee299] shadow-inner mb-2.5"
          />
        ))}
      </div>

      {/* Film Strip Header / Leader */}
      <div className="relative z-10 mx-6 sm:mx-8 mb-3 pb-2 border-b-2 border-[#141312] flex items-center justify-between text-[#fee299]">
        <span className="font-['Bebas_Neue',sans-serif] text-sm sm:text-base tracking-[0.2em] uppercase">
          35MM KODAK FILM · 400
        </span>
        <span className="font-mono text-[10px] sm:text-xs text-[#fee299]/90 font-bold">
          TC-2026
        </span>
      </div>

      {/* FILM FRAMES COLUMN (6 Photo Frames + Frame 07 Finale Button Frame) */}
      <div className="relative z-10 flex flex-col mx-5 sm:mx-7 gap-1">
        {REEL_PHOTOS.map((photo, index) => (
          <React.Fragment key={photo.id}>
            {/* Frame Card */}
            <div className="relative bg-[#141312] border-2 border-[#141312] rounded-[3px] overflow-hidden shadow-lg group">
              {/* Frame Stamp Bar */}
              <div className="flex items-center justify-between bg-[#141312] px-2.5 py-1 text-[9px] sm:text-[10px] font-mono text-[#fee299]/80 uppercase tracking-widest border-b border-[#fee299]/15">
                <span className="font-bold text-[#fee299]">FRAME {photo.id}</span>
                <span className="text-[#fee299]/70 font-medium">{photo.year || "2026"}</span>
              </div>

              {/* Photo Image */}
              <div className="relative w-full aspect-[4/3] bg-black/60 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading={index < 2 ? "eager" : "lazy"}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                {/* Frame Caption */}
                <div className="absolute bottom-2 left-2.5 right-2.5 pointer-events-none">
                  <span className="inline-block text-[9px] sm:text-[10px] uppercase font-mono font-bold tracking-wider text-[#fee299] bg-[#fa5e13] px-1.5 py-0.5 rounded-[2px] mb-1">
                    {photo.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-white leading-tight line-clamp-1">
                    {photo.title}
                  </h4>
                </div>
              </div>
            </div>

            {/* Horizontal Divider Bar Between Frames */}
            <div className="h-4 sm:h-5 w-full flex items-center justify-center my-0.5 select-none">
              <div className="w-full h-[2.5px] bg-[#141312]/40 rounded-full" />
            </div>
          </React.Fragment>
        ))}

        {/* FRAME 07: THE NEW WORLD BUTTON FINALE FRAME */}
        <div className="relative bg-[#141312] border-3 border-[#fee299] rounded-[4px] overflow-hidden shadow-2xl p-6 sm:p-8 text-center flex flex-col items-center justify-center my-2 min-h-[15rem] sm:min-h-[17rem]" data-film-finale>
          <div className="w-full flex items-center justify-center text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#fee299]/80 mb-4 border-b border-[#fee299]/20 pb-2">
            EXHIBITION ENTRANCE · FRAME 07 ★
          </div>

          <h3
            className="text-2xl sm:text-3xl font-black text-[#fee299] tracking-tight mb-2 leading-tight"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            Enter My World
          </h3>

          <p className="text-xs sm:text-sm text-neutral-200 mb-6 max-w-xs leading-relaxed">
            Step into the Curved 3D Graphic Design Gallery
          </p>

          <Link
            href="/gallery"
            className="group/btn relative z-30 inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 rounded-full bg-[#fa5e13] text-[#fee299] font-black text-sm sm:text-base uppercase tracking-wider shadow-2xl hover:bg-[#ff6f26] hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-[#fee299] pointer-events-auto focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#fee299]"
          >
            Enter My World →
          </Link>
        </div>
      </div>

      {/* Film Strip Footer / Tail */}
      <div className="relative z-10 mx-6 sm:mx-8 mt-4 pt-2 border-t-2 border-[#141312] text-center text-[#fee299]">
        <p className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#fee299]/80">
          ★ END OF ROLL · TANISHA CHATTERJEE 2026 ★
        </p>
      </div>
    </div>
  )
}
