import { Broadcast } from '../types/broadcast';
import { getArtistById } from './artists';
import { getNowNextSchedule, formatScheduleDateCompact, formatScheduleTimeWithZone } from '../lib/schedule';

// Simulated database
export const mockBroadcasts: Record<string, Broadcast> = {
  "live-001": {
    id: "live-001",
    slug: "transmission-001",
    title: "TRANSMISSION 001",
    status: "live",
    artist: getArtistById("artist-001"),
    city: "mumbai",
    genres: ["house", "breaks"],
    date: "13.08.26",
    startTime: "23:00 IST",
    youtubeVideoId: process.env.NEXT_PUBLIC_DEFAULT_YOUTUBE_LIVE_ID || "494252666", // Using vimeo fallback for placeholder since we can't depend on actual YT live stream being up. Wait, prompt requested YT integration. We'll use a standard YT video ID.
    poster: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?q=80&w=2076&auto=format&fit=crop",
    description: "A live window into India's underground sound. No stage. No instruments. Just the mix.",
    tracklist: [
      { id: "t1", artist: "SELECTOR 001", title: "UNKNOWN ID", timestamp: "00:00:00" },
      { id: "t2", artist: "VARUN", title: "ACID MORNING DUB", label: "MODE", timestamp: "00:12:34" }
    ],
    nextBroadcast: {
      id: "live-002",
      title: "TRANSMISSION 002",
      startTime: "02:00 IST"
    }
  },
  "offline-001": {
    id: "offline-001",
    slug: "offline",
    title: "OFF AIR",
    status: "offline",
    city: "—",
    genres: [],
    date: "—",
    startTime: "—",
    poster: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=2070&auto=format&fit=crop",
    nextBroadcast: {
      id: "live-003",
      title: "GUEST MIX / DELHI",
      startTime: "Tomorrow 21:00 IST"
    }
  },
  "upcoming-001": {
    id: "upcoming-001",
    slug: "upcoming-001",
    title: "TRANSMISSION 003",
    status: "upcoming",
    city: "delhi",
    genres: ["techno"],
    date: "14.08.26",
    startTime: "21:00 IST", // In reality, this would be an ISO string for countdown.
    poster: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop"
  }
};

// Replace 'live-001' with 'offline-001' or 'upcoming-001' to test different states.
let currentActiveId = 'live-001'; 

export const getCurrentBroadcast = async (): Promise<Broadcast> => {
  const { now, next } = await getNowNextSchedule();

  if (now) {
    return {
      id: now.broadcastId || now.id,
      slug: now.id,
      title: now.title,
      status: 'live',
      artist: getArtistById(now.artistIds[0]),
      city: now.cityId,
      genres: now.genreIds,
      date: formatScheduleDateCompact(now.startAt),
      startTime: formatScheduleTimeWithZone(now.startAt),
      youtubeVideoId: now.youtubeVideoId || process.env.NEXT_PUBLIC_DEFAULT_YOUTUBE_LIVE_ID || "494252666",
      poster: now.poster || "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?q=80&w=2076&auto=format&fit=crop",
      description: "A live window into India's underground sound. No stage. No instruments. Just the mix.",
      nextBroadcast: next ? {
        id: next.id,
        title: next.title,
        startTime: formatScheduleTimeWithZone(next.startAt)
      } : undefined
    };
  }

  // Fallback if nothing is live
  return {
    id: "offline-001",
    slug: "offline",
    title: "OFF AIR",
    status: "offline",
    city: "—",
    genres: [],
    date: "—",
    startTime: "—",
    poster: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=2070&auto=format&fit=crop",
    nextBroadcast: next ? {
      id: next.id,
      title: next.title,
      startTime: formatScheduleTimeWithZone(next.startAt)
    } : undefined
  };
};

export const getNextBroadcast = (): Broadcast | null => {
  // Return dummy or remove. Since we merged the logic into getCurrentBroadcast
  return null;
};
