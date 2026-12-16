/**
 * Days, hours and minutes left until `end`, rounded up to the minute; `null` once it
 * has passed. The project page's countdown for a seasonal campaign (checklist 92).
 */
export function timeLeft(end: Date, now: Date): { days: number; hours: number; minutes: number } | null {
  const ms = end.getTime() - now.getTime();
  if (!Number.isFinite(ms) || ms <= 0) return null;
  const minutes = Math.ceil(ms / 60000);
  return { days: Math.floor(minutes / 1440), hours: Math.floor((minutes % 1440) / 60), minutes: minutes % 60 };
}
