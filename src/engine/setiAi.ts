// 〈세티 (SETI)〉 공식 솔로 라이벌 봇 & 5단계 스마트 AI
import { RIVAL_CARD_MAP, RIVAL_DIFFICULTY_META } from '../data/setiRival';
import { PLANET_MAP, getPlanetSector } from '../data/setiSolarSystem';
import type { SetiGameState } from '../types/seti';
import {
  ANALYZE_DATA_COST,
  ANALYZE_ENERGY_COST,
  LAND_ENERGY_COST,
  ORBIT_CREDIT_COST,
  ORBIT_ENERGY_COST,
  PROBE_LAUNCH_COST,
  SCAN_CREDIT_COST,
  SCAN_ENERGY_COST,
  TECH_PUBLICITY_COST,
  analyzeData,
  landOnPlanet,
  launchProbe,
  moveProbe,
  orbitPlanet,
  passRound,
  placeAlienTrace,
  playProjectCard,
  researchTech,
  rotateSolarSystem,
  scanSector,
} from './setiEngine';

/** 공식 라이벌 솔로 봇 1턴 행동 */
export function runRivalTurn(state: SetiGameState, slot: number): { state: SetiGameState; summaryKo: string } {
  const p = state.players[slot];
  if (!p || !p.isRival || p.passed || state.phase !== 'action') return { state, summaryKo: '' };

  if (state.rivalDeck.length === 0) {
    return { state: passRound(state, slot).state, summaryKo: `${p.name}: 라운드 패스` };
  }
  // 한 라운드에 약 3~4장 실행 후 패스
  if (p.playedCards.length >= state.round * 3) {
    const r = passRound(state, slot);
    return { state: r.state, summaryKo: `${p.name}: 라운드 패스` };
  }

  const nextId = state.rivalDeck[0];
  const card = RIVAL_CARD_MAP[nextId];
  const st = JSON.parse(JSON.stringify(state)) as SetiGameState;
  st.rivalDeck.shift();
  st.rivalDiscard.push(nextId);
  st.lastRivalCardId = nextId;
  const rp = st.players[slot];
  rp.playedCards.push(nextId);

  const bonus = RIVAL_DIFFICULTY_META[st.config.rivalDifficulty]?.bonusVpPerRound ?? 0;
  rp.vp += (card?.vp ?? 2) + Math.floor(bonus / 2);
  rp.publicity = Math.min(6, rp.publicity + (card?.publicity ?? 1));

  if (card?.primaryAction === 'orbit') placeAlienTrace(st, slot, 'blue');
  else if (card?.primaryAction === 'land') placeAlienTrace(st, slot, 'red');
  else if (card?.primaryAction === 'analyze') placeAlienTrace(st, slot, 'yellow');
  else if (card?.primaryAction === 'tech' && st.availableTechIds.length > 0) {
    st.availableTechIds.shift();
    rotateSolarSystem(st);
  } else if (card?.primaryAction === 'scan') {
    const secIdx = st.round % 8;
    st.sectors[secIdx].signals.push(slot);
  } else if (card?.primaryAction === 'launch') {
    rp.totalProbesLaunched += 1;
  }

  // 다음 턴 플레이어로 넘김
  const n = st.players.length;
  for (let i = 1; i <= n; i += 1) {
    const idx = (st.activeSlot + i) % n;
    if (!st.players[idx].passed) {
      st.activeSlot = idx;
      break;
    }
  }
  return { state: st, summaryKo: `${rp.name}: [${card?.nameKo}] (+${card?.vp ?? 2} VP)` };
}

/** 5단계 스마트 AI 1턴 행동 */
export function runAiTurn(state: SetiGameState, slot: number): { state: SetiGameState; summaryKo: string } {
  const p = state.players[slot];
  if (!p || !p.isAi || p.passed || state.phase !== 'action') return { state, summaryKo: '' };
  const lv = p.aiLevel;

  // 1) 데이터 6 분석 최우선
  if (p.data >= ANALYZE_DATA_COST && p.energy >= ANALYZE_ENERGY_COST) {
    const r = analyzeData(state, slot);
    if (r.ok) return { state: r.state, summaryKo: `${p.name}: 데이터 분석 (+황색 흔적)` };
  }

  // 2) 홍보 6 기술 연구 & 태양계 회전
  if (lv >= 2 && p.publicity >= TECH_PUBLICITY_COST && state.availableTechIds.length > 0) {
    const r = researchTech(state, slot, state.availableTechIds[0]);
    if (r.ok) return { state: r.state, summaryKo: `${p.name}: 기술 연구 & 태양계 회전` };
  }

  // 3) 기존 탐사선 궤도/착륙
  let cur = state;
  const spaceProbe = cur.probes.find((pr) => pr.owner === slot && pr.status === 'space');
  if (spaceProbe) {
    const matchOrbit = Object.values(PLANET_MAP).find(
      (pl) => pl.canOrbit && getPlanetSector(pl, cur.ringRotations) === spaceProbe.sectorIndex,
    );
    if (matchOrbit && p.credits >= ORBIT_CREDIT_COST && p.energy >= ORBIT_ENERGY_COST) {
      const r = orbitPlanet(cur, slot, spaceProbe.id, matchOrbit.id);
      if (r.ok) return { state: r.state, summaryKo: `${p.name}: ${matchOrbit.nameKo} 궤도 진입` };
    }
    if (p.move > 0) {
      const targetSec = (spaceProbe.sectorIndex + 1) % 8;
      const moved = moveProbe(cur, slot, spaceProbe.id, targetSec);
      if (moved.ok) {
        cur = moved.state;
        const postOrbit = Object.values(PLANET_MAP).find(
          (pl) => pl.canOrbit && getPlanetSector(pl, cur.ringRotations) === targetSec,
        );
        if (postOrbit && cur.players[slot].credits >= ORBIT_CREDIT_COST && cur.players[slot].energy >= ORBIT_ENERGY_COST) {
          const r = orbitPlanet(cur, slot, spaceProbe.id, postOrbit.id);
          if (r.ok) return { state: r.state, summaryKo: `${p.name}: 이동 후 ${postOrbit.nameKo} 궤도 진입` };
        }
      }
    }
  }
  const orbiter = cur.probes.find((pr) => pr.owner === slot && pr.status === 'orbiter' && pr.planetId && PLANET_MAP[pr.planetId]?.canLand);
  if (orbiter && orbiter.planetId && cur.players[slot].energy >= LAND_ENERGY_COST - 1) {
    const r = landOnPlanet(cur, slot, orbiter.id, orbiter.planetId);
    if (r.ok) return { state: r.state, summaryKo: `${p.name}: ${PLANET_MAP[orbiter.planetId].nameKo} 착륙!` };
  }

  // 4) 손패 카드 플레이
  const cp = cur.players[slot];
  if (cp.hand.length > 0 && cp.credits >= 1) {
    const cid = cp.hand[0];
    const r = playProjectCard(cur, slot, cid, false);
    if (r.ok) return { state: r.state, summaryKo: `${cp.name}: 프로젝트 카드 플레이` };
  }

  // 5) 섹터 스캔 (신호 높은 곳 우선)
  if (cp.credits >= SCAN_CREDIT_COST && cp.energy >= SCAN_ENERGY_COST) {
    const target = [...cur.sectors].sort((a, b) => b.signals.length - a.signals.length)[0];
    const r = scanSector(cur, slot, target.index);
    if (r.ok) return { state: r.state, summaryKo: `${cp.name}: ${target.nameKo} 스캔` };
  }

  // 6) 탐사선 발사
  if (cp.credits >= PROBE_LAUNCH_COST && lv >= 2) {
    const r = launchProbe(cur, slot);
    if (r.ok) return { state: r.state, summaryKo: `${cp.name}: 탐사선 발사` };
  }

  // 7) 패스 (수입 카드 1장 삽입)
  const incomeCard = cp.hand[0];
  const r = passRound(cur, slot, incomeCard);
  return { state: r.state, summaryKo: `${cp.name}: ${cur.round}라운드 패스` };
}
