export const DEFAULT_OFFSETS = [1, 7, 15];
export const STORAGE_KEY = 'spaced-revision-cards';

export function getToday() {
  return new Date().toISOString().split('T')[0];
}

export function addDays(dateStr, days) {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}
