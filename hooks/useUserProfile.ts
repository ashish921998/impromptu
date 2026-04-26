import { useCallback, useEffect, useState } from 'react';
import type { UserProfile } from '../lib/models';
import { USER_PROFILE } from '../lib/mockData';
import * as profileService from '../services/profileService';

const USE_MOCK = !process.env.EXPO_PUBLIC_SUPABASE_URL;

export function useUserProfile() {
  const [data, setData] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      if (USE_MOCK) {
        setData(USER_PROFILE);
      } else {
        setData(await profileService.getCurrentProfile());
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
