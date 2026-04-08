import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productsAPI } from './apiClient';

// Query keys
export const productKeys = {
  all: ['products'],
  lists: () => [...productKeys.all, 'list'],
  list: (filters) => [...productKeys.lists(), filters],
  details: () => [...productKeys.all, 'detail'],
  detail: (id) => [...productKeys.details(), id],
  categories: ['categories'],
};

// Custom hooks using React Query
export const useProducts = (options = {}) => {
  return useQuery({
    queryKey: productKeys.lists(),
    queryFn: async () => {
      const response = await productsAPI.getAllProducts();
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
};

export const useProduct = (id, options = {}) => {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: async () => {
      const response = await productsAPI.getProduct(id);
      return response.data;
    },
    enabled: !!id,
    ...options,
  });
};

export const useCategories = (options = {}) => {
  return useQuery({
    queryKey: productKeys.categories,
    queryFn: async () => {
      const response = await productsAPI.getCategories();
      return response.data;
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
    ...options,
  });
};

export const useProductsByCategory = (category, options = {}) => {
  return useQuery({
    queryKey: productKeys.list({ category }),
    queryFn: async () => {
      const response = await productsAPI.getProductsByCategory(category);
      return response.data;
    },
    enabled: !!category && category !== 'all',
    ...options,
  });
};

// Prefetch hook for optimistic loading
export const usePrefetchProduct = () => {
  const queryClient = useQueryClient();

  return (id) => {
    queryClient.prefetchQuery({
      queryKey: productKeys.detail(id),
      queryFn: async () => {
        const response = await productsAPI.getProduct(id);
        return response.data;
      },
    });
  };
};
