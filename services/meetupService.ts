import { supabase } from '../lib/supabase';
import type { Meetup, JoinRequest } from '../lib/models';
import { mapMeetup, mapJoinRequest } from './mappers';

export async function listMeetups(): Promise<Meetup[]> {
  const { data: meetups, error } = await supabase
    .from('meetups')
    .select('*, host:profiles!host_id(*)')
    .order('starts_at', { ascending: true });

  if (error) throw error;
  if (!meetups) return [];

  const meetupIds = meetups.map((m) => m.id);
  const { data: memberships } = await supabase
    .from('meetup_memberships')
    .select('meetup_id, user_id, profiles:profiles!user_id(id, avatar_uri)')
    .eq('status', 'approved')
    .in('meetup_id', meetupIds);

  return meetups.map((row) => {
    const host = row.host as any;
    const approved = (memberships ?? []).filter((m) => m.meetup_id === row.id);
    const attendees = approved.map((m) => ({
      id: (m.profiles as any).id,
      avatarUri: (m.profiles as any).avatar_uri ?? '',
    }));
    return mapMeetup(row, host, attendees, approved.length);
  });
}

export async function getMeetupById(id: string): Promise<Meetup | null> {
  const { data: row, error } = await supabase
    .from('meetups')
    .select('*, host:profiles!host_id(*)')
    .eq('id', id)
    .single();

  if (error || !row) return null;

  const { data: memberships } = await supabase
    .from('meetup_memberships')
    .select('user_id, profiles:profiles!user_id(id, avatar_uri)')
    .eq('meetup_id', id)
    .eq('status', 'approved');

  const attendees = (memberships ?? []).map((m) => ({
    id: (m.profiles as any).id,
    avatarUri: (m.profiles as any).avatar_uri ?? '',
  }));

  return mapMeetup(row, row.host as any, attendees, attendees.length);
}

export type CreateMeetupInput = {
  title: string;
  description: string;
  locationText: string;
  startsAt: string;
  heroUri?: string;
  requiresApproval: boolean;
  maxGuests: number;
};

export async function createMeetup(input: CreateMeetupInput): Promise<string> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('meetups')
    .insert({
      host_id: user.id,
      title: input.title,
      description: input.description,
      location_text: input.locationText,
      starts_at: input.startsAt,
      hero_uri: input.heroUri ?? null,
      requires_approval: input.requiresApproval,
      max_guests: input.maxGuests,
    })
    .select('id')
    .single();

  if (error) throw error;
  return data!.id;
}

export async function requestToJoin(
  meetupId: string,
  input: { message: string; bringingGuest: boolean },
): Promise<void> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { error } = await supabase.from('meetup_memberships').insert({
    meetup_id: meetupId,
    user_id: user.id,
    message: input.message,
    bringing_guest: input.bringingGuest,
    status: 'pending',
  });

  if (error) throw error;
}

export async function listJoinRequests(meetupId: string): Promise<JoinRequest[]> {
  const { data, error } = await supabase
    .from('meetup_memberships')
    .select('*, profiles:profiles!user_id(*)')
    .eq('meetup_id', meetupId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []).map((row) => mapJoinRequest(row, row.profiles as any));
}

export async function approveJoinRequest(requestId: string): Promise<void> {
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase
    .from('meetup_memberships')
    .update({
      status: 'approved',
      responded_at: new Date().toISOString(),
      responded_by: user?.id ?? null,
    })
    .eq('id', requestId);

  if (error) throw error;
}

export async function declineJoinRequest(requestId: string): Promise<void> {
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase
    .from('meetup_memberships')
    .update({
      status: 'declined',
      responded_at: new Date().toISOString(),
      responded_by: user?.id ?? null,
    })
    .eq('id', requestId);

  if (error) throw error;
}
