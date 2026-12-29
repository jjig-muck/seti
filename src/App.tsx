// 〈세티 (SETI): 본판 + 우주 기관 확장〉 메인 앱 쉘
import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, Home, Volume2, VolumeX } from 'lucide-react';
import {
  CardInspectModal,
  DiscoveryModal,
  GameOverModal,
  OrgSelectModal,
  PassRoundModal,
  StatusDrawerModal,
} from './components/GameModals';
import { HelpOverlay } from './components/HelpOverlay';
import { LobbyScreen } from './components/LobbyScreen';
import { PlayerActionDock } from './components/PlayerActionDock';
import { SolarSystemBoard } from './components/SolarSystemBoard';
import { PLANET_MAP, getPlanetSector } from './data/setiSolarSystem';
import { runAiTurn, runRivalTurn } from './engine/setiAi';
import {
  analyzeData,
  chooseOrganization,
  clearRecentDiscovery,
  cloneState,
  createInitialGame,
  discardForFreeAction,
  landOnPlanet,
  launchProbe,
  moveProbe,
  orbitPlanet,
  passRound,
  playProjectCard,
  researchTech,
  scanSector,
  tradeResource,
} from './engine/setiEngine';
import type { GameConfig, PlanetId, ResourceKey, SetiEngineResult, SetiGameState } from './types/seti';
import { isSoundEnabled, playSound, setSoundEnabled } from './utils/soundFx';
import { clearSetiSave, loadSetiGame, saveSetiGame, type SavedSetiSummary } from './utils/storage';

export function App() {
  const [savedEntry, setSavedEntry] = useState<{ summary: SavedSetiSummary; state: SetiGameState } | null>(() =>
    loadSetiGame(),
  );
  const [gameState, setGameState] = useState<SetiGameState | null>(null);
  const [history, setHistory] = useState<SetiGameState[]>([]);
  const [selectedSector, setSelectedSector] = useState<number | null>(0);
  const [selectedPlanetId, setSelectedPlanetId] = useState<PlanetId | null>(null);

  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());
  const [helpOpen, setHelpOpen] = useState(false);
  const [passOpen, setPassOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [inspectCard, setInspectCard] = useState<{ id: string; fromRow: boolean } | null>(null);
  const [toast, setToast] = useState<{ msg: string; tone: 'info' | 'warn' | 'good' } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string, tone: 'info' | 'warn' | 'good' = 'info') => {
    setToast({ msg, tone });
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  // 자동 저장
  useEffect(() => {
    if (!gameState) return;
    saveSetiGame(gameState);
  }, [gameState]);

  // AI / 라이벌 자동 턴 처리 (외계인 최초 발견 축하 모달 노출 중에는 일시 정지)
  useEffect(() => {
    if (!gameState || gameState.phase !== 'action' || gameState.recentDiscoveryId !== null) return;
    const active = gameState.players[gameState.activeSlot];
    if (!active || (!active.isAi && !active.isRival) || active.passed) return;

    const timer = window.setTimeout(() => {
      const res = active.isRival
        ? runRivalTurn(gameState, active.slotIndex)
        : runAiTurn(gameState, active.slotIndex);
      setGameState(res.state);
      if (res.summaryKo) showToast(res.summaryKo, 'info');
    }, 520);

    return () => window.clearTimeout(timer);
  }, [gameState, showToast]);

  const commit = useCallback(
    (res: SetiEngineResult, sound: 'tap' | 'launch' | 'scan' | 'card' | 'rotate' | 'alien' | 'round' = 'tap', okMsg?: string) => {
      if (!res.ok) {
        playSound('error');
        showToast(res.error ?? '지금은 실행할 수 없습니다.', 'warn');
        return;
      }
      if (gameState) {
        setHistory((prev) => [...prev.slice(-14), cloneState(gameState)]);
      }
      setGameState(res.state);
      playSound(res.state.recentDiscoveryId ? 'alien' : sound);
      if (okMsg) showToast(okMsg, 'good');
    },
    [gameState, showToast],
  );

  const handleStartGame = (config: GameConfig) => {
    const next = createInitialGame(config);
    setHistory([]);
    setSelectedSector(0);
    setSelectedPlanetId(null);
    setInspectCard(null);
    setPassOpen(false);
    setStatusOpen(false);
    setGameState(next);
    playSound('round');
    showToast('새로운 외계 지성체 탐사를 시작합니다!', 'good');
  };

  const handleContinue = () => {
    const loaded = loadSetiGame();
    if (!loaded) {
      showToast('저장된 게임을 찾을 수 없습니다.', 'warn');
      return;
    }
    setHistory([]);
    setGameState(loaded.state);
    playSound('tap');
  };

  const handleDeleteSave = () => {
    clearSetiSave();
    setSavedEntry(null);
    showToast('저장 데이터를 삭제했습니다.', 'info');
  };

  const handleBackToLobby = () => {
    if (gameState) {
      saveSetiGame(gameState);
      setSavedEntry(loadSetiGame());
    }
    setGameState(null);
    setHistory([]);
    setInspectCard(null);
    setPassOpen(false);
    setStatusOpen(false);
  };

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playSound('tap');
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setGameState(prev);
    playSound('tap');
    showToast('이전 상태로 되돌렸습니다.', 'info');
  };

  if (!gameState) {
    return (
      <>
        <LobbyScreen
          savedSummary={savedEntry?.summary ?? null}
          onStart={handleStartGame}
          onContinue={handleContinue}
          onDeleteSave={handleDeleteSave}
          onOpenGuide={() => setHelpOpen(true)}
        />
        <HelpOverlay open={helpOpen} onClose={() => setHelpOpen(false)} />
      </>
    );
  }

  const me = gameState.players[0];
  const isMyTurn = gameState.activeSlot === 0 && gameState.phase === 'action' && !me.passed;
  const discoveredCount = gameState.aliens.filter((a) => a.discovered).length;

  return (
    <div className="seti-shell">
      {/* 상단 고정 HUD */}
      <header className="seti-hud">
        <div className="seti-hud-left">
          <button type="button" className="seti-hud-btn" aria-label="로비로 돌아가기" onClick={handleBackToLobby}>
            <Home size={15} />
          </button>
          <div className="seti-hud-badges">
            <span className="seti-hud-pill is-gold">R{gameState.round}/5</span>
            <span className="seti-hud-pill">회전 {gameState.rotationCount}</span>
            <span className="seti-hud-pill is-purple">발견 {discoveredCount}/2</span>
          </div>
        </div>
        <div className="seti-hud-right">
          <button type="button" className="seti-hud-btn" aria-label="초보자 가이드" onClick={() => setHelpOpen(true)}>
            <BookOpen size={15} />
          </button>
          <button type="button" className="seti-hud-btn" aria-label="효과음 전환" onClick={handleToggleSound}>
            {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
        </div>
      </header>

      {/* 전역 상단 토스트 (화면 중앙 차단 없음) */}
      {toast && (
        <div className={`seti-toast is-${toast.tone}`} role="status" aria-live="polite">
          {toast.msg}
        </div>
      )}

      {/* 메인 게임 영역: 상단 태양계 SVG + 하단 액션 독 */}
      <main className="seti-main">
        <SolarSystemBoard
          state={gameState}
          activeSlot={0}
          selectedSector={selectedSector}
          selectedPlanetId={selectedPlanetId}
          onSelectSector={(idx) => {
            setSelectedPlanetId(null);
            setSelectedSector(idx);
          }}
          onSelectPlanet={(pid) => {
            setSelectedPlanetId(pid);
            const pl = PLANET_MAP[pid];
            if (pl) setSelectedSector(getPlanetSector(pl, gameState.ringRotations));
          }}
          onQuickScan={
            isMyTurn
              ? (secIdx) => commit(scanSector(gameState, 0, secIdx), 'scan', `섹터 ${secIdx + 1} 스캔 완료!`)
              : undefined
          }
          onQuickMove={
            isMyTurn
              ? (probeId, secIdx) => commit(moveProbe(gameState, 0, probeId, secIdx), 'tap', `탐사선 이동 → 섹터 ${secIdx + 1}`)
              : undefined
          }
        />

        <PlayerActionDock
          state={gameState}
          player={me}
          isMyTurn={isMyTurn}
          canUndo={history.length > 0}
          selectedSector={selectedSector}
          onLaunchProbe={() => commit(launchProbe(gameState, 0), 'launch', '탐사선 발사 성공!')}
          onMoveProbe={(pid, sec) => commit(moveProbe(gameState, 0, pid, sec), 'tap', `탐사선 이동 → 섹터 ${sec + 1}`)}
          onOrbitPlanet={(pid, planetId) => commit(orbitPlanet(gameState, 0, pid, planetId), 'launch', '행성 궤도 진입 성공!')}
          onLandPlanet={(pid, planetId) => commit(landOnPlanet(gameState, 0, pid, planetId), 'alien', '행성 착륙 성공!')}
          onScanSector={(sec) => commit(scanSector(gameState, 0, sec), 'scan', `섹터 ${sec + 1} 스캔 완료!`)}
          onAnalyzeData={() => commit(analyzeData(gameState, 0), 'alien', '데이터 분석 완료! (+황색 흔적)')}
          onResearchTech={(tid) => commit(researchTech(gameState, 0, tid), 'rotate', '기술 연구 완료! 태양계 회전!')}
          onDiscardCard={(cid) => commit(discardForFreeAction(gameState, 0, cid), 'card', '카드 버리기 자유 행동!')}
          onTradeResource={(from: Exclude<ResourceKey, 'move'>, to: Exclude<ResourceKey, 'move'>) =>
            commit(tradeResource(gameState, 0, from, to), 'tap', '자원 2:1 교환 완료!')
          }
          onInspectCard={(id, fromRow) => setInspectCard({ id, fromRow })}
          onOpenPass={() => setPassOpen(true)}
          onUndo={handleUndo}
          onOpenStatus={() => setStatusOpen(true)}
        />
      </main>

      {/* 각종 모달 */}
      <OrgSelectModal
        open={gameState.phase === 'setup' && !me.setupDone}
        onSelect={(orgId) => commit(chooseOrganization(gameState, 0, orgId), 'round', '기관 선택 완료! 탐사 개시!')}
      />

      <CardInspectModal
        cardId={inspectCard?.id ?? null}
        fromRow={inspectCard?.fromRow ?? false}
        player={me}
        canPlay={isMyTurn}
        onPlay={() => {
          if (!inspectCard) return;
          const res = playProjectCard(gameState, 0, inspectCard.id, inspectCard.fromRow, selectedSector ?? undefined);
          if (res.ok) setInspectCard(null);
          commit(res, 'card', '프로젝트 카드 플레이!');
        }}
        onDiscard={() => {
          if (!inspectCard) return;
          const res = discardForFreeAction(gameState, 0, inspectCard.id);
          if (res.ok) setInspectCard(null);
          commit(res, 'card', '카드 버리기 자유 행동!');
        }}
        onClose={() => setInspectCard(null)}
      />

      <PassRoundModal
        key={`pass-${gameState.round}-${passOpen ? 'open' : 'closed'}`}
        open={passOpen}
        player={me}
        onConfirm={(cid) => {
          const res = passRound(gameState, 0, cid);
          setPassOpen(false);
          commit(res, 'round', `${gameState.round}라운드 패스!`);
        }}
        onClose={() => setPassOpen(false)}
      />

      <DiscoveryModal
        alienId={gameState.recentDiscoveryId}
        slotIndex={gameState.aliens.find((a) => a.alienId === gameState.recentDiscoveryId)?.slotIndex}
        onClose={() => setGameState(clearRecentDiscovery(gameState).state)}
      />

      <StatusDrawerModal open={statusOpen} state={gameState} onClose={() => setStatusOpen(false)} />

      <GameOverModal
        state={gameState}
        onRestart={() => handleStartGame(gameState.config)}
        onLobby={handleBackToLobby}
      />

      <HelpOverlay
        open={helpOpen}
        activeAlienIds={gameState.aliens.map((a) => a.alienId)}
        onClose={() => setHelpOpen(false)}
      />
    </div>
  );
}

export default App;
