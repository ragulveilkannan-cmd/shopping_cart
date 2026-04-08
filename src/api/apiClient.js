import axios from 'axios';

const API_BASE_URL = 'https://fakestoreapi.com';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const productsAPI = {
  getAllProducts: () => apiClient.get('/products'),
  getProduct: (id) => apiClient.get(`/products/${id}`),
  getCategories: () => apiClient.get('/products/categories'),
  getProductsByCategory: (category) =>
    apiClient.get(`/products/category/${category}`),
  getLimitedProducts: (limit) => apiClient.get(`/products?limit=${limit}`),
  getSortedProducts: (sort = 'asc') =>
    apiClient.get(`/products?sort=${sort}`),
};

export default apiClient;
