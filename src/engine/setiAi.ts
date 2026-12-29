// 〈세티 (SETI)〉 공식 솔로 라이벌 봇 & 5단계 스마트 AI
import { SETI_CARD_MAP } from '../data/setiCards';
import { ORG_MAP } from '../data/setiOrganizations';
import { RIVAL_CARD_MAP, RIVAL_DIFFICULTY_META } from '../data/setiRival';
import { PLANET_MAP, getPlanetSector } from '../data/setiSolarSystem';
import type { PlayerState, SetiGameState } from '../types/seti';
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
  addLog,
  addSignalToSector,
  analyzeData,
  discardForFreeAction,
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

function scoreCardForAi(cardId: string, lv: number): number {
  const c = SETI_CARD_MAP[cardId];
  if (!c) return -1;
  const eff = c.effect;
  let score =
    (eff.vp ?? 0) * 1.6 +
    (eff.traceYellow ?? 0) * 6 +
    (eff.traceBlue ?? 0) * 6 +
    (eff.traceRed ?? 0) * 6 +
    (eff.scan ?? 0) * 2.2 +
    (eff.data ?? 0) * 1.2 +
    (eff.publicity ?? 0) * 1.2 +
    (eff.energy ?? 0) * 1.1 +
    (eff.credits ?? 0) * 1.0 +
    (eff.draw ?? 0) * 1.5 +
    (eff.launchProbe ? 4 : 0) +
    (eff.rotateSolar ? 2.5 : 0) +
    (c.expansion === 'alien' ? 4 : 0);
  if (lv <= 1) score = Math.max(1, c.cost);
  return score - c.cost * (lv >= 4 ? 0.6 : 0.3);
}

function getEffectiveCardCost(p: PlayerState, cardId: string): number {
  const c = SETI_CARD_MAP[cardId];
  if (!c) return 999;
  const org = p.orgId ? ORG_MAP[p.orgId] : null;
  return Math.max(0, c.cost - (org?.bonusCardCostMinus ?? 0));
}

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
  const gainedVp = (card?.vp ?? 2) + Math.floor(bonus / 2);
  rp.vp += gainedVp;
  rp.publicity = Math.min(6, rp.publicity + (card?.publicity ?? 1));

  if (card?.primaryAction === 'orbit') placeAlienTrace(st, slot, 'blue');
  else if (card?.primaryAction === 'land') placeAlienTrace(st, slot, 'red');
  else if (card?.primaryAction === 'analyze') placeAlienTrace(st, slot, 'yellow');
  else if (card?.primaryAction === 'tech' && st.availableTechIds.length > 0) {
    st.availableTechIds.shift();
    rotateSolarSystem(st);
  } else if (card?.primaryAction === 'scan') {
    const bestSec = [...st.sectors].sort((a, b) => b.signals.length - a.signals.length)[0] ?? st.sectors[st.round % 8];
    addSignalToSector(st, slot, bestSec.index, 2);
  } else if (card?.primaryAction === 'launch') {
    rp.totalProbesLaunched += 1;
  }

  const summaryKo = `${rp.name}: [${card?.nameKo ?? '라이벌 행동'}] (+${gainedVp} VP)`;
  addLog(st, summaryKo, 'rival');

  // 다음 턴 플레이어로 넘김
  const n = st.players.length;
  for (let i = 1; i <= n; i += 1) {
    const idx = (st.activeSlot + i) % n;
    if (!st.players[idx].passed) {
      st.activeSlot = idx;
      break;
    }
  }
  return { state: st, summaryKo };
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

  // 2.5) Lv.5: 신호 3/4 임박 섹터 스캔 선점 (1등 보상 탈취)
  const org = p.orgId ? ORG_MAP[p.orgId] : null;
  const scanECost = Math.max(0, SCAN_ENERGY_COST - (org?.discountScan ?? 0) - (p.techIds.includes('t_tele_3') ? 1 : 0));
  if (lv >= 5 && p.credits >= SCAN_CREDIT_COST && p.energy >= scanECost) {
    const hotSec = [...state.sectors]
      .filter((s) => s.signals.length >= 2)
      .sort((a, b) => b.signals.length - a.signals.length)[0];
    if (hotSec) {
      const r = scanSector(state, slot, hotSec.index);
      if (r.ok) return { state: r.state, summaryKo: `${p.name}: ${hotSec.nameKo} 선점 스캔!` };
    }
  }

  // 3) 기존 탐사선 궤도/착륙 (Lv.4+는 이동력 부족 시 자유 행동으로 이동 카드 활용)
  let cur = state;
  let spaceProbe = cur.probes.find((pr) => pr.owner === slot && pr.status === 'space');
  if (spaceProbe) {
    const matchOrbit = Object.values(PLANET_MAP).find(
      (pl) => pl.canOrbit && getPlanetSector(pl, cur.ringRotations) === spaceProbe?.sectorIndex,
    );
    if (matchOrbit && cur.players[slot].credits >= ORBIT_CREDIT_COST && cur.players[slot].energy >= ORBIT_ENERGY_COST) {
      const r = orbitPlanet(cur, slot, spaceProbe.id, matchOrbit.id);
      if (r.ok) return { state: r.state, summaryKo: `${p.name}: ${matchOrbit.nameKo} 궤도 진입` };
    }
    if (lv >= 4 && cur.players[slot].move < 1) {
      const moveDiscard = cur.players[slot].hand.find((cid) => SETI_CARD_MAP[cid]?.freeAction === 'move');
      if (moveDiscard) {
        const dRes = discardForFreeAction(cur, slot, moveDiscard);
        if (dRes.ok) cur = dRes.state;
      }
    }
    spaceProbe = cur.probes.find((pr) => pr.owner === slot && pr.status === 'space');
    if (spaceProbe && cur.players[slot].move > 0) {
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
  const orbiter = cur.probes.find(
    (pr) => pr.owner === slot && pr.status === 'orbiter' && pr.planetId && PLANET_MAP[pr.planetId]?.canLand,
  );
  if (orbiter && orbiter.planetId && cur.players[slot].energy >= LAND_ENERGY_COST - 1) {
    const r = landOnPlanet(cur, slot, orbiter.id, orbiter.planetId);
    if (r.ok) return { state: r.state, summaryKo: `${p.name}: ${PLANET_MAP[orbiter.planetId].nameKo} 착륙!` };
  }

  // 4) 손패 및 공개 열(Lv.3+)에서 현재 크레딧(0코스트 포함)으로 낼 수 있는 최고 가치 카드 플레이
  const cp = cur.players[slot];
  const candidates: Array<{ id: string; fromRow: boolean; score: number }> = [];
  for (const cid of cp.hand) {
    if (cp.credits >= getEffectiveCardCost(cp, cid)) {
      candidates.push({ id: cid, fromRow: false, score: scoreCardForAi(cid, lv) });
    }
  }
  if (lv >= 3) {
    for (const cid of cur.cardRow) {
      if (cp.credits >= getEffectiveCardCost(cp, cid)) {
        candidates.push({ id: cid, fromRow: true, score: scoreCardForAi(cid, lv) + (SETI_CARD_MAP[cid]?.expansion === 'alien' ? 3 : 0.4) });
      }
    }
  }
  if (candidates.length > 0) {
    candidates.sort((a, b) => b.score - a.score);
    const best = candidates[0];
    const bestSec = [...cur.sectors].sort((a, b) => b.signals.length - a.signals.length)[0]?.index ?? 0;
    const r = playProjectCard(cur, slot, best.id, best.fromRow, bestSec);
    if (r.ok) {
      const cardName = SETI_CARD_MAP[best.id]?.nameKo ?? '프로젝트 카드';
      return { state: r.state, summaryKo: `${cp.name}: [${cardName}] 플레이` };
    }
  }

  // 5) 섹터 스캔 (신호 높은 곳 우선)
  if (cp.credits >= SCAN_CREDIT_COST && cp.energy >= scanECost) {
    const target = [...cur.sectors].sort((a, b) => b.signals.length - a.signals.length)[0];
    const r = scanSector(cur, slot, target.index);
    if (r.ok) return { state: r.state, summaryKo: `${cp.name}: ${target.nameKo} 스캔` };
  }

  // 6) 탐사선 발사
  const probeCost = Math.max(0, PROBE_LAUNCH_COST - (org?.discountProbe ?? 0));
  if (cp.credits >= probeCost && lv >= 2) {
    const r = launchProbe(cur, slot);
    if (r.ok) return { state: r.state, summaryKo: `${cp.name}: 탐사선 발사` };
  }

  // 7) 패스 (수입 카드 1장 삽입)
  const incomeCard = cp.hand[0];
  const r = passRound(cur, slot, incomeCard);
  return { state: r.state, summaryKo: `${cp.name}: ${cur.round}라운드 패스` };
}
