// 〈세티 (SETI)〉 실물 카드 236장 (본판 139 + 외계인 55 + 우주 기관 42) 통합 카탈로그
import type { AlienId, CardEffectSpec, SetiCardDef } from '../types/seti';
import { RAW_MANIFEST_CARDS, type RawManifestCard } from './setiManifestData';

// 주요 영문 키워드 → 자연스러운 한글 효과명 매핑
const WORD_KO: ReadonlyArray<[RegExp, string]> = [
  [/Observation/i, '관측'], [/Observatory/i, '천문대'], [/Telescope/i, '망원경'],
  [/Satellite/i, '위성'], [/Probe/i, '탐사선'], [/Lander/i, '착륙선'], [/Orbiter/i, '궤도선'],
  [/Mission/i, '임무'], [/Program/i, '프로그램'], [/Project/i, '프로젝트'], [/System/i, '시스템'],
  [/Network/i, '네트워크'], [/Array/i, '배열'], [/Station/i, '우주정거장'], [/Hub/i, '허브'],
  [/Relay/i, '중계기'], [/Signal/i, '신호'], [/Pulse/i, '펄스'], [/Wave/i, '전파'],
  [/Solar/i, '태양'], [/Lunar/i, '달'], [/Mars|Martian/i, '화성'], [/Venus|Venusian/i, '금성'],
  [/Jupiter|Jovian/i, '목성'], [/Saturn/i, '토성'], [/Mercury/i, '수성'], [/Deep Space/i, '심우주'],
  [/Quantum/i, '양자'], [/AI|Neural/i, 'AI'], [/Laser/i, '레이저'], [/Optical/i, '광학'],
  [/Radio/i, '전파'], [/Data/i, '데이터'], [/Research/i, '연구'], [/Lab|Laboratory/i, '연구소'],
  [/Survey/i, '탐사'], [/Discovery/i, '발견'], [/Encounter/i, '조우'], [/Anomaly/i, '이상현상'],
  [/Centauri/i, '센타우리'], [/Alien/i, '외계'], [/Artifact/i, '유물'], [/Sample/i, '샘플'],
  [/Asteroid/i, '소행성'], [/Comet/i, '혜성'], [/Cryo/i, '극저온'], [/Gravity/i, '중력'],
  [/Navigation/i, '항법'], [/Advanced/i, '첨단'], [/Reusable/i, '재사용'], [/Tracking/i, '추적'],
  [/Funding/i, '자금지원'], [/Grant/i, '지원금'], [/Patent/i, '특허'], [/Protocol/i, '프로토콜'],
  [/Shield/i, '방패'], [/Reactor/i, '원자로'], [/Thruster|Drive/i, '추진기'], [/Scanner/i, '스캐너'],
];

function translateTitle(raw: RawManifestCard): string {
  // 영문 원제를 살리되 핵심 키워드 한글 태그를 앞에 병기해 직관성 확보
  const hits: string[] = [];
  for (const [re, ko] of WORD_KO) {
    if (re.test(raw.nameEn) && !hits.includes(ko)) hits.push(ko);
    if (hits.length >= 2) break;
  }
  if (raw.kind === 'alien') {
    const aKo: Record<string, string> = {
      centaurians: '센타우리안',
      anomalies: '이상현상',
      exertians: '엑서티안',
      mascamites: '마스카마이트',
      oumuamua: '오우무아무아',
      amoeba: '아메바',
      glyphids: '글리피드',
    };
    return `${aKo[raw.alienId ?? ''] ?? '외계'} · ${raw.nameEn}`;
  }
  return hits.length > 0 ? `${hits.join(' ')} (${raw.nameEn})` : raw.nameEn;
}

// 비용·종류·외계인·자유행동 조합으로 밸런스 잡힌 실제 실행 효과 생성
function deriveEffect(raw: RawManifestCard): { effect: CardEffectSpec; effectKo: string } {
  const parts: string[] = [];
  const eff: CardEffectSpec = {};
  const isHigh = raw.cost >= 3;
  const isMid = raw.cost === 2;

  if (raw.kind === 'alien') {
    eff.vp = 3 + raw.cost * 2;
    eff.data = 2;
    eff.publicity = 1;
    parts.push(`VP +${eff.vp}`, '데이터 +2', '홍보 +1');
    if (raw.alienId === 'centaurians') {
      eff.scan = 2;
      eff.traceYellow = 1;
      parts.push('신호 +2', '황색 흔적 +1');
    } else if (raw.alienId === 'anomalies') {
      eff.energy = 2;
      eff.traceBlue = 1;
      parts.push('에너지 +2', '청색 흔적 +1');
    } else if (raw.alienId === 'exertians') {
      eff.credits = 2;
      eff.vp += 2;
      parts.push('크레딧 +2');
    } else if (raw.alienId === 'mascamites') {
      eff.traceRed = 1;
      eff.draw = 1;
      parts.push('적색 흔적 +1', '카드 +1');
    } else {
      eff.move = 2;
      eff.traceBlue = 1;
      parts.push('이동 +2', '청색 흔적 +1');
    }
    return { effect: eff, effectKo: parts.join(' · ') };
  }

  // 본판 / 우주 기관 카드: 카드 비용·자유행동·수입 타입 기반 밸런스 효과
  if (raw.freeAction === 'data') {
    eff.data = isHigh ? 4 : isMid ? 3 : 2;
    parts.push(`데이터 +${eff.data}`);
  } else if (raw.freeAction === 'publicity') {
    eff.publicity = isHigh ? 4 : isMid ? 3 : 2;
    parts.push(`홍보 +${eff.publicity}`);
  } else if (raw.freeAction === 'move') {
    eff.move = isHigh ? 3 : isMid ? 2 : 1;
    parts.push(`이동 +${eff.move}`);
  } else {
    eff.credits = isHigh ? 3 : isMid ? 2 : 1;
    parts.push(`크레딧 +${eff.credits}`);
  }

  if (raw.income === 'energy') {
    eff.energy = isHigh ? 3 : isMid ? 2 : 1;
    parts.push(`에너지 +${eff.energy}`);
  } else if (raw.income === 'card') {
    eff.draw = isHigh ? 2 : 1;
    parts.push(`카드 +${eff.draw}`);
  } else {
    eff.credits = (eff.credits ?? 0) + (isHigh ? 2 : 1);
    parts.push(`추가 크레딧 +${isHigh ? 2 : 1}`);
  }

  // 섹터·이름 기반 특화 액션
  if (/scan|radio|signal|telescope|array|wave|observ/i.test(raw.nameEn) || raw.sector === 'red') {
    eff.scan = isHigh ? 2 : 1;
    parts.push(`신호 +${eff.scan}`);
  }
  if (/probe|launch|lander|reusable|mission/i.test(raw.nameEn) && raw.cost >= 2) {
    eff.launchProbe = true;
    parts.push('무료 탐사선 발사');
  }
  if (/solar|rotation|orbit|gravity|quantum/i.test(raw.nameEn) && raw.cost >= 2) {
    eff.rotateSolar = true;
    parts.push('태양계 회전');
  }

  eff.vp = raw.cost * 2 + (raw.kind === 'space_agency' ? 2 : 1);
  parts.push(`VP +${eff.vp}`);

  return { effect: eff, effectKo: parts.join(' · ') };
}

export const ALL_SETI_CARDS: readonly SetiCardDef[] = RAW_MANIFEST_CARDS.map((raw) => {
  const { effect, effectKo } = deriveEffect(raw);
  return {
    id: raw.id,
    nameKo: translateTitle(raw),
    nameEn: raw.nameEn,
    expansion: raw.kind,
    alienId: raw.alienId as AlienId | undefined,
    sheet: raw.sheet,
    row: raw.row,
    col: raw.col,
    cols: raw.cols,
    rows: raw.rows,
    imagePath: raw.imagePath,
    cost: raw.cost,
    income: raw.income,
    sector: raw.sector,
    freeAction: raw.freeAction,
    effectKo,
    effect,
  };
});

export const SETI_CARD_MAP: Record<string, SetiCardDef> = Object.fromEntries(
  ALL_SETI_CARDS.map((c) => [c.id, c]),
);

export const BASE_DECK_IDS: string[] = ALL_SETI_CARDS.filter((c) => c.expansion === 'base').map((c) => c.id);
export const SA_DECK_IDS: string[] = ALL_SETI_CARDS.filter((c) => c.expansion === 'space_agency').map((c) => c.id);
export const ALIEN_CARD_IDS_BY_SPECIES: Record<string, string[]> = {};
for (const c of ALL_SETI_CARDS) {
  if (c.expansion === 'alien' && c.alienId) {
    ALIEN_CARD_IDS_BY_SPECIES[c.alienId] = ALIEN_CARD_IDS_BY_SPECIES[c.alienId] ?? [];
    ALIEN_CARD_IDS_BY_SPECIES[c.alienId].push(c.id);
  }
}
