// 별빛 · 음표 장식 요소

export function Star({ className = '', size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 1.5c.6 4.8 2.7 6.9 7.5 7.5-4.8.6-6.9 2.7-7.5 7.5-.6-4.8-2.7-6.9-7.5-7.5C9.3 8.4 11.4 6.3 12 1.5z"
        fill="currentColor"
      />
    </svg>
  )
}

export function Note({ className = '', size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M9 17.5V6.2l9-1.7v9.2M9 17.5a2.5 2.5 0 11-2.5-2.5A2.5 2.5 0 019 17.5zm9-4.3a2.5 2.5 0 11-2.5-2.5 2.5 2.5 0 012.5 2.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// 배경에 흩뿌려진 별/음표 무리
export function FloatingDecor() {
  const items = [
    { Cmp: Star, top: '12%', left: '8%', size: 18, delay: '0s', cls: 'text-gold-soft' },
    { Cmp: Star, top: '24%', left: '88%', size: 26, delay: '1.1s', cls: 'text-gold' },
    { Cmp: Note, top: '64%', left: '6%', size: 22, delay: '0.6s', cls: 'text-apricot' },
    { Cmp: Star, top: '72%', left: '92%', size: 16, delay: '1.6s', cls: 'text-gold-soft' },
    { Cmp: Note, top: '40%', left: '94%', size: 20, delay: '0.3s', cls: 'text-blush' },
    { Cmp: Star, top: '84%', left: '46%', size: 14, delay: '2s', cls: 'text-gold-soft' },
  ]
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((it, i) => (
        <span
          key={i}
          className={`absolute animate-twinkle ${it.cls}`}
          style={{ top: it.top, left: it.left, animationDelay: it.delay }}
        >
          <it.Cmp size={it.size} />
        </span>
      ))}
    </div>
  )
}
