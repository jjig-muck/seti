// 〈세티 (SETI)〉 실물 카드 스프라이트/단독 WebP 반응형 렌더러
import { Sparkles } from 'lucide-react';
import type { SetiCardDef } from '../types/seti';
import { FREE_ACTION_LABEL_KO, SECTOR_COLOR_META, getCardVisualStyle } from '../utils/assets';

interface SetiCardViewProps {
  card: SetiCardDef;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  affordable?: boolean;
  selected?: boolean;
  onClick?: () => void;
  showEffectBar?: boolean;
}

const INCOME_KO: Record<SetiCardDef['income'], string> = {
  credits: '💰수입',
  energy: '⚡수입',
  card: '🃏수입',
};

export function SetiCardView({
  card,
  size = 'sm',
  affordable = true,
  selected = false,
  onClick,
  showEffectBar = true,
}: SetiCardViewProps) {
  const sec = SECTOR_COLOR_META[card.sector];
  const visualStyle = getCardVisualStyle(card);
  const isInteractive = Boolean(onClick);

  return (
    <div
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        isInteractive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
      className={[
        'seti-card',
        `seti-card--${size}`,
        card.expansion === 'alien' ? 'is-alien' : '',
        card.expansion === 'space_agency' ? 'is-sa' : '',
        affordable ? '' : 'is-dim',
        selected ? 'is-selected' : '',
        isInteractive ? 'is-clickable' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      title={`${card.nameKo} — ${card.effectKo}`}
    >
      {/* 실물 카드 이미지(스프라이트 크롭 또는 단독 WebP) */}
      <div className="seti-card-art" style={visualStyle}>
        {size !== 'lg' && (
          <>
            <span className="seti-card-cost" aria-label={`비용 ${card.cost}`}>
              {card.cost}
            </span>
            <span
              className="seti-card-sector"
              style={{ backgroundColor: sec.hex }}
              title={`${sec.labelKo} 섹터`}
            />
          </>
        )}
        {card.expansion === 'alien' && (
          <span className="seti-card-tag is-alien">
            <Sparkles size={10} /> 외계
          </span>
        )}
        {card.expansion === 'space_agency' && (
          <span className="seti-card-tag is-sa">확장</span>
        )}
      </div>

      {/* 하단 한글 정보 오버레이 */}
      {showEffectBar && (
        <div className="seti-card-meta">
          <div className="seti-card-name">{card.nameKo}</div>
          <div className="seti-card-sub">
            <span className="seti-card-free">{FREE_ACTION_LABEL_KO[card.freeAction]}</span>
            <span className="seti-card-inc">{INCOME_KO[card.income]}</span>
          </div>
          {(size === 'md' || size === 'lg') && (
            <div className="seti-card-effect">{card.effectKo}</div>
          )}
        </div>
      )}
    </div>
  );
}
