import { Note } from './Decor.jsx'

// 썸네일이 없을 때 쓰는 감성 그라데이션 톤
const tones = {
  gold: 'from-[#F6E2B8] via-[#EAC983] to-[#D8A24A]',
  peach: 'from-[#FBE7D6] via-[#F7D2B4] to-[#EBB089]',
  blush: 'from-[#FBE3E3] via-[#F6D0D0] to-[#EBB0B5]',
  cream: 'from-[#FBF2E2] via-[#F1E2C6] to-[#E3CDA3]',
  night: 'from-[#E4DCEC] via-[#CBC0DE] to-[#A99CC4]',
  forest: 'from-[#E2EFD8] via-[#C8E0B6] to-[#A6C98C]',
}

function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 001.5.86l11-6.5a1 1 0 000-1.72l-11-6.5A1 1 0 008 5.5z" />
    </svg>
  )
}

export default function SongCard({ song, index }) {
  const tone = tones[song.accent] || tones.cream

  return (
    <a
      href={song.youtube}
      target="_blank"
      rel="noopener noreferrer"
      className="group card flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-soft-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-gold/40"
    >
      {/* 썸네일 영역 */}
      <div className="relative aspect-[16/10] overflow-hidden">
        {song.thumbnail ? (
          <img
            src={song.thumbnail}
            alt={song.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${tone}`}>
            <span className="select-none text-5xl drop-shadow-sm transition-transform duration-500 group-hover:scale-110">
              {song.emoji}
            </span>
            <Note className="absolute right-4 top-4 text-white/60" size={20} />
          </div>
        )}

        {/* track number */}
        <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-ink/80 text-sm font-bold text-ivory backdrop-blur">
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* play overlay */}
        <span className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-300 group-hover:bg-ink/15">
          <span className="grid h-14 w-14 translate-y-2 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow-soft transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <PlayIcon />
          </span>
        </span>
      </div>

      {/* 텍스트 영역 */}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-xl font-bold leading-snug text-ink">{song.title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-ink/60">{song.description}</p>
        <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-colors group-hover:text-[#b9842f]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M23 7.5a3 3 0 00-2.1-2.1C19 4.8 12 4.8 12 4.8s-7 0-8.9.6A3 3 0 001 7.5 31 31 0 00.5 12 31 31 0 001 16.5a3 3 0 002.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 002.1-2.1A31 31 0 0023.5 12 31 31 0 0023 7.5zM9.7 15.4V8.6l6 3.4z" />
          </svg>
          YouTube에서 보기
        </span>
      </div>
    </a>
  )
}
