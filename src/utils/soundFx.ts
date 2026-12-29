// WebAudio 우주 테마 경량 효과음 유틸
let ctx: AudioContext | null = null;
let on = true;

try {
  const pref = localStorage.getItem('seti_sound_on');
  if (pref !== null) on = pref === '1';
} catch {
  // 무시
}

export function isSoundEnabled(): boolean {
  return on;
}

export function setSoundEnabled(next: boolean): void {
  on = next;
  try {
    localStorage.setItem('seti_sound_on', next ? '1' : '0');
  } catch {
    // 무시
  }
}

export type SetiSoundKind = 'tap' | 'launch' | 'scan' | 'card' | 'rotate' | 'alien' | 'round' | 'error';

export function playSound(kind: SetiSoundKind): void {
  if (!on || typeof window === 'undefined') return;
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!ctx) ctx = new Ctx();
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {});
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const map: Record<SetiSoundKind, [OscillatorType, number, number, number]> = {
      tap: ['triangle', 520, 420, 0.05],
      launch: ['sawtooth', 180, 640, 0.2],
      scan: ['sine', 720, 960, 0.14],
      card: ['triangle', 480, 720, 0.09],
      rotate: ['sine', 260, 390, 0.24],
      alien: ['sine', 330, 880, 0.35],
      round: ['triangle', 440, 660, 0.18],
      error: ['sawtooth', 170, 120, 0.12],
    };
    const [type, f1, f2, dur] = map[kind];
    osc.type = type;
    osc.frequency.setValueAtTime(f1, now);
    osc.frequency.exponentialRampToValueAtTime(f2, now + dur);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  } catch {
    // 무시
  }
}
