import { ScheduleEntry } from '../types/broadcast';

// We generate relative dates so the schedule is always populated around "today".
// This ensures the station always feels "alive" regardless of when it's viewed.
const today = new Date();
const todayStr = today.toISOString().split('T')[0]; // YYYY-MM-DD

// Helper to construct an ISO string for a given day offset and time (IST is +05:30)
// To keep things simple, we'll assume the time passed is roughly local time, 
// so we append +05:30 to treat it as IST.
function makeDate(dayOffset: number, timeStr: string): string {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  const datePart = d.toISOString().split('T')[0];
  return `${datePart}T${timeStr}:00+05:30`;
}

export const scheduleEntries: ScheduleEntry[] = [
  // YESTERDAY (Completed)
  {
    id: 'schedule-001',
    broadcastId: 'live-001',
    title: 'TRANSMISSION 001',
    artistIds: ['artist-001'],
    cityId: 'mumbai',
    genreIds: ['house', 'breaks'],
    startAt: makeDate(-1, '20:00'),
    endAt: makeDate(-1, '21:00'),
    status: 'completed'
  },
  {
    id: 'schedule-002',
    title: 'SELECTOR SHOWCASE',
    artistIds: ['artist-002'],
    cityId: 'delhi',
    genreIds: ['techno'],
    startAt: makeDate(-1, '22:00'),
    endAt: makeDate(-1, '23:30'),
    status: 'completed'
  },

  // TODAY
  {
    id: 'schedule-003',
    title: 'ACID MORNING DUB',
    artistIds: ['artist-004'],
    cityId: 'goa',
    genreIds: ['acid', 'dub'],
    startAt: makeDate(0, '10:00'),
    endAt: makeDate(0, '12:00'),
    status: 'completed'
  },
  {
    id: 'schedule-004',
    title: 'AFTERNOON FREQUENCIES',
    artistIds: ['artist-003'],
    cityId: 'bengaluru',
    genreIds: ['ambient', 'experimental'],
    startAt: makeDate(0, '14:00'),
    endAt: makeDate(0, '15:30'),
    status: 'completed'
  },
  {
    id: 'schedule-005',
    title: 'EVENING MIX',
    artistIds: ['artist-001', 'artist-002'],
    cityId: 'mumbai',
    genreIds: ['house', 'techno'],
    // We intentionally make one that spans across right now if we want something to be LIVE often.
    // For now, let's just make it upcoming tonight.
    startAt: makeDate(0, '21:00'),
    endAt: makeDate(0, '22:30'),
    status: 'scheduled',
    featured: true
  },
  {
    id: 'schedule-006',
    title: 'LATE NIGHT BROADCAST',
    artistIds: ['artist-004'],
    cityId: 'delhi',
    genreIds: ['bass', 'breaks'],
    startAt: makeDate(0, '23:00'),
    endAt: makeDate(1, '01:00'),
    status: 'scheduled'
  },

  // TOMORROW
  {
    id: 'schedule-007',
    title: 'SUNDAY SERVICE',
    artistIds: ['artist-002'],
    cityId: 'mumbai',
    genreIds: ['dub', 'ambient'],
    startAt: makeDate(1, '16:00'),
    endAt: makeDate(1, '18:00'),
    status: 'scheduled'
  },
  {
    id: 'schedule-008',
    title: 'GUEST MIX / INTERNATIONAL',
    artistIds: ['artist-003'],
    cityId: 'goa',
    genreIds: ['techno', 'acid'],
    startAt: makeDate(1, '22:00'),
    endAt: makeDate(2, '00:00'),
    status: 'scheduled'
  },

  // DAY 2
  {
    id: 'schedule-009',
    title: 'LOCAL SELECTORS',
    artistIds: ['artist-001'],
    cityId: 'bengaluru',
    genreIds: ['house'],
    startAt: makeDate(2, '20:00'),
    endAt: makeDate(2, '21:00'),
    status: 'scheduled'
  },
  {
    id: 'schedule-010',
    title: 'TRANSMISSION 005 (CANCELLED)',
    artistIds: ['artist-004'],
    cityId: 'mumbai',
    genreIds: ['bass'],
    startAt: makeDate(2, '21:30'),
    endAt: makeDate(2, '22:30'),
    status: 'cancelled'
  },

  // DAY 3
  {
    id: 'schedule-011',
    title: 'NEW FORMS',
    artistIds: ['artist-002', 'artist-003'],
    cityId: 'delhi',
    genreIds: ['experimental'],
    startAt: makeDate(3, '19:00'),
    endAt: makeDate(3, '21:00'),
    status: 'scheduled'
  },
  {
    id: 'schedule-012',
    title: 'WAREHOUSE SESSIONS',
    artistIds: ['artist-001'],
    cityId: 'mumbai',
    genreIds: ['techno'],
    startAt: makeDate(3, '23:00'),
    endAt: makeDate(4, '02:00'),
    status: 'scheduled'
  }
];

// In a real app we'd fetch this. We simulate sorting.
export const sortedSchedule = [...scheduleEntries].sort((a, b) => 
  new Date(a.startAt).getTime() - new Date(b.startAt).getTime()
);

export function getAllScheduleEntries(): ScheduleEntry[] {
  return sortedSchedule;
}

export function getScheduleEntryById(id: string): ScheduleEntry | undefined {
  return sortedSchedule.find(e => e.id === id);
}
