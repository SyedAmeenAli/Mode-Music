import { MembershipStatus } from './membership';

export interface UserCollection {
  id: string;
  name: string;
  createdAt: string; // ISO date
  setIds: string[];
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  avatar?: string;
  membership: MembershipStatus;
  createdAt: string;
  
  favouriteSetIds: string[];
  collections: UserCollection[];
  followedArtistIds: string[];
  reminderPreferences?: any;
}
