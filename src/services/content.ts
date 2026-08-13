import { env, isSanityConfigured } from '../config/env';
import { client as sanityClient } from '../lib/sanity/client';
import * as sanityQueries from '../lib/sanity/queries';
// Domain Types
import { Artist, BroadcastSet, City, Genre, ScheduleEntry, BroadcastConfig } from '../types/broadcast';
import { Event } from '../types/events';

// Fixture Fallbacks
import { getAllArtists, getArtistBySlug } from '../data/artists';
import { getAllSets, getSetBySlug } from '../data/sets';
import { getAllCities, getCityBySlug } from '../data/cities';
import { getAllGenres, getGenreBySlug } from '../data/genres';
import { getAllEvents, getEventBySlug } from '../data/events';
import { getAllScheduleEntries } from '../data/schedule';

// ARTISTS
export async function getArtists(): Promise<Artist[]> {
  if (isSanityConfigured) {
    const data = await sanityClient.fetch(sanityQueries.getArtistsQuery);
    return data.map((d: any) => ({
      id: d.id,
      slug: d.slug,
      name: d.name,
      cityId: d.citySlug,
      genreIds: d.genres || [],
      bio: d.bio,
      portrait: d.portrait,
      type: d.resident ? 'resident' : 'guest',
      featured: d.featured,
      instagram: d.socials?.instagram,
      soundcloud: d.socials?.soundcloud,
      spotify: d.socials?.spotify
    }));
  }
  return getAllArtists();
}

export async function getArtist(slug: string): Promise<Artist | undefined> {
  if (isSanityConfigured) {
    const d = await sanityClient.fetch(sanityQueries.getArtistBySlugQuery, { slug });
    if (!d) return undefined;
    return {
      id: d.id,
      slug: d.slug,
      name: d.name,
      cityId: d.citySlug,
      genreIds: d.genres || [],
      bio: d.bio,
      portrait: d.portrait,
      type: d.resident ? 'resident' : 'guest',
      featured: d.featured,
      instagram: d.socials?.instagram,
      soundcloud: d.socials?.soundcloud,
      spotify: d.socials?.spotify
    };
  }
  return getArtistBySlug(slug);
}

// GENRES
export async function getGenres(): Promise<Genre[]> {
  if (isSanityConfigured) {
    const data = await sanityClient.fetch(sanityQueries.getGenresQuery);
    return data.map((d: any) => ({
      id: d.slug,
      slug: d.slug,
      name: d.name,
      description: d.description,
      visualMode: d.visualMode || 'breathing'
    }));
  }
  return getAllGenres();
}

export async function getGenre(slug: string): Promise<Genre | undefined> {
  if (isSanityConfigured) {
    const data = await getGenres();
    return data.find(g => g.slug === slug);
  }
  return getGenreBySlug(slug);
}

// CITIES
export async function getCities(): Promise<City[]> {
  if (isSanityConfigured) {
    const data = await sanityClient.fetch(sanityQueries.getCitiesQuery);
    return data.map((d: any) => ({
      id: d.slug,
      slug: d.slug,
      name: d.name,
      code: d.code,
      description: d.description,
      latitude: d.coordinates?.lat,
      longitude: d.coordinates?.lng,
      heroMedia: d.heroMedia
    }));
  }
  return getAllCities();
}

export async function getCity(slug: string): Promise<City | undefined> {
  if (isSanityConfigured) {
    const data = await getCities();
    return data.find(c => c.slug === slug);
  }
  return getCityBySlug(slug);
}

// SETS
export async function getSets(): Promise<BroadcastSet[]> {
  if (isSanityConfigured) {
    const data = await sanityClient.fetch(sanityQueries.getSetsQuery);
    return data.map((d: any) => ({
      id: d.id,
      slug: d.slug,
      title: d.title,
      status: d.status === 'draft' ? 'draft' : 'published',
      artistIds: d.artistIds || [],
      cityId: d.citySlug,
      genreIds: d.genres || [],
      transmissionId: d.transmissionId,
      youtubeVideoId: d.youtubeId,
      poster: d.poster,
      date: d.date,
      duration: d.duration,
      description: d.description,
      tracklist: d.tracklist
    }));
  }
  return getAllSets();
}

export async function getSet(slug: string): Promise<BroadcastSet | undefined> {
  if (isSanityConfigured) {
    const d = await sanityClient.fetch(sanityQueries.getSetBySlugQuery, { slug });
    if (!d) return undefined;
    return {
      id: d.id,
      slug: d.slug,
      title: d.title,
      status: d.status === 'draft' ? 'draft' : 'published',
      artistIds: d.artistIds || [],
      cityId: d.citySlug,
      genreIds: d.genres || [],
      transmissionId: d.transmissionId,
      youtubeVideoId: d.youtubeId,
      poster: d.poster,
      date: d.date,
      duration: d.duration,
      description: d.description,
      tracklist: d.tracklist
    };
  }
  return getSetBySlug(slug);
}

// EVENTS
export async function getEvents(): Promise<Event[]> {
  if (isSanityConfigured) {
    const data = await sanityClient.fetch(sanityQueries.getEventsQuery);
    return data.map((d: any) => ({
      id: d.id,
      slug: d.slug,
      title: d.title,
      cityId: d.citySlug,
      venue: d.venue,
      startAt: d.startAt,
      endAt: d.endAt,
      artistIds: d.artistIds || [],
      genreIds: d.genres || [],
      description: d.description,
      poster: d.poster,
      ticketUrl: d.ticketUrl,
      ticketStatus: d.ticketStatus || 'not-required',
      status: d.statusOverride === 'cancelled' ? 'cancelled' : 'scheduled'
    }));
  }
  return getAllEvents();
}

export async function getEvent(slug: string): Promise<Event | undefined> {
  if (isSanityConfigured) {
    const events = await getEvents();
    return events.find(e => e.slug === slug);
  }
  return getEventBySlug(slug);
}

// SCHEDULE
export async function getScheduleEntries(): Promise<ScheduleEntry[]> {
  if (isSanityConfigured) {
    const data = await sanityClient.fetch(sanityQueries.getScheduleQuery);
    return data.map((d: any) => ({
      id: d.id,
      title: d.title,
      artistIds: d.artistIds || [],
      cityId: d.citySlug,
      genreIds: d.genres || [],
      startAt: d.startAt,
      endAt: d.endAt,
      youtubeVideoId: d.youtubeId,
      status: d.statusOverride === 'cancelled' ? 'cancelled' : 'scheduled', // Status gets derived at runtime
      featured: d.featured
    }));
  }
  return getAllScheduleEntries();
}

// BROADCAST CONFIG
export async function getBroadcastConfig(): Promise<BroadcastConfig | null> {
  if (isSanityConfigured) {
    const data = await sanityClient.fetch(sanityQueries.getBroadcastConfigQuery);
    if (!data) return null;
    return {
      manualStatusOverride: data.manualStatusOverride || 'auto',
      youtubeLiveIdOverride: data.youtubeLiveIdOverride,
      offlinePoster: data.offlinePoster,
      offlineMessage: data.offlineMessage,
      emergencyMessage: data.emergencyMessage,
      primaryScheduledTransmissionId: data.primaryScheduledTransmission?.id
    };
  }
  return null;
}

// CURRENT BROADCAST (Helper)
import { getCurrentBroadcast as getFixtureCurrentBroadcast } from '../data/broadcasts';

export async function getCurrentBroadcast(): Promise<import('../types/broadcast').Broadcast | null> {
  if (isSanityConfigured) {
    // If using Sanity, you'd fetch the current broadcast based on time and schedule
    // For now, fallback to fixture
    return getFixtureCurrentBroadcast();
  }
  return getFixtureCurrentBroadcast();
}
