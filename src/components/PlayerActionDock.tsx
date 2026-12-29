// 〈세티 (SETI)〉 모바일 하단 플레이어 액션 독 (자원/힌트/탭/스티키 푸터)
import { useState } from 'react';
import {
  ArrowLeftRight,
  Cpu,
  Crosshair,
  Database,
  Flag,
  HelpCircle,
  Layers,
  ListChecks,
  Orbit,
  Rocket,
  Sparkles,
  Undo2,
  Zap,
} from 'lucide-react';
import { ALIEN_SPECIES } from '../data/setiAliens';
import { SETI_CARD_MAP } from '../data/setiCards';
import { getBeginnerHint } from '../data/setiHelp';
import { ORG_MAP } from '../data/setiOrganizations';
import { PLANETS, TECH_MAP, getPlanetSector } from '../data/setiSolarSystem';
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
} from '../engine/setiEngine';
import type { PlanetId, PlayerState, ResourceKey, SetiGameState } from '../types/seti';
import { FREE_ACTION_LABEL_KO, TRACE_META, assetUrl } from '../utils/assets';
import { SetiCardView } from './SetiCardView';

export type DockTab = 'action' | 'hand' | 'row' | 'aliens' | 'tech';

interface PlayerActionDockProps {
  state: SetiGameState;
  player: PlayerState;
  isMyTurn: boolean;
  canUndo: boolean;
  selectedSector: number | null;
  onLaunchProbe: () => void;
  onMoveProbe: (probeId: string, sectorIdx: number) => void;
  onOrbitPlanet: (probeId: string, planetId: PlanetId) => void;
  onLandPlanet: (probeId: string, planetId: PlanetId) => void;
  onScanSector: (sectorIdx: number) => void;
  onAnalyzeData: () => void;
  onResearchTech: (techId: string) => void;
  onDiscardCard: (cardId: string) => void;
  onTradeResource: (from: Exclude<ResourceKey, 'move'>, to: Exclude<ResourceKey, 'move'>) => void;
  onInspectCard: (cardId: string, fromRow: boolean) => void;
  onOpenPass: () => void;
  onUndo: () => void;
  onOpenStatus: () => void;
}

export function PlayerActionDock({
  state,
  player,
  isMyTurn,
  canUndo,
  selectedSector,
  onLaunchProbe,
  onMoveProbe,
  onOrbitPlanet,
  onLandPlanet,
  onScanSector,
  onAnalyzeData,
  onResearchTech,
  onDiscardCard,
  onTradeResource,
  onInspectCard,
  onOpenPass,
  onUndo,
  onOpenStatus,
}: PlayerActionDockProps) {
  const [tab, setTab] = useState<DockTab>('action');
  const [tradeFrom, setTradeFrom] = useState<Exclude<ResourceKey, 'move'>>('credits');
  const [tradeTo, setTradeTo] = useState<Exclude<ResourceKey, 'move'>>('energy');

  const org = player.orgId ? ORG_MAP[player.orgId] : null;
  const probeCost = Math.max(0, PROBE_LAUNCH_COST - (org?.discountProbe ?? 0));
  const scanECost = Math.max(
    0,
    SCAN_ENERGY_COST - (org?.discountScan ?? 0) - (player.techIds.includes('t_tele_3') ? 1 : 0),
  );
  const cardDiscount = org?.bonusCardCostMinus ?? 0;

  const myProbes = state.probes.filter((pr) => pr.owner === player.slotIndex);
  const mySpaceProbes = myProbes.filter((pr) => pr.status === 'space');
  const myOrbiters = myProbes.filter((pr) => pr.status === 'orbiter');

  const hintText = state.config.beginnerHintsOn ? getBeginnerHint(state, player) : '';
  const targetScanSec = selectedSector ?? 0;
  const canDoAction = isMyTurn && state.phase === 'action' && !player.passed;

  return (
    <section className="seti-dock" aria-label="플레이어 행동 패널">
      {/* 실시간 초보자 추천 힌트 바 */}
      {hintText && (
        <div className="seti-hint-bar">
          <HelpCircle size={13} />
          <span>{hintText}</span>
        </div>
      )}

      {/* 자원 및 게이지 대시보드 */}
      <div className="seti-res-grid">
        <div className="seti-res-pill">
          <span className="seti-res-k">💰 크레딧</span>
          <strong>{player.credits}</strong>
          <small>+{player.incomeCredits}</small>
        </div>
        <div className="seti-res-pill">
          <span className="seti-res-k">⚡ 에너지</span>
          <strong>{player.energy}</strong>
          <small>+{player.incomeEnergy}</small>
        </div>
        <div className="seti-res-pill">
          <span className="seti-res-k">🚀 이동</span>
          <strong>{player.move}</strong>
          <small>탐사선 {myProbes.length}</small>
        </div>
        <div className="seti-res-pill is-vp">
          <span className="seti-res-k">★ VP</span>
          <strong>{player.vp}</strong>
          <small>흔적 {player.totalTracesPlaced}</small>
        </div>
      </div>

      {/* 데이터(0~6) · 홍보력(0~6) 트랙 바 */}
      <div className="seti-meters">
        <div className={`seti-meter ${player.data >= ANALYZE_DATA_COST ? 'is-ready' : ''}`}>
          <div className="seti-meter-head">
            <span>
              <Database size={11} /> 데이터
            </span>
            <strong>{player.data}/6</strong>
          </div>
          <div className="seti-meter-bar">
            <div className="seti-meter-fill is-cyan" style={{ width: `${(player.data / 6) * 100}%` }} />
          </div>
        </div>
        <div className={`seti-meter ${player.publicity >= TECH_PUBLICITY_COST ? 'is-ready' : ''}`}>
          <div className="seti-meter-head">
            <span>
              <Sparkles size={11} /> 홍보력
            </span>
            <strong>{player.publicity}/6</strong>
          </div>
          <div className="seti-meter-bar">
            <div className="seti-meter-fill is-gold" style={{ width: `${(player.publicity / 6) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* 탭 내비게이션 */}
      <div className="seti-dock-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'action'} className={tab === 'action' ? 'is-active' : ''} onClick={() => setTab('action')}>
          행동
        </button>
        <button type="button" role="tab" aria-selected={tab === 'hand'} className={tab === 'hand' ? 'is-active' : ''} onClick={() => setTab('hand')}>
          손패 ({player.hand.length})
        </button>
        <button type="button" role="tab" aria-selected={tab === 'row'} className={tab === 'row' ? 'is-active' : ''} onClick={() => setTab('row')}>
          공개열 ({state.cardRow.length})
        </button>
        <button type="button" role="tab" aria-selected={tab === 'aliens'} className={tab === 'aliens' ? 'is-active' : ''} onClick={() => setTab('aliens')}>
          외계인
        </button>
        <button type="button" role="tab" aria-selected={tab === 'tech'} className={tab === 'tech' ? 'is-active' : ''} onClick={() => setTab('tech')}>
          기술 ({player.techIds.length})
        </button>
      </div>

      {/* 탭 본문 (스크롤 영역) */}
      <div className="seti-dock-body">
        {!isMyTurn && state.phase === 'action' && (
          <div className="seti-wait-banner">
            <Zap size={13} />
            <span>{state.players[state.activeSlot]?.name ?? '상대방'}의 턴이 진행 중입니다…</span>
          </div>
        )}

        {/* 1) 행동 탭 */}
        {tab === 'action' && (
          <div className="seti-action-tab">
            <div className="seti-action-grid">
              <button
                type="button"
                className="seti-act-btn"
                disabled={!canDoAction || player.credits < probeCost}
                onClick={onLaunchProbe}
              >
                <Rocket size={16} />
                <div>
                  <strong>탐사선 발사</strong>
                  <span>💰 {probeCost} · 지구 섹터 배치</span>
                </div>
              </button>

              <button
                type="button"
                className="seti-act-btn"
                disabled={!canDoAction || player.credits < SCAN_CREDIT_COST || player.energy < scanECost}
                onClick={() => onScanSector(targetScanSec)}
              >
                <Crosshair size={16} />
                <div>
                  <strong>섹터 {targetScanSec + 1} 스캔</strong>
                  <span>💰{SCAN_CREDIT_COST} ⚡{scanECost} · 신호+2</span>
                </div>
              </button>

              <button
                type="button"
                className="seti-act-btn is-gold"
                disabled={!canDoAction || player.data < ANALYZE_DATA_COST || player.energy < ANALYZE_ENERGY_COST}
                onClick={onAnalyzeData}
              >
                <Database size={16} />
                <div>
                  <strong>데이터 분석</strong>
                  <span>📊6 ⚡{ANALYZE_ENERGY_COST} · 황색 흔적</span>
                </div>
              </button>

              <button
                type="button"
                className="seti-act-btn is-purple"
                disabled={!canDoAction || player.publicity < TECH_PUBLICITY_COST || state.availableTechIds.length === 0}
                onClick={() => setTab('tech')}
              >
                <Cpu size={16} />
                <div>
                  <strong>기술 연구</strong>
                  <span>✨6 · 타일+태양계 회전</span>
                </div>
              </button>
            </div>

            {/* 내 탐사선 개별 제어 (이동 / 궤도 진입 / 착륙) */}
            {myProbes.length > 0 && (
              <div className="seti-sub-card">
                <div className="seti-sub-head">
                  <Orbit size={13} /> 내 탐사선 제어 ({myProbes.length}기)
                </div>
                <div className="seti-probe-list">
                  {myProbes.map((pr) => {
                    const sec = state.sectors[pr.sectorIndex];
                    const matchingPlanets = PLANETS.filter(
                      (pl) => getPlanetSector(pl, state.ringRotations) === pr.sectorIndex,
                    );
                    const orbitTargets = pr.status === 'space' ? matchingPlanets.filter((pl) => pl.canOrbit) : [];
                    const landTargets =
                      pr.status === 'orbiter' && pr.planetId
                        ? PLANETS.filter((pl) => pl.id === pr.planetId && pl.canLand)
                        : pr.status === 'space'
                          ? matchingPlanets.filter((pl) => pl.canLand)
                          : [];
                    const landCost = Math.max(
                      1,
                      LAND_ENERGY_COST -
                        (pr.status === 'orbiter' ? 1 : 0) -
                        (player.techIds.includes('t_probe_3') ? 1 : 0),
                    );
                    return (
                      <div key={pr.id} className="seti-probe-row">
                        <div className="seti-probe-info">
                          <strong>
                            {pr.status === 'lander' ? '착륙선' : pr.status === 'orbiter' ? '궤도선' : '우주 탐사선'}
                          </strong>
                          <span>
                            섹터 {pr.sectorIndex + 1} ({sec?.nameKo})
                          </span>
                        </div>
                        <div className="seti-probe-btns">
                          {pr.status === 'space' && (
                            <>
                              <button
                                type="button"
                                className="seti-mini-btn"
                                disabled={!canDoAction || player.move < 1}
                                onClick={() => onMoveProbe(pr.id, (pr.sectorIndex + 7) % 8)}
                              >
                                ◀이동
                              </button>
                              <button
                                type="button"
                                className="seti-mini-btn"
                                disabled={!canDoAction || player.move < 1}
                                onClick={() => onMoveProbe(pr.id, (pr.sectorIndex + 1) % 8)}
                              >
                                이동▶
                              </button>
                            </>
                          )}
                          {orbitTargets.map((pl) => (
                            <button
                              key={`orb-${pl.id}`}
                              type="button"
                              className="seti-mini-btn is-cyan"
                              disabled={!canDoAction || player.credits < ORBIT_CREDIT_COST || player.energy < ORBIT_ENERGY_COST}
                              onClick={() => onOrbitPlanet(pr.id, pl.id)}
                            >
                              {pl.nameKo} 궤도
                            </button>
                          ))}
                          {landTargets.map((pl) => (
                            <button
                              key={`land-${pl.id}`}
                              type="button"
                              className="seti-mini-btn is-red"
                              disabled={!canDoAction || player.energy < landCost}
                              onClick={() => onLandPlanet(pr.id, pl.id)}
                            >
                              {pl.nameKo} 착륙(⚡{landCost})
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
                {mySpaceProbes.length === 0 && myOrbiters.length > 0 && (
                  <div className="seti-sub-tip">궤도 진입한 탐사선은 ⚡ 비용 -1 할인으로 착륙할 수 있습니다!</div>
                )}
              </div>
            )}

            {/* 자원 2:1 교환 (자유 행동) */}
            <div className="seti-sub-card">
              <div className="seti-sub-head">
                <ArrowLeftRight size={13} /> 자유 행동: 자원 2:1 교환
              </div>
              <div className="seti-trade-row">
                <select
                  value={tradeFrom}
                  onChange={(e) => setTradeFrom(e.target.value as Exclude<ResourceKey, 'move'>)}
                  aria-label="보낼 자원"
                >
                  <option value="credits">크레딧 ({player.credits})</option>
                  <option value="energy">에너지 ({player.energy})</option>
                  <option value="data">데이터 ({player.data})</option>
                  <option value="publicity">홍보력 ({player.publicity})</option>
                </select>
                <span>2 → 1</span>
                <select
                  value={tradeTo}
                  onChange={(e) => setTradeTo(e.target.value as Exclude<ResourceKey, 'move'>)}
                  aria-label="받을 자원"
                >
                  <option value="energy">에너지</option>
                  <option value="credits">크레딧</option>
                  <option value="data">데이터</option>
                  <option value="publicity">홍보력</option>
                </select>
                <button
                  type="button"
                  className="seti-mini-btn is-cyan"
                  disabled={!canDoAction || tradeFrom === tradeTo || player[tradeFrom] < 2}
                  onClick={() => onTradeResource(tradeFrom, tradeTo)}
                >
                  교환
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2) 손패 탭 */}
        {tab === 'hand' && (
          <div className="seti-cards-wrap">
            {player.hand.length === 0 ? (
              <div className="seti-empty-box">손패 카드가 없습니다. 라운드 패스 시 카드를 보충합니다.</div>
            ) : (
              <div className="seti-card-grid">
                {player.hand.map((cid) => {
                  const card = SETI_CARD_MAP[cid];
                  if (!card) return null;
                  const affordable = canDoAction && player.credits >= Math.max(0, card.cost - cardDiscount);
                  return (
                    <div key={cid} className="seti-card-cell">
                      <SetiCardView
                        card={card}
                        size="sm"
                        affordable={affordable}
                        onClick={() => onInspectCard(cid, false)}
                      />
                      <button
                        type="button"
                        className="seti-discard-mini"
                        disabled={!canDoAction}
                        onClick={() => onDiscardCard(cid)}
                      >
                        버리기 ({FREE_ACTION_LABEL_KO[card.freeAction]})
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* 3) 공개 열 탭 */}
        {tab === 'row' && (
          <div className="seti-cards-wrap">
            <div className="seti-sub-tip">공개 열 카드 3장은 손패 없이 크레딧만 내고 바로 플레이할 수 있습니다!</div>
            <div className="seti-card-grid">
              {state.cardRow.map((cid) => {
                const card = SETI_CARD_MAP[cid];
                if (!card) return null;
                const affordable = canDoAction && player.credits >= Math.max(0, card.cost - cardDiscount);
                return (
                  <div key={cid} className="seti-card-cell">
                    <SetiCardView
                      card={card}
                      size="sm"
                      affordable={affordable}
                      onClick={() => onInspectCard(cid, true)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 4) 외계인 탭 */}
        {tab === 'aliens' && (
          <div className="seti-alien-board-list">
            {state.aliens.map((ab) => {
              const sp = ALIEN_SPECIES[ab.alienId];
              return (
                <div
                  key={ab.alienId}
                  className={`seti-alien-card ${ab.discovered ? 'is-discovered' : ''}`}
                  style={{ borderColor: sp.colorHex }}
                >
                  <div className="seti-alien-head">
                    <img src={assetUrl(sp.imagePath)} alt={sp.nameKo} className="seti-alien-art" />
                    <div className="seti-alien-meta">
                      <div className="seti-alien-name">
                        <strong>{sp.nameKo}</strong>
                        <span className={`seti-status-pill ${ab.discovered ? 'is-gold' : ''}`}>
                          {ab.discovered ? '발견 완료!' : `발견 +${ab.slotIndex === 0 ? sp.discoveryReward.vp : 3} VP`}
                        </span>
                      </div>
                      <p>{sp.ruleSummaryKo}</p>
                    </div>
                  </div>
                  <div className="seti-trace-slots">
                    {(['yellow', 'blue', 'red'] as const).map((color) => {
                      const ownerSlot = ab.traces[color];
                      const owner = ownerSlot !== null ? state.players[ownerSlot] : null;
                      return (
                        <div
                          key={color}
                          className="seti-trace-slot"
                          style={{
                            borderColor: TRACE_META[color].hex,
                            backgroundColor: owner ? `${owner.colorHex}2b` : undefined,
                          }}
                        >
                          <span className="seti-trace-dot" style={{ backgroundColor: TRACE_META[color].hex }} />
                          <div className="seti-trace-text">
                            <strong>{TRACE_META[color].labelKo}</strong>
                            <small>{owner ? `${owner.name} 점유` : TRACE_META[color].sourceKo}</small>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 5) 기술 탭 */}
        {tab === 'tech' && (
          <div className="seti-tech-wrap">
            <div className="seti-sub-tip">
              홍보력 6 도달 시 아래 기술 타일 1개를 연구하고 <strong>태양계 3단 링을 회전</strong>시킵니다!
            </div>
            <div className="seti-tech-grid">
              {state.availableTechIds.map((tid) => {
                const tech = TECH_MAP[tid];
                if (!tech) return null;
                const canBuy = canDoAction && player.publicity >= TECH_PUBLICITY_COST;
                return (
                  <button
                    key={tid}
                    type="button"
                    className={`seti-tech-tile is-${tech.branch}`}
                    disabled={!canBuy}
                    onClick={() => onResearchTech(tid)}
                  >
                    <div className="seti-tech-top">
                      <strong>{tech.nameKo}</strong>
                      <span>+{tech.vp} VP</span>
                    </div>
                    <small>{tech.descKo}</small>
                  </button>
                );
              })}
            </div>
            {player.techIds.length > 0 && (
              <div className="seti-owned-tech">
                <div className="seti-sub-head">보유 기술 ({player.techIds.length})</div>
                <div className="seti-owned-chips">
                  {player.techIds.map((tid) => (
                    <span key={tid} className="seti-owned-chip">
                      {TECH_MAP[tid]?.nameKo ?? tid}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 하단 sticky 푸터 (항상 노출) */}
      <footer className="seti-dock-foot">
        <button
          type="button"
          className="seti-foot-btn is-pass"
          disabled={!canDoAction}
          onClick={onOpenPass}
        >
          <Flag size={14} /> 라운드 패스
        </button>
        <button
          type="button"
          className="seti-foot-btn"
          disabled={!canUndo || !isMyTurn}
          onClick={onUndo}
        >
          <Undo2 size={14} /> 되돌리기
        </button>
        <button type="button" className="seti-foot-btn" onClick={onOpenStatus}>
          <ListChecks size={14} /> 현황·로그
        </button>
        <div className="seti-foot-round">
          <Layers size={12} /> R{state.round}/{state.maxRounds}
        </div>
      </footer>
    </section>
  );
}
