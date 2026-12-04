let ctx: AudioContext | null = null

// Two soft beeps plus vibration; degrades to silence or silence-plus-vibration.
export function cue(): void {
  if ('vibrate' in navigator) navigator.vibrate(120)

  try {
    ctx ??= new AudioContext()
    const play = (at: number) => {
      const osc = ctx!.createOscillator()
      const gain = ctx!.createGain()
      osc.frequency.value = 660
      gain.gain.setValueAtTime(0.001, at)
      gain.gain.exponentialRampToValueAtTime(0.15, at + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, at + 0.35)
      osc.connect(gain)
      gain.connect(ctx!.destination)
      osc.start(at)
      osc.stop(at + 0.4)
    }
    const now = ctx.currentTime
    play(now)
    play(now + 0.5)
  } catch {
    // audio unavailable; vibration alone is the fallback
  }
}
