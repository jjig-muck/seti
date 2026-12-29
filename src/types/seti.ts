// 〈세티: 외계 지성체 탐사 (SETI) · 본판 + 우주 기관 확장〉 핵심 타입 정의

export type GameMode = 'rival_solo' | 'ai_match';
export type AlienId =
  | 'centaurians'
  | 'anomalies'
  | 'exertians'
  | 'mascamites'
  | 'oumuamua'
  | 'amoeba'
  | 'glyphids';

export type SectorColor = 'red' | 'blue' | 'yellow' | 'black';
export type TraceColor = 'yellow' | 'blue' | 'red';
export type TechBranch = 'probe' | 'telescope' | 'computer';
export type PlanetId =
  | 'mercury'
  | 'venus'
  | 'earth'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune';

export type FreeActionType = 'move' | 'publicity' | 'data' | 'credit';
export type ResourceKey = 'credits' | 'energy' | 'data' | 'publicity' | 'move';
export type CardExpansion = 'base' | 'space_agency' | 'alien';

export interface CardEffectSpec {
  credits?: number;
  energy?: number;
  data?: number;
  publicity?: number;
  move?: number;
  vp?: number;
  draw?: number;
  scan?: number;
  launchProbe?: boolean;
  traceYellow?: number;
  traceBlue?: number;
  traceRed?: number;
  incomeCredits?: number;
  incomeEnergy?: number;
  incomeCards?: number;
  rotateSolar?: boolean;
}

export interface SetiCardDef {
  id: string;
  nameKo: string;
  nameEn: string;
  expansion: CardExpansion;
  alienId?: AlienId;
  // 스프라이트 시트 크롭 또는 단독 이미지
  sheet?: string;
  row?: number;
  col?: number;
  cols?: number;
  rows?: number;
  imagePath?: string;
  cost: number;
  income: 'credits' | 'energy' | 'card';
  sector: SectorColor;
  freeAction: FreeActionType;
  effectKo: string;
  effect: CardEffectSpec;
}

export interface AlienSpeciesDef {
  id: AlienId;
  nameKo: string;
  nameEn: string;
  expansion: 'base' | 'space_agency';
  imagePath: string;
  filterIconPath: string;
  colorHex: string;
  discoveryBonusKo: string;
  ruleSummaryKo: string;
  tipKo: string;
  discoveryReward: { vp: number; publicity?: number; credits?: number; energy?: number; data?: number; draw?: number };
}

export interface AlienBoardState {
  slotIndex: number; // 0(좌: 발견 5VP) 또는 1(우: 발견 3VP)
  alienId: AlienId;
  discovered: boolean;
  // 3개 흔적 슬롯: 각 슬롯은 점유한 플레이어 슬롯 번호(없으면 null)
  traces: Record<TraceColor, number | null>;
  overflowVpClaims: Array<{ slot: number; vp: number }>;
}

export interface OrganizationDef {
  id: string;
  nameKo: string;
  nameEn: string;
  imagePath?: string;
  colorHex: string;
  startingCredits: number;
  startingEnergy: number;
  startingData: number;
  startingPublicity: number;
  startingMove: number;
  incomeCredits: number;
  incomeEnergy: number;
  incomeCards: number;
  startingProbe: boolean;
  passiveKo: string;
  tipKo: string;
  discountProbe?: number;
  discountScan?: number;
  bonusTraceVp?: number;
  bonusCardCostMinus?: number;
}

export interface PlanetDef {
  id: PlanetId;
  nameKo: string;
  ring: 0 | 1 | 2; // 0=내부(수성·금성), 1=중간(지구·화성), 2=외부(목성·토성·천왕성·해왕성)
  baseSector: number; // 0..7 초기 섹터 인덱스
  colorHex: string;
  radiusRatio: number;
  orbitReward: { vp: number; publicity?: number; data?: number; credits?: number; energy?: number; draw?: number };
  landReward: { vp: number; publicity?: number; data?: number; credits?: number; energy?: number; draw?: number };
  canOrbit: boolean;
  canLand: boolean;
}

export interface SectorState {
  index: number; // 0..7
  nameKo: string;
  color: SectorColor;
  signals: number[]; // 신호 큐브를 올린 플레이어 슬롯 목록 (길이 4에서 정산)
  completedCount: number;
}

export interface ProbeState {
  id: string;
  owner: number;
  sectorIndex: number; // 0..7
  status: 'space' | 'orbiter' | 'lander';
  planetId: PlanetId | null;
}

export interface TechTileDef {
  id: string;
  branch: TechBranch;
  nameKo: string;
  descKo: string;
  vp: number;
}

export interface RivalCardDef {
  id: string;
  tier: 1 | 2 | 3;
  nameKo: string;
  primaryAction: 'launch' | 'orbit' | 'land' | 'scan' | 'analyze' | 'tech';
  vp: number;
  publicity: number;
  descKo: string;
}

export interface PlayerState {
  slotIndex: number;
  name: string;
  isAi: boolean;
  isRival: boolean;
  aiLevel: number; // 1..5 (솔로 1..4)
  colorHex: string;
  orgId: string | null;
  credits: number;
  energy: number;
  data: number; // 0..6 (6이면 분석 가능)
  publicity: number; // 0..6 (6이면 기술 연구 가능)
  move: number;
  vp: number;
  incomeCredits: number;
  incomeEnergy: number;
  incomeCards: number;
  tuckedIncomeCards: string[];
  hand: string[];
  playedCards: string[];
  techIds: string[];
  passed: boolean;
  passOrder: number | null;
  totalTracesPlaced: number;
  totalScansWon: number;
  totalProbesLaunched: number;
  setupDone: boolean;
}

export interface GameConfig {
  mode: GameMode;
  useSpaceAgency: boolean;
  aiCount: number; // 1..3 (ai_match)
  aiLevel: number; // 1..5 (ai_match)
  rivalDifficulty: 1 | 2 | 3 | 4; // rival_solo
  alienPair: [AlienId, AlienId] | null; // null이면 랜덤
  beginnerHintsOn: boolean;
}

export type GamePhase = 'setup' | 'action' | 'round_end' | 'game_over';

export interface LogEntry {
  id: number;
  round: number;
  tone: 'info' | 'good' | 'warn' | 'alien' | 'solar' | 'rival' | 'round';
  message: string;
}

export interface ScoreBreakdown {
  slotIndex: number;
  name: string;
  orgNameKo: string;
  inGameVp: number;
  alienBonus: number;
  milestoneBonus: number;
  techBonus: number;
  total: number;
}

export interface SetiGameState {
  version: 1;
  seed: number;
  rngState: number;
  config: GameConfig;
  round: number; // 1..5
  maxRounds: 5;
  phase: GamePhase;
  activeSlot: number;
  firstPlayerSlot: number;
  // 태양계 3단 링 회전 단계 (각 0..7)
  ringRotations: [number, number, number];
  rotationCount: number;
  sectors: SectorState[];
  probes: ProbeState[];
  nextProbeId: number;
  // 카드 / 덱
  deck: string[];
  discard: string[];
  cardRow: string[]; // 공개 열 3장
  // 외계 종족 2종
  aliens: [AlienBoardState, AlienBoardState];
  recentDiscoveryId: AlienId | null;
  // 기술 타일 (각 트랙 잔여)
  availableTechIds: string[];
  // 솔로 라이벌 덱
  rivalDeck: string[];
  rivalDiscard: string[];
  lastRivalCardId: string | null;
  // 플레이어
  players: PlayerState[];
  // 승패
  result: 'playing' | 'finished';
  nextLogId: number;
  logs: LogEntry[];
}

export interface SetiEngineResult {
  ok: boolean;
  state: SetiGameState;
  error?: string;
}
