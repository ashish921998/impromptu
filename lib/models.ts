/**
 * UI-layer type definitions for Impromptu.
 * These define the shape screens consume — decoupled from the database schema.
 */

export type Meetup = {
  id: string;
  title: string;
  location: string;
  time: string;
  distance: string;
  host: { name: string; avatarUri: string };
  description: string;
  heroUri: string;
  attendees: { id: string; avatarUri: string }[];
  attendeeCount: number;
  requiresApproval: boolean;
};

export type JoinRequest = {
  id: string;
  meetupId: string;
  user: {
    name: string;
    age: number;
    neighborhood: string;
    role: string;
    avatarUri: string;
  };
  message: string;
  bringingGuest: boolean;
  timeAgo: string;
  status: 'pending' | 'approved' | 'declined';
};

export type Notification = {
  id: string;
  type: 'approved' | 'new_meetup' | 'note' | 'you_approved' | 'rsvp';
  actor: { name: string; avatarUri: string };
  message: string;
  timeAgo: string;
  unread: boolean;
  meetupTitle?: string;
};

export type UserProfile = {
  name: string;
  avatarUri: string;
  location: string;
  isAdmin: boolean;
  stats: { hosted: number; attended: number; rating: string };
};
