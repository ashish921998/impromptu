import { useCallback, useEffect, useState } from 'react';
import type { JoinRequest } from '../lib/models';
import { JOIN_REQUESTS } from '../lib/mockData';
import * as meetupService from '../services/meetupService';

const USE_MOCK = !process.env.EXPO_PUBLIC_SUPABASE_URL;

export function useJoinRequests(meetupId: string) {
  const [data, setData] = useState<JoinRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      if (USE_MOCK) {
        setData(JOIN_REQUESTS.filter((r) => r.meetupId === meetupId));
      } else {
        setData(await meetupService.listJoinRequests(meetupId));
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
