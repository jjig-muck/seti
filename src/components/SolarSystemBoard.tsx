// 〈세티 (SETI)〉 인터랙티브 3중 회전 태양계 SVG 보드
import { useState } from 'react';
import { Crosshair, Minus, Plus, RotateCw, Rocket } from 'lucide-react';
import { PLANETS, PLANET_MAP, getPlanetSector } from '../data/setiSolarSystem';
import type { PlanetId, SetiGameState } from '../types/seti';
import { SECTOR_COLOR_META } from '../utils/assets';

interface SolarSystemBoardProps {
  state: SetiGameState;
  activeSlot: number;
  selectedSector: number | null;
  selectedPlanetId: PlanetId | null;
  onSelectSector: (idx: number) => void;
  onSelectPlanet: (planetId: PlanetId) => void;
  onQuickScan?: (sectorIdx: number) => void;
  onQuickMove?: (probeId: string, sectorIdx: number) => void;
}

const CX = 180;
const CY = 180;
const OUTER_R = 170;
const SECTOR_INNER_R = 132;
const RING_RADII: [number, number, number] = [44, 77, 108];

function polar(cx: number, cy: number, r: number, deg: number): { x: number; y: number } {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArcWedge(innerR: number, outerR: number, startDeg: number, endDeg: number): string {
  const p1 = polar(CX, CY, outerR, startDeg);
  const p2 = polar(CX, CY, outerR, endDeg);
  const p3 = polar(CX, CY, innerR, endDeg);
  const p4 = polar(CX, CY, innerR, startDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
    `A ${outerR} ${outerR} 0 ${large} 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
    `L ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`,
    `A ${innerR} ${innerR} 0 ${large} 0 ${p4.x.toFixed(1)} ${p4.y.toFixed(1)}`,
    'Z',
  ].join(' ');
}

export function SolarSystemBoard({
  state,
  activeSlot,
  selectedSector,
  selectedPlanetId,
  onSelectSector,
  onSelectPlanet,
  onQuickScan,
  onQuickMove,
}: SolarSystemBoardProps) {
  const [zoom, setZoom] = useState(1);
  const activePlayer = state.players[activeSlot];
  const mySpaceProbes = state.probes.filter((pr) => pr.owner === activeSlot && pr.status === 'space');

  const focusedSector = selectedSector !== null ? state.sectors[selectedSector] : null;
  const focusedPlanet = selectedPlanetId ? PLANET_MAP[selectedPlanetId] : null;
  const focusedPlanetSector = focusedPlanet ? getPlanetSector(focusedPlanet, state.ringRotations) : null;

  return (
    <div className="solar-panel">
      {/* 상단 줌 / 회전 상태 컨트롤 */}
      <div className="solar-toolbar">
        <div className="solar-rot-badge">
          <RotateCw size={12} />
          <span>
            링 회전 {state.rotationCount}회 ({state.ringRotations.join('·')})
          </span>
        </div>
        <div className="solar-zoom-btns">
          <button
            type="button"
            className="solar-zoom-btn"
            aria-label="보드 축소"
            onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
          >
            <Minus size={13} />
          </button>
          <button
            type="button"
            className="solar-zoom-btn solar-zoom-val"
            onClick={() => setZoom(1)}
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            className="solar-zoom-btn"
            aria-label="보드 확대"
            onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
          >
            <Plus size={13} />
          </button>
        </div>
      </div>

      {/* SVG 3중 회전 태양계 */}
      <div className="solar-viewport">
        <div
          className="solar-svg-wrap"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
        >
          <svg viewBox="0 0 360 360" className="solar-svg" role="img" aria-label="3중 회전 태양계 보드">
            <defs>
              <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="45%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="spaceBg" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#132245" />
                <stop offset="100%" stopColor="#050812" />
              </radialGradient>
            </defs>

            <circle cx={CX} cy={CY} r={OUTER_R + 6} fill="url(#spaceBg)" stroke="rgba(56,189,248,0.3)" strokeWidth="1.5" />

            {/* 성간 8섹터 외곽 링 (신호 게이지 0~4) */}
            {state.sectors.map((sec) => {
              const startDeg = sec.index * 45;
              const endDeg = startDeg + 45;
              const meta = SECTOR_COLOR_META[sec.color];
              const isSel = selectedSector === sec.index;
              const mid = polar(CX, CY, 156, startDeg + 22.5);
              const sigPos = polar(CX, CY, 141, startDeg + 22.5);

              return (
                <g
                  key={sec.index}
                  className="solar-sector-hit"
                  onClick={() => onSelectSector(sec.index)}
                >
                  <path
                    d={describeArcWedge(SECTOR_INNER_R, OUTER_R, startDeg, endDeg)}
                    fill={meta.hex}
                    fillOpacity={isSel ? 0.38 : 0.16}
                    stroke={isSel ? '#facc15' : 'rgba(148,163,184,0.32)'}
                    strokeWidth={isSel ? 2.2 : 0.9}
                  />
                  {/* 섹터 번호/이름 약칭 (모든 각도 중앙 정렬 + 외곽선) */}
                  <text
                    x={mid.x}
                    y={mid.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="8.2"
                    fontWeight="700"
                    fill="#f1f5f9"
                    stroke="#050812"
                    strokeWidth="2.4"
                    style={{ paintOrder: 'stroke' }}
                  >
                    {sec.index + 1}.{sec.nameKo.slice(0, 2)}
                  </text>
                  {/* 신호 큐브 4칸 게이지 (섹터 중심 기준 대칭 배치) */}
                  <g transform={`translate(${(sigPos.x - 12.5).toFixed(1)}, ${(sigPos.y - 2.6).toFixed(1)})`}>
                    {[0, 1, 2, 3].map((k) => {
                      const owner = sec.signals[k];
                      const fill = owner !== undefined ? state.players[owner]?.colorHex ?? '#facc15' : 'rgba(15,23,42,0.78)';
                      return (
                        <rect
                          key={k}
                          x={k * 6.8}
                          y={0}
                          width={5.2}
                          height={5.2}
                          rx={1}
                          fill={fill}
                          stroke={owner !== undefined ? '#fff' : 'rgba(148,163,184,0.5)'}
                          strokeWidth={0.6}
                        />
                      );
                    })}
                  </g>
                </g>
              );
            })}

            {/* 섹터 구분 방사선 */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const p1 = polar(CX, CY, 25, i * 45);
              const p2 = polar(CX, CY, SECTOR_INNER_R, i * 45);
              return (
                <line
                  key={`ray-${i}`}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke="rgba(148,163,184,0.2)"
                  strokeDasharray="3 3"
                  strokeWidth="0.9"
                />
              );
            })}

            {/* 3중 회전 궤도 링 가이드 */}
            {RING_RADII.map((r, ringIdx) => (
              <circle
                key={`ring-${ringIdx}`}
                cx={CX}
                cy={CY}
                r={r}
                fill="none"
                stroke={ringIdx === 0 ? 'rgba(250,204,21,0.35)' : ringIdx === 1 ? 'rgba(56,189,248,0.35)' : 'rgba(168,85,247,0.35)'}
                strokeWidth="1.2"
                strokeDasharray={ringIdx === 2 ? '5 3' : undefined}
              />
            ))}

            {/* 3개 독립 회전 행성 그룹 (CSS transition으로 부드럽게 회전!) */}
            {([0, 1, 2] as const).map((ringIdx) => {
              const rotDeg = state.ringRotations[ringIdx] * 45;
              const ringPlanets = PLANETS.filter((p) => p.ring === ringIdx);
              return (
                <g
                  key={`rot-group-${ringIdx}`}
                  style={{
                    transform: `rotate(${rotDeg}deg)`,
                    transformOrigin: `${CX}px ${CY}px`,
                    transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {ringPlanets.map((pl) => {
                    const pos = polar(CX, CY, RING_RADII[ringIdx], pl.baseSector * 45 + 22.5);
                    const orbiters = state.probes.filter((pr) => pr.planetId === pl.id && pr.status === 'orbiter');
                    const landers = state.probes.filter((pr) => pr.planetId === pl.id && pr.status === 'lander');
                    const isPlSel = selectedPlanetId === pl.id;
                    const pRadius = pl.id === 'jupiter' ? 12 : pl.id === 'saturn' ? 11 : pl.id === 'earth' ? 10 : 8.8;
                    return (
                      <g
                        key={pl.id}
                        className="solar-planet-hit"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectPlanet(pl.id);
                        }}
                      >
                        {isPlSel && (
                          <circle cx={pos.x} cy={pos.y} r={pRadius + 5} fill="none" stroke="#facc15" strokeWidth="2" />
                        )}
                        {pl.id === 'saturn' && (
                          <ellipse
                            cx={pos.x}
                            cy={pos.y}
                            rx={pRadius + 6}
                            ry={4}
                            fill="none"
                            stroke="rgba(253,224,71,0.75)"
                            strokeWidth="2"
                          />
                        )}
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r={pRadius}
                          fill={pl.colorHex}
                          stroke="#f8fafc"
                          strokeWidth={orbiters.length > 0 || landers.length > 0 ? 1.8 : 0.9}
                        />
                        {/* 반대 회전으로 글씨를 항상 수평 유지 */}
                        <g
                          style={{
                            transform: `rotate(${-rotDeg}deg)`,
                            transformOrigin: `${pos.x}px ${pos.y}px`,
                            transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                        >
                          <text
                            x={pos.x}
                            y={pos.y + pRadius + 8}
                            textAnchor="middle"
                            fontSize="8"
                            fontWeight="700"
                            fill="#f8fafc"
                            stroke="#050812"
                            strokeWidth="2.4"
                            style={{ paintOrder: 'stroke' }}
                          >
                            {pl.nameKo}
                          </text>
                          {/* 궤도선(원형)·착륙선(사각형) 소유 플레이어 색상 배지 */}
                          {(orbiters.length > 0 || landers.length > 0) && (
                            <g transform={`translate(${pos.x + pRadius - 4}, ${pos.y - pRadius - 3})`}>
                              {orbiters.map((pr, idx) => (
                                <circle
                                  key={pr.id}
                                  cx={idx * 7}
                                  cy={0}
                                  r={3.8}
                                  fill={state.players[pr.owner]?.colorHex ?? '#38bdf8'}
                                  stroke="#0f172a"
                                  strokeWidth="1"
                                />
                              ))}
                              {landers.map((pr, idx) => (
                                <rect
                                  key={pr.id}
                                  x={(orbiters.length + idx) * 7 - 3.6}
                                  y={-3.6}
                                  width={7.2}
                                  height={7.2}
                                  rx={1.5}
                                  fill={state.players[pr.owner]?.colorHex ?? '#ef4444'}
                                  stroke="#ffffff"
                                  strokeWidth="1"
                                />
                              ))}
                            </g>
                          )}
                        </g>
                      </g>
                    );
                  })}
                </g>
              );
            })}

            {/* 우주 비행 중인 탐사선 마커 */}
            {state.sectors.map((sec) => {
              const spaceProbes = state.probes.filter((pr) => pr.status === 'space' && pr.sectorIndex === sec.index);
              if (spaceProbes.length === 0) return null;
              return spaceProbes.map((pr, idx) => {
                const ang = sec.index * 45 + 11 + (idx % 3) * 11;
                const pos = polar(CX, CY, 92 + Math.floor(idx / 3) * 11, ang);
                const ownerColor = state.players[pr.owner]?.colorHex ?? '#38bdf8';
                return (
                  <g key={pr.id} pointerEvents="none">
                    <polygon
                      points={`${pos.x},${pos.y - 6} ${pos.x + 5},${pos.y + 4} ${pos.x - 5},${pos.y + 4}`}
                      fill={ownerColor}
                      stroke="#ffffff"
                      strokeWidth="1.2"
                    />
                  </g>
                );
              });
            })}

            {/* 중심 태양 */}
            <circle cx={CX} cy={CY} r={28} fill="url(#sunGlow)" />
            <circle cx={CX} cy={CY} r={14} fill="#facc15" stroke="#fef9c3" strokeWidth="2" />
            <text x={CX} y={CY + 3.5} textAnchor="middle" fontSize="8" fontWeight="800" fill="#451a03">
              태양
            </text>
          </svg>
        </div>
      </div>

      {/* 탭한 행성 / 섹터 상세 바 */}
      <div className="solar-detail-bar">
        {focusedPlanet ? (
          <div className="solar-detail-inner">
            <div>
              <strong>{focusedPlanet.nameKo}</strong>
              <span className="solar-detail-sub">
                섹터 {(focusedPlanetSector ?? 0) + 1}
                {focusedPlanet.canOrbit ? ` · 궤도 +${focusedPlanet.orbitReward.vp}VP` : ' · 발사 기지(궤도 불가)'}
                {focusedPlanet.canLand ? ` · 착륙 +${focusedPlanet.landReward.vp}VP` : ''}
              </span>
            </div>
            <div className="solar-mini-actions">
              {mySpaceProbes.length > 0 && onQuickMove && activePlayer && activePlayer.move > 0 && focusedPlanetSector !== null && (
                <button
                  type="button"
                  className="solar-mini-btn is-cyan"
                  onClick={() => onQuickMove(mySpaceProbes[0].id, focusedPlanetSector)}
                >
                  <Rocket size={12} /> 이동
                </button>
              )}
              {onQuickScan && focusedPlanetSector !== null && (
                <button
                  type="button"
                  className="solar-mini-btn"
                  onClick={() => onQuickScan(focusedPlanetSector)}
                >
                  <Crosshair size={12} /> 스캔
                </button>
              )}
            </div>
          </div>
        ) : focusedSector ? (
          <div className="solar-detail-inner">
            <div>
              <strong>
                {focusedSector.index + 1}. {focusedSector.nameKo}
              </strong>
              <span className="solar-detail-sub">
                {SECTOR_COLOR_META[focusedSector.color].labelKo} · 신호 {focusedSector.signals.length}/4 · 완료 {focusedSector.completedCount}회
              </span>
            </div>
            <div className="solar-mini-actions">
              {mySpaceProbes.length > 0 && onQuickMove && activePlayer && activePlayer.move > 0 && (
                <button
                  type="button"
                  className="solar-mini-btn is-cyan"
                  onClick={() => onQuickMove(mySpaceProbes[0].id, focusedSector.index)}
                >
                  <Rocket size={12} /> 이동
                </button>
              )}
              {onQuickScan && (
                <button
                  type="button"
                  className="solar-mini-btn"
                  onClick={() => onQuickScan(focusedSector.index)}
                >
                  <Crosshair size={12} /> 스캔
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="solar-detail-hint">
            행성이나 외곽 섹터를 탭해 신호 상태·보상 확인 및 빠른 이동/스캔을 실행하세요.
          </div>
        )}
      </div>
    </div>
  );
}
