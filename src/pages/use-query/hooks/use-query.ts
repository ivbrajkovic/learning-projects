import { useCallback, useEffect, useRef, useState } from 'react';
import { cacheStore } from '../lib/cache-store';

export type TaskArg = { signal: AbortSignal };

type Task = ({ signal }: TaskArg) => Promise<unknown>;
type Data<T extends Task> = Awaited<ReturnType<T>>;

export const useQuery = <T extends Task>(cacheKey: string, fn: T) => {
  const [status, setStatus] = useState(() => {
    return cacheStore.get(cacheKey)?.status || 'pending';
  });

  const [error, setError] = useState<string | null>(() => {
    return cacheStore.get(cacheKey)?.error || null;
  });

  const [data, setData] = useState<Data<T> | null>(() => {
    const item = cacheStore.get(cacheKey);
    return (item?.data as Data<T>) || null;
  });

  const [tick, setTick] = useState(0);

  const fnRef = useRef(fn);
  useEffect(() => {
    fnRef.current = fn;
  }, [fn]);

  useEffect(() => {
    return cacheStore.subscribe(cacheKey, (state) => {
      setStatus(state.status);
      setError(state.error);
      setData(state.data as Data<T>);
    });
  }, [cacheKey]);

  useEffect(() => {
    const item = cacheStore.getOrCreate(cacheKey);
    if (item.status !== 'idle') return;

    cacheStore.set(cacheKey, { status: 'pending', error: null });
    cacheStore.notify(cacheKey);

    const controller = new AbortController();

    fnRef
      .current({ signal: controller.signal })
      .then((data) => {
        cacheStore.set(cacheKey, { status: 'resolved', data });
      })
      .catch((error) => {
        const errorMessage =
          error instanceof Error ? error.message : String(error);
        cacheStore.set(cacheKey, { status: 'rejected', error: errorMessage });
      })
      .finally(() => {
        cacheStore.notify(cacheKey);
      });

    return () => {
      controller.abort();
      cacheStore.notify(cacheKey);
    };
  }, [cacheKey, tick]);

  const refetch = useCallback(() => {
    cacheStore.set(cacheKey, { status: 'idle', error: null });
    cacheStore.notify(cacheKey);
    setTick((tick) => tick + 1);
  }, [cacheKey]);

  const reset = useCallback(() => {
    cacheStore.reset(cacheKey);
    setTick((tick) => tick + 1);
  }, [cacheKey]);

  return {
    isLoading: !data && (status === 'pending' || status === 'idle'),
    status,
    error,
    data,
    refetch,
    reset,
  };
};
