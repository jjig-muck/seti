// 〈세티 (SETI): 본판 + 우주 기관 확장〉 핵심 규칙·에셋·AI 통합 단위 테스트 (12개 스위트)
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ALIEN_SPECIES, ALL_ALIEN_IDS } from '../src/data/setiAliens';
import { ALL_SETI_CARDS, ALIEN_CARD_IDS_BY_SPECIES, BASE_DECK_IDS, SA_DECK_IDS } from '../src/data/setiCards';
import { SETI_BEGINNER_STEPS, SETI_GLOSSARY, getBeginnerHint } from '../src/data/setiHelp';
import { SPACE_AGENCY_ORGS } from '../src/data/setiOrganizations';
import { PLANET_MAP, getPlanetSector } from '../src/data/setiSolarSystem';
import { runAiTurn, runRivalTurn } from '../src/engine/setiAi';
import {
  analyzeData,
  calculateScoreBreakdown,
  chooseOrganization,
  createInitialGame,
  discardForFreeAction,
  landOnPlanet,
  launchProbe,
  moveProbe,
  orbitPlanet,
  passRound,
  placeAlienTrace,
  researchTech,
  rotateSolarSystem,
  scanSector,
  tradeResource,
} from '../src/engine/setiEngine';
import type { GameConfig } from '../src/types/seti';

const ROOT = path.resolve(__dirname, '..', '..', '..');
const PUBLIC_ASSETS = path.join(ROOT, 'public', 'assets');

let passed = 0;
let failed = 0;

function runSuite(name: string, fn: () => void): void {
  try {
    fn();
    passed += 1;
    console.log(`PASS | ${name}`);
  } catch (err) {
    failed += 1;
    console.error(`FAIL | ${name}:`, err instanceof Error ? err.message : err);
  }
}

const BASE_CONFIG: GameConfig = {
  mode: 'ai_match',
  useSpaceAgency: false,
  aiCount: 1,
  aiLevel: 3,
  rivalDifficulty: 1,
  alienPair: ['centaurians', 'anomalies'],
  beginnerHintsOn: true,
};

// 1. 실물 에셋 전수 존재 검증
runSuite('1. 실물 에셋 파일 전수 존재 검증', () => {
  assert.ok(fs.existsSync(path.join(PUBLIC_ASSETS, 'cards', 'cards-1.webp')), 'cards-1.webp 누락');
  assert.ok(fs.existsSync(path.join(PUBLIC_ASSETS, 'cards', 'cards-2.webp')), 'cards-2.webp 누락');
  assert.ok(fs.existsSync(path.join(PUBLIC_ASSETS, 'ui', 'logo.png')), 'logo.png 누락');
  assert.ok(fs.existsSync(path.join(PUBLIC_ASSETS, 'ui', 'background.webp')), 'background.webp 누락');

  for (const aid of ALL_ALIEN_IDS) {
    const sp = ALIEN_SPECIES[aid];
    assert.ok(fs.existsSync(path.join(PUBLIC_ASSETS, sp.imagePath)), `외계인 이미지 누락: ${sp.imagePath}`);
    assert.ok(fs.existsSync(path.join(PUBLIC_ASSETS, sp.filterIconPath)), `외계인 아이콘 누락: ${sp.filterIconPath}`);
  }
  for (let i = 1; i <= 42; i += 1) {
    assert.ok(fs.existsSync(path.join(PUBLIC_ASSETS, 'cards', 'space-agency', `${i}.webp`)), `우주 기관 카드 ${i}.webp 누락`);
  }
  for (const org of SPACE_AGENCY_ORGS) {
    assert.ok(org.imagePath && fs.existsSync(path.join(PUBLIC_ASSETS, org.imagePath)), `기관 보드 JPG 누락: ${org.id}`);
  }
});

// 2. 카드 DB 236장 스프라이트 좌표 및 중복 ID 검증
runSuite('2. 카드 DB 236장 무결성 및 스프라이트 좌표 범위', () => {
  assert.equal(ALL_SETI_CARDS.length, 236, `총 카드 수 불일치: ${ALL_SETI_CARDS.length}`);
  assert.equal(BASE_DECK_IDS.length, 139);
  assert.equal(SA_DECK_IDS.length, 42);
  const idSet = new Set<string>();
  for (const c of ALL_SETI_CARDS) {
    assert.ok(!idSet.has(c.id), `중복 카드 ID: ${c.id}`);
    idSet.add(c.id);
    if (c.imagePath) {
      assert.ok(fs.existsSync(path.join(PUBLIC_ASSETS, c.imagePath)), `단독 카드 이미지 누락: ${c.imagePath}`);
    } else {
      assert.ok(c.sheet && fs.existsSync(path.join(PUBLIC_ASSETS, c.sheet)), `시트 누락: ${c.sheet}`);
      const cols = c.cols ?? 10;
      const rows = c.rows ?? 7;
      assert.ok((c.col ?? -1) >= 0 && (c.col ?? 99) < cols, `${c.id} col 범위 초과`);
      assert.ok((c.row ?? -1) >= 0 && (c.row ?? 99) < rows, `${c.id} row 범위 초과`);
    }
  }
});

// 3. 태양계 3단 링 회전 정확성
runSuite('3. 태양계 3단 링 회전 규칙 (내부 매회·중간 2회·외부 3회)', () => {
  const st = createInitialGame(BASE_CONFIG, 101);
  assert.deepEqual(st.ringRotations, [0, 0, 0]);
  rotateSolarSystem(st);
  assert.deepEqual(st.ringRotations, [1, 0, 0]);
  rotateSolarSystem(st);
  assert.deepEqual(st.ringRotations, [2, 1, 0]);
  rotateSolarSystem(st);
  assert.deepEqual(st.ringRotations, [3, 1, 1]);
  assert.equal(getPlanetSector(PLANET_MAP.mercury, st.ringRotations), (PLANET_MAP.mercury.baseSector + 3) % 8);
  assert.equal(getPlanetSector(PLANET_MAP.earth, st.ringRotations), (PLANET_MAP.earth.baseSector + 1) % 8);
  assert.equal(getPlanetSector(PLANET_MAP.jupiter, st.ringRotations), (PLANET_MAP.jupiter.baseSector + 1) % 8);
});

// 4. 탐사선 발사 → 이동 → 궤도 진입 → 착륙
runSuite('4. 탐사선 발사 · 이동 · 궤도 진입(청색) · 착륙(적색)', () => {
  let st = createInitialGame(BASE_CONFIG, 202);
  st.players[0].credits = 10;
  st.players[0].energy = 10;
  st.players[0].move = 5;

  const launched = launchProbe(st, 0);
  assert.ok(launched.ok, launched.error);
  st = launched.state;
  const pr = st.probes[0];
  assert.ok(pr && pr.status === 'space');

  const marsSec = getPlanetSector(PLANET_MAP.mars, st.ringRotations);
  const moved = moveProbe(st, 0, pr.id, marsSec);
  assert.ok(moved.ok, moved.error);
  st = moved.state;

  const orbited = orbitPlanet(st, 0, pr.id, 'mars');
  assert.ok(orbited.ok, orbited.error);
  st = orbited.state;
  assert.equal(st.aliens[0].traces.blue, 0);

  const landed = landOnPlanet(st, 0, pr.id, 'mars');
  assert.ok(landed.ok, landed.error);
  st = landed.state;
  assert.equal(st.probes[0].status, 'lander');
  assert.equal(st.aliens[0].traces.red, 0);
});

// 5. 섹터 스캔 & 신호 4 정산
runSuite('5. 섹터 스캔 및 신호 4 도달 시 1등/2등 정산', () => {
  let st = createInitialGame(BASE_CONFIG, 303);
  st.players[0].credits = 10;
  st.players[0].energy = 10;
  st.sectors[2].signals = [1, 0, 0]; // 이미 3개(0번 2개, 1번 1개)
  const vp0Before = st.players[0].vp;
  const vp1Before = st.players[1].vp;

  const res = scanSector(st, 0, 2);
  assert.ok(res.ok, res.error);
  st = res.state;
  assert.equal(st.sectors[2].completedCount, 1);
  assert.ok(st.players[0].vp >= vp0Before + 4);
  assert.equal(st.players[1].vp, vp1Before + 2);
  assert.equal(st.aliens[0].traces.yellow, 0);
});

// 6. 데이터 6 분석
runSuite('6. 데이터 6 분석 (황색 흔적 + VP + 컴퓨터 초기화)', () => {
  const st = createInitialGame(BASE_CONFIG, 404);
  st.players[0].data = 6;
  st.players[0].energy = 2;
  const res = analyzeData(st, 0);
  assert.ok(res.ok, res.error);
  assert.equal(res.state.players[0].data, 0);
  assert.equal(res.state.players[0].energy, 1);
  assert.equal(res.state.aliens[0].traces.yellow, 0);
  assert.ok(res.state.players[0].vp >= 5);
});

// 7. 외계 흔적 3칸 완성 → 최초 발견 + 전용 카드 합류
runSuite('7. 외계 지성체 최초 발견 및 전용 카드 덱 합류', () => {
  const st = createInitialGame(BASE_CONFIG, 505);
  const deckBefore = st.deck.length;
  placeAlienTrace(st, 0, 'yellow');
  placeAlienTrace(st, 0, 'blue');
  placeAlienTrace(st, 0, 'red');
  assert.equal(st.aliens[0].discovered, true);
  assert.equal(st.recentDiscoveryId, 'centaurians');
  const expectedAdded = ALIEN_CARD_IDS_BY_SPECIES.centaurians.length;
  assert.equal(expectedAdded, 10);
  assert.ok(st.deck.length >= deckBefore + expectedAdded - 1);
});

// 8. 기술 연구 (홍보 6 → 타일 획득 + 태양계 자동 회전)
runSuite('8. 기술 연구 및 태양계 자동 회전', () => {
  const st = createInitialGame(BASE_CONFIG, 606);
  st.players[0].publicity = 6;
  const targetTech = st.availableTechIds[0];
  const res = researchTech(st, 0, targetTech);
  assert.ok(res.ok, res.error);
  assert.ok(res.state.players[0].techIds.includes(targetTech));
  assert.equal(res.state.players[0].publicity, 0);
  assert.equal(res.state.rotationCount, 1);
});

// 9. 자유 행동(카드 버리기·2:1 교환) & 라운드 패스 수입 슬롯
runSuite('9. 자유 행동 및 라운드 패스 수입 슬롯', () => {
  let st = createInitialGame(BASE_CONFIG, 707);
  const cid = st.players[0].hand[0];
  const disc = discardForFreeAction(st, 0, cid);
  assert.ok(disc.ok);
  st = disc.state;

  st.players[0].credits = 4;
  const tr = tradeResource(st, 0, 'credits', 'energy');
  assert.ok(tr.ok);
  assert.equal(tr.state.players[0].credits, 2);
  assert.equal(tr.state.players[0].energy, st.players[0].energy + 1);

  const incCard = st.players[0].hand[0];
  const passedRes = passRound(st, 0, incCard);
  assert.ok(passedRes.ok);
  assert.ok(passedRes.state.players[0].tuckedIncomeCards.includes(incCard));
  assert.equal(passedRes.state.players[0].passed, true);
});

// 10. 우주 기관 11종 시작 셋업
runSuite('10. 우주 기관 11종 셋업 및 고유 보너스 적용', () => {
  for (const org of SPACE_AGENCY_ORGS) {
    const st = createInitialGame({ ...BASE_CONFIG, useSpaceAgency: true }, 808);
    assert.equal(st.phase, 'setup');
    const res = chooseOrganization(st, 0, org.id);
    assert.ok(res.ok, `${org.id} 선택 실패`);
    assert.equal(res.state.phase, 'action');
    assert.equal(res.state.players[0].credits, org.startingCredits);
    assert.equal(res.state.players[0].energy, org.startingEnergy);
    assert.equal(res.state.players[0].incomeCards, org.incomeCards);
    if (org.startingProbe) {
      assert.ok(res.state.probes.some((pr) => pr.owner === 0));
    }
  }
});

// 11. 공식 라이벌 솔로 봇 & 5단계 AI 1→2라운드 완주
runSuite('11. 공식 라이벌 솔로 봇 및 5단계 AI 라운드 전환 완주', () => {
  // 라이벌 솔로
  let solo = createInitialGame({ ...BASE_CONFIG, mode: 'rival_solo', rivalDifficulty: 2 }, 909);
  let steps = 0;
  while (solo.round === 1 && steps < 30) {
    if (solo.activeSlot === 0) solo = passRound(solo, 0, solo.players[0].hand[0]).state;
    else solo = runRivalTurn(solo, 1).state;
    steps += 1;
  }
  assert.equal(solo.round, 2, `라이벌 솔로 2라운드 진입 실패 (round=${solo.round})`);

  // AI 대전 Lv.5
  let ai = createInitialGame({ ...BASE_CONFIG, mode: 'ai_match', aiCount: 2, aiLevel: 5 }, 910);
  steps = 0;
  while (ai.round === 1 && steps < 60) {
    if (ai.activeSlot === 0) ai = passRound(ai, 0, ai.players[0].hand[0]).state;
    else ai = runAiTurn(ai, ai.activeSlot).state;
    steps += 1;
  }
  assert.equal(ai.round, 2, `AI 대전 2라운드 진입 실패 (round=${ai.round})`);
  const score = calculateScoreBreakdown(ai, 0);
  assert.equal(typeof score.total, 'number');
});

// 12. 초보자 6단계 가이드 · 용어 사전 · 실시간 힌트 무결성
runSuite('12. 초보자 6단계 가이드 · 용어 사전 · 힌트 무결성', () => {
  assert.equal(SETI_BEGINNER_STEPS.length, 6);
  assert.ok(SETI_GLOSSARY.length >= 6);
  const st = createInitialGame(BASE_CONFIG, 1111);
  assert.ok(getBeginnerHint(st, st.players[0]).length > 5);
  st.players[0].data = 6;
  st.players[0].energy = 1;
  assert.ok(getBeginnerHint(st, st.players[0]).includes('데이터'));
  st.players[0].data = 0;
  st.players[0].publicity = 6;
  assert.ok(getBeginnerHint(st, st.players[0]).includes('홍보'));
});

console.log(`\n총 ${passed + failed}개 스위트: PASS ${passed} / FAIL ${failed}`);
if (failed > 0) process.exit(1);
