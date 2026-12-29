// 〈세티 (SETI)〉 태양계 8행성 · 성간 8섹터 · 3대 기술 트리 12타일 정의
import type { PlanetDef, SectorColor, SectorState, TechTileDef } from '../types/seti';

export const PLANETS: readonly PlanetDef[] = [
  {
    id: 'mercury', nameKo: '수성', ring: 0, baseSector: 1, colorHex: '#94a3b8', radiusRatio: 0.24,
    canOrbit: true, canLand: true,
    orbitReward: { vp: 2, data: 2 },
    landReward: { vp: 5, publicity: 2, credits: 1 },
  },
  {
    id: 'venus', nameKo: '금성', ring: 0, baseSector: 5, colorHex: '#f59e0b', radiusRatio: 0.24,
    canOrbit: true, canLand: true,
    orbitReward: { vp: 2, credits: 2 },
    landReward: { vp: 5, publicity: 1, data: 2 },
  },
  {
    id: 'earth', nameKo: '지구', ring: 1, baseSector: 0, colorHex: '#38bdf8', radiusRatio: 0.43,
    canOrbit: true, canLand: false,
    orbitReward: { vp: 1, publicity: 1, draw: 1 },
    landReward: { vp: 0 },
  },
  {
    id: 'mars', nameKo: '화성', ring: 1, baseSector: 3, colorHex: '#ef4444', radiusRatio: 0.43,
    canOrbit: true, canLand: true,
    orbitReward: { vp: 2, publicity: 1, data: 1 },
    landReward: { vp: 6, publicity: 2, data: 2 },
  },
  {
    id: 'jupiter', nameKo: '목성', ring: 2, baseSector: 2, colorHex: '#d97706', radiusRatio: 0.63,
    canOrbit: true, canLand: true,
    orbitReward: { vp: 3, data: 2 },
    landReward: { vp: 7, publicity: 2, energy: 2 },
  },
  {
    id: 'saturn', nameKo: '토성', ring: 2, baseSector: 4, colorHex: '#fde047', radiusRatio: 0.63,
    canOrbit: true, canLand: true,
    orbitReward: { vp: 3, credits: 2, data: 1 },
    landReward: { vp: 7, publicity: 2, draw: 1 },
  },
  {
    id: 'uranus', nameKo: '천왕성', ring: 2, baseSector: 6, colorHex: '#22d3ee', radiusRatio: 0.63,
    canOrbit: true, canLand: true,
    orbitReward: { vp: 4, data: 2 },
    landReward: { vp: 8, publicity: 2, data: 2 },
  },
  {
    id: 'neptune', nameKo: '해왕성', ring: 2, baseSector: 7, colorHex: '#6366f1', radiusRatio: 0.63,
    canOrbit: true, canLand: true,
    orbitReward: { vp: 4, publicity: 1, credits: 2 },
    landReward: { vp: 9, publicity: 2, draw: 1 },
  },
];

export const PLANET_MAP: Record<string, PlanetDef> = Object.fromEntries(PLANETS.map((p) => [p.id, p]));

/** 특정 행성의 현재 회전 적용 섹터 인덱스(0..7) 계산 */
export function getPlanetSector(planet: PlanetDef, ringRotations: [number, number, number]): number {
  return (planet.baseSector + ringRotations[planet.ring]) % 8;
}

export const INITIAL_SECTORS: ReadonlyArray<{ index: number; nameKo: string; color: SectorColor }> = [
  { index: 0, nameKo: '알파 센타우리', color: 'yellow' },
  { index: 1, nameKo: '바너드 별', color: 'red' },
  { index: 2, nameKo: '시리우스', color: 'blue' },
  { index: 3, nameKo: '프로키온', color: 'yellow' },
  { index: 4, nameKo: '베가', color: 'blue' },
  { index: 5, nameKo: '알타이르', color: 'red' },
  { index: 6, nameKo: '베텔게우스', color: 'black' },
  { index: 7, nameKo: '포말하우트', color: 'blue' },
];

export function createInitialSectors(): SectorState[] {
  return INITIAL_SECTORS.map((s) => ({
    index: s.index,
    nameKo: s.nameKo,
    color: s.color,
    signals: [],
    completedCount: 0,
  }));
}

export const TECH_TILES: readonly TechTileDef[] = [
  // 탐사선 (Probe) 4종
  { id: 't_probe_1', branch: 'probe', nameKo: '이온 추진기', descKo: '발사/이동 시 이동력 +1', vp: 2 },
  { id: 't_probe_2', branch: 'probe', nameKo: '중력 슬링샷', descKo: '행성 통과 시 데이터 +1', vp: 2 },
  { id: 't_probe_3', branch: 'probe', nameKo: '착륙 열차폐', descKo: '착륙 에너지 비용 -1', vp: 3 },
  { id: 't_probe_4', branch: 'probe', nameKo: '다중 궤도선', descKo: '궤도 진입 시 VP +2 추가', vp: 3 },
  // 망원경 (Telescope) 4종
  { id: 't_tele_1', branch: 'telescope', nameKo: '초대형 전파망', descKo: '스캔 시 신호 +1 추가', vp: 2 },
  { id: 't_tele_2', branch: 'telescope', nameKo: '다중 파장 분석', descKo: '스캔 시 데이터 +1 획득', vp: 2 },
  { id: 't_tele_3', branch: 'telescope', nameKo: '성간 배열', descKo: '스캔 비용 에너지 -1', vp: 3 },
  { id: 't_tele_4', branch: 'telescope', nameKo: '심우주 수신기', descKo: '섹터 정산 1등 시 VP +3', vp: 3 },
  // 컴퓨터 (Computer) 4종
  { id: 't_comp_1', branch: 'computer', nameKo: '양자 필터링', descKo: '데이터 분석 시 크레딧 +2', vp: 2 },
  { id: 't_comp_2', branch: 'computer', nameKo: '신경망 디코더', descKo: '데이터 분석 시 VP +2 추가', vp: 3 },
  { id: 't_comp_3', branch: 'computer', nameKo: '자동 분류기', descKo: '데이터 상한 초과 시 VP +1', vp: 2 },
  { id: 't_comp_4', branch: 'computer', nameKo: '초지능 예측', descKo: '카드 플레이 시 VP +1', vp: 3 },
];

export const TECH_MAP: Record<string, TechTileDef> = Object.fromEntries(TECH_TILES.map((t) => [t.id, t]));
