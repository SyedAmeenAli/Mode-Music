import { groq } from 'next-sanity';

// Artist Queries
export const getArtistsQuery = groq`*[_type == "artist"] | order(order rank) {
  _id,
  name,
  "slug": slug.current,
  portrait,
  bio,
  resident,
  socialLinks,
  "cityId": city->slug.current,
  "genreIds": genres[]->slug.current
}`;

export const getArtistBySlugQuery = groq`*[_type == "artist" && slug.current == $slug][0] {
  _id,
  name,
  "slug": slug.current,
  portrait,
  bio,
  resident,
  socialLinks,
  "cityId": city->slug.current,
  "genreIds": genres[]->slug.current
}`;

// Genre Queries
export const getGenresQuery = groq`*[_type == "genre"] | order(order rank) {
  _id,
  name,
  "slug": slug.current,
  description,
  visualMode
}`;

export const getGenreBySlugQuery = groq`*[_type == "genre" && slug.current == $slug][0] {
  _id,
  name,
  "slug": slug.current,
  description,
  visualMode,
  "relatedGenreIds": relatedGenres[]->slug.current
}`;

// City Queries
export const getCitiesQuery = groq`*[_type == "city"] | order(order rank) {
  _id,
  name,
  "slug": slug.current,
  code,
  coordinates,
  description,
  heroMedia,
  featured
}`;

export const getCityBySlugQuery = groq`*[_type == "city" && slug.current == $slug][0] {
  _id,
  name,
  "slug": slug.current,
  code,
  coordinates,
  description,
  heroMedia,
  featured
}`;

// Set Queries
export const getSetsQuery = groq`*[_type == "set"] | order(date desc) {
  _id,
  title,
  "slug": slug.current,
  "artistIds": artists[]->slug.current,
  "cityId": city->slug.current,
  "genreIds": genres[]->slug.current,
  date,
  duration,
  youtubeVideoId,
  poster,
  description,
  tracklist,
  featured
}`;

export const getSetBySlugQuery = groq`*[_type == "set" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  "artistIds": artists[]->slug.current,
  "cityId": city->slug.current,
  "genreIds": genres[]->slug.current,
  date,
  duration,
  youtubeVideoId,
  poster,
  description,
  tracklist,
  featured,
  "relatedSetIds": relatedSets[]->slug.current,
  "transmissionId": transmission->slug.current
}`;

// Schedule Queries
export const getScheduleQuery = groq`*[_type == "scheduleEntry"] | order(startAt asc) {
  _id,
  title,
  "slug": slug.current,
  "artistIds": artists[]->slug.current,
  "cityId": city->slug.current,
  "genreIds": genres[]->slug.current,
  startAt,
  endAt,
  youtubeVideoId,
  poster,
  featured,
  note,
  statusOverride,
  "eventId": relatedEvent->slug.current
}`;

// Event Queries
export const getEventsQuery = groq`*[_type == "event"] | order(startAt asc) {
  _id,
  title,
  "slug": slug.current,
  "cityId": city->slug.current,
  venue,
  address,
  startAt,
  endAt,
  "artistIds": artists[]->slug.current,
  "genreIds": genres[]->slug.current,
  description,
  poster,
  ticketUrl,
  ticketState,
  featured,
  cancelled
}`;

export const getEventBySlugQuery = groq`*[_type == "event" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  "cityId": city->slug.current,
  venue,
  address,
  startAt,
  endAt,
  "artistIds": artists[]->slug.current,
  "genreIds": genres[]->slug.current,
  description,
  poster,
  ticketUrl,
  ticketState,
  featured,
  cancelled,
  "scheduleIds": relatedSchedule[]->slug.current,
  "setIds": relatedSets[]->slug.current
}`;

// Broadcast Config
export const getBroadcastConfigQuery = groq`*[_type == "broadcastConfig"][0] {
  primaryTransmission->{
    title,
    startAt,
    endAt,
    youtubeVideoId,
    poster,
    "artistIds": artists[]->slug.current,
    "cityId": city->slug.current
  },
  manualStreamIdOverride,
  offlinePoster,
  offlineMessage,
  manualEmergencyOverride
}`;
