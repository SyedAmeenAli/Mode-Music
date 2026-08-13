import { Event } from '../types/events';

export const mockEvents: Event[] = [
  {
    id: 'evt-001',
    slug: 'transmission-001-irl',
    title: 'TRANSMISSION 001 / IRL',
    cityId: 'city-bom',
    venue: 'LOCATION TBA',
    startAt: '2026-09-21T21:00:00+05:30',
    artistIds: ['artist-001', 'artist-002'],
    genreIds: ['genre-techno', 'genre-breaks'],
    description: 'The first physical transmission in Mumbai. Deep grooves and broken signals in an undisclosed location.',
    status: 'upcoming',
    ticketUrl: '#',
    ticketStatus: 'available',
    featured: true
  },
  {
    id: 'evt-002',
    slug: 'warehouse-blr-04',
    title: 'WAREHOUSE / BENGALURU',
    cityId: 'city-blr',
    venue: 'STUDIO / BENGALURU',
    startAt: '2026-10-05T22:00:00+05:30',
    artistIds: ['artist-003', 'artist-001'],
    genreIds: ['genre-house'],
    description: 'A 6-hour marathon session exploring the deeper frequencies of house.',
    status: 'upcoming',
    ticketStatus: 'coming-soon'
  },
  {
    id: 'evt-003',
    slug: 'rooftop-del-live',
    title: 'ROOFTOP / DELHI',
    cityId: 'city-del',
    venue: 'ROOFTOP / DELHI',
    startAt: '2026-08-10T19:00:00+05:30',
    endAt: '2026-08-11T02:00:00+05:30',
    artistIds: ['artist-002', 'artist-004'],
    genreIds: ['genre-techno'],
    status: 'ended',
    ticketStatus: 'sold-out',
    setIds: ['set-002']
  },
  {
    id: 'evt-004',
    slug: 'goa-secret-frequency',
    title: 'SECRET FREQUENCY',
    cityId: 'city-goa',
    venue: 'LOCATION TBA',
    startAt: '2026-07-15T23:00:00+05:30',
    artistIds: ['artist-001', 'artist-003', 'artist-004'],
    genreIds: ['genre-breaks', 'genre-house'],
    status: 'ended',
    setIds: ['set-001', 'set-003']
  },
  {
    id: 'evt-005',
    slug: 'cancelled-transmission',
    title: 'OFF-GRID TRANSMISSION',
    cityId: 'city-pne',
    venue: 'WAREHOUSE / PUNE',
    startAt: '2026-06-12T21:00:00+05:30',
    artistIds: ['artist-004'],
    genreIds: ['genre-techno'],
    status: 'cancelled',
    description: 'Transmission interrupted.'
  },
  {
    id: 'evt-006',
    slug: 'live-transmission-now',
    title: 'STUDIO BROADCAST',
    cityId: 'city-bom',
    venue: 'HQ STUDIO',
    startAt: '2026-08-14T20:00:00+05:30',
    artistIds: ['artist-001'],
    genreIds: ['genre-breaks'],
    status: 'live',
    transmissionId: 'trans-current'
  }
];

export function getAllEvents(): Event[] {
  return mockEvents;
}

export function getEventBySlug(slug: string): Event | undefined {
  return mockEvents.find(e => e.slug === slug);
}
