import client from './client';

export const fetchProducts = (params) => client.get('/api/products', { params });
export const fetchProductById = (id) => client.get(`/api/products/${id}`);