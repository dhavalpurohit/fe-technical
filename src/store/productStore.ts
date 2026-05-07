import { create } from 'zustand';

interface ProductState {
  products: any[];
  categories: string[];
  total: number;
  loading: boolean;
  error: string | null;
  cache: Record<string, any>;
  fetchProducts: (limit: number, skip: number) => Promise<void>;
  fetchCategories: () => Promise<void>;
  fetchProductsByCategory: (category: string) => Promise<void>;
  searchProducts: (query: string) => Promise<void>;
  fetchProductById: (id: string) => Promise<any>;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  categories: [],
  total: 0,
  loading: false,
  error: null,
  cache: {},

  fetchProducts: async (limit, skip) => {
    const cacheKey = `products-${limit}-${skip}`;
    if (get().cache[cacheKey]) {
      const cached = get().cache[cacheKey];
      set({ products: cached.products, total: cached.total, loading: false });
      return;
    }

    set({ loading: true, error: null });
    try {
      const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
      const data = await res.json();
      set({ 
        products: data.products, 
        total: data.total, 
        loading: false,
        cache: { ...get().cache, [cacheKey]: { products: data.products, total: data.total } }
      });
    } catch (err) {
      set({ error: 'Failed to fetch products', loading: false });
    }
  },

  fetchCategories: async () => {
    if (get().categories.length > 0) return;
    try {
      const res = await fetch('https://dummyjson.com/products/categories');
      const data = await res.json();
      // DummyJSON returns an array of objects or strings depending on version. 
      // If it's objects, we extract the name.
      const categoryList = Array.isArray(data) ? data.map(c => typeof c === 'string' ? c : c.slug) : [];
      set({ categories: categoryList });
    } catch (err) {
      console.error('Failed to fetch categories');
    }
  },

  fetchProductsByCategory: async (category) => {
    if (!category || category === 'all') {
      get().fetchProducts(10, 0);
      return;
    }
    set({ loading: true, error: null });
    try {
      const res = await fetch(`https://dummyjson.com/products/category/${category}`);
      const data = await res.json();
      set({ products: data.products, total: data.total, loading: false });
    } catch (err) {
      set({ error: 'Failed to fetch products by category', loading: false });
    }
  },

  searchProducts: async (query) => {
    if (!query) {
      get().fetchProducts(10, 0);
      return;
    }
    set({ loading: true, error: null });
    try {
      const res = await fetch(`https://dummyjson.com/products/search?q=${query}`);
      const data = await res.json();
      set({ products: data.products, total: data.total, loading: false });
    } catch (err) {
      set({ error: 'Failed to search products', loading: false });
    }
  },

  fetchProductById: async (id) => {
    const cacheKey = `product-detail-${id}`;
    if (get().cache[cacheKey]) return get().cache[cacheKey];

    set({ loading: true });
    try {
      const res = await fetch(`https://dummyjson.com/products/${id}`);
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
