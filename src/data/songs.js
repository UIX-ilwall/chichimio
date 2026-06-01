// ─────────────────────────────────────────────────────────────
//  치치미오 동요 데이터
//  나중에 실제 곡으로 교체할 때는 아래 항목만 바꾸면 됩니다.
//  - title:       곡 제목
//  - description: 짧은 설명
//  - youtube:     실제 유튜브 링크 (현재는 더미)
//  - thumbnail:   썸네일 이미지 URL (비워두면 자동으로 감성 일러스트 카드가 표시됩니다)
//  - accent:      카드 썸네일 배경 그라데이션 색 조합 (tone 키)
// ─────────────────────────────────────────────────────────────

const DUMMY_YOUTUBE = 'https://www.youtube.com/@chichimio'

export const songs = [
  {
    id: 'twinkle-chichimio',
    title: '반짝반짝 치치미오',
    description: '치치와 미오가 처음 만나는 브랜드 대표송',
    youtube: DUMMY_YOUTUBE,
    thumbnail: '',
    accent: 'gold',
    emoji: '✨',
  },
  {
    id: 'morning-hello',
    title: '까마귀 치치의 아침 인사',
    description: '하루를 밝게 시작하는 아침 동요',
    youtube: DUMMY_YOUTUBE,
    thumbnail: '',
    accent: 'peach',
    emoji: '🌅',
  },
  {
    id: 'tiptoe-walk',
    title: '미오의 살금살금 산책',
    description: '고양이 미오와 함께 걷고 뛰는 리듬 동요',
    youtube: DUMMY_YOUTUBE,
    thumbnail: '',
    accent: 'blush',
    emoji: '🐾',
  },
  {
    id: 'golden-eyes',
    title: '황금빛 눈이 반짝',
    description: '치치와 미오의 특별한 눈을 주제로 한 상상 동요',
    youtube: DUMMY_YOUTUBE,
    thumbnail: '',
    accent: 'gold',
    emoji: '👀',
  },
  {
    id: 'night-friends',
    title: '밤하늘 친구들',
    description: '별, 달, 구름과 함께 노래하는 포근한 밤 동요',
    youtube: DUMMY_YOUTUBE,
    thumbnail: '',
    accent: 'night',
    emoji: '🌙',
  },
  {
    id: 'meow-caw',
    title: '냥냥 까악까악',
    description: '고양이와 까마귀 소리를 재미있게 따라 부르는 동요',
    youtube: DUMMY_YOUTUBE,
    thumbnail: '',
    accent: 'cream',
    emoji: '🎵',
  },
  {
    id: 'forest-concert',
    title: '작은 숲의 음악회',
    description: '다양한 동물 친구들이 함께 노래하는 숲속 동요',
    youtube: DUMMY_YOUTUBE,
    thumbnail: '',
    accent: 'forest',
    emoji: '🌿',
  },
  {
    id: 'numbers',
    title: '치치미오 숫자놀이',
    description: '숫자를 쉽고 귀엽게 배워보는 학습 동요',
    youtube: DUMMY_YOUTUBE,
    thumbnail: '',
    accent: 'peach',
    emoji: '🔢',
  },
  {
    id: 'lullaby',
    title: '잘 자요, 우리 아가',
    description: '하루를 마무리하는 부드러운 자장가',
    youtube: DUMMY_YOUTUBE,
    thumbnail: '',
    accent: 'night',
    emoji: '💤',
  },
]

// 외부 채널/소셜 링크 (더미)
export const links = {
  youtube: 'https://www.youtube.com/@chichimio',
  instagram: 'https://www.instagram.com/chichimio',
}
