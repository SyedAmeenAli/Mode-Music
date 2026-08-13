export type BroadcastStatus = "live" | "upcoming" | "offline" | "ended" | "error";

export interface Artist {
  id: string;
  slug: string;
  name: string;
  cityId?: string;
  genreIds: string[];
  bio?: string;
  portrait?: string;
  instagram?: string;
  soundcloud?: string;
  spotify?: string;
  youtube?: string;
  website?: string;
  type?: "resident" | "guest";
  featured?: boolean;
}

export interface Genre {
  id: string;
  slug: string;
  name: string;
  description?: string;
  relatedGenreIds?: string[];
  visualMode?: string;
}

export interface City {
  id: string;
  slug: string;
  name: string;
  code?: string;
  latitude?: number;
  longitude?: number;
  description?: string;
  heroMedia?: string;
  featured?: boolean;
}

export interface Track {
  id: string;
  artist: string;
  title: string;
  label?: string;
  timestamp?: string; // e.g. "00:12:34"
}

export interface BroadcastReference {
  id: string;
  title: string;
  startTime: string;
}

export interface Broadcast {
  id: string;
  slug: string;
  title: string;
  status: BroadcastStatus;
  
  artist?: Artist;
  city: string;
  genres: string[];
  
  date: string;
  startTime: string; // ISO string or simple time like "23:00 IST"
  endTime?: string;
  
  youtubeVideoId?: string;
  poster?: string;
  description?: string;
  
  tracklist?: Track[];
  
  nextBroadcast?: BroadcastReference;
  previousBroadcast?: BroadcastReference;
}

export interface BroadcastSet {
  id: string;
  slug: string;
  title: string;
  
  artistIds: string[];
  cityId: string;
  genreIds: string[];
  
  date: string;
  duration?: number; // In seconds
  youtubeVideoId?: string;
  poster?: string;
  description?: string;
  
  status: "published" | "draft";
  featured?: boolean;
  
  tracklist?: Track[];
  relatedSetIds?: string[];
  transmissionId?: string;
}

export interface ScheduleEntry {
  id: string;
  broadcastId?: string;
  title: string;
  artistIds: string[];
  cityId: string;
  genreIds: string[];
  startAt: string; // ISO timestamp
  endAt?: string;  // ISO timestamp
  youtubeVideoId?: string;
  poster?: string;
  status: "scheduled" | "live" | "completed" | "cancelled";
  featured?: boolean;
}

export interface BroadcastConfig {
  manualStatusOverride: 'auto' | 'offline' | 'live';
  youtubeLiveIdOverride?: string;
  offlinePoster?: string;
  offlineMessage?: string;
  emergencyMessage?: string;
  primaryScheduledTransmissionId?: string;
}
