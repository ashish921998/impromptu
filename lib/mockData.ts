/**
 * Mock data for Impromptu prototype.
 * Types are defined in lib/models.ts — re-exported here for backward compat.
 */
import type { Meetup, JoinRequest, UserProfile } from './models';
import type { Notification as AppNotification } from './models';

export type { Meetup, JoinRequest, UserProfile } from './models';
export type { Notification } from './models';

export const MEETUPS: Meetup[] = [
  {
    id: '1',
    title: 'Rooftop Jazz & Dumplings',
    location: 'Bushwick, Brooklyn',
    time: 'Tonight, 7:00 PM',
    distance: '2 mi',
    host: { name: 'Maya Chen', avatarUri: 'https://i.pravatar.cc/80?img=47' },
    description:
      'Join us for a relaxed evening of live jazz on a cozy Bushwick rooftop, complete with hand-pulled dumplings from Hao Noodle and good company.',
    heroUri: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80',
    attendees: [
      { id: '1', avatarUri: 'https://i.pravatar.cc/48?img=12' },
      { id: '2', avatarUri: 'https://i.pravatar.cc/48?img=23' },
      { id: '3', avatarUri: 'https://i.pravatar.cc/48?img=33' },
      { id: '4', avatarUri: 'https://i.pravatar.cc/48?img=44' },
    ],
    attendeeCount: 17,
    requiresApproval: true,
  },
  {
    id: '2',
    title: 'Hike in the Hills',
    location: 'Prospect Park',
    time: 'Tomorrow, 9:00 AM',
    distance: '1.5 mi',
    host: { name: 'Jordan Ahmed', avatarUri: 'https://i.pravatar.cc/80?img=11' },
    description:
      'Morning trail walk through Prospect Park followed by coffee at the boathouse.',
    heroUri: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
    attendees: [
      { id: '1', avatarUri: 'https://i.pravatar.cc/48?img=15' },
      { id: '2', avatarUri: 'https://i.pravatar.cc/48?img=20' },
      { id: '3', avatarUri: 'https://i.pravatar.cc/48?img=30' },
    ],
    attendeeCount: 8,
    requiresApproval: false,
  },
  {
    id: '3',
    title: 'Late Night Ramen Crawl',
    location: 'East Village',
    time: 'Friday, 10:00 PM',
    distance: '3 mi',
    host: { name: 'Priya Patel', avatarUri: 'https://i.pravatar.cc/80?img=32' },
    description:
      'Hit 3 ramen spots in the East Village. We start at Ippudo and end wherever the night takes us.',
    heroUri: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80',
    attendees: [
      { id: '1', avatarUri: 'https://i.pravatar.cc/48?img=18' },
      { id: '2', avatarUri: 'https://i.pravatar.cc/48?img=28' },
    ],
    attendeeCount: 12,
    requiresApproval: true,
  },
  {
    id: '4',
    title: 'Board Game Night',
    location: 'Williamsburg',
    time: 'Saturday, 6:00 PM',
    distance: '0.8 mi',
    host: { name: 'Sam Chen', avatarUri: 'https://i.pravatar.cc/80?img=52' },
    description:
      'Settlers of Catan tournament at my place. BYOB. Beginners welcome!',
    heroUri: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=800&q=80',
    attendees: [
      { id: '1', avatarUri: 'https://i.pravatar.cc/48?img=41' },
      { id: '2', avatarUri: 'https://i.pravatar.cc/48?img=42' },
      { id: '3', avatarUri: 'https://i.pravatar.cc/48?img=43' },
    ],
    attendeeCount: 6,
    requiresApproval: false,
  },
];

export const JOIN_REQUESTS: JoinRequest[] = [
  {
    id: '1',
    meetupId: '1',
    user: {
      name: 'Jordan Ahmed',
      age: 23,
      neighborhood: 'Brooklyn',
      role: 'designer',
      avatarUri: 'https://i.pravatar.cc/80?img=11',
    },
    message: 'I love live jazz and need more spontaneous Thursday nights.',
    bringingGuest: false,
    timeAgo: '3 min ago',
    status: 'pending',
  },
  {
    id: '2',
    meetupId: '1',
    user: {
      name: 'Priya Patel',
      age: 32,
      neighborhood: 'Queens',
      role: 'writer',
      avatarUri: 'https://i.pravatar.cc/80?img=32',
    },
    message:
      'New to the city and trying to meet creative people. Would love to come!',
    bringingGuest: true,
    timeAgo: '12 min ago',
    status: 'pending',
  },
  {
    id: '3',
    meetupId: '1',
    user: {
      name: 'Sam Chen',
      age: 28,
      neighborhood: 'Manhattan',
      role: 'engineer',
      avatarUri: 'https://i.pravatar.cc/80?img=52',
    },
    message: 'Heard about this through a friend. The dumplings sealed the deal.',
    bringingGuest: false,
    timeAgo: '25 min ago',
    status: 'pending',
  },
  {
    id: '4',
    meetupId: '1',
    user: {
      name: 'Tasha Williams',
      age: 26,
      neighborhood: 'Bushwick',
      role: 'photographer',
      avatarUri: 'https://i.pravatar.cc/80?img=5',
    },
    message: 'I live right around the corner. Would love to swing by!',
    bringingGuest: false,
    timeAgo: '1h ago',
    status: 'approved',
  },
];

export const NOTIFICATIONS: AppNotification[] = [
  {
    id: '1',
    type: 'approved',
    actor: { name: 'Maya', avatarUri: 'https://i.pravatar.cc/48?img=47' },
    message: 'Maya approved your request to Rooftop Jazz & Dumplings',
    meetupTitle: 'Rooftop Jazz & Dumplings',
    timeAgo: '2m',
    unread: true,
  },
  {
    id: '2',
    type: 'new_meetup',
    actor: { name: 'Jordan', avatarUri: 'https://i.pravatar.cc/48?img=11' },
    message: 'Jordan started a new impromptu: Morning Run + Coffee — Tomorrow 7AM',
    meetupTitle: 'Morning Run + Coffee',
    timeAgo: '1h',
    unread: true,
  },
  {
    id: '3',
    type: 'note',
    actor: { name: 'Priya', avatarUri: 'https://i.pravatar.cc/48?img=32' },
    message: 'Priya left a note on Late Night Ramen Crawl',
    meetupTitle: 'Late Night Ramen Crawl',
    timeAgo: '3h',
    unread: false,
  },
  {
    id: '4',
    type: 'you_approved',
    actor: { name: 'Sam Chen', avatarUri: 'https://i.pravatar.cc/48?img=52' },
    message: 'You approved Sam Chen for Rooftop Jazz',
    meetupTitle: 'Rooftop Jazz & Dumplings',
    timeAgo: '5h',
    unread: false,
  },
  {
    id: '5',
    type: 'rsvp',
    actor: { name: 'Tasha', avatarUri: 'https://i.pravatar.cc/48?img=5' },
    message: 'Tasha RSVPed to Board Game Night',
    meetupTitle: 'Board Game Night',
    timeAgo: 'Yesterday',
    unread: false,
  },
  {
    id: '6',
    type: 'new_meetup',
    actor: { name: 'Sarah', avatarUri: 'https://i.pravatar.cc/48?img=9' },
    message: 'Sarah started a new impromptu: Sunset Yoga in the Park',
    meetupTitle: 'Sunset Yoga in the Park',
    timeAgo: 'Yesterday',
    unread: false,
  },
];

export const USER_PROFILE: UserProfile = {
  name: 'Ashish Huddar',
  avatarUri: 'https://i.pravatar.cc/120?img=68',
  location: 'Brooklyn',
  isAdmin: true,
  stats: { hosted: 12, attended: 34, rating: '4.9' },
};
