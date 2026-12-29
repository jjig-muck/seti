// 〈세티 (SETI): 본판 + 우주 기관 확장〉 핵심 규칙 엔진
import { ALIEN_SPECIES, ALL_ALIEN_IDS, BASE_ALIEN_IDS } from '../data/setiAliens';
import { ALIEN_CARD_IDS_BY_SPECIES, BASE_DECK_IDS, SA_DECK_IDS, SETI_CARD_MAP } from '../data/setiCards';
import { ORG_MAP, SPACE_AGENCY_ORGS, STANDARD_ORG } from '../data/setiOrganizations';
import { RIVAL_CARDS } from '../data/setiRival';
import {
  PLANETS,
  PLANET_MAP,
  TECH_MAP,
  TECH_TILES,
  createInitialSectors,
  getPlanetSector,
} from '../data/setiSolarSystem';
import type {
  AlienId,
  GameConfig,
  PlanetId,
  PlayerState,
  ResourceKey,
  ScoreBreakdown,
  SetiEngineResult,
  SetiGameState,
  TraceColor,
} from '../types/seti';
import { FREE_ACTION_LABEL_KO, PLAYER_COLORS, TRACE_META } from '../utils/assets';

export const PROBE_LAUNCH_COST = 2;
export const ORBIT_CREDIT_COST = 1;
export const ORBIT_ENERGY_COST = 1;
export const LAND_ENERGY_COST = 3;
export const SCAN_CREDIT_COST = 1;
export const SCAN_ENERGY_COST = 2;
export const ANALYZE_DATA_COST = 6;
export const ANALYZE_ENERGY_COST = 1;
export const TECH_PUBLICITY_COST = 6;

// === 결정적 PRNG ===
function nextRand(state: SetiGameState): number {
  let x = state.rngState >>> 0;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  state.rngState = x >>> 0;
  return (x >>> 0) / 0x100000000;
}

function shuffle<T>(arr: T[], state: SetiGameState): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand(state) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function cloneState(state: SetiGameState): SetiGameState {
  return JSON.parse(JSON.stringify(state)) as SetiGameState;
}

export function addLog(
  state: SetiGameState,
  message: string,
  tone: 'info' | 'good' | 'warn' | 'alien' | 'solar' | 'rival' | 'round' = 'info',
): void {
  const id = (state.nextLogId ?? 0) + 1;
  state.nextLogId = id;
  state.logs.unshift({ id, round: state.round, tone, message });
  if (state.logs.length > 100) state.logs.length = 100;
}

function drawCards(state: SetiGameState, p: PlayerState, count: number): void {
  for (let i = 0; i < count; i += 1) {
    if (state.deck.length === 0 && state.discard.length > 0) {
      state.deck = shuffle(state.discard, state);
      state.discard = [];
    }
    const cid = state.deck.pop();
    if (cid) p.hand.push(cid);
  }
}

function refillCardRow(state: SetiGameState): void {
  while (state.cardRow.length < 3) {
    if (state.deck.length === 0 && state.discard.length > 0) {
      state.deck = shuffle(state.discard, state);
      state.discard = [];
    }
    const cid = state.deck.pop();
    if (!cid) break;
    state.cardRow.push(cid);
  }
}

function hasTech(p: PlayerState, techId: string): boolean {
  return p.techIds.includes(techId);
}

function addData(p: PlayerState, amount: number): void {
  const total = p.data + amount;
  if (total > 6 && hasTech(p, 't_comp_3')) p.vp += total - 6;
  p.data = Math.min(6, Math.max(0, total));
}

function addPublicity(p: PlayerState, amount: number): void {
  p.publicity = Math.min(6, Math.max(0, p.publicity + amount));
}

function advanceTurn(state: SetiGameState): void {
  const n = state.players.length;
  for (let i = 1; i <= n; i += 1) {
    const idx = (state.activeSlot + i) % n;
    if (!state.players[idx].passed) {
      state.activeSlot = idx;
      return;
    }
  }
}

// === 태양계 3단 링 회전 ===
export function rotateSolarSystem(state: SetiGameState): void {
  // 내부(0)는 매번 회전, 중간(1)은 짝수 회차, 외부(2)는 3배수 회차 회전 (+기어 효과)
  state.rotationCount += 1;
  state.ringRotations[0] = (state.ringRotations[0] + 1) % 8;
  if (state.rotationCount % 2 === 0) state.ringRotations[1] = (state.ringRotations[1] + 1) % 8;
  if (state.rotationCount % 3 === 0) state.ringRotations[2] = (state.ringRotations[2] + 1) % 8;

  // 궤도선/착륙선은 소속 행성 섹터를 따라 이동, 우주 비행 탐사선은 중간 링 회전 주기에 연동해 공전
  for (const pr of state.probes) {
    if (pr.planetId) {
      const pDef = PLANET_MAP[pr.planetId];
      if (pDef) pr.sectorIndex = getPlanetSector(pDef, state.ringRotations);
    } else if (pr.status === 'space' && state.rotationCount % 2 === 0) {
      pr.sectorIndex = (pr.sectorIndex + 1) % 8;
    }
  }
  addLog(state, `태양계 3단 링 회전! (${state.rotationCount}회차)`, 'solar');
}

// === 초기 게임 생성 ===
export function createInitialGame(config: GameConfig, seed?: number): SetiGameState {
  const actualSeed = seed ?? Math.floor(Math.random() * 1_000_000) + 1;
  const playerCount = config.mode === 'rival_solo' ? 2 : Math.max(2, Math.min(4, config.aiCount + 1));

  const state: SetiGameState = {
    version: 1,
    seed: actualSeed,
    rngState: actualSeed >>> 0 || 777123,
    config: { ...config },
    round: 1,
    maxRounds: 5,
    phase: config.useSpaceAgency ? 'setup' : 'action',
    activeSlot: 0,
    firstPlayerSlot: 0,
    ringRotations: [0, 0, 0],
    rotationCount: 0,
    sectors: createInitialSectors(),
    probes: [],
    nextProbeId: 1,
    deck: [],
    discard: [],
    cardRow: [],
    aliens: [
      { slotIndex: 0, alienId: 'centaurians', discovered: false, traces: { yellow: null, blue: null, red: null }, overflowVpClaims: [] },
      { slotIndex: 1, alienId: 'anomalies', discovered: false, traces: { yellow: null, blue: null, red: null }, overflowVpClaims: [] },
    ],
    recentDiscoveryId: null,
    availableTechIds: TECH_TILES.map((t) => t.id),
    rivalDeck: [],
    rivalDiscard: [],
    lastRivalCardId: null,
    players: [],
    result: 'playing',
    nextLogId: 0,
    logs: [],
  };

  // 외계 종족 2종 선택
  const alienPool = config.useSpaceAgency ? ALL_ALIEN_IDS : BASE_ALIEN_IDS;
  const pair: [AlienId, AlienId] = config.alienPair
    ? config.alienPair
    : (shuffle(alienPool, state).slice(0, 2) as [AlienId, AlienId]);
  state.aliens = [
    { slotIndex: 0, alienId: pair[0], discovered: false, traces: { yellow: null, blue: null, red: null }, overflowVpClaims: [] },
    { slotIndex: 1, alienId: pair[1], discovered: false, traces: { yellow: null, blue: null, red: null }, overflowVpClaims: [] },
  ];

  // 본판 + (옵션) 우주 기관 덱
  const deckPool = config.useSpaceAgency ? [...BASE_DECK_IDS, ...SA_DECK_IDS] : [...BASE_DECK_IDS];
  state.deck = shuffle(deckPool, state);
  refillCardRow(state);

  // 라이벌 덱
  if (config.mode === 'rival_solo') {
    state.rivalDeck = shuffle(RIVAL_CARDS.map((r) => r.id), state);
  }

  // 플레이어 생성
  for (let i = 0; i < playerCount; i += 1) {
    const isRival = config.mode === 'rival_solo' && i === 1;
    const isAi = i > 0 && !isRival;
    const p: PlayerState = {
      slotIndex: i,
      name: isRival
        ? `공식 라이벌 (난이도 ${config.rivalDifficulty})`
        : isAi
          ? `AI ${i} (Lv.${config.aiLevel})`
          : '플레이어',
      isAi,
      isRival,
      aiLevel: isRival ? config.rivalDifficulty : config.aiLevel,
      colorHex: PLAYER_COLORS[i % PLAYER_COLORS.length],
      orgId: config.useSpaceAgency ? null : STANDARD_ORG.id,
      credits: STANDARD_ORG.startingCredits,
      energy: STANDARD_ORG.startingEnergy,
      data: 0,
      publicity: 0,
      move: 0,
      vp: 0,
      incomeCredits: STANDARD_ORG.incomeCredits,
      incomeEnergy: STANDARD_ORG.incomeEnergy,
      incomeCards: STANDARD_ORG.incomeCards,
      tuckedIncomeCards: [],
      hand: [],
      playedCards: [],
      techIds: [],
      passed: false,
      passOrder: null,
      totalTracesPlaced: 0,
      totalScansWon: 0,
      totalProbesLaunched: 0,
      setupDone: !config.useSpaceAgency,
    };
    drawCards(state, p, 5);
    state.players.push(p);
  }

  // AI / 라이벌 기관 자동 배정
  if (config.useSpaceAgency) {
    const orgShuffle = shuffle([...SPACE_AGENCY_ORGS], state);
    for (let i = 1; i < state.players.length; i += 1) {
      applyOrgToPlayer(state, i, orgShuffle[i % orgShuffle.length].id);
      state.players[i].setupDone = true;
    }
  }

  addLog(
    state,
    `세티 탐사 시작! 외계 종족: ${ALIEN_SPECIES[pair[0]].nameKo} · ${ALIEN_SPECIES[pair[1]].nameKo}`,
    'good',
  );
  return state;
}

function applyOrgToPlayer(state: SetiGameState, slot: number, orgId: string): void {
  const p = state.players[slot];
  const org = ORG_MAP[orgId] ?? STANDARD_ORG;
  p.orgId = org.id;
  p.credits = org.startingCredits;
  p.energy = org.startingEnergy;
  p.data = org.startingData;
  p.publicity = org.startingPublicity;
  p.move = org.startingMove;
  p.incomeCredits = org.incomeCredits;
  p.incomeEnergy = org.incomeEnergy;
  p.incomeCards = org.incomeCards;
  if (org.startingProbe) {
    const earthSector = getPlanetSector(PLANET_MAP.earth, state.ringRotations);
    state.probes.push({
      id: `pr_${state.nextProbeId++}`,
      owner: slot,
      sectorIndex: earthSector,
      status: 'space',
      planetId: null,
    });
    p.totalProbesLaunched += 1;
  }
}

export function chooseOrganization(prev: SetiGameState, slot: number, orgId: string): SetiEngineResult {
  const state = cloneState(prev);
  const p = state.players[slot];
  if (!p || !ORG_MAP[orgId]) return { ok: false, state: prev, error: '올바른 우주 기관을 선택하세요.' };
  applyOrgToPlayer(state, slot, orgId);
  p.setupDone = true;
  addLog(state, `${p.name}: [${ORG_MAP[orgId].nameKo}] 선택 완료!`, 'good');
  if (state.players.every((pl) => pl.setupDone)) {
    state.phase = 'action';
    state.activeSlot = state.firstPlayerSlot;
  }
  return { ok: true, state };
}

// === 외계 흔적 배치 & 외계 종족 발견 ===
export function placeAlienTrace(state: SetiGameState, slot: number, color: TraceColor): void {
  const p = state.players[slot];
  if (!p) return;
  const org = p.orgId ? ORG_MAP[p.orgId] : null;
  if (org?.bonusTraceVp) p.vp += org.bonusTraceVp;
  p.totalTracesPlaced += 1;

  // 빈 슬롯이 있는 외계 종족 우선 배치
  for (const ab of state.aliens) {
    if (ab.traces[color] === null) {
      ab.traces[color] = slot;
      const sp = ALIEN_SPECIES[ab.alienId];
      p.vp += ab.slotIndex === 0 ? 3 : 2;
      addLog(state, `${p.name}: [${sp.nameKo}]에 ${TRACE_META[color].labelKo} 배치!`, 'alien');

      // 3색 모두 채워지면 최초 발견!
      if (!ab.discovered && ab.traces.yellow !== null && ab.traces.blue !== null && ab.traces.red !== null) {
        ab.discovered = true;
        state.recentDiscoveryId = ab.alienId;
        const rw = sp.discoveryReward;
        p.vp += ab.slotIndex === 0 ? rw.vp : 3;
        addPublicity(p, rw.publicity ?? 1);
        p.credits += rw.credits ?? 0;
        p.energy += rw.energy ?? 0;
        addData(p, rw.data ?? 0);
        if (rw.draw) drawCards(state, p, rw.draw);

        // 전용 외계인 카드를 덱 상단에 합류시키고 1장을 공개 열에 즉시 노출
        const alienIds = ALIEN_CARD_IDS_BY_SPECIES[ab.alienId] ?? [];
        if (alienIds.length > 0) {
          const shuffledAlien = shuffle(alienIds, state);
          const featuredAlienCard = shuffledAlien.pop();
          state.deck.push(...shuffledAlien);
          if (featuredAlienCard) {
            if (state.cardRow.length >= 3) {
              const displaced = state.cardRow.pop();
              if (displaced) state.deck.push(displaced);
            }
            state.cardRow.push(featuredAlienCard);
          }
        }
        addLog(state, `★ 외계 지성체 [${sp.nameKo}] 최초 발견!! 전용 카드 해금 및 공개 열 등장!`, 'alien');
      }
      return;
    }
  }

  // 두 종족 모두 해당 색이 찼으면 오버플로우 VP(+3)
  state.aliens[0].overflowVpClaims.push({ slot, vp: 3 });
  p.vp += 3;
  addLog(state, `${p.name}: 외계 흔적 오버플로우 보너스 (+3 VP)`, 'alien');
}

// === 주 행동 8종 ===
export function launchProbe(prev: SetiGameState, slot: number): SetiEngineResult {
  const state = cloneState(prev);
  const p = state.players[slot];
  if (!p || state.phase !== 'action' || p.passed) return { ok: false, state: prev };
  const org = p.orgId ? ORG_MAP[p.orgId] : null;
  const cost = Math.max(0, PROBE_LAUNCH_COST - (org?.discountProbe ?? 0));
  if (p.credits < cost) return { ok: false, state: prev, error: `크레딧 ${cost}이 필요합니다.` };

  p.credits -= cost;
  const earthSector = getPlanetSector(PLANET_MAP.earth, state.ringRotations);
  state.probes.push({
    id: `pr_${state.nextProbeId++}`,
    owner: slot,
    sectorIndex: earthSector,
    status: 'space',
    planetId: null,
  });
  p.totalProbesLaunched += 1;
  if (hasTech(p, 't_probe_1')) p.move += 1;
  addLog(state, `${p.name}: 지구 섹터(${earthSector + 1})에 탐사선 발사!`, 'good');
  advanceTurn(state);
  return { ok: true, state };
}

export function moveProbe(prev: SetiGameState, slot: number, probeId: string, targetSector: number): SetiEngineResult {
  const state = cloneState(prev);
  const p = state.players[slot];
  const pr = state.probes.find((x) => x.id === probeId && x.owner === slot && x.status === 'space');
  if (!p || !pr) return { ok: false, state: prev, error: '이동 가능한 우주 탐사선이 없습니다.' };
  const dist = Math.min(
    Math.abs(targetSector - pr.sectorIndex),
    8 - Math.abs(targetSector - pr.sectorIndex),
  );
  if (dist === 0) return { ok: false, state: prev };
  if (p.move < dist) return { ok: false, state: prev, error: `이동력이 부족합니다 (필요 ${dist}, 보유 ${p.move}).` };

  p.move -= dist;
  pr.sectorIndex = targetSector;
  const hasPlanetHere = PLANETS.some(
    (pl) => getPlanetSector(pl, state.ringRotations) === targetSector,
  );
  if (hasTech(p, 't_probe_2') && hasPlanetHere) addData(p, 1);
  addLog(state, `${p.name}: 탐사선 이동 → ${state.sectors[targetSector]?.nameKo} (${targetSector + 1})`, 'info');
  return { ok: true, state };
}

export function orbitPlanet(prev: SetiGameState, slot: number, probeId: string, planetId: PlanetId): SetiEngineResult {
  const state = cloneState(prev);
  const p = state.players[slot];
  const pr = state.probes.find((x) => x.id === probeId && x.owner === slot && x.status === 'space');
  const pl = PLANET_MAP[planetId];
  if (!p || !pr || !pl || !pl.canOrbit) return { ok: false, state: prev, error: '궤도 진입할 수 없는 대상입니다.' };
  const plSector = getPlanetSector(pl, state.ringRotations);
  if (pr.sectorIndex !== plSector) return { ok: false, state: prev, error: `${pl.nameKo}이(가) 있는 섹터로 먼저 이동하세요.` };
  if (p.credits < ORBIT_CREDIT_COST || p.energy < ORBIT_ENERGY_COST) {
    return { ok: false, state: prev, error: `크레딧 ${ORBIT_CREDIT_COST} · 에너지 ${ORBIT_ENERGY_COST}이 필요합니다.` };
  }

  p.credits -= ORBIT_CREDIT_COST;
  p.energy -= ORBIT_ENERGY_COST;
  pr.status = 'orbiter';
  pr.planetId = planetId;

  const rw = pl.orbitReward;
  p.vp += rw.vp + (hasTech(p, 't_probe_4') ? 2 : 0);
  addPublicity(p, rw.publicity ?? 0);
  addData(p, rw.data ?? 0);
  p.credits += rw.credits ?? 0;
  p.energy += rw.energy ?? 0;
  if (rw.draw) drawCards(state, p, rw.draw);
  placeAlienTrace(state, slot, 'blue');
  addLog(state, `${p.name}: [${pl.nameKo}] 궤도 진입 성공! (+${rw.vp} VP, 청색 흔적)`, 'good');
  advanceTurn(state);
  return { ok: true, state };
}

export function landOnPlanet(prev: SetiGameState, slot: number, probeId: string, planetId: PlanetId): SetiEngineResult {
  const state = cloneState(prev);
  const p = state.players[slot];
  const pr = state.probes.find((x) => x.id === probeId && x.owner === slot && x.status !== 'lander');
  const pl = PLANET_MAP[planetId];
  if (!p || !pr || !pl || !pl.canLand) return { ok: false, state: prev, error: '착륙할 수 없는 행성입니다.' };
  if (pr.status === 'orbiter' && pr.planetId && pr.planetId !== planetId) {
    return { ok: false, state: prev, error: '궤도선은 현재 소속 행성에만 착륙할 수 있습니다.' };
  }
  const plSector = getPlanetSector(pl, state.ringRotations);
  if (pr.sectorIndex !== plSector) return { ok: false, state: prev, error: `${pl.nameKo}이(가) 있는 섹터로 먼저 이동하세요.` };

  const energyCost = Math.max(1, LAND_ENERGY_COST - (pr.status === 'orbiter' ? 1 : 0) - (hasTech(p, 't_probe_3') ? 1 : 0));
  if (p.energy < energyCost) return { ok: false, state: prev, error: `에너지 ${energyCost}이 필요합니다.` };

  p.energy -= energyCost;
  pr.status = 'lander';
  pr.planetId = planetId;

  const rw = pl.landReward;
  p.vp += rw.vp;
  addPublicity(p, rw.publicity ?? 0);
  addData(p, rw.data ?? 0);
  p.credits += rw.credits ?? 0;
  p.energy += rw.energy ?? 0;
  if (rw.draw) drawCards(state, p, rw.draw);
  placeAlienTrace(state, slot, 'red');
  addLog(state, `${p.name}: [${pl.nameKo}] 착륙 성공! (+${rw.vp} VP, 적색 흔적)`, 'good');
  advanceTurn(state);
  return { ok: true, state };
}

export function addSignalToSector(state: SetiGameState, slot: number, sectorIndex: number, amount: number): void {
  const sec = state.sectors[sectorIndex];
  const p = state.players[slot];
  if (!sec || !p) return;
  for (let i = 0; i < amount; i += 1) {
    sec.signals.push(slot);
    if (sec.signals.length >= 4) {
      const counts = new Map<number, number>();
      for (const s of sec.signals) counts.set(s, (counts.get(s) ?? 0) + 1);
      const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1]);
      const topCount = ranked[0]?.[1] ?? 0;
      const winners = ranked.filter(([, cnt]) => cnt === topCount).map(([s]) => s);

      for (const winner of winners) {
        const wp = state.players[winner];
        if (!wp) continue;
        wp.vp += 4 + (hasTech(wp, 't_tele_4') ? 3 : 0);
        wp.totalScansWon += 1;
        placeAlienTrace(state, winner, 'yellow');
        const label = winners.length > 1 ? '공동 1등' : '1등';
        addLog(state, `[${sec.nameKo}] 신호 정산! ${label} ${wp.name} (+4 VP, 황색 흔적)`, 'good');
      }
      if (winners.length === 1 && ranked[1] !== undefined) {
        const runner = ranked[1][0];
        if (state.players[runner]) {
          state.players[runner].vp += 2;
          addLog(state, `[${sec.nameKo}] 신호 정산! 2등 ${state.players[runner].name} (+2 VP)`, 'info');
        }
      }
      sec.signals = [];
      sec.completedCount += 1;
    }
  }
}

export function scanSector(prev: SetiGameState, slot: number, sectorIndex: number): SetiEngineResult {
  const state = cloneState(prev);
  const p = state.players[slot];
  if (!p || state.phase !== 'action' || p.passed) return { ok: false, state: prev };
  const org = p.orgId ? ORG_MAP[p.orgId] : null;
  const eCost = Math.max(0, SCAN_ENERGY_COST - (org?.discountScan ?? 0) - (hasTech(p, 't_tele_3') ? 1 : 0));
  if (p.credits < SCAN_CREDIT_COST || p.energy < eCost) {
    return { ok: false, state: prev, error: `크레딧 ${SCAN_CREDIT_COST} · 에너지 ${eCost}이 필요합니다.` };
  }
  p.credits -= SCAN_CREDIT_COST;
  p.energy -= eCost;
  const sigCount = 2 + (hasTech(p, 't_tele_1') ? 1 : 0);
  if (hasTech(p, 't_tele_2')) addData(p, 1);
  addSignalToSector(state, slot, sectorIndex, sigCount);
  addLog(state, `${p.name}: [${state.sectors[sectorIndex]?.nameKo}] 스캔 (신호 +${sigCount})`, 'info');
  advanceTurn(state);
  return { ok: true, state };
}

export function analyzeData(prev: SetiGameState, slot: number): SetiEngineResult {
  const state = cloneState(prev);
  const p = state.players[slot];
  if (!p || state.phase !== 'action' || p.passed) return { ok: false, state: prev };
  if (p.data < ANALYZE_DATA_COST || p.energy < ANALYZE_ENERGY_COST) {
    return { ok: false, state: prev, error: `데이터 ${ANALYZE_DATA_COST} · 에너지 ${ANALYZE_ENERGY_COST}이 필요합니다.` };
  }
  p.data = 0;
  p.energy -= ANALYZE_ENERGY_COST;
  p.vp += 2 + (hasTech(p, 't_comp_2') ? 2 : 0);
  if (hasTech(p, 't_comp_1')) p.credits += 2;
  placeAlienTrace(state, slot, 'yellow');
  addLog(state, `${p.name}: 데이터 분석 완료! (+2 VP, 황색 흔적)`, 'alien');
  advanceTurn(state);
  return { ok: true, state };
}

export function playProjectCard(
  prev: SetiGameState,
  slot: number,
  cardId: string,
  fromRow = false,
  preferredSector?: number,
): SetiEngineResult {
  const state = cloneState(prev);
  const p = state.players[slot];
  const card = SETI_CARD_MAP[cardId];
  if (!p || !card || state.phase !== 'action' || p.passed) return { ok: false, state: prev };
  if (fromRow && !state.cardRow.includes(cardId)) return { ok: false, state: prev, error: '공개 열에 없는 카드입니다.' };
  if (!fromRow && !p.hand.includes(cardId)) return { ok: false, state: prev, error: '손패에 없는 카드입니다.' };

  const org = p.orgId ? ORG_MAP[p.orgId] : null;
  const cost = Math.max(0, card.cost - (org?.bonusCardCostMinus ?? 0));
  if (p.credits < cost) return { ok: false, state: prev, error: `크레딧 ${cost}이 필요합니다.` };

  p.credits -= cost;
  if (fromRow) {
    state.cardRow = state.cardRow.filter((id) => id !== cardId);
    refillCardRow(state);
  } else {
    p.hand = p.hand.filter((id) => id !== cardId);
  }
  p.playedCards.push(cardId);

  const eff = card.effect;
  p.credits += eff.credits ?? 0;
  p.energy += eff.energy ?? 0;
  addData(p, eff.data ?? 0);
  addPublicity(p, eff.publicity ?? 0);
  p.move += eff.move ?? 0;
  p.vp += (eff.vp ?? 0) + (hasTech(p, 't_comp_4') ? 1 : 0);
  if (eff.draw) drawCards(state, p, eff.draw);
  if (eff.incomeCredits) p.incomeCredits += eff.incomeCredits;
  if (eff.incomeEnergy) p.incomeEnergy += eff.incomeEnergy;
  if (eff.incomeCards) p.incomeCards += eff.incomeCards;
  if (eff.scan) {
    const validPref =
      preferredSector !== undefined && preferredSector >= 0 && preferredSector < state.sectors.length;
    const sameColorIdx = state.sectors.findIndex((s) => s.color === card.sector);
    const targetSec = validPref ? preferredSector : sameColorIdx >= 0 ? sameColorIdx : 0;
    addSignalToSector(state, slot, targetSec, eff.scan);
  }
  if (eff.launchProbe) {
    const earthSector = getPlanetSector(PLANET_MAP.earth, state.ringRotations);
    state.probes.push({ id: `pr_${state.nextProbeId++}`, owner: slot, sectorIndex: earthSector, status: 'space', planetId: null });
    p.totalProbesLaunched += 1;
  }
  if (eff.traceYellow) for (let i = 0; i < eff.traceYellow; i += 1) placeAlienTrace(state, slot, 'yellow');
  if (eff.traceBlue) for (let i = 0; i < eff.traceBlue; i += 1) placeAlienTrace(state, slot, 'blue');
  if (eff.traceRed) for (let i = 0; i < eff.traceRed; i += 1) placeAlienTrace(state, slot, 'red');
  if (eff.rotateSolar) rotateSolarSystem(state);

  addLog(state, `${p.name}: [${card.nameKo}] 플레이!`, 'good');
  advanceTurn(state);
  return { ok: true, state };
}

export function researchTech(prev: SetiGameState, slot: number, techId: string): SetiEngineResult {
  const state = cloneState(prev);
  const p = state.players[slot];
  const tech = TECH_MAP[techId];
  if (!p || !tech || state.phase !== 'action' || p.passed) return { ok: false, state: prev };
  if (!state.availableTechIds.includes(techId)) return { ok: false, state: prev, error: '이미 선점된 기술 타일입니다.' };
  if (p.publicity < TECH_PUBLICITY_COST) return { ok: false, state: prev, error: `홍보력 ${TECH_PUBLICITY_COST}이 필요합니다.` };

  p.publicity = 0;
  state.availableTechIds = state.availableTechIds.filter((id) => id !== techId);
  p.techIds.push(techId);
  p.vp += tech.vp;
  rotateSolarSystem(state);
  addLog(state, `${p.name}: 기술 [${tech.nameKo}] 연구 완료! (태양계 회전)`, 'solar');
  advanceTurn(state);
  return { ok: true, state };
}

// === 자유 행동 ===
export function discardForFreeAction(prev: SetiGameState, slot: number, cardId: string): SetiEngineResult {
  const state = cloneState(prev);
  const p = state.players[slot];
  const card = SETI_CARD_MAP[cardId];
  if (!p || !card || !p.hand.includes(cardId)) return { ok: false, state: prev };

  p.hand = p.hand.filter((id) => id !== cardId);
  state.discard.push(cardId);
  if (card.freeAction === 'move') p.move += 1;
  else if (card.freeAction === 'publicity') addPublicity(p, 1);
  else if (card.freeAction === 'data') addData(p, 1);
  else p.credits += 1;

  addLog(state, `${p.name}: 카드 버리기 → ${FREE_ACTION_LABEL_KO[card.freeAction]}`, 'info');
  return { ok: true, state };
}

export function tradeResource(
  prev: SetiGameState,
  slot: number,
  from: Exclude<ResourceKey, 'move'>,
  to: Exclude<ResourceKey, 'move'>,
): SetiEngineResult {
  const state = cloneState(prev);
  const p = state.players[slot];
  if (!p || from === to || p[from] < 2) return { ok: false, state: prev, error: '교환할 자원이 2 이상 필요합니다.' };
  p[from] -= 2;
  if (to === 'data') addData(p, 1);
  else if (to === 'publicity') addPublicity(p, 1);
  else p[to] += 1;
  addLog(state, `${p.name}: 자원 2:1 교환 (${from}→${to})`, 'info');
  return { ok: true, state };
}

// === 라운드 패스 & 라운드 정산 ===
export function passRound(prev: SetiGameState, slot: number, incomeCardId?: string): SetiEngineResult {
  const state = cloneState(prev);
  const p = state.players[slot];
  if (!p || state.phase !== 'action' || p.passed) return { ok: false, state: prev };

  const alreadyPassed = state.players.filter((x) => x.passed).length;
  p.passed = true;
  p.passOrder = alreadyPassed + 1;
  if (alreadyPassed === 0) {
    state.firstPlayerSlot = slot;
    p.vp += 1;
  }

  if (incomeCardId && p.hand.includes(incomeCardId)) {
    const c = SETI_CARD_MAP[incomeCardId];
    p.hand = p.hand.filter((id) => id !== incomeCardId);
    p.tuckedIncomeCards.push(incomeCardId);
    if (c?.income === 'credits') p.incomeCredits += 1;
    else if (c?.income === 'energy') p.incomeEnergy += 1;
    else p.incomeCards += 1;
    addLog(state, `${p.name}: 패스 (수입 카드 [${c?.nameKo}] 삽입!)`, 'info');
  } else {
    addLog(state, `${p.name}: ${state.round}라운드 패스`, 'info');
  }

  if (state.players.every((pl) => pl.passed)) {
    resolveEndOfRound(state);
  } else {
    advanceTurn(state);
  }
  return { ok: true, state };
}

function resolveEndOfRound(state: SetiGameState): void {
  if (state.round >= state.maxRounds) {
    state.result = 'finished';
    state.phase = 'game_over';
    addLog(state, '5라운드 종료! 최종 점수를 집계합니다.', 'good');
    return;
  }

  state.round += 1;
  state.activeSlot = state.firstPlayerSlot;
  for (const p of state.players) {
    p.credits += p.incomeCredits;
    p.energy += p.incomeEnergy;
    drawCards(state, p, Math.max(1, p.incomeCards - p.hand.length));
    p.passed = false;
    p.passOrder = null;
  }
  addLog(state, `=== ${state.round}라운드 시작! 수입 지급 완료 ===`, 'round');
}

export function clearRecentDiscovery(prev: SetiGameState): SetiEngineResult {
  return { ok: true, state: { ...cloneState(prev), recentDiscoveryId: null } };
}

export function calculateScoreBreakdown(state: SetiGameState, slot: number): ScoreBreakdown {
  const p = state.players[slot];
  const org = p.orgId ? ORG_MAP[p.orgId] : STANDARD_ORG;
  const alienBonus = p.totalTracesPlaced * 2;
  const milestoneBonus = (p.totalScansWon >= 2 ? 4 : 0) + (p.totalProbesLaunched >= 3 ? 4 : 0);
  const techBonus = p.techIds.length * 2;
  return {
    slotIndex: slot,
    name: p.name,
    orgNameKo: org.nameKo,
    inGameVp: p.vp,
    alienBonus,
    milestoneBonus,
    techBonus,
    total: p.vp + alienBonus + milestoneBonus + techBonus,
  };
}
