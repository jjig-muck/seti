// 〈세티 (SETI)〉 외계 지성체 7종 정의 (본판 5종 + 우주 기관 확장 2종)
import type { AlienId, AlienSpeciesDef } from '../types/seti';

export const ALIEN_SPECIES: Record<AlienId, AlienSpeciesDef> = {
  centaurians: {
    id: 'centaurians', nameKo: '센타우리안', nameEn: 'Centaurians', expansion: 'base',
    imagePath: 'alien-filter/centaurians.webp', filterIconPath: 'alien-filter/centaurians.webp',
    colorHex: '#38bdf8',
    discoveryBonusKo: '발견 보상: 데이터 +2 · 카드 +1장 · 외계 카드 10장 해금',
    ruleSummaryKo: '신호·메시지 교신에 특화된 고대 문명. 데이터와 홍보력 순환이 폭발합니다.',
    tipKo: '스캔과 데이터 분석으로 황색·청색 흔적을 선점하세요!',
    discoveryReward: { vp: 5, publicity: 1, data: 2, draw: 1 },
  },
  anomalies: {
    id: 'anomalies', nameKo: '이상 현상', nameEn: 'Anomalies', expansion: 'base',
    imagePath: 'alien-filter/anomalies.webp', filterIconPath: 'alien-filter/anomalies.webp',
    colorHex: '#a855f7',
    discoveryBonusKo: '발견 보상: 에너지 +2 · 데이터 +1 · 외계 카드 10장 해금',
    ruleSummaryKo: '시공간 왜곡과 미지의 에너지를 방출하는 현상. 강력한 즉시 VP 카드를 제공합니다.',
    tipKo: '발견 직후 공개 열에 뜨는 이상 현상 고점 카드를 노리세요.',
    discoveryReward: { vp: 5, publicity: 1, energy: 2, data: 1 },
  },
  exertians: {
    id: 'exertians', nameKo: '엑서티안', nameEn: 'Exertians', expansion: 'base',
    imagePath: 'alien-filter/exertians.webp', filterIconPath: 'alien-filter/exertians.webp',
    colorHex: '#ef4444',
    discoveryBonusKo: '발견 보상: 크레딧 +3 · 홍보 +2 · 외계 카드 15장 해금',
    ruleSummaryKo: '고위험·고수익 에너지 계약을 제안하는 호전적 지성체. 과감한 베팅에 강합니다.',
    tipKo: '초반에 크레딧/에너지 수입을 다져 둔 뒤 엑서티안 카드를 몰아 내세요.',
    discoveryReward: { vp: 5, publicity: 2, credits: 3 },
  },
  mascamites: {
    id: 'mascamites', nameKo: '마스카마이트', nameEn: 'Mascamites', expansion: 'base',
    imagePath: 'alien-filter/mascamites.webp', filterIconPath: 'alien-filter/mascamites.webp',
    colorHex: '#22c55e',
    discoveryBonusKo: '발견 보상: 데이터 +2 · 카드 +1장 · 외계 카드 10장 해금',
    ruleSummaryKo: '외행성 표면에 서식하는 극한 생명체. 착륙선 탐사와 샘플 수집으로 큰 점수를 줍니다.',
    tipKo: '화성·목성·토성 착륙으로 적색 흔적을 빠르게 채워 보세요!',
    discoveryReward: { vp: 5, publicity: 1, data: 2, draw: 1 },
  },
  oumuamua: {
    id: 'oumuamua', nameKo: '오우무아무아', nameEn: 'Oumuamua', expansion: 'base',
    imagePath: 'alien-filter/oumuamua.webp', filterIconPath: 'alien-filter/oumuamua.webp',
    colorHex: '#f59e0b',
    discoveryBonusKo: '발견 보상: 에너지 +2 · 크레딧 +2 · 외계 카드 10장 해금',
    ruleSummaryKo: '태양계를 스쳐 지나가는 정체불명의 성간 천체. 이동력과 탐사선 콤보가 강점입니다.',
    tipKo: '이동력을 넉넉히 확보해 궤도선을 빠르게 전진시키세요.',
    discoveryReward: { vp: 5, publicity: 1, energy: 2, credits: 2 },
  },
  amoeba: {
    id: 'amoeba', nameKo: '아메바 (확장)', nameEn: 'Amoeba', expansion: 'space_agency',
    imagePath: 'alien-filter/amoeba.webp', filterIconPath: 'alien-filter/amoeba.webp',
    colorHex: '#14b8a6',
    discoveryBonusKo: '발견 보상: 데이터 +2 · 에너지 +1 · 외계 카드 10장 해금',
    ruleSummaryKo: '〈우주 기관〉 확장 신규 종족! 스스로 분열·증식하며 데이터와 자원을 불립니다.',
    tipKo: '컴퓨터 기술과 함께 쓰면 매 라운드 데이터를 6개씩 분석할 수 있습니다.',
    discoveryReward: { vp: 5, publicity: 1, data: 2, energy: 1 },
  },
  glyphids: {
    id: 'glyphids', nameKo: '글리피드 (확장)', nameEn: 'Glyphids', expansion: 'space_agency',
    imagePath: 'alien-filter/glyphids.webp', filterIconPath: 'alien-filter/glyphids.webp',
    colorHex: '#eab308',
    discoveryBonusKo: '발견 보상: 크레딧 +2 · 카드 +2장 · 외계 카드 10장 해금',
    ruleSummaryKo: '〈우주 기관〉 확장 신규 종족! 미지의 상형문자 암호 해독으로 폭발적 VP를 제공합니다.',
    tipKo: '카드를 많이 뽑고 회전시키는 전략과 궁합이 최고입니다.',
    discoveryReward: { vp: 5, publicity: 1, credits: 2, draw: 2 },
  },
};

export const ALL_ALIEN_IDS: AlienId[] = [
  'centaurians', 'anomalies', 'exertians', 'mascamites', 'oumuamua', 'amoeba', 'glyphids',
];
export const BASE_ALIEN_IDS: AlienId[] = ['centaurians', 'anomalies', 'exertians', 'mascamites', 'oumuamua'];
