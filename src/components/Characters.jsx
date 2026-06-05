// 치치미오 캐릭터 일러스트
//
// ▸ CharacterFigure : 실제 일러스트(이미지)가 있으면 이미지를, 없으면 아래 임시 SVG를 렌더링.
//   디자인팀은 src/data/characters.js 의 image 경로만 채우면 됩니다. (코드 수정 불필요)
//
// ▸ 아래 Chichi / Mio : 이미지가 없을 때 쓰는 임시 인라인 SVG (부드러운 차콜 + 골드 눈).

import { characters } from '../data/characters.js'

const goldEye = (cx, cy, r = 13) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill="#E7C277" />
    <circle cx={cx} cy={cy} r={r} fill="url(#eyeGlow)" />
    <circle cx={cx - r * 0.28} cy={cy - r * 0.3} r={r * 0.32} fill="#FFF6E2" />
    <circle cx={cx + r * 0.25} cy={cy + r * 0.28} r={r * 0.16} fill="#FFFFFF" opacity="0.8" />
  </g>
)

function Defs() {
  return (
    <defs>
      <radialGradient id="eyeGlow" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stopColor="#FCEFC9" />
        <stop offset="55%" stopColor="#E7C277" />
        <stop offset="100%" stopColor="#C9963B" />
      </radialGradient>
      <linearGradient id="bodyChichi" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#454039" />
        <stop offset="100%" stopColor="#2B2622" />
      </linearGradient>
      <linearGradient id="bodyMio" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3E3A36" />
        <stop offset="100%" stopColor="#23201D" />
      </linearGradient>
    </defs>
  )
}

// 치치 — 아기 까마귀
export function Chichi({ className = '' }) {
  return (
    <svg viewBox="0 0 240 240" className={className} role="img" aria-label="아기 까마귀 치치">
      <Defs />
      {/* tail */}
      <path d="M150 168c34 6 58 30 60 50-22-2-44-12-58-30z" fill="url(#bodyChichi)" />
      {/* body */}
      <ellipse cx="116" cy="150" rx="62" ry="64" fill="url(#bodyChichi)" />
      {/* belly sheen */}
      <ellipse cx="104" cy="160" rx="34" ry="40" fill="#fff" opacity="0.05" />
      {/* head */}
      <circle cx="116" cy="92" r="56" fill="url(#bodyChichi)" />
      {/* little tuft */}
      <path d="M116 36c6-16 18-22 22-18-2 10-8 16-10 22z" fill="url(#bodyChichi)" />
      <path d="M116 36c-4-16-16-22-20-18 2 10 7 16 9 22z" fill="url(#bodyChichi)" />
      {/* wings */}
      <path d="M58 150c-20 4-30 22-28 40 16-2 30-14 36-28z" fill="#1f1c19" />
      <path d="M174 150c20 4 30 22 28 40-16-2-30-14-36-28z" fill="#1f1c19" />
      {/* eyes */}
      {goldEye(96, 90, 15)}
      {goldEye(140, 90, 15)}
      {/* beak */}
      <path d="M112 108c8 0 28 6 28 14s-20 12-28 12c-6 0-8-4-8-13s2-13 8-13z" fill="#E9A23B" />
      <path d="M112 122c8 0 24 2 28 4-4 4-18 8-28 8-6 0-8-3-8-7s2-5 8-5z" fill="#C9822A" />
      {/* cheek blush */}
      <ellipse cx="74" cy="108" rx="11" ry="7" fill="#F6C9C0" opacity="0.7" />
      <ellipse cx="158" cy="108" rx="11" ry="7" fill="#F6C9C0" opacity="0.7" />
      {/* feet */}
      <path d="M98 210v18M108 210v18" stroke="#E9A23B" strokeWidth="6" strokeLinecap="round" />
      <path d="M132 210v18M142 210v18" stroke="#E9A23B" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

// 미오 — 아기 고양이
export function Mio({ className = '' }) {
  return (
    <svg viewBox="0 0 240 240" className={className} role="img" aria-label="아기 고양이 미오">
      <Defs />
      {/* tail */}
      <path d="M170 178c40 0 60 18 58 44-26-4-46-16-58-34z" fill="url(#bodyMio)" />
      {/* body */}
      <ellipse cx="120" cy="156" rx="60" ry="60" fill="url(#bodyMio)" />
      <ellipse cx="110" cy="166" rx="32" ry="38" fill="#fff" opacity="0.05" />
      {/* head */}
      <circle cx="120" cy="98" r="58" fill="url(#bodyMio)" />
      {/* ears */}
      <path d="M74 56c-4-28 4-36 8-36 8 8 18 24 22 36z" fill="url(#bodyMio)" />
      <path d="M166 56c4-28-4-36-8-36-8 8-18 24-22 36z" fill="url(#bodyMio)" />
      <path d="M80 50c-2-14 2-18 4-18 4 5 9 14 11 20z" fill="#F4B9AE" opacity="0.75" />
      <path d="M160 50c2-14-2-18-4-18-4 5-9 14-11 20z" fill="#F4B9AE" opacity="0.75" />
      {/* eyes */}
      {goldEye(98, 96, 15)}
      {goldEye(142, 96, 15)}
      {/* nose */}
      <path d="M120 112l7 7c0 4-3 7-7 7s-7-3-7-7z" fill="#F19E92" />
      {/* mouth */}
      <path d="M120 126c0 6-6 9-11 7M120 126c0 6 6 9 11 7" stroke="#1f1c19" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* whiskers */}
      <path d="M70 110h-26M72 122l-24 6M170 110h26M168 122l24 6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
      {/* cheek blush */}
      <ellipse cx="80" cy="116" rx="11" ry="7" fill="#F6C9C0" opacity="0.7" />
      <ellipse cx="160" cy="116" rx="11" ry="7" fill="#F6C9C0" opacity="0.7" />
      {/* paws */}
      <ellipse cx="100" cy="210" rx="14" ry="11" fill="url(#bodyMio)" />
      <ellipse cx="140" cy="210" rx="14" ry="11" fill="url(#bodyMio)" />
    </svg>
  )
}

// 임시 SVG 매핑 (이미지가 없을 때 사용)
const FALLBACK_ART = { chichi: Chichi, mio: Mio }

// 캐릭터 렌더러 — 이미지가 있으면 <img>, 없으면 임시 SVG
// 사용: <CharacterFigure name="chichi" className="w-1/2 animate-float" />
export function CharacterFigure({ name, className = '' }) {
  const c = characters[name] || {}

  if (c.image) {
    return (
      <img
        src={c.image}
        alt={c.imageAlt || c.name || name}
        className={className}
        loading="lazy"
      />
    )
  }

  const Art = FALLBACK_ART[c.fallback || name] || Chichi
  return <Art className={className} />
}
