import { useCallback, useEffect, useState } from 'react';
import type { Meetup } from '../lib/models';
import { MEETUPS } from '../lib/mockData';
import * as meetupService from '../services/meetupService';

const USE_MOCK = !process.env.EXPO_PUBLIC_SUPABASE_URL;

export function useMeetups() {
  const [data, setData] = useState<Meetup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      if (USE_MOCK) {
        setData(MEETUPS);
      } else {
        setData(await meetupService.listMeetups());
      }
      setError(null);
    } catch (e) {
      setError(e as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { data, loading, error, refetch: fetch };
}
