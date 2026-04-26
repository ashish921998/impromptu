import { useCallback, useEffect, useState } from 'react';
import type { Meetup } from '../lib/models';
import { MEETUPS } from '../lib/mockData';
import * as meetupService from '../services/meetupService';

const USE_MOCK = !process.env.EXPO_PUBLIC_SUPABASE_URL;

export function useMeetup(meetupId: string) {
  const [data, setData] = useState<Meetup | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      if (USE_MOCK) {
        setData(MEETUPS.find((m) => m.id === meetupId) ?? null);
      } else {
        setData(await meetupService.getMeetupById(meetupId));
      }
      setError(null);
    } catch (e) {
      setError(e as Error);
    } finally {
      setLoading(false);
    }
  }, [meetupId]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { data, loading, error, refetch: fetch };
}
