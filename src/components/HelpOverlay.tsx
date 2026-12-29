// 〈세티 (SETI)〉 완전 초보자용 6단계 가이드 · 용어 사전 · 현재 외계 종족 규칙 오버레이
import { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import { ALIEN_SPECIES } from '../data/setiAliens';
import { SETI_BEGINNER_STEPS, SETI_GLOSSARY } from '../data/setiHelp';
import type { AlienId } from '../types/seti';
import { assetUrl } from '../utils/assets';

interface HelpOverlayProps {
  open: boolean;
  activeAlienIds?: AlienId[];
  onClose: () => void;
}

export function HelpOverlay({ open, activeAlienIds = [], onClose }: HelpOverlayProps) {
  const [tab, setTab] = useState<'steps' | 'glossary' | 'aliens'>('steps');
  const [stepIdx, setStepIdx] = useState(0);

  if (!open) return null;
  const step = SETI_BEGINNER_STEPS[stepIdx];

  return (
    <div className="seti-modal-backdrop" role="dialog" aria-modal="true" aria-label="초보자 가이드" onClick={onClose}>
      <div className="seti-modal seti-modal--tall" onClick={(e) => e.stopPropagation()}>
        <div className="seti-modal-head">
          <div className="seti-modal-title">
            <BookOpen size={16} /> 세티(SETI) 초보자 가이드
          </div>
          <button type="button" className="seti-icon-btn" aria-label="닫기" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="seti-modal-tabs">
          <button type="button" className={tab === 'steps' ? 'is-active' : ''} onClick={() => setTab('steps')}>
            6단계 룰
          </button>
          <button type="button" className={tab === 'glossary' ? 'is-active' : ''} onClick={() => setTab('glossary')}>
            용어 사전
          </button>
          <button type="button" className={tab === 'aliens' ? 'is-active' : ''} onClick={() => setTab('aliens')}>
            외계 종족 ({activeAlienIds.length > 0 ? activeAlienIds.length : 7})
          </button>
        </div>

        <div className="seti-modal-body">
          {tab === 'steps' && (
            <div className="seti-guide-step">
              <div className="seti-guide-dots">
                {SETI_BEGINNER_STEPS.map((s, i) => (
                  <button
                    key={s.step}
                    type="button"
                    className={`seti-guide-dot ${i === stepIdx ? 'is-active' : ''}`}
                    onClick={() => setStepIdx(i)}
                  >
                    {s.step}
                  </button>
                ))}
              </div>
              <div className="seti-guide-badge">STEP {step.step} / 6</div>
              <h3 className="seti-guide-title">{step.titleKo}</h3>
              <p className="seti-guide-sub">{step.subtitleKo}</p>
              <ul className="seti-guide-list">
                {step.bulletsKo.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <div className="seti-guide-tip">
                <Sparkles size={13} />
                <span>{step.exampleKo}</span>
              </div>
              <div className="seti-guide-nav">
                <button
                  type="button"
                  className="seti-btn-ghost"
                  disabled={stepIdx === 0}
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft size={14} /> 이전
                </button>
                {stepIdx < SETI_BEGINNER_STEPS.length - 1 ? (
                  <button
                    type="button"
                    className="seti-btn-cyan"
                    onClick={() => setStepIdx((i) => Math.min(SETI_BEGINNER_STEPS.length - 1, i + 1))}
                  >
                    다음 단계 <ChevronRight size={14} />
                  </button>
                ) : (
                  <button type="button" className="seti-btn-cyan" onClick={onClose}>
                    가이드 마치고 시작!
                  </button>
                )}
              </div>
            </div>
          )}

          {tab === 'glossary' && (
            <div className="seti-glossary-list">
              {SETI_GLOSSARY.map((g) => (
                <div key={g.termKo} className="seti-glossary-item">
                  <strong>{g.termKo}</strong>
                  <span>{g.descKo}</span>
                </div>
              ))}
            </div>
          )}

          {tab === 'aliens' && (
            <div className="seti-guide-aliens">
              {(activeAlienIds.length > 0
                ? activeAlienIds
                : (Object.keys(ALIEN_SPECIES) as AlienId[])
              ).map((aid) => {
                const sp = ALIEN_SPECIES[aid];
                return (
                  <div key={aid} className="seti-guide-alien-card" style={{ borderColor: sp.colorHex }}>
                    <img src={assetUrl(sp.imagePath)} alt={sp.nameKo} className="seti-guide-alien-img" />
                    <div className="seti-guide-alien-info">
                      <strong>{sp.nameKo}</strong>
                      <p>{sp.ruleSummaryKo}</p>
                      <div className="seti-guide-alien-bonus">{sp.discoveryBonusKo}</div>
                      <div className="seti-guide-alien-tip">💡 {sp.tipKo}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
