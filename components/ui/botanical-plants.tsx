"use client"

import * as React from "react"

export default function BotanicalPlants() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 z-10 h-44 w-64 select-none overflow-hidden sm:h-52 sm:w-80 md:h-56 md:w-96"
    >
      <svg
        viewBox="0 0 340 220"
        className="h-full w-full object-contain object-bottom"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="poppy-pink" cx="0.5" cy="0.58" r="0.58">
            <stop offset="0" stopColor="#fce7f3" />
            <stop offset="0.48" stopColor="#f9a8d4" />
            <stop offset="0.82" stopColor="#f472b6" />
            <stop offset="1" stopColor="#ec4899" stopOpacity="0.88" />
          </radialGradient>
          <radialGradient id="poppy-pink-deep" cx="0.5" cy="0.55" r="0.6">
            <stop offset="0" stopColor="#fdf2f8" />
            <stop offset="0.55" stopColor="#f472b6" />
            <stop offset="1" stopColor="#db2777" stopOpacity="0.9" />
          </radialGradient>
          <radialGradient id="daisy-coral" cx="0.5" cy="0.65" r="0.6">
            <stop offset="0" stopColor="#e88a7f" />
            <stop offset="0.7" stopColor="#d96e64" />
            <stop offset="1" stopColor="#bf564d" stopOpacity="0.9" />
          </radialGradient>
          <radialGradient id="pollen-lime" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#f7fee7" />
            <stop offset="0.6" stopColor="#d9f99d" />
            <stop offset="1" stopColor="#a3e635" />
          </radialGradient>
          <filter id="soft-petal" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="0.9" />
          </filter>
        </defs>

        {/* Left Foliage & Branching Stems Clustered in Corner */}
        <g opacity="0.9">
          <path d="M26 226 Q32 145 18 82" stroke="#536e3d" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M26 226 Q42 150 92 78" stroke="#5a7642" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M44 176 Q14 148 8 118" stroke="#5b7843" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M52 156 Q80 132 104 120" stroke="#536e3d" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M62 226 Q56 172 64 134" stroke="#648349" strokeWidth="2" strokeLinecap="round" />

          {/* Slender Olive/Sage Leaves Grouped Tightly Around Stems */}
          <ellipse cx="14" cy="146" rx="5" ry="13" transform="rotate(-32 14 146)" fill="#4d6738" />
          <ellipse cx="38" cy="152" rx="4.5" ry="12" transform="rotate(28 38 152)" fill="#5d7b44" />
          <ellipse cx="16" cy="182" rx="5.5" ry="14" transform="rotate(-44 16 182)" fill="#496135" />
          <ellipse cx="44" cy="192" rx="5" ry="13" transform="rotate(35 44 192)" fill="#56723f" />
          <ellipse cx="64" cy="176" rx="4.5" ry="12" transform="rotate(22 64 176)" fill="#4d6738" />
          <ellipse cx="52" cy="126" rx="4" ry="11" transform="rotate(-24 52 126)" fill="#5a7642" />
          <ellipse cx="88" cy="128" rx="4.2" ry="10.5" transform="rotate(42 88 128)" fill="#628047" />
          <ellipse cx="32" cy="116" rx="4" ry="10" transform="rotate(-18 32 116)" fill="#4c6637" />
          <ellipse cx="68" cy="108" rx="4" ry="10" transform="rotate(14 68 108)" fill="#597641" />
          <ellipse cx="8" cy="158" rx="4" ry="11" transform="rotate(-50 8 158)" fill="#587440" />
        </g>

        {/* Two Coral/Dusty-Rose Daisies Peeking Higher on Left */}
        <g transform="translate(18, 78)" filter="url(#soft-petal)">
          <ellipse cx="-14" cy="-6" rx="8" ry="16" transform="rotate(-42 -14 -6)" fill="url(#daisy-coral)" />
          <ellipse cx="0" cy="-14" rx="8" ry="17" fill="url(#daisy-coral)" />
          <ellipse cx="13" cy="-7" rx="8" ry="16" transform="rotate(38 13 -7)" fill="url(#daisy-coral)" />
          <ellipse cx="-8" cy="-11" rx="7" ry="15" transform="rotate(-20 -8 -11)" fill="#ea9389" opacity="0.7" />
          <ellipse cx="7" cy="-11" rx="7" ry="15" transform="rotate(18 7 -11)" fill="#ea9389" opacity="0.7" />
          <ellipse cx="0" cy="2" rx="8" ry="5" fill="#6b3430" opacity="0.75" />
        </g>

        <g transform="translate(94, 72)" filter="url(#soft-petal)">
          <ellipse cx="-14" cy="-5" rx="8" ry="15" transform="rotate(-44 -14 -5)" fill="url(#daisy-coral)" />
          <ellipse cx="0" cy="-14" rx="8" ry="17" fill="url(#daisy-coral)" />
          <ellipse cx="14" cy="-5" rx="8" ry="15" transform="rotate(44 14 -5)" fill="url(#daisy-coral)" />
          <ellipse cx="-7" cy="-10" rx="7" ry="15" transform="rotate(-20 -7 -10)" fill="#ed9b91" opacity="0.72" />
          <ellipse cx="7" cy="-10" rx="7" ry="15" transform="rotate(20 7 -10)" fill="#ed9b91" opacity="0.72" />
          <ellipse cx="0" cy="2" rx="8.5" ry="5" fill="#6b3430" opacity="0.75" />
        </g>

        {/* Stems for Clustered Luminous Pink Poppies */}
        <path d="M126 226 Q116 178 102 150" stroke="#76a03b" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M174 226 Q172 168 164 118" stroke="#7da83f" strokeWidth="2.7" strokeLinecap="round" />
        <path d="M204 226 Q216 186 226 164" stroke="#76a03b" strokeWidth="2.8" strokeLinecap="round" />

        {/* Upper Center Pink Poppy */}
        <g transform="translate(164, 106)" filter="url(#soft-petal)">
          <path d="M-32 -12 C-38 -2 -26 20 0 22 C26 20 38 -2 32 -12 C22 -2 8 -6 0 -10 C-8 -6 -22 -2 -32 -12 Z" fill="url(#poppy-pink)" />
          <ellipse cx="-14" cy="-2" rx="19" ry="16" fill="url(#poppy-pink-deep)" opacity="0.88" />
          <ellipse cx="14" cy="-2" rx="19" ry="16" fill="url(#poppy-pink)" opacity="0.92" />
          <ellipse cx="0" cy="4" rx="21" ry="15" fill="#fce7f3" opacity="0.65" />
          <ellipse cx="0" cy="3" rx="8" ry="5.5" fill="url(#pollen-lime)" />
          <circle cx="-3" cy="2" r="1.1" fill="#84cc16" />
          <circle cx="3" cy="3" r="1.1" fill="#84cc16" />
          <circle cx="0" cy="5" r="1.1" fill="#84cc16" />
        </g>

        {/* Foreground Left Pink Poppy (Large, Lush) */}
        <g transform="translate(96, 152)" filter="url(#soft-petal)">
          <ellipse cx="-18" cy="-8" rx="22" ry="20" transform="rotate(-14 -18 -8)" fill="url(#poppy-pink-deep)" />
          <ellipse cx="18" cy="-10" rx="22" ry="20" transform="rotate(14 18 -10)" fill="url(#poppy-pink)" />
          <ellipse cx="-12" cy="10" rx="24" ry="19" transform="rotate(-8 -12 10)" fill="url(#poppy-pink)" />
          <ellipse cx="14" cy="10" rx="22" ry="19" transform="rotate(8 14 10)" fill="#f9a8d4" />
          <ellipse cx="0" cy="0" rx="21" ry="16" fill="#fdf2f8" opacity="0.72" />
          <circle cx="0" cy="0" r="10.5" fill="url(#pollen-lime)" />
          <circle cx="-4" cy="-3" r="1.3" fill="#84cc16" />
          <circle cx="4" cy="-2" r="1.3" fill="#84cc16" />
          <circle cx="0" cy="4" r="1.3" fill="#84cc16" />
          <circle cx="5" cy="3" r="1.1" fill="#a3e635" />
          <circle cx="-4" cy="4" r="1.1" fill="#a3e635" />
        </g>

        {/* Foreground Right Pink Poppy (Clustered beside left poppy) */}
        <g transform="translate(226, 166)" filter="url(#soft-petal)">
          <ellipse cx="-18" cy="-8" rx="22" ry="19" transform="rotate(-12 -18 -8)" fill="url(#poppy-pink)" />
          <ellipse cx="18" cy="-6" rx="23" ry="19" transform="rotate(15 18 -6)" fill="url(#poppy-pink-deep)" />
          <ellipse cx="-10" cy="12" rx="22" ry="18" fill="url(#poppy-pink-deep)" />
          <ellipse cx="12" cy="12" rx="22" ry="18" fill="url(#poppy-pink)" />
          <ellipse cx="0" cy="2" rx="20" ry="15" fill="#fdf2f8" opacity="0.72" />
          <circle cx="0" cy="2" r="10" fill="url(#pollen-lime)" />
          <circle cx="-4" cy="-1" r="1.2" fill="#84cc16" />
          <circle cx="4" cy="0" r="1.2" fill="#84cc16" />
          <circle cx="0" cy="6" r="1.2" fill="#84cc16" />
          <circle cx="-3" cy="5" r="1" fill="#a3e635" />
        </g>
      </svg>
    </div>
  )
}
