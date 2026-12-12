import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Change only this line when you switch Wi-Fi networks
const PC_IP = '10.252.163.1';

export const API_URL = `http://${PC_IP}:5000`;

const client = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Attach the JWT token to every request if the user is logged in
client.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Build the full URL of a product image
export const imageUrl = (path) =>
  path?.startsWith('http') ? path : `${API_URL}${path}`;

// Turn an axios error into a message the user can read
export const getErrorMessage = (err) =>
  err.response?.data?.message ||
  (err.code === 'ECONNABORTED' || err.message === 'Network Error'
    ? 'Cannot reach the server. Check your Wi-Fi and the API address.'
    : 'Something went wrong. Please try again.');

export default client;