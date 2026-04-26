import { supabase } from '../lib/supabase';
import type { UserProfile } from '../lib/models';
import { mapUserProfile } from './mappers';

export async function getCurrentProfile(): Promise<UserProfile | null> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error || !profile) return null;

  // Derive hosted / attended counts from meetup_memberships + meetups
  const { count: hostedCount } = await supabase
    .from('meetups')
    .select('id', { count: 'exact', head: true })
    .eq('host_id', user.id);

  const { count: attendedCount } = await supabase
    .from('meetup_memberships')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', user.id)
    .eq('status', 'approved');

  return mapUserProfile(profile, hostedCount ?? 0, attendedCount ?? 0);
}
