/** A replacement that failed before loading metadata has not reached the saved position. */
export function recoveryPosition(time: number | undefined, duration: number | undefined, resumeAt: number, lastTime: number): number {
  const valid = (value: number | undefined): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0;
  if (valid(time) && (time > 0 || (typeof duration === 'number' && duration > 0))) return time;
  if (valid(resumeAt) && resumeAt > 0) return resumeAt;
  return valid(lastTime) ? lastTime : 0;
}
