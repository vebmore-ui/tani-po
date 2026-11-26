"use client"

import * as React from "react"

export default function BotanicalPlants() {
  return (
    <div
      aria-hidden="true"
      className="absolute bottom-0 left-0 z-10 pointer-events-none select-none overflow-hidden h-28 sm:h-32 md:h-36 w-full max-w-2xl opacity-95"
    >
      <svg
        viewBox="0 0 680 160"
        className="w-full h-full object-contain object-bottom"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* STEM 1 (Far Left — Pink Blossom) */}
        <path d="M 30 160 Q 45 95 75 55" stroke="#1b4533" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 40 125 C 20 115 18 135 34 142 C 46 138 46 130 40 125 Z" fill="#235740" />
        <path d="M 50 105 C 70 95 74 115 56 122 C 48 116 46 110 50 105 Z" fill="#235740" />
        <path d="M 58 80 C 40 70 38 90 54 96 C 64 92 64 85 58 80 Z" fill="#235740" />
        {/* Pink Flower at tip */}
        <g transform="translate(75, 55)">
          <ellipse cx="-7" cy="-4" rx="6" ry="8" transform="rotate(-30 -7 -4)" fill="#ec4899" />
          <ellipse cx="7" cy="-4" rx="6" ry="8" transform="rotate(30 7 -4)" fill="#ec4899" />
          <ellipse cx="0" cy="-8" rx="6" ry="8" fill="#f472b6" />
          <circle cx="0" cy="-2" r="3.5" fill="#fee299" />
        </g>

        {/* STEM 2 (Short Orange Poppy) */}
        <path d="M 110 160 Q 120 110 145 70" stroke="#1b4533" strokeWidth="4" strokeLinecap="round" />
        <path d="M 116 135 C 95 125 90 145 110 152 C 122 145 122 138 116 135 Z" fill="#235740" />
        <path d="M 125 115 C 148 105 152 125 132 132 C 122 125 120 118 125 115 Z" fill="#235740" />
        <path d="M 132 90 C 112 80 108 100 126 106 C 136 102 136 94 132 90 Z" fill="#235740" />
        {/* Orange Poppy */}
        <g transform="translate(145, 70)">
          <ellipse cx="-8" cy="-5" rx="6.5" ry="9" transform="rotate(-35 -8 -5)" fill="#fa5e13" />
          <ellipse cx="8" cy="-5" rx="6.5" ry="9" transform="rotate(35 8 -5)" fill="#fa5e13" />
          <ellipse cx="0" cy="-9" rx="6.5" ry="9" fill="#e0500d" />
          <circle cx="0" cy="-3" r="4" fill="#fee299" />
        </g>

        {/* STEM 3 (Mid-Left — Vibrant Soft Pink Bell Flower) */}
        <path d="M 195 160 Q 210 90 235 45" stroke="#1b4533" strokeWidth="4" strokeLinecap="round" />
        <path d="M 202 135 C 180 125 176 148 196 155 C 208 148 208 140 202 135 Z" fill="#235740" />
        <path d="M 212 110 C 235 100 240 120 220 128 C 210 120 208 112 212 110 Z" fill="#235740" />
        <path d="M 220 80 C 198 70 195 92 214 98 C 224 94 224 85 220 80 Z" fill="#235740" />
        <path d="M 228 62 C 248 55 250 72 234 78 C 226 72 225 65 228 62 Z" fill="#235740" />
        {/* Multi-petal Pink Blossom */}
        <g transform="translate(235, 45)">
          <ellipse cx="-9" cy="-5" rx="6.5" ry="9.5" transform="rotate(-40 -9 -5)" fill="#fb7185" />
          <ellipse cx="9" cy="-5" rx="6.5" ry="9.5" transform="rotate(40 9 -5)" fill="#fb7185" />
          <ellipse cx="-4" cy="-11" rx="6" ry="9" transform="rotate(-15 -4 -11)" fill="#f472b6" />
          <ellipse cx="4" cy="-11" rx="6" ry="9" transform="rotate(15 4 -11)" fill="#f472b6" />
          <circle cx="0" cy="-4" r="4" fill="#fee299" />
        </g>

        {/* STEM 4 (Center Low Sprout — Beige & Coral Pink Flower) */}
        <path d="M 290 160 Q 300 120 320 85" stroke="#1b4533" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 295 140 C 275 130 272 150 290 156 C 300 150 300 142 295 140 Z" fill="#235740" />
        <path d="M 305 120 C 326 112 328 130 312 136 C 304 130 302 122 305 120 Z" fill="#235740" />
        <path d="M 312 100 C 295 92 292 110 308 115 C 316 110 316 104 312 100 Z" fill="#235740" />
        {/* Pink & Orange Dual Blossom */}
        <g transform="translate(320, 85)">
          <ellipse cx="-6" cy="-4" rx="5.5" ry="8" transform="rotate(-30 -6 -4)" fill="#fa5e13" />
          <ellipse cx="6" cy="-4" rx="5.5" ry="8" transform="rotate(30 6 -4)" fill="#ec4899" />
          <circle cx="0" cy="-3" r="3.5" fill="#fee299" />
        </g>

        {/* STEM 5 (Center-Right — Soft Pink Floral Arch) */}
        <path d="M 375 160 Q 395 105 430 65" stroke="#1b4533" strokeWidth="4" strokeLinecap="round" />
        <path d="M 382 135 C 360 125 358 145 378 152 C 388 145 388 138 382 135 Z" fill="#235740" />
        <path d="M 395 115 C 418 105 422 125 402 132 C 392 125 390 118 395 115 Z" fill="#235740" />
        <path d="M 406 90 C 385 80 382 100 400 106 C 410 100 410 94 406 90 Z" fill="#235740" />
        <path d="M 418 75 C 438 68 440 85 424 90 C 418 84 416 78 418 75 Z" fill="#235740" />
        {/* Pink Flower at tip */}
        <g transform="translate(430, 65)">
          <ellipse cx="-7" cy="-5" rx="6" ry="8.5" transform="rotate(-32 -7 -5)" fill="#f472b6" />
          <ellipse cx="7" cy="-5" rx="6" ry="8.5" transform="rotate(32 7 -5)" fill="#f472b6" />
          <ellipse cx="0" cy="-9" rx="6" ry="8.5" fill="#f43f5e" />
          <circle cx="0" cy="-3" r="3.5" fill="#fee299" />
        </g>

        {/* STEM 6 (Right Sprout — Orange Blossom) */}
        <path d="M 480 160 Q 495 125 520 90" stroke="#1b4533" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 486 142 C 468 135 465 152 482 158 C 490 152 490 145 486 142 Z" fill="#235740" />
        <path d="M 498 125 C 518 118 520 135 504 140 C 496 135 495 128 498 125 Z" fill="#235740" />
        <path d="M 508 105 C 490 98 488 115 504 120 C 512 115 512 108 508 105 Z" fill="#235740" />
        {/* Orange Flower */}
        <g transform="translate(520, 90)">
          <ellipse cx="-5" cy="-3.5" rx="5" ry="7" transform="rotate(-28 -5 -3.5)" fill="#fa5e13" />
          <ellipse cx="5" cy="-3.5" rx="5" ry="7" transform="rotate(28 5 -3.5)" fill="#fa5e13" />
          <circle cx="0" cy="-2" r="3" fill="#fee299" />
        </g>

        {/* STEM 7 (Far Right Accent — Rose Pink Bud) */}
        <path d="M 565 160 Q 578 135 600 110" stroke="#1b4533" strokeWidth="3" strokeLinecap="round" />
        <path d="M 572 145 C 555 138 552 154 568 160 C 576 155 576 148 572 145 Z" fill="#235740" />
        <path d="M 584 130 C 602 122 604 138 590 144 C 582 138 580 132 584 130 Z" fill="#235740" />
        <circle cx="600" cy="110" r="4.5" fill="#ec4899" />
        <circle cx="600" cy="110" r="2" fill="#fee299" />
      </svg>
    </div>
  )
}
