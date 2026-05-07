import { create } from 'zustand';

interface UserState {
  users: any[];
  total: number;
  loading: boolean;
  error: string | null;
  cache: Record<string, any>;
  fetchUsers: (limit: number, skip: number) => Promise<void>;
  searchUsers: (query: string) => Promise<void>;
  fetchUserById: (id: string) => Promise<any>;
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  total: 0,
  loading: false,
  error: null,
  cache: {},
  
  fetchUsers: async (limit, skip) => {
    // Caching strategy: Using a composite key of limit and skip to store results.
    // Why caching: Reduces redundant API calls when navigating back and forth between pages.
    const cacheKey = `users-${limit}-${skip}`;
    if (get().cache[cacheKey]) {
      const cached = get().cache[cacheKey];
      set({ users: cached.users, total: cached.total, loading: false });
      return;
    }

    set({ loading: true, error: null });
    try {
      const res = await fetch(`https://dummyjson.com/users?limit=${limit}&skip=${skip}`);
      const data = await res.json();
      set({ 
        users: data.users, 
        total: data.total, 
        loading: false,
        cache: { ...get().cache, [cacheKey]: { users: data.users, total: data.total } }
      });
    } catch (err) {
      set({ error: 'Failed to fetch users', loading: false });
    }
  },

  searchUsers: async (query) => {
    if (!query) {
      get().fetchUsers(10, 0);
      return;
    }
    set({ loading: true, error: null });
    try {
      const res = await fetch(`https://dummyjson.com/users/search?q=${query}`);
      const data = await res.json();
      set({ users: data.users, total: data.total, loading: false });
    } catch (err) {
      set({ error: 'Failed to search users', loading: false });
    }
  },

  fetchUserById: async (id) => {
    const cacheKey = `user-detail-${id}`;
    if (get().cache[cacheKey]) return get().cache[cacheKey];
    
    set({ loading: true });
    try {
      const res = await fetch(`https://dummyjson.com/users/${id}`);
      const data = await res.json();
      set({ 
        loading: false,
        cache: { ...get().cache, [cacheKey]: data } 
      });
      return data;
    } catch (err) {
      set({ loading: false });
      return null;
    }
  }
}));
