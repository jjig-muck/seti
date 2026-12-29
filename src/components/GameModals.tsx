// 〈세티 (SETI)〉 게임 내 모달 모음 (기관 선택 · 패스 수입 · 카드 확대 · 외계인 발견 · 현황/로그 · 최종 점수표)
import { useState } from 'react';
import { Award, CheckCircle2, Sparkles, Trophy, X } from 'lucide-react';
import { ALIEN_SPECIES } from '../data/setiAliens';
import { SETI_CARD_MAP } from '../data/setiCards';
import { ORG_MAP, SPACE_AGENCY_ORGS } from '../data/setiOrganizations';
import { calculateScoreBreakdown } from '../engine/setiEngine';
import type { AlienId, PlayerState, SetiGameState } from '../types/seti';
import { FREE_ACTION_LABEL_KO, assetUrl } from '../utils/assets';
import { SetiCardView } from './SetiCardView';

/* 1. 우주 기관 선택 모달 (확장 ON 시작 시) */
export function OrgSelectModal({
  open,
  onSelect,
}: {
  open: boolean;
  onSelect: (orgId: string) => void;
}) {
  if (!open) return null;
  return (
    <div className="seti-modal-backdrop" role="dialog" aria-modal="true" aria-label="우주 기관 선택">
      <div className="seti-modal seti-modal--tall">
        <div className="seti-modal-head">
          <div className="seti-modal-title">
            <Sparkles size={16} /> 우주 기관(Space Agency) 선택
          </div>
        </div>
        <div className="seti-modal-body">
          <p className="seti-modal-desc">
            이번 탐사를 이끌 비대칭 우주 기관 1곳을 선택하세요. (AI/라이벌은 자동 배정됩니다)
          </p>
          <div className="seti-org-grid">
            {SPACE_AGENCY_ORGS.map((org) => (
              <button
                key={org.id}
                type="button"
                className="seti-org-card"
                style={{ borderColor: org.colorHex }}
                onClick={() => onSelect(org.id)}
              >
                {org.imagePath && (
                  <img src={assetUrl(org.imagePath)} alt={org.nameKo} className="seti-org-img" />
                )}
                <div className="seti-org-info">
                  <strong>{org.nameKo}</strong>
                  <div className="seti-org-passive">{org.passiveKo}</div>
                  <div className="seti-org-stats">
                    💰{org.startingCredits} ⚡{org.startingEnergy} 📊{org.startingData} ✨{org.startingPublicity}
                    {org.startingProbe ? ' · 🚀1' : ''}
                  </div>
                  <small>{org.tipKo}</small>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. 카드 확대 & 플레이 / 버리기 모달 */
export function CardInspectModal({
  cardId,
  fromRow,
  player,
  canPlay,
  onPlay,
  onDiscard,
  onClose,
}: {
  cardId: string | null;
  fromRow: boolean;
  player: PlayerState;
  canPlay: boolean;
  onPlay: () => void;
  onDiscard: () => void;
  onClose: () => void;
}) {
  if (!cardId) return null;
  const card = SETI_CARD_MAP[cardId];
  if (!card) return null;
  const org = player.orgId ? ORG_MAP[player.orgId] : null;
  const actualCost = Math.max(0, card.cost - (org?.bonusCardCostMinus ?? 0));
  const affordable = canPlay && player.credits >= actualCost;

  return (
    <div className="seti-modal-backdrop" role="dialog" aria-modal="true" aria-label="카드 상세" onClick={onClose}>
      <div className="seti-modal" onClick={(e) => e.stopPropagation()}>
        <div className="seti-modal-head">
          <div className="seti-modal-title">{card.nameKo}</div>
          <button type="button" className="seti-icon-btn" aria-label="닫기" onClick={onClose}>
            <X size={16} />
          </button>
        </div>
        <div className="seti-modal-body seti-inspect-body">
          <SetiCardView card={card} size="lg" affordable={affordable} />
          <div className="seti-inspect-detail">
            <div>
              <strong>영문 원제</strong>: {card.nameEn}
            </div>
            <div>
              <strong>실제 효과</strong>: {card.effectKo}
            </div>
            <div>
              <strong>플레이 비용</strong>: 크레딧 {actualCost} {actualCost < card.cost ? `(기관 할인 -${card.cost - actualCost})` : ''}
            </div>
          </div>
          <div className="seti-inspect-btns">
            <button type="button" className="seti-btn-cyan" disabled={!affordable} onClick={onPlay}>
              {fromRow ? '공개 열에서 플레이' : '카드 플레이'} (💰{actualCost})
            </button>
            {!fromRow && (
              <button type="button" className="seti-btn-ghost" disabled={!canPlay} onClick={onDiscard}>
                버리기 ({FREE_ACTION_LABEL_KO[card.freeAction]})
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. 라운드 패스 & 수입 카드 삽입 모달 */
export function PassRoundModal({
  open,
  player,
  onConfirm,
  onClose,
}: {
  open: boolean;
  player: PlayerState;
  onConfirm: (incomeCardId?: string) => void;
  onClose: () => void;
}) {
  const [selectedId, setSelectedId] = useState<string | undefined>(player.hand[0]);
  if (!open) return null;

  const activeId = selectedId && player.hand.includes(selectedId) ? selectedId : player.hand[0];

  return (
    <div className="seti-modal-backdrop" role="dialog" aria-modal="true" aria-label="라운드 패스" onClick={onClose}>
      <div className="seti-modal" onClick={(e) => e.stopPropagation()}>
        <div className="seti-modal-head">
          <div className="seti-modal-title">라운드 패스 & 수입 카드 삽입</div>
          <button type="button" className="seti-icon-btn" aria-label="닫기" onClick={onClose}>
            <X size={16} />
          </button>
        </div>
        <div className="seti-modal-body">
          <p className="seti-modal-desc">
            손패 카드 1장을 수입 슬롯에 넣으면 매 라운드 시작 수입이 영구 증가합니다!
          </p>
          {player.hand.length > 0 ? (
            <div className="seti-card-grid">
              {player.hand.map((cid) => {
                const c = SETI_CARD_MAP[cid];
                if (!c) return null;
                return (
                  <SetiCardView
                    key={cid}
                    card={c}
                    size="xs"
                    selected={activeId === cid}
                    onClick={() => setSelectedId(cid)}
                  />
                );
              })}
            </div>
          ) : (
            <div className="seti-empty-box">삽입할 손패가 없습니다. 그냥 패스합니다.</div>
          )}
          <div className="seti-inspect-btns" style={{ marginTop: 12 }}>
            <button type="button" className="seti-btn-cyan" onClick={() => onConfirm(activeId)}>
              <CheckCircle2 size={15} /> {activeId ? '선택 카드로 수입 올리고 패스' : '패스 확정'}
            </button>
            <button type="button" className="seti-btn-ghost" onClick={onClose}>
              취소
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. 외계 지성체 최초 발견 축하 모달 */
export function DiscoveryModal({
  alienId,
  slotIndex,
  onClose,
}: {
  alienId: AlienId | null;
  slotIndex?: number;
  onClose: () => void;
}) {
  if (!alienId) return null;
  const sp = ALIEN_SPECIES[alienId];
  if (!sp) return null;
  const vpGain = slotIndex === 1 ? 3 : sp.discoveryReward.vp;
  return (
    <div className="seti-modal-backdrop" role="dialog" aria-modal="true" aria-label="외계 지성체 발견" onClick={onClose}>
      <div className="seti-modal seti-modal--discovery" style={{ borderColor: sp.colorHex }} onClick={(e) => e.stopPropagation()}>
        <div className="seti-disc-badge">
          <Award size={15} /> FIRST CONTACT! (+{vpGain} VP)
        </div>
        <img src={assetUrl(sp.imagePath)} alt={sp.nameKo} className="seti-disc-img" />
        <h2 className="seti-disc-title">{sp.nameKo} 최초 발견!!</h2>
        <p className="seti-disc-desc">{sp.ruleSummaryKo}</p>
        <div className="seti-disc-bonus">{sp.discoveryBonusKo}</div>
        <button type="button" className="seti-btn-cyan" onClick={onClose}>
          계속 탐사하기
        </button>
      </div>
    </div>
  );
}

/* 5. 현황 · 플레이어 · 로그 서랍 모달 */
export function StatusDrawerModal({
  open,
  state,
  onClose,
}: {
  open: boolean;
  state: SetiGameState;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="seti-modal-backdrop" role="dialog" aria-modal="true" aria-label="현황 및 로그" onClick={onClose}>
      <div className="seti-modal seti-modal--tall" onClick={(e) => e.stopPropagation()}>
        <div className="seti-modal-head">
          <div className="seti-modal-title">탐사 현황 및 기록 로그</div>
          <button type="button" className="seti-icon-btn" aria-label="닫기" onClick={onClose}>
            <X size={16} />
          </button>
        </div>
        <div className="seti-modal-body">
          <div className="seti-sub-head">플레이어 순위</div>
          <div className="seti-player-table">
            {state.players.map((pl) => {
              const org = pl.orgId ? ORG_MAP[pl.orgId] : null;
              return (
                <div key={pl.slotIndex} className="seti-player-row" style={{ borderLeftColor: pl.colorHex }}>
                  <div>
                    <strong>{pl.name}</strong>
                    <div className="seti-player-org">{org?.nameKo ?? '표준 기관'}</div>
                  </div>
                  <div className="seti-player-nums">
                    <span>★{pl.vp}</span>
                    <span>💰{pl.credits}</span>
                    <span>⚡{pl.energy}</span>
                    <span>{pl.passed ? '패스' : '진행중'}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="seti-sub-head" style={{ marginTop: 12 }}>
            최근 기록 로그 ({state.logs.length})
          </div>
          <div className="seti-log-list">
            {state.logs.slice(0, 40).map((lg) => (
              <div key={lg.id} className={`seti-log-row is-${lg.tone}`}>
                <span className="seti-log-r">R{lg.round}</span>
                <span>{lg.message}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6. 5라운드 최종 점수표 모달 */
export function GameOverModal({
  state,
  onRestart,
  onLobby,
}: {
  state: SetiGameState;
  onRestart: () => void;
  onLobby: () => void;
}) {
  if (state.phase !== 'game_over') return null;
  const rows = state.players
    .map((_, idx) => calculateScoreBreakdown(state, idx))
    .sort((a, b) => b.total - a.total);
  const winner = rows[0];

  return (
    <div className="seti-modal-backdrop" role="dialog" aria-modal="true" aria-label="최종 점수표">
      <div className="seti-modal">
        <div className="seti-modal-head">
          <div className="seti-modal-title">
            <Trophy size={17} /> 탐사 종료 · 최종 결과
          </div>
        </div>
        <div className="seti-modal-body">
          <div className="seti-winner-box">
            <strong>우승: {winner?.name}</strong>
            <span>총 {winner?.total} VP 달성!</span>
          </div>
          <div className="seti-score-list">
            {rows.map((r, i) => (
              <div key={r.slotIndex} className={`seti-score-row ${i === 0 ? 'is-first' : ''}`}>
                <div>
                  <strong>
                    {i + 1}위 · {r.name}
                  </strong>
                  <small>
                    인게임 {r.inGameVp} · 흔적 {r.alienBonus} · 마일스톤 {r.milestoneBonus} · 기술 {r.techBonus}
                  </small>
                </div>
                <div className="seti-score-total">{r.total}</div>
              </div>
            ))}
          </div>
          <div className="seti-inspect-btns" style={{ marginTop: 14 }}>
            <button type="button" className="seti-btn-cyan" onClick={onRestart}>
              같은 설정으로 재도전
            </button>
            <button type="button" className="seti-btn-ghost" onClick={onLobby}>
              로비로 돌아가기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
