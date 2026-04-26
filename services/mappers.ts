/**
 * Map Supabase DB rows → UI models.
 * All presentation formatting (timeAgo, distance, nested objects) lives here.
 */
import type { Database } from '../lib/database.types';
import type { Meetup, JoinRequest, Notification, UserProfile } from '../lib/models';

type ProfileRow = Database['public']['Tables']['profiles']['Row'];
type MeetupRow = Database['public']['Tables']['meetups']['Row'];
type MembershipRow = Database['public']['Tables']['meetup_memberships']['Row'];
type NotificationRow = Database['public']['Tables']['notifications']['Row'];

/** Format an ISO timestamp to a relative "time ago" string. */
export function formatTimeAgo(isoDate: string): string {
  const now = Date.now();
  const then = new Date(isoDate).getTime();
  const diffMs = now - then;
  const diffMin = Math.floor(diffMs / 60_000);

  if (diffMin < 1) return 'just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay === 1) return 'Yesterday';
  return `${diffDay}d ago`;
}

/** Format starts_at into a human-friendly event time string. */
export function formatEventTime(isoDate: string): string {
  const date = new Date(isoDate);
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

  if (date.toDateString() === now.toDateString()) return `Tonight, ${timeStr}`;
  if (date.toDateString() === tomorrow.toDateString()) return `Tomorrow, ${timeStr}`;

  const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
  return `${dayName}, ${timeStr}`;
}

export function mapMeetup(
  row: MeetupRow,
  host: ProfileRow,
  attendees: { id: string; avatarUri: string }[],
  attendeeCount: number,
): Meetup {
  return {
    id: row.id,
    title: row.title,
    location: row.location_text,
    time: formatEventTime(row.starts_at),
    distance: '', // Derived from geolocation when available
    host: {
      name: host.display_name,
      avatarUri: host.avatar_uri ?? '',
    },
    description: row.description,
    heroUri: row.hero_uri ?? '',
    attendees,
    attendeeCount,
    requiresApproval: row.requires_approval,
  };
}

export function mapJoinRequest(
  row: MembershipRow,
  user: ProfileRow,
): JoinRequest {
  return {
    id: row.id,
    meetupId: row.meetup_id,
    user: {
      name: user.display_name,
      age: user.age ?? 0,
      neighborhood: user.neighborhood ?? '',
      role: user.role ?? '',
      avatarUri: user.avatar_uri ?? '',
    },
    message: row.message ?? '',
    bringingGuest: row.bringing_guest,
    timeAgo: formatTimeAgo(row.created_at),
    status: row.status,
  };
}

export function mapNotification(
  row: NotificationRow,
  actor: ProfileRow | null,
  meetupTitle?: string,
): Notification {
  return {
    id: row.id,
    type: row.type,
    actor: {
      name: actor?.display_name ?? 'Unknown',
      avatarUri: actor?.avatar_uri ?? '',
    },
    message: row.message,
    timeAgo: formatTimeAgo(row.created_at),
    unread: row.unread,
    meetupTitle,
  };
}

export function mapUserProfile(
  row: ProfileRow,
  hostedCount: number,
  attendedCount: number,
): UserProfile {
  return {
    name: row.display_name,
    avatarUri: row.avatar_uri ?? '',
    location: row.location ?? '',
    isAdmin: row.is_admin,
    stats: {
      hosted: hostedCount,
      attended: attendedCount,
      rating: row.rating?.toFixed(1) ?? '0.0',
    },
  };
}
