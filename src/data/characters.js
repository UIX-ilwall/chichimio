// ─────────────────────────────────────────────────────────────
//  치치미오 캐릭터 데이터
//
//  디자인팀 교체 가이드 ▸ 실제 일러스트로 바꾸려면 image 경로만 채우면 됩니다.
//    1) 일러스트 파일을  public/characters/  폴더에 넣습니다.
//       (예: chichi.png, mio.png  또는  chichi.svg, mio.svg)
//    2) 아래 image 값을  '/characters/파일명'  으로 바꿉니다.
//       예) image: '/characters/chichi.png'
//
//  image 가 비어 있으면( '' ) 임시 SVG 일러스트가 자동으로 표시됩니다.
//  → 디자인 작업 중에도 화면이 깨지지 않습니다.
//
//  권장 스펙
//    · 형식 : PNG(투명 배경) 또는 SVG
//    · 비율 : 정사각형(1:1) 권장,  최소 600 × 600px
//    · 여백 : 캐릭터 주변에 약간의 투명 여백 (잘림 방지)
// ─────────────────────────────────────────────────────────────

export const characters = {
  chichi: {
    key: 'chichi',
    name: '깜장 까마귀 치치',
    en: 'CHICHI',
    image: '', // 예: '/characters/chichi.png' (비우면 임시 일러스트)
    imageAlt: '아기 까마귀 치치',
    fallback: 'chichi', // 임시 SVG 선택 (chichi | mio)
    tone: 'from-[#F6E2B8] to-[#E9CB8A]', // 카드 배경 그라데이션
    lines: [
      '호기심 많고 용감한 작은 친구.',
      '반짝이는 황금빛 눈으로',
      '세상의 재미있는 것들을 발견해요.',
    ],
  },
  mio: {
    key: 'mio',
    name: '깜장 고양이 미오',
    en: 'MIO',
    image: '', // 예: '/characters/mio.png' (비우면 임시 일러스트)
    imageAlt: '아기 고양이 미오',
    fallback: 'mio', // 임시 SVG 선택 (chichi | mio)
    tone: 'from-[#E8DEF1] to-[#CDBFE2]', // 카드 배경 그라데이션
    lines: [
      '조용하지만 사랑스러운 친구.',
      '밤하늘처럼 부드러운 털과',
      '반짝이는 눈을 가진 노래 친구예요.',
    ],
  },
}

// 화면에 등장하는 순서 (소개 섹션 카드 등)
export const characterOrder = ['chichi', 'mio']
