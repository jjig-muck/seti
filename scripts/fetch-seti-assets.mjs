// Ender-Wiggin2019/seti 실물 에셋(카드 시트·외계인 7종·우주 기관 42장·기관 보드 11종) 다운로드 및 카드 좌표 매니페스트 추출
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const RAW = 'https://raw.githubusercontent.com/Ender-Wiggin2019/seti/main/';
const OUT = path.resolve(process.cwd(), 'public', 'assets');

const CORPS = [
  ['cosmos_strategy_group', 'Cosmos Strategy Group.jpg'],
  ['deep_sky_survey', 'Deep Sky Survey.jpg'],
  ['fenwick_research', 'Fenwick Research Center.jpg'],
  ['futurespan_institute', 'Futurespan Institute.jpg'],
  ['helion_assembly', 'Helion Assembly.jpg'],
  ['mission_relay', 'Mission Relay.jpg'],
  ['orbital_dynamics', 'Orbital Dynamics.jpg'],
  ['sentinel_probe', 'Sentinel Probe Network.jpg'],
  ['stratus_core', 'Stratus Core.jpg'],
  ['turing_systems', 'Turing Systems.jpg'],
  ['xenolab', 'Xenolab.jpg'],
];

const ALIENS = ['anomalies', 'centaurians', 'exertians', 'mascamites', 'oumuamua', 'amoeba', 'glyphids'];

async function downloadOne(url, dest, tries = 3) {
  for (let i = 1; i <= tries; i += 1) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'seti-mobile-port/1.0' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${url}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 100) throw new Error(`파일 너무 작음: ${url}`);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf);
      return buf.length;
    } catch (e) {
      if (i === tries) throw e;
      await new Promise((r) => setTimeout(r, 400 * i));
    }
  }
  return 0;
}

function extractEffectsFromBlock(rawBlock) {
  const effIdx = rawBlock.indexOf('effects:');
  if (effIdx < 0) return undefined;
  const effSection = rawBlock.slice(effIdx);

  // 미션 요구조건(req: ...) 내부의 토큰은 보상이 아니므로 제외
  const cleaned = effSection
    .replace(/req:\s*\[[^\]]*\]/g, '')
    .replace(/req:\s*e\.[A-Z0-9_]+\([^)]*\)/g, '')
    .replace(/m\.QUICK_MISSION\(\s*\[[^\]]*\]/g, 'm.QUICK_MISSION([]');

  const out = {};
  const addNum = (key, val) => {
    const n = Number.isFinite(val) && val > 0 ? Math.min(val, 12) : 1;
    out[key] = (out[key] ?? 0) + n;
  };
  const parseArg = (argStr) => {
    const m = argStr?.match(/^\s*(\d+)/);
    return m ? Number(m[1]) : 1;
  };

  for (const m of cleaned.matchAll(/\be\.([A-Z0-9_]+)\s*\(([^)]*)\)/g)) {
    const tok = m[1];
    const val = parseArg(m[2]);
    if (tok === 'CREDIT') addNum('credits', val);
    else if (tok === 'ENERGY') addNum('energy', val);
    else if (tok === 'DATA') addNum('data', val);
    else if (tok === 'PUBLICITY') addNum('publicity', val);
    else if (tok === 'MOVE') addNum('move', val);
    else if (tok === 'SCORE') addNum('vp', val);
    else if (tok === 'CARD' || tok === 'CARD_ANY') addNum('draw', val);
    else if (tok.startsWith('SIGNAL_') || tok === 'SCAN') addNum('scan', val);
    else if (tok === 'LAUNCH') out.launchProbe = true;
    else if (tok === 'ROTATE') out.rotateSolar = true;
    else if (tok === 'TRACE_YELLOW' || tok === 'ORGANELLE_YELLOW') addNum('traceYellow', val);
    else if (tok === 'TRACE_BLUE' || tok === 'ORGANELLE_BLUE') addNum('traceBlue', val);
    else if (tok === 'TRACE_RED' || tok === 'ORGANELLE_RED') addNum('traceRed', val);
    else if (tok === 'TRACE_ANY') addNum('traceYellow', 1);
    else if (tok === 'INCOME') {
      if (/CREDIT/i.test(m[2])) addNum('incomeCredits', 1);
      else if (/ENERGY/i.test(m[2])) addNum('incomeEnergy', 1);
      else if (/CARD/i.test(m[2])) addNum('incomeCards', 1);
    }
  }

  return Object.keys(out).length > 0 ? out : undefined;
}

function parseTsCards(source, kind, idPrefix) {
  const cards = [];
  // 객체 블록을 정규식으로 안전 추출
  const blocks = source.split(/\n\s*\{\s*\n\s*id:\s*/).slice(1);
  for (const rawBlock of blocks) {
    const idM = rawBlock.match(/^'([^']+)'/);
    const nameM = rawBlock.match(/name:\s*'([^']+)'/);
    if (!idM || !nameM) continue;
    const id = idM[1];
    const rawName = nameM[1];
    const name = rawName === 'sa.glyphids-title' ? `Glyphid Cipher (${id})` : rawName;
    const priceM = rawBlock.match(/price:\s*(\d+)/);
    const incomeM = rawBlock.match(/income:\s*EResource\.([A-Z_]+)/);
    const sectorM = rawBlock.match(/sector:\s*ESector\.([A-Z_]+)/);
    const freeM = rawBlock.match(/freeAction:\s*\[\s*\{\s*type:\s*(?:EResource|EAlienIcon)\.([A-Z_]+)/);
    const alienM = rawBlock.match(/alien:\s*EAlienType\.([A-Z_]+)/);
    const posM = rawBlock.match(/position:\s*\{\s*src:\s*'([^']+)',\s*row:\s*(\d+),\s*col:\s*(\d+)\s*\}/);
    const imgM = rawBlock.match(/image:\s*'([^']+)'/);

    const normIncome = incomeM?.[1] === 'ENERGY' ? 'energy' : incomeM?.[1] === 'CARD' ? 'card' : 'credits';
    const normSector = sectorM?.[1]?.toLowerCase() ?? 'blue';
    const sector = ['red', 'blue', 'yellow', 'black'].includes(normSector) ? normSector : 'blue';
    const freeRaw = freeM?.[1] ?? 'MOVE';
    const freeAction =
      freeRaw === 'PUBLICITY' || freeRaw === 'GLYPH_YELLOW' || freeRaw === 'GLYPH_RED' || freeRaw === 'GLYPH_ORANGE'
        ? 'publicity'
        : freeRaw === 'DATA' || freeRaw.startsWith('GLYPH_')
          ? 'data'
          : freeRaw === 'CREDIT' || freeRaw === 'SCORE'
            ? 'credit'
            : 'move';

    const prefix = idPrefix ?? (kind === 'base' ? 'b' : kind === 'alien' ? 'a' : 'sa');
    const entry = {
      id: `${prefix}_${id.replace(/[^a-zA-Z0-9_]/g, '_')}`,
      rawId: id,
      nameEn: name,
      kind,
      cost: priceM ? Number(priceM[1]) : 1,
      income: normIncome,
      sector,
      freeAction,
      alienId: alienM ? alienM[1].toLowerCase() : undefined,
    };

    const parsedEffects = extractEffectsFromBlock(rawBlock);
    if (parsedEffects) entry.parsedEffects = parsedEffects;

    if (posM) {
      entry.sheet = posM[1].replace(/^\/seti-assets\//, '');
      entry.row = Number(posM[2]);
      entry.col = Number(posM[3]);
    } else if (imgM) {
      entry.imagePath = imgM[1].replace(/^\/seti-assets\//, '');
    } else {
      continue;
    }
    cards.push(entry);
  }
  return cards;
}

async function fetchText(relPath) {
  const res = await fetch(`${RAW}${relPath}`, { headers: { 'User-Agent': 'seti-mobile-port/1.0' } });
  if (!res.ok) throw new Error(`텍스트 HTTP ${res.status}: ${relPath}`);
  return res.text();
}

async function main() {
  const jobs = [
    { url: `${RAW}packages/cards/assets/images/cards/cards-1.webp`, dest: path.join(OUT, 'cards/cards-1.webp') },
    { url: `${RAW}packages/cards/assets/images/cards/cards-2.webp`, dest: path.join(OUT, 'cards/cards-2.webp') },
    { url: `${RAW}packages/web/public/images/logo.png`, dest: path.join(OUT, 'ui/logo.png') },
    { url: `${RAW}packages/web/public/images/background.webp`, dest: path.join(OUT, 'ui/background.webp') },
    { url: `${RAW}packages/web/public/images/icons.jpg`, dest: path.join(OUT, 'ui/icons.jpg') },
  ];

  for (const a of ALIENS) {
    jobs.push({ url: `${RAW}packages/cards/assets/images/aliens/${a}.webp`, dest: path.join(OUT, `aliens/${a}.webp`) });
    jobs.push({ url: `${RAW}packages/cards/assets/images/alien-filter/${a}.webp`, dest: path.join(OUT, `alien-filter/${a}.webp`) });
  }
  for (const [id, file] of CORPS) {
    jobs.push({ url: `${RAW}packages/web/public/images/corporations/${encodeURIComponent(file)}`, dest: path.join(OUT, `corps/${id}.jpg`) });
  }

  // 우주 기관 확장 카드 실제 파일 목록 조회
  const saList = JSON.parse(
    execSync('gh api repos/Ender-Wiggin2019/seti/contents/packages/cards/assets/images/cards/space-agency', {
      encoding: 'utf8',
    }),
  );
  for (const f of saList) {
    if (f.name.endsWith('.webp')) {
      jobs.push({
        url: `${RAW}packages/cards/assets/images/cards/space-agency/${f.name}`,
        dest: path.join(OUT, `cards/space-agency/${f.name}`),
      });
    }
  }

  console.log(`총 ${jobs.length}개 실물 에셋 다운로드 시작...`);
  let totalBytes = 0;
  let skipped = 0;
  const failures = [];
  const batchSize = 8;

  for (let i = 0; i < jobs.length; i += batchSize) {
    const chunk = jobs.slice(i, i + batchSize);
    const results = await Promise.allSettled(
      chunk.map(async (j) => {
        if (fs.existsSync(j.dest) && fs.statSync(j.dest).size > 200) {
          skipped += 1;
          return fs.statSync(j.dest).size;
        }
        return downloadOne(j.url, j.dest);
      }),
    );
    results.forEach((r, idx) => {
      if (r.status === 'fulfilled') totalBytes += r.value;
      else failures.push(`${chunk[idx].dest}: ${r.reason?.message}`);
    });
  }

  if (failures.length > 0) {
    console.error(`에셋 다운로드 실패 ${failures.length}건:\n` + failures.join('\n'));
    process.exit(1);
  }
  console.log(`에셋 완료! ${jobs.length}개 (캐시 ${skipped}개, 총 ${(totalBytes / (1024 * 1024)).toFixed(1)} MB)`);

  // 카드 DB 4종 파싱 & 매니페스트 생성 (본판 + 외계인 + 우주기관 외계인[아메바·글리피드] + 우주기관)
  console.log('카드 좌표 매니페스트 생성 중...');
  const [baseSrc, alienSrc, saAlienSrc, saSrc] = await Promise.all([
    fetchText('packages/common/src/data/baseCards.ts'),
    fetchText('packages/common/src/data/alienCards.ts'),
    fetchText('packages/common/src/data/spaceAgencyAliens.ts'),
    fetchText('packages/common/src/data/spaceAgencyCards.ts'),
  ]);

  const baseCards = parseTsCards(baseSrc, 'base', 'b');
  const alienCards = [...parseTsCards(alienSrc, 'alien', 'a'), ...parseTsCards(saAlienSrc, 'alien', 'asa')];
  const saCards = parseTsCards(saSrc, 'space_agency', 'sa').filter((c) => {
    return c.imagePath ? fs.existsSync(path.join(OUT, c.imagePath)) : true;
  });

  // 시트별 실제 maxRow / maxCol 산출 (고정 안전값 포함)
  const sheetBounds = {};
  for (const c of [...baseCards, ...alienCards]) {
    if (!c.sheet) continue;
    const b = sheetBounds[c.sheet] ?? { maxRow: 0, maxCol: 0 };
    b.maxRow = Math.max(b.maxRow, c.row);
    b.maxCol = Math.max(b.maxCol, c.col);
    sheetBounds[c.sheet] = b;
  }
  // 본판 시트는 10x7 고정, 외계인 시트는 5x2 기준(또는 maxRow+1)
  for (const c of [...baseCards, ...alienCards]) {
    if (!c.sheet) continue;
    const isAlienSheet = c.sheet.startsWith('aliens/');
    const b = sheetBounds[c.sheet];
    c.cols = isAlienSheet ? 5 : 10;
    c.rows = isAlienSheet ? Math.max(2, b.maxRow + 1) : 7;
  }

  const manifest = { base: baseCards, alien: alienCards, spaceAgency: saCards, sheetBounds };
  fs.writeFileSync(path.join(OUT, 'seti_cards_manifest.json'), JSON.stringify(manifest, null, 2));

  // TypeScript 매니페스트 데이터 모듈 자동 갱신
  const allCards = [...baseCards, ...alienCards, ...saCards];
  const tsContent = `// fetch-seti-assets.mjs에서 자동 추출된 실물 카드 ${allCards.length}장 좌표·효과 매니페스트
export interface RawManifestEffects {
  credits?: number;
  energy?: number;
  data?: number;
  publicity?: number;
  move?: number;
  vp?: number;
  draw?: number;
  scan?: number;
  launchProbe?: boolean;
  rotateSolar?: boolean;
  traceYellow?: number;
  traceBlue?: number;
  traceRed?: number;
  incomeCredits?: number;
  incomeEnergy?: number;
  incomeCards?: number;
}
export interface RawManifestCard {
  id: string;
  rawId: string;
  nameEn: string;
  kind: 'base' | 'alien' | 'space_agency';
  cost: number;
  income: 'credits' | 'energy' | 'card';
  sector: 'red' | 'blue' | 'yellow' | 'black';
  freeAction: 'move' | 'publicity' | 'data' | 'credit';
  alienId?: string;
  sheet?: string;
  row?: number;
  col?: number;
  cols?: number;
  rows?: number;
  imagePath?: string;
  parsedEffects?: RawManifestEffects;
}
export const RAW_MANIFEST_CARDS: readonly RawManifestCard[] = ${JSON.stringify(allCards, null, 2)};
`;
  const tsOut = path.resolve(process.cwd(), 'src', 'data', 'setiManifestData.ts');
  fs.writeFileSync(tsOut, tsContent);

  console.log(
    `매니페스트 완료: 본판 ${baseCards.length}장 · 외계인 ${alienCards.length}장 · 우주기관 ${saCards.length}장 (총 ${allCards.length}장)`,
  );
  console.log('시트 경계:', sheetBounds);
}

main();
