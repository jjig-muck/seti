import type { CSSProperties } from 'react';
import type { FreeActionType, SectorColor, SetiCardDef, TraceColor } from '../types/seti';

export function assetUrl(relPath: string): string {
  const clean = relPath.replace(/^\.?\//, '').replace(/^assets\//, '');
  return `./assets/${clean}`;
}

/**
 * SETI 스프라이트 시트(cards-1.webp / cards-2.webp / aliens/*.webp) 또는 단독 WebP를
 * 어떤 모바일 카드 크기에서도 정확하게 반응형 크롭하는 CSS 스타일 계산
 */
export function getCardVisualStyle(card: SetiCardDef): CSSProperties {
  if (card.imagePath) {
    return {
      backgroundImage: `url(${assetUrl(card.imagePath)})`,
      backgroundSize: 'contain',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    };
  }
  const cols = card.cols ?? 10;
  const rows = card.rows ?? 7;
  const col = card.col ?? 0;
  const row = card.row ?? 0;
  const xPct = cols > 1 ? (col / (cols - 1)) * 100 : 0;
  const yPct = rows > 1 ? (row / (rows - 1)) * 100 : 0;
  return {
    backgroundImage: `url(${assetUrl(card.sheet ?? 'cards/cards-1.webp')})`,
    backgroundSize: `${cols * 100}% ${rows * 100}%`,
    backgroundPosition: `${xPct}% ${yPct}%`,
    backgroundRepeat: 'no-repeat',
  };
}

export const SECTOR_COLOR_META: Record<SectorColor, { labelKo: string; hex: string }> = {
  red: { labelKo: '적색', hex: '#ef4444' },
  blue: { labelKo: '청색', hex: '#38bdf8' },
  yellow: { labelKo: '황색', hex: '#facc15' },
  black: { labelKo: '암흑', hex: '#64748b' },
};

export const TRACE_META: Record<TraceColor, { labelKo: string; sourceKo: string; hex: string }> = {
  yellow: { labelKo: '황색 흔적', sourceKo: '데이터 분석·신호', hex: '#facc15' },
  blue: { labelKo: '청색 흔적', sourceKo: '행성 궤도 진입', hex: '#38bdf8' },
  red: { labelKo: '적색 흔적', sourceKo: '행성 착륙 탐사', hex: '#ef4444' },
};

export const FREE_ACTION_LABEL_KO: Record<FreeActionType, string> = {
  move: '이동 +1',
  publicity: '홍보 +1',
  data: '데이터 +1',
  credit: '크레딧 +1',
};

export const PLAYER_COLORS = ['#38bdf8', '#f97316', '#4ade80', '#e879f9'];
