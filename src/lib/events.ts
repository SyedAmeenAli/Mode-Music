import { getEvents } from '../services/content';
import { Event } from '../types/events';

export async function getAllEvents(): Promise<Event[]> {
  const events = await getEvents();
  return events;
}

export async function getEventBySlug(slug: string): Promise<Event | undefined> {
  const events = await getEvents();
  return events.find(e => e.slug === slug);
}

export async function getUpcomingEvents(): Promise<Event[]> {
  const events = await getEvents();
  return events
    .filter(e => e.status === 'upcoming')
    .sort((a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime());
}

export async function getPastEvents(): Promise<Event[]> {
  const events = await getEvents();
  return events
    .filter(e => e.status === 'ended')
    .sort((a, b) => new Date(b.startAt).getTime() - new Date(a.startAt).getTime()); // newest first
}

export async function getEventsByCity(cityId: string): Promise<Event[]> {
  const events = await getEvents();
  return events
    .filter(e => e.cityId === cityId && e.status !== 'cancelled')
    .sort((a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime());
}

export async function getEventsByArtist(artistId: string): Promise<Event[]> {
  const events = await getEvents();
  return events
    .filter(e => e.artistIds.includes(artistId) && e.status !== 'cancelled')
    .sort((a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime());
}

export function getEventStatus(event: Event, now: Date = new Date()): Event['status'] {
  if (event.status === 'cancelled') return 'cancelled';
  
  const startTime = new Date(event.startAt).getTime();
  const endTime = event.endAt ? new Date(event.endAt).getTime() : startTime + 4 * 60 * 60 * 1000; // rough 4hr fallback
  const nowTime = now.getTime();

  if (nowTime < startTime) return 'upcoming';
  if (nowTime >= startTime && nowTime <= endTime) return 'live';
  return 'ended';
}
