type CacheItem = {
  status: 'pending' | 'resolved' | 'rejected' | 'idle';
  data: unknown;
  error: string | null;
};

type Handler = (item: Pick<CacheItem, 'data' | 'status' | 'error'>) => void;

export class CacheStore {
  cache = new Map<string, CacheItem>();
  subscribers = new Map<string, Set<Handler>>();

  set = (key: string, value: Partial<CacheItem>) => {
    const item = this.cache.get(key);
    if (!item) return;
    this.cache.set(key, { ...item, ...value });
  };

  get = (key: string) => {
    return this.cache.get(key);
  };

  delete = (key: string) => {
    this.cache.delete(key);
    this.subscribers.delete(key);
    this.notify(key);
  };

  reset = (key: string) => {
    this.cache.set(key, { status: 'idle', data: null, error: null });
    this.notify(key);
  };

  getOrCreate(key: string) {
    return (
      this.cache.get(key) ??
      this.cache
        .set(key, {
          status: 'idle' as const,
          data: null,
          error: null,
        })
        .get(key)!
    );
  }

  subscribe = (key: string, cb: Handler) => {
    const subscriber = this.subscribers.get(key) ?? new Set<Handler>();
    subscriber.add(cb);
    this.subscribers.set(key, subscriber);

    return () => {
      subscriber.delete(cb);
      if (!subscriber.size) this.subscribers.delete(key);
    };
  };

  notify = (key: string) => {
    const item = this.cache.get(key);
    console.log('notify', item);

    if (!item) return;
    const subscribers = this.subscribers.get(key);
    if (!subscribers) return;

    subscribers.forEach((cb) =>
      cb({
        data: item.data,
        error: item.error,
        status: item.status,
      }),
    );
  };
}

export const cacheStore = new CacheStore();
