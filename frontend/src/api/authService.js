import axios from './axios';

// Register new user
export const register = async (userData) => {
  const response = await axios.post('/auth/register', userData);
  return response.data;
};

// Login user
export const login = async (credentials) => {
  const response = await axios.post('/auth/login', credentials);
  return response.data;
};