import client from './client';

export const loginRequest = (email, password) =>
  client.post('/api/auth/login', { email, password });

export const registerRequest = (name, email, password) =>
  client.post('/api/auth/register', { name, email, password });