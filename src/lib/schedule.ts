import { ScheduleEntry } from '../types/broadcast';
import { getScheduleEntries } from '../services/content';

export const IST_TIMEZONE = 'Asia/Kolkata';

/**
 * Returns current Date adjusted or just used natively with Intl formatters.
 * We can optionally accept a mock 'now' for testing.
 */
export function getNow(mockNow?: Date): Date {
  return mockNow || new Date();
}

/**
 * Formats a date to simple "13.08.26" in IST
 */
export function formatScheduleDateCompact(dateString: string): string {
  const d = new Date(dateString);
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: IST_TIMEZONE,
    day: '2-digit',
    month: '2-digit',
    year: '2-digit'
  }).format(d).replace(/\//g, '.');
}

/**
 * Formats a date to "THU 13 AUG" in IST
 */
export function formatScheduleDateDisplay(dateString: string): string {
  const d = new Date(dateString);
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: IST_TIMEZONE,
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  }).format(d).toUpperCase();
}

/**
 * Formats a date to "23:00" in IST
 */
export function formatScheduleTime(dateString: string): string {
  const d = new Date(dateString);
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: IST_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(d);
}

/**
 * Returns time string like "23:00 IST"
 */
export function formatScheduleTimeWithZone(dateString: string): string {
  return `${formatScheduleTime(dateString)} IST`;
}

/**
 * Derives the dynamic status of an entry compared to current time
 */
export function getScheduleStatus(entry: ScheduleEntry, mockNow?: Date): ScheduleEntry['status'] {
  // If explicitly cancelled, respect it.
  if (entry.status === 'cancelled') return 'cancelled';

  const now = getNow(mockNow);
  const start = new Date(entry.startAt);
  
  if (now < start) {
    return 'scheduled';
  }

  if (entry.endAt) {
    const end = new Date(entry.endAt);
    if (now >= start && now <= end) {
      return 'live';
    }
    if (now > end) {
      return 'completed';
    }
  } else {
    // If no end time, assume it's live for 2 hours for this prototype
    const assumedEnd = new Date(start.getTime() + 2 * 60 * 60 * 1000);
    if (now >= start && now <= assumedEnd) {
      return 'live';
    }
    return 'completed';
  }

  return entry.status;
}

/**
 * Returns true if an entry is currently live
 */
export function isBroadcastLive(entry: ScheduleEntry, mockNow?: Date): boolean {
  return getScheduleStatus(entry, mockNow) === 'live';
}

/**
 * Returns true if an entry is upcoming
 */
export function isUpcoming(entry: ScheduleEntry, mockNow?: Date): boolean {
  return getScheduleStatus(entry, mockNow) === 'scheduled';
}

/**
 * Returns duration string if end time is known, e.g. "60 MIN"
 */
export function getDurationString(entry: ScheduleEntry): string | null {
  if (!entry.endAt) return null;
  const start = new Date(entry.startAt);
  const end = new Date(entry.endAt);
  const diffMs = end.getTime() - start.getTime();
  const diffMins = Math.round(diffMs / 60000);
  return `${diffMins} MIN`;
}

export function getStatusLabel(entry: ScheduleEntry, mockNow?: Date): string {
  const status = getScheduleStatus(entry, mockNow);
  if (status === 'live') return 'LIVE NOW';
  if (status === 'scheduled') return 'UPCOMING';
  if (status === 'completed') return 'ARCHIVE';
  if (status === 'cancelled') return 'CANCELLED';
  return '';
}

/**
 * Gets all entries occurring on a specific YYYY-MM-DD (local/IST derived)
 */
export async function getScheduleByDate(dateStr: string): Promise<ScheduleEntry[]> {
  const all = await getScheduleEntries();
  return all.filter(e => {
    // Basic prefix match since we use ISO strings with +05:30
    return e.startAt.startsWith(dateStr);
  });
}

/**
 * Gets all entries for today
 */
export async function getTodaySchedule(mockNow?: Date): Promise<ScheduleEntry[]> {
  const now = getNow(mockNow);
  // Get YYYY-MM-DD for IST roughly
  const istDateStr = new Intl.DateTimeFormat('en-CA', {
    timeZone: IST_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(now);
  return getScheduleByDate(istDateStr);
}

/**
 * Returns the current live broadcast and the very next upcoming one
 */
export async function getNowNextSchedule(mockNow?: Date): Promise<{ now: ScheduleEntry | null, next: ScheduleEntry | null }> {
  const all = await getScheduleEntries();
  let currentLive: ScheduleEntry | null = null;
  let nextUpcoming: ScheduleEntry | null = null;

  for (const entry of all) {
    if (entry.status === 'cancelled') continue;
    
    const status = getScheduleStatus(entry, mockNow);
    if (status === 'live' && !currentLive) {
      currentLive = entry;
    } else if (status === 'scheduled' && !nextUpcoming) {
      nextUpcoming = entry;
    }

    if (currentLive && nextUpcoming) break;
  }

  return { now: currentLive, next: nextUpcoming };
}

/**
 * Returns upcoming schedules for a specific artist
 */
export async function getUpcomingByArtist(artistId: string, mockNow?: Date): Promise<ScheduleEntry[]> {
  const all = await getScheduleEntries();
  return all.filter(e => 
    e.artistIds.includes(artistId) && 
    e.status !== 'cancelled' &&
    (getScheduleStatus(e, mockNow) === 'scheduled' || getScheduleStatus(e, mockNow) === 'live')
  );
}

/**
 * Returns upcoming schedules for a specific city
 */
export async function getUpcomingByCity(cityId: string, mockNow?: Date): Promise<ScheduleEntry[]> {
  const all = await getScheduleEntries();
  return all.filter(e => 
    e.cityId === cityId && 
    e.status !== 'cancelled' &&
    (getScheduleStatus(e, mockNow) === 'scheduled' || getScheduleStatus(e, mockNow) === 'live')
  );
}
