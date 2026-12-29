// 세티 자동 저장/불러오기 유틸
import type { SetiGameState } from '../types/seti';

const SAVE_KEY = 'seti_full_v1';

export interface SavedSetiSummary {
  savedAt: number;
  round: number;
  mode: SetiGameState['config']['mode'];
  vp: number;
  playerCount: number;
}

export function saveSetiGame(state: SetiGameState): void {
  try {
    const summary: SavedSetiSummary = {
      savedAt: Date.now(),
      round: state.round,
      mode: state.config.mode,
      vp: state.players[0]?.vp ?? 0,
      playerCount: state.players.length,
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify({ summary, state }));
  } catch {
    // 저장 공간 초과 무시
  }
}

export function loadSetiGame(): { summary: SavedSetiSummary; state: SetiGameState } | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { summary: SavedSetiSummary; state: SetiGameState };
    const st = parsed?.state;
    if (!st || st.version !== 1 || !Array.isArray(st.players) || !Array.isArray(st.sectors)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearSetiSave(): void {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // 무시
  }
}
