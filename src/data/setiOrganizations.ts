// 〈세티 (SETI)〉 우주 기관(Space Agencies) 비대칭 기관 11종 + 표준 기관 정의
import type { OrganizationDef } from '../types/seti';

export const STANDARD_ORG: OrganizationDef = {
  id: 'org_standard',
  nameKo: '국제 외계 탐사 연합 (표준)',
  nameEn: 'Standard Agency',
  colorHex: '#38bdf8',
  startingCredits: 4,
  startingEnergy: 3,
  startingData: 0,
  startingPublicity: 0,
  startingMove: 0,
  incomeCredits: 4,
  incomeEnergy: 3,
  incomeCards: 4,
  startingProbe: false,
  passiveKo: '균형 잡힌 표준 시작 자원 (본판 규칙)',
  tipKo: '첫 플레이나 기본 규칙으로 즐기실 때 적합합니다.',
};

export const SPACE_AGENCY_ORGS: readonly OrganizationDef[] = [
  {
    id: 'cosmos_strategy_group', nameKo: '코스모스 전략 그룹', nameEn: 'Cosmos Strategy Group',
    imagePath: 'corps/cosmos_strategy_group.jpg', colorHex: '#f59e0b',
    startingCredits: 5, startingEnergy: 3, startingData: 1, startingPublicity: 1, startingMove: 0,
    incomeCredits: 4, incomeEnergy: 3, incomeCards: 4, startingProbe: false,
    passiveKo: '시작 크레딧 +1 · 데이터 +1 · 홍보 +1',
    tipKo: '초반 유연한 자원 배분으로 어떤 테크든 쉽게 전환할 수 있습니다.',
  },
  {
    id: 'deep_sky_survey', nameKo: '딥 스카이 서베이', nameEn: 'Deep Sky Survey',
    imagePath: 'corps/deep_sky_survey.jpg', colorHex: '#0ea5e9',
    startingCredits: 4, startingEnergy: 4, startingData: 1, startingPublicity: 0, startingMove: 0,
    incomeCredits: 4, incomeEnergy: 3, incomeCards: 4, startingProbe: false, discountScan: 1,
    passiveKo: '섹터 스캔 에너지 비용 -1 할인',
    tipKo: '스캔을 남들보다 훨씬 자주 돌려 황색·청색 신호 1등을 싹쓸이하세요!',
  },
  {
    id: 'fenwick_research', nameKo: '펜윅 연구 센터', nameEn: 'Fenwick Research Center',
    imagePath: 'corps/fenwick_research.jpg', colorHex: '#8b5cf6',
    startingCredits: 4, startingEnergy: 3, startingData: 3, startingPublicity: 0, startingMove: 0,
    incomeCredits: 4, incomeEnergy: 3, incomeCards: 4, startingProbe: false,
    passiveKo: '시작 데이터 +3 (첫 데이터 분석 초고속!)',
    tipKo: '1라운드에 바로 데이터 6을 모아 황색 흔적 + 2VP를 선점하세요.',
  },
  {
    id: 'futurespan_institute', nameKo: '퓨처스팬 연구소', nameEn: 'Futurespan Institute',
    imagePath: 'corps/futurespan_institute.jpg', colorHex: '#10b981',
    startingCredits: 4, startingEnergy: 3, startingData: 0, startingPublicity: 2, startingMove: 0,
    incomeCredits: 4, incomeEnergy: 3, incomeCards: 5, startingProbe: false,
    passiveKo: '매 라운드 카드 수입 +1장 · 시작 홍보 +2',
    tipKo: '풍부한 카드를 자유 행동과 수입 슬롯에 아낌없이 활용하세요.',
  },
  {
    id: 'helion_assembly', nameKo: '헬리온 연합체', nameEn: 'Helion Assembly',
    imagePath: 'corps/helion_assembly.jpg', colorHex: '#f97316',
    startingCredits: 4, startingEnergy: 5, startingData: 0, startingPublicity: 0, startingMove: 0,
    incomeCredits: 4, incomeEnergy: 4, incomeCards: 4, startingProbe: false,
    passiveKo: '시작 에너지 5 · 매 라운드 에너지 수입 +1',
    tipKo: '궤도·착륙·스캔에 필요한 에너지를 넉넉하게 굴리는 고화력 기관!',
  },
  {
    id: 'mission_relay', nameKo: '미션 릴레이', nameEn: 'Mission Relay',
    imagePath: 'corps/mission_relay.jpg', colorHex: '#06b6d4',
    startingCredits: 4, startingEnergy: 3, startingData: 0, startingPublicity: 0, startingMove: 2,
    incomeCredits: 4, incomeEnergy: 3, incomeCards: 4, startingProbe: true,
    passiveKo: '지구 섹터 탐사선 1기 배치 시작 · 이동력 +2',
    tipKo: '1라운드 첫 턴부터 화성·목성으로 즉시 뻗어나갈 수 있습니다.',
  },
  {
    id: 'orbital_dynamics', nameKo: '오비탈 다이내믹스', nameEn: 'Orbital Dynamics',
    imagePath: 'corps/orbital_dynamics.jpg', colorHex: '#6366f1',
    startingCredits: 4, startingEnergy: 3, startingData: 0, startingPublicity: 0, startingMove: 1,
    incomeCredits: 4, incomeEnergy: 3, incomeCards: 4, startingProbe: false, discountProbe: 1,
    passiveKo: '탐사선 발사 크레딧 비용 -1 (1 크레딧 발사!)',
    tipKo: '저렴한 탐사선을 여러 기 띄워 궤도·착륙 점수를 폭발시키세요.',
  },
  {
    id: 'sentinel_probe', nameKo: '센티넬 탐사망', nameEn: 'Sentinel Probe Network',
    imagePath: 'corps/sentinel_probe.jpg', colorHex: '#ef4444',
    startingCredits: 5, startingEnergy: 3, startingData: 0, startingPublicity: 0, startingMove: 1,
    incomeCredits: 4, incomeEnergy: 3, incomeCards: 4, startingProbe: true,
    passiveKo: '탐사선 1기 배치 시작 · 크레딧 +1 · 이동력 +1',
    tipKo: '탐사선 중심 플레이에 최적화된 공격적 기관입니다.',
  },
  {
    id: 'stratus_core', nameKo: '스트라투스 코어', nameEn: 'Stratus Core',
    imagePath: 'corps/stratus_core.jpg', colorHex: '#14b8a6',
    startingCredits: 6, startingEnergy: 3, startingData: 0, startingPublicity: 0, startingMove: 0,
    incomeCredits: 5, incomeEnergy: 3, incomeCards: 4, startingProbe: false,
    passiveKo: '시작 크레딧 6 · 매 라운드 크레딧 수입 +1',
    tipKo: '자금 여유가 커서 고효율 프로젝트 카드를 쭉쭉 낼 수 있습니다.',
  },
  {
    id: 'turing_systems', nameKo: '튜링 시스템즈', nameEn: 'Turing Systems',
    imagePath: 'corps/turing_systems.jpg', colorHex: '#a855f7',
    startingCredits: 4, startingEnergy: 3, startingData: 2, startingPublicity: 1, startingMove: 0,
    incomeCredits: 4, incomeEnergy: 3, incomeCards: 4, startingProbe: false, bonusTraceVp: 2,
    passiveKo: '외계 흔적 배치 시마다 추가 VP +2!',
    tipKo: '외계 흔적을 자주 쌓기만 해도 후반에 엄청난 보너스 VP가 쌓입니다.',
  },
  {
    id: 'xenolab', nameKo: '제노랩', nameEn: 'Xenolab',
    imagePath: 'corps/xenolab.jpg', colorHex: '#22c55e',
    startingCredits: 4, startingEnergy: 3, startingData: 1, startingPublicity: 2, startingMove: 0,
    incomeCredits: 4, incomeEnergy: 3, incomeCards: 4, startingProbe: false, bonusCardCostMinus: 1,
    passiveKo: '카드 플레이 비용 -1 크레딧 할인',
    tipKo: '카드 콤보 엔진을 빠르게 돌리기 최고의 연구 기관입니다.',
  },
];

export const ALL_ORGS: readonly OrganizationDef[] = [STANDARD_ORG, ...SPACE_AGENCY_ORGS];
export const ORG_MAP: Record<string, OrganizationDef> = Object.fromEntries(ALL_ORGS.map((o) => [o.id, o]));
