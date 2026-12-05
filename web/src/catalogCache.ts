/**
 * Çevrimdışı katalog: son başarılı ana sayfa listesi yerelde tutulur;
 * internet yokken (ya da hiçbir site yanıt vermezken) o gösterilir.
 * Yer kaplamasın diye bölüm listeleri ve uzun açıklamalar atılır.
 */
import type {MediaItem} from './api';

const KEY = 'ozgurceizle.catalogCache.v1';
const MAX_ITEMS = 600;

// A previous run's local proxy address and key can't load artwork in this run.
function cacheablePoster(url: string): string {
  return /^http:\/\/127\.0\.0\.1:\d+\//.test(url) ? '' : url;
}

export function saveCatalog(list: MediaItem[]) {
  if (list.length === 0) return;
  const slim = list.slice(0, MAX_ITEMS).map(i => ({
    ...i,
    poster: cacheablePoster(i.poster),
    episodes: [],
    description: i.description?.slice(0, 200) ?? null,
  }));
  try {
    window.localStorage.setItem(KEY, JSON.stringify({savedAt: Date.now(), items: slim}));
  } catch {
    /* kota dolu: önbelleksiz devam */
  }
}

export function cachedCatalog(): {savedAt: number; items: MediaItem[]} | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as {savedAt: number; items: MediaItem[]};
    if (!Array.isArray(data.items) || data.items.length === 0 || !Number.isFinite(data.savedAt)) return null;
    const items = data.items.map(item => ({...item, poster: cacheablePoster(item.poster)}));
    return {savedAt: data.savedAt, items};
  } catch {
    return null;
  }
}
