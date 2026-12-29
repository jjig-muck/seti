// 〈세티 (SETI) · 본판 + 우주 기관 확장〉 모바일 로비 화면
import { useState } from 'react';
import { BookOpen, Bot, Play, Sparkles, Trash2, Users } from 'lucide-react';
import { ALIEN_SPECIES, ALL_ALIEN_IDS, BASE_ALIEN_IDS } from '../data/setiAliens';
import { RIVAL_DIFFICULTY_META } from '../data/setiRival';
import type { AlienId, GameConfig, GameMode } from '../types/seti';
import { assetUrl } from '../utils/assets';
import type { SavedSetiSummary } from '../utils/storage';

interface LobbyScreenProps {
  savedSummary: SavedSetiSummary | null;
  onStart: (config: GameConfig) => void;
  onContinue: () => void;
  onDeleteSave: () => void;
  onOpenGuide: () => void;
}

export function LobbyScreen({
  savedSummary,
  onStart,
  onContinue,
  onDeleteSave,
  onOpenGuide,
}: LobbyScreenProps) {
  const [mode, setMode] = useState<GameMode>('rival_solo');
  const [useSpaceAgency, setUseSpaceAgency] = useState(true);
  const [aiCount, setAiCount] = useState(1);
  const [aiLevel, setAiLevel] = useState(2);
  const [rivalDifficulty, setRivalDifficulty] = useState<1 | 2 | 3 | 4>(1);
  const [alienMode, setAlienMode] = useState<'random' | 'pick'>('random');
  const [pickedAliens, setPickedAliens] = useState<AlienId[]>(['centaurians', 'anomalies']);
  const [beginnerHintsOn, setBeginnerHintsOn] = useState(true);

  const alienPool = useSpaceAgency ? ALL_ALIEN_IDS : BASE_ALIEN_IDS;

  const toggleAlienPick = (id: AlienId) => {
    setPickedAliens((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const handleStart = () => {
    let validPair: [AlienId, AlienId] | null = null;
    if (alienMode === 'pick') {
      const filtered = pickedAliens.filter((id) => alienPool.includes(id));
      if (filtered.length >= 2) {
        validPair = [filtered[0], filtered[1]];
      } else if (filtered.length === 1) {
        const rest = alienPool.filter((id) => id !== filtered[0]);
        const other = rest[Math.floor(Math.random() * rest.length)];
        validPair = [filtered[0], other];
      }
    }
    onStart({
      mode,
      useSpaceAgency,
      aiCount,
      aiLevel,
      rivalDifficulty,
      alienPair: validPair,
      beginnerHintsOn,
    });
  };

  return (
    <div
      className="seti-lobby"
      style={{ backgroundImage: `linear-gradient(180deg, rgba(7,10,20,0.72), rgba(7,10,20,0.95)), url(${assetUrl('ui/background.webp')})` }}
    >
      <div className="seti-lobby-inner">
        {/* 타이틀 히어로 */}
        <header className="seti-hero">
          <img src={assetUrl('ui/logo.png')} alt="SETI 로고" className="seti-logo" />
          <div className="seti-hero-badge">본판 + 우주 기관 확장 · 실물 카드 236장</div>
          <h1 className="seti-hero-title">세티: 외계 지성체 탐사</h1>
          <p className="seti-hero-sub">
            3중 회전 태양계 · 외계인 7종 · 기관 12종 · 공식 솔로 라이벌 & 5단계 스마트 AI
          </p>
          <button type="button" className="seti-guide-hero-btn" onClick={onOpenGuide}>
            <BookOpen size={15} /> 처음이신가요? 6단계 초보자 가이드 보기
          </button>
        </header>

        {/* 저장 게임 이어하기 */}
        {savedSummary && (
          <section className="seti-lobby-card is-save">
            <div className="seti-save-row">
              <div>
                <div className="seti-save-title">저장된 탐사 이어하기</div>
                <div className="seti-save-sub">
                  {savedSummary.mode === 'rival_solo' ? '라이벌 솔로' : `AI 대전 ${savedSummary.playerCount}인`} · R{savedSummary.round}/5 · {savedSummary.vp} VP
                </div>
              </div>
              <div className="seti-save-btns">
                <button type="button" className="seti-btn-cyan" onClick={onContinue}>
                  이어하기
                </button>
                <button
                  type="button"
                  className="seti-icon-btn is-danger"
                  aria-label="저장 삭제"
                  onClick={onDeleteSave}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* 1. 게임 모드 */}
        <section className="seti-lobby-card">
          <div className="seti-field-label">1. 게임 모드</div>
          <div className="seti-seg-2">
            <button
              type="button"
              className={`seti-seg-btn ${mode === 'rival_solo' ? 'is-active' : ''}`}
              onClick={() => setMode('rival_solo')}
            >
              <Bot size={15} />
              <div>
                <strong>공식 라이벌 솔로</strong>
                <span>라이벌 카드 14장 오토마</span>
              </div>
            </button>
            <button
              type="button"
              className={`seti-seg-btn ${mode === 'ai_match' ? 'is-active' : ''}`}
              onClick={() => setMode('ai_match')}
            >
              <Users size={15} />
              <div>
                <strong>AI 대전 (2~4인)</strong>
                <span>스마트 AI 경쟁 플레이</span>
              </div>
            </button>
          </div>

          {mode === 'rival_solo' ? (
            <div className="seti-sub-field">
              <div className="seti-field-mini">라이벌 난이도</div>
              <div className="seti-chip-row">
                {([1, 2, 3, 4] as const).map((lv) => (
                  <button
                    key={lv}
                    type="button"
                    className={`seti-chip ${rivalDifficulty === lv ? 'is-active' : ''}`}
                    onClick={() => setRivalDifficulty(lv)}
                  >
                    {RIVAL_DIFFICULTY_META[lv].labelKo}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="seti-sub-field">
              <div className="seti-field-mini">AI 인원수</div>
              <div className="seti-chip-row">
                {[1, 2, 3].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    className={`seti-chip ${aiCount === cnt ? 'is-active' : ''}`}
                    onClick={() => setAiCount(cnt)}
                  >
                    {cnt + 1}인 (AI {cnt})
                  </button>
                ))}
              </div>
              <div className="seti-field-mini" style={{ marginTop: 8 }}>
                AI 난이도 (5단계)
              </div>
              <div className="seti-chip-row">
                {[1, 2, 3, 4, 5].map((lv) => (
                  <button
                    key={lv}
                    type="button"
                    className={`seti-chip ${aiLevel === lv ? 'is-active' : ''}`}
                    onClick={() => setAiLevel(lv)}
                  >
                    Lv.{lv}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 2. 확장 & 도움말 옵션 */}
        <section className="seti-lobby-card">
          <div className="seti-field-label">2. 확장 및 초보자 설정</div>
          <label className="seti-toggle-row">
            <div>
              <strong>〈우주 기관 (Space Agencies)〉 확장 포함</strong>
              <span>비대칭 기관 11종 + 신규 외계인 2종 + 카드 42장</span>
            </div>
            <input
              type="checkbox"
              checked={useSpaceAgency}
              onChange={(e) => setUseSpaceAgency(e.target.checked)}
            />
          </label>
          <label className="seti-toggle-row">
            <div>
              <strong>실시간 초보자 추천 힌트 표시</strong>
              <span>하단 액션 바에 지금 유리한 행동을 안내</span>
            </div>
            <input
              type="checkbox"
              checked={beginnerHintsOn}
              onChange={(e) => setBeginnerHintsOn(e.target.checked)}
            />
          </label>
        </section>

        {/* 3. 외계 지성체 조합 */}
        <section className="seti-lobby-card">
          <div className="seti-field-label-row">
            <span className="seti-field-label">3. 외계 지성체 2종</span>
            <div className="seti-mini-seg">
              <button
                type="button"
                className={alienMode === 'random' ? 'is-active' : ''}
                onClick={() => setAlienMode('random')}
              >
                랜덤
              </button>
              <button
                type="button"
                className={alienMode === 'pick' ? 'is-active' : ''}
                onClick={() => setAlienMode('pick')}
              >
                직접 선택
              </button>
            </div>
          </div>

          {alienMode === 'pick' ? (
            <>
              <div className="seti-field-mini">
                선택됨 {pickedAliens.filter((id) => alienPool.includes(id)).length}/2 (다시 탭하면 해제 · 부족분은 랜덤 보충)
              </div>
              <div className="seti-alien-picker">
                {alienPool.map((aid) => {
                  const sp = ALIEN_SPECIES[aid];
                  const isSel = pickedAliens.includes(aid);
                  return (
                    <button
                      key={aid}
                      type="button"
                      className={`seti-alien-pick-btn ${isSel ? 'is-active' : ''}`}
                      style={{ borderColor: isSel ? sp.colorHex : undefined }}
                      onClick={() => toggleAlienPick(aid)}
                    >
                      <img src={assetUrl(sp.filterIconPath)} alt={sp.nameKo} />
                      <span>{sp.nameKo}</span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="seti-alien-rand-hint">
              <Sparkles size={13} />
              <span>
                게임 시작 시 {alienPool.length}종 외계 지성체 중 2종이 무작위로 배치됩니다.
              </span>
            </div>
          )}
        </section>

        <button type="button" className="seti-start-btn" onClick={handleStart}>
          <Play size={18} fill="currentColor" /> 외계 지성체 탐사 시작하기
        </button>
      </div>
    </div>
  );
}
