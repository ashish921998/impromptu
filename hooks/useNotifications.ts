import { useCallback, useEffect, useState } from 'react';
import type { Notification as AppNotification } from '../lib/models';
import { NOTIFICATIONS } from '../lib/mockData';
import * as notificationService from '../services/notificationService';

const USE_MOCK = !process.env.EXPO_PUBLIC_SUPABASE_URL;

export function useNotifications() {
  const [data, setData] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      if (USE_MOCK) {
        setData(NOTIFICATIONS);
      } else {
        setData(await notificationService.listNotifications());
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
