export interface Event {
  id: string;
  slug: string;
  title: string;
  cityId: string;
  venue?: string;
  venueAddress?: string;
  startAt: string; // ISO
  endAt?: string; // ISO
  artistIds: string[];
  genreIds?: string[];
  description?: string;
  poster?: string;
  status: "upcoming" | "live" | "ended" | "cancelled";
  ticketUrl?: string;
  ticketStatus?: "not-required" | "coming-soon" | "available" | "sold-out";
  transmissionId?: string;
  setIds?: string[];
  featured?: boolean;
}
