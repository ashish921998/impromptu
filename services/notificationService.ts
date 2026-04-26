import { supabase } from '../lib/supabase';
import type { Notification } from '../lib/models';
import { mapNotification } from './mappers';

export async function listNotifications(): Promise<Notification[]> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from('notifications')
    .select(`
      *,
      actor:profiles!actor_user_id(*),
      meetup:meetups!meetup_id(title)
    `)
    .eq('recipient_user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row) =>
    mapNotification(
      row,
      row.actor as any,
      (row.meetup as any)?.title,
    ),
  );
}

export async function markNotificationRead(id: string): Promise<void> {
  const { error } = await supabase
    .from('notifications')
    .update({ unread: false })
    .eq('id', id);

  if (error) throw error;
}
