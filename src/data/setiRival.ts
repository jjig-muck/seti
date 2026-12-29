// 〈세티 (SETI)〉 공식 솔로 라이벌(오토마) 행동 카드 14장
import type { RivalCardDef } from '../types/seti';

export const RIVAL_CARDS: readonly RivalCardDef[] = [
  { id: 'rv_01', tier: 1, nameKo: '신호 집중 탐색', primaryAction: 'scan', vp: 2, publicity: 1, descKo: '섹터 신호 +2 큐브 배치 · 홍보 +1' },
  { id: 'rv_02', tier: 1, nameKo: '초기 탐사선 발사', primaryAction: 'launch', vp: 1, publicity: 1, descKo: '지구 섹터에 탐사선 발사' },
  { id: 'rv_03', tier: 1, nameKo: '궤도 정찰', primaryAction: 'orbit', vp: 3, publicity: 0, descKo: '가장 가까운 행성 궤도 진입 (+청색 흔적)' },
  { id: 'rv_04', tier: 1, nameKo: '데이터 수집 가속', primaryAction: 'analyze', vp: 2, publicity: 1, descKo: '데이터 +3 · 6 도달 시 자동 분석' },
  { id: 'rv_05', tier: 1, nameKo: '미디어 홍보 캠페인', primaryAction: 'tech', vp: 2, publicity: 2, descKo: '홍보 +2 · 6 도달 시 기술 연구 및 태양계 회전' },
  { id: 'rv_06', tier: 2, nameKo: '심우주 전파 어레이', primaryAction: 'scan', vp: 4, publicity: 1, descKo: '신호 임박 섹터 집중 스캔 (+2 큐브)' },
  { id: 'rv_07', tier: 2, nameKo: '외행성 착륙 시도', primaryAction: 'land', vp: 5, publicity: 1, descKo: '외행성 착륙 시도 (+적색 흔적)' },
  { id: 'rv_08', tier: 2, nameKo: '슈퍼컴퓨터 해석', primaryAction: 'analyze', vp: 4, publicity: 1, descKo: '데이터 분석 완료 (+황색 흔적)' },
  { id: 'rv_09', tier: 2, nameKo: '신형 추진기 확보', primaryAction: 'tech', vp: 3, publicity: 1, descKo: '기술 타일 선점 & 태양계 회전' },
  { id: 'rv_10', tier: 2, nameKo: '다중 탐사 임무', primaryAction: 'launch', vp: 3, publicity: 1, descKo: '탐사선 발사 + 이동 2칸' },
  { id: 'rv_11', tier: 3, nameKo: '최우선 착륙 작전', primaryAction: 'land', vp: 7, publicity: 2, descKo: '미탐사 행성 착륙 (+적색 흔적)' },
  { id: 'rv_12', tier: 3, nameKo: '성간 신호 가로채기', primaryAction: 'scan', vp: 6, publicity: 1, descKo: '섹터 정산 1등 탈취 스캔' },
  { id: 'rv_13', tier: 3, nameKo: '외계 암호 해독', primaryAction: 'analyze', vp: 6, publicity: 1, descKo: '데이터 분석 + 흔적 배치' },
  { id: 'rv_14', tier: 3, nameKo: '최첨단 기술 독점', primaryAction: 'tech', vp: 5, publicity: 2, descKo: '기술 타일 선점 & 태양계 회전' },
];

export const RIVAL_CARD_MAP: Record<string, RivalCardDef> = Object.fromEntries(RIVAL_CARDS.map((c) => [c.id, c]));

export const RIVAL_DIFFICULTY_META: Record<1 | 2 | 3 | 4, { labelKo: string; bonusVpPerRound: number }> = {
  1: { labelKo: '기본 (입문)', bonusVpPerRound: 0 },
  2: { labelKo: '도전 (보통)', bonusVpPerRound: 2 },
  3: { labelKo: '어려움 (숙련)', bonusVpPerRound: 4 },
  4: { labelKo: '극한 (마스터)', bonusVpPerRound: 6 },
};
