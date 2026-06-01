import { songs, links } from './data/songs.js'
import { Chichi, Mio } from './components/Characters.jsx'
import { Star, Note, FloatingDecor } from './components/Decor.jsx'
import SongCard from './components/SongCard.jsx'

/* ── 작은 공용 아이콘들 ───────────────────────────── */
function YoutubeIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23 7.5a3 3 0 00-2.1-2.1C19 4.8 12 4.8 12 4.8s-7 0-8.9.6A3 3 0 001 7.5 31 31 0 00.5 12 31 31 0 001 16.5a3 3 0 002.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 002.1-2.1A31 31 0 0023.5 12 31 31 0 0023 7.5zM9.7 15.4V8.6l6 3.4z" />
    </svg>
  )
}
function InstagramIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

/* ── 헤더 ─────────────────────────────────────────── */
function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-ivory/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#top" className="flex items-center gap-2.5">
          <img src="/logo.svg" alt="CHICHI MIO" className="h-9 w-9" />
          <span className="font-display text-xl font-bold tracking-tight text-ink">치치미오</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-ink/70 md:flex">
          <a href="#characters" className="transition-colors hover:text-ink">캐릭터</a>
          <a href="#songs" className="transition-colors hover:text-ink">동요</a>
          <a href="#world" className="transition-colors hover:text-ink">브랜드</a>
          <a href="#youtube" className="transition-colors hover:text-ink">유튜브</a>
        </nav>
        <a href={links.youtube} target="_blank" rel="noopener noreferrer" className="btn-gold px-5 py-2.5 text-sm">
          <YoutubeIcon size={18} /> 채널 보기
        </a>
      </div>
    </header>
  )
}

/* ── 1. Hero ──────────────────────────────────────── */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-dreamy">
      <FloatingDecor />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-16 md:grid-cols-2 md:pb-28 md:pt-24">
        {/* 카피 */}
        <div className="animate-fade-up text-center md:text-left">
          <span className="section-eyebrow">
            <Star size={15} /> Kids Song & Character Brand
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.2] text-ink sm:text-5xl md:text-[3.4rem]">
            반짝이는 눈을 가진<br />
            작은 친구들,<br />
            <span className="bg-gradient-to-r from-gold to-apricot bg-clip-text text-transparent">
              치치와 미오
            </span>
            의 노래 세상
          </h1>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-ink/65 md:mx-0">
            귀여운 까마귀 치치와 고양이 미오가 다양한 친구들과 함께
            노래하고 배우는 프리미엄 키즈 동요 콘텐츠 브랜드입니다.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <a href="#songs" className="btn-primary">
              <Note size={18} /> 노래 보러가기
            </a>
            <a href="#characters" className="btn-ghost">캐릭터 만나기</a>
          </div>
        </div>

        {/* 비주얼 */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-square">
            {/* soft glow disc */}
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-white/80 to-cream/40 shadow-soft-lg" />
            <div className="absolute inset-0 rounded-full ring-1 ring-gold/15" />
            {/* 캐릭터 */}
            <Mio className="absolute bottom-2 left-0 w-1/2 animate-float-slow drop-shadow-[0_18px_24px_rgba(80,60,40,0.18)]" />
            <Chichi className="absolute right-0 top-2 w-1/2 animate-float drop-shadow-[0_18px_24px_rgba(80,60,40,0.18)]" />
            {/* sparkles */}
            <Star className="absolute right-6 top-0 animate-twinkle text-gold" size={26} />
            <Star className="absolute bottom-8 left-2 animate-twinkle text-gold-soft" size={18} />
          </div>
        </div>
      </div>
      {/* bottom curve */}
      <div className="h-10 w-full rounded-t-[50%] bg-ivory" />
    </section>
  )
}

/* ── 2. 캐릭터 ────────────────────────────────────── */
function CharacterCard({ Art, name, en, lines, tone }) {
  return (
    <article className={`card group relative overflow-hidden p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-lg`}>
      <div className={`absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${tone} opacity-50 blur-2xl transition-opacity group-hover:opacity-70`} />
      <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <div className="w-36 shrink-0">
          <div className={`rounded-4xl bg-gradient-to-br ${tone} p-3 shadow-inner`}>
            <Art className="w-full animate-float-slow" />
          </div>
        </div>
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">{en}</p>
          <h3 className="mt-1 font-display text-2xl font-bold text-ink">{name}</h3>
          <div className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-ink/65">
            {lines.map((l, i) => (
              <p key={i}>{l}</p>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

function Characters() {
  return (
    <section id="characters" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="mb-12 text-center">
        <span className="section-eyebrow"><Star size={15} /> Meet the friends</span>
        <h2 className="mt-5 font-display text-3xl font-bold text-ink sm:text-4xl">치치와 미오를 소개해요</h2>
      </div>
      <div className="grid gap-7 md:grid-cols-2">
        <CharacterCard
          Art={Chichi}
          name="깜장 까마귀 치치"
          en="CHICHI"
          tone="from-[#F6E2B8] to-[#E9CB8A]"
          lines={[
            '호기심 많고 용감한 작은 친구.',
            '반짝이는 황금빛 눈으로',
            '세상의 재미있는 것들을 발견해요.',
          ]}
        />
        <CharacterCard
          Art={Mio}
          name="깜장 고양이 미오"
          en="MIO"
          tone="from-[#E8DEF1] to-[#CDBFE2]"
          lines={[
            '조용하지만 사랑스러운 친구.',
            '밤하늘처럼 부드러운 털과',
            '반짝이는 눈을 가진 노래 친구예요.',
          ]}
        />
      </div>
    </section>
  )
}

/* ── 3. 동요 미리보기 ─────────────────────────────── */
function Songs() {
  return (
    <section id="songs" className="relative bg-dreamy py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-12 text-center">
          <span className="section-eyebrow"><Note size={15} /> Song Preview</span>
          <h2 className="mt-5 font-display text-3xl font-bold text-ink sm:text-4xl">치치미오 동요 미리보기</h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-ink/60">
            각 카드는 실제 유튜브 영상으로 하나씩 연결될 예정이에요.
            마음에 드는 노래를 골라 따라 불러보세요.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {songs.map((song, i) => (
            <SongCard key={song.id} song={song} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 4. 브랜드 월드 ───────────────────────────────── */
function BrandWorld() {
  const items = [
    { emoji: '🧸', label: '캐릭터 굿즈' },
    { emoji: '🧵', label: '아이 옷 자수' },
    { emoji: '🪆', label: '인형' },
    { emoji: '📖', label: '그림책' },
    { emoji: '🎬', label: '애니메이션' },
  ]
  return (
    <section id="world" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="card relative overflow-hidden px-7 py-14 text-center md:px-16 md:py-20">
        <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-blush/40 blur-3xl" />
        <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-peach/40 blur-3xl" />
        <div className="relative">
          <span className="section-eyebrow"><Star size={15} /> Brand World</span>
          <h2 className="mx-auto mt-5 max-w-xl font-display text-3xl font-bold leading-snug text-ink sm:text-4xl">
            노래에서 시작되는 작은 세계
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink/65">
            치치미오는 동요 영상뿐 아니라 캐릭터 굿즈, 아이 옷 자수, 인형, 그림책,
            애니메이션으로 확장 가능한 브랜드입니다. 치치와 미오는 단순한 영상 캐릭터가
            아니라, 아이들의 하루에 자연스럽게 스며드는 작은 친구들이 됩니다.
          </p>
          <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-3">
            {items.map((it) => (
              <li
                key={it.label}
                className="flex items-center gap-2 rounded-full bg-white/80 px-5 py-2.5 text-sm font-semibold text-ink/75 shadow-sm ring-1 ring-ink/5 transition-transform hover:-translate-y-1"
              >
                <span className="text-lg">{it.emoji}</span> {it.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ── 5. 유튜브 ────────────────────────────────────── */
function YoutubeSection() {
  return (
    <section id="youtube" className="relative overflow-hidden bg-ink py-20 text-ivory md:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Star className="absolute left-[10%] top-10 animate-twinkle text-gold-soft" size={20} />
        <Star className="absolute right-[14%] top-20 animate-twinkle text-gold" size={28} />
        <Note className="absolute bottom-12 left-[18%] animate-float text-gold-soft/70" size={26} />
        <Star className="absolute bottom-16 right-[12%] animate-twinkle text-gold-soft" size={16} />
      </div>
      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <div className="mx-auto mb-8 flex w-fit items-center gap-4">
          <Chichi className="w-20 animate-float" />
          <Mio className="w-20 animate-float-slow" />
        </div>
        <span className="section-eyebrow bg-white/10 text-gold-soft ring-gold/30">
          <YoutubeIcon size={16} /> YouTube
        </span>
        <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">
          유튜브에서 치치미오를 만나보세요
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ivory/70">
          새로운 동요와 영상 콘텐츠가 계속 업데이트됩니다. 아이들이 쉽게 따라 부르고,
          부모도 편안하게 틀어줄 수 있는 콘텐츠를 만듭니다.
        </p>
        <a href={links.youtube} target="_blank" rel="noopener noreferrer" className="btn-gold mt-9">
          <YoutubeIcon /> YouTube 채널 보러가기
        </a>
      </div>
    </section>
  )
}

/* ── 6. 푸터 ──────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-ivory">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <div className="flex items-center gap-2.5">
              <img src="/logo.svg" alt="CHICHI MIO" className="h-10 w-10" />
              <span className="font-display text-2xl font-bold tracking-tight text-ink">CHICHI MIO</span>
            </div>
            <p className="text-sm font-medium text-ink/55">Kids Song &amp; Character Content Brand</p>
            <p className="max-w-xs text-sm leading-relaxed text-ink/45">
              아기 고양이 치치와 아기 까마귀 미오,<br />
              반짝이는 황금빛 눈을 가진 작은 노래 친구들.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={links.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-sm ring-1 ring-ink/5 transition-all hover:-translate-y-1 hover:text-gold hover:shadow-soft"
            >
              <YoutubeIcon />
            </a>
            <a
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-sm ring-1 ring-ink/5 transition-all hover:-translate-y-1 hover:text-gold hover:shadow-soft"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>
        <div className="mt-10 border-t border-ink/10 pt-6 text-center text-sm text-ink/40">
          © {new Date().getFullYear()} CHICHI MIO. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-ivory">
      <Header />
      <main>
        <Hero />
        <Characters />
        <Songs />
        <BrandWorld />
        <YoutubeSection />
      </main>
      <Footer />
    </div>
  )
}
