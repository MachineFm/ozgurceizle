/** hls.js orders levels by its own ABR priority, not strictly by height. */
export function dataSaverLevels(levels: readonly {height: number; bitrate: number}[], maxHeight: number) {
  const fits = ({height, bitrate}: (typeof levels)[number]) => height > 0 ? height <= maxHeight : bitrate <= 1_000_000;
  const firstExcluded = levels.findIndex(level => !fits(level));
  const cap = firstExcluded < 0 ? levels.length - 1 : firstExcluded - 1;
  if (cap >= 0 || !levels.length) return {cap, fixed: -1};

  // No safe ABR prefix. Select an eligible rendition if one exists, otherwise
  // keep playback available by choosing the lowest known height/bitrate.
  const eligible = levels.findIndex(fits);
  if (eligible >= 0) return {cap: -1, fixed: eligible};
  const fixed = levels.reduce((best, level, index) => {
    const height = level.height || Infinity;
    const bestHeight = levels[best].height || Infinity;
    return height < bestHeight || (height === bestHeight && level.bitrate < levels[best].bitrate) ? index : best;
  }, 0);
  return {cap: -1, fixed};
}
