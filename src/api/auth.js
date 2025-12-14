import { API_ENDPOINTS, AUTH_MODE } from '../config';
import { apiRequest } from './apiClient';

/**
 * Login user
 * @param {Object} credentials - { username, password }
 * @returns {Promise<Object>} User data with token (if JWT mode)
 */
export const login = async (credentials) => {
  const data = await apiRequest(API_ENDPOINTS.login, {
    method: 'POST',
    body: JSON.stringify(credentials),
  });

  // Store JWT token if using JWT mode
  if (AUTH_MODE === 'jwt' && data.token) {
    localStorage.setItem('token', data.token);
  }

  return data;
};

/**
 * Register new user
 * @param {Object} userData - { username, email, password }
 * @returns {Promise<Object>} Created user data
 */
export const register = async (userData) => {
  return await apiRequest(API_ENDPOINTS.register, {
    method: 'POST',
    body: JSON.stringify(userData),
  });
};

/**
 * Get current user profile
 * @returns {Promise<Object>} User data
 */
export const getProfile = async () => {
  return await apiRequest(API_ENDPOINTS.profile);
};

/**
 * Logout user
 */
export const logout = () => {
  if (AUTH_MODE === 'jwt') {
    localStorage.removeItem('token');
  }
  // If using session mode, you might want to call a logout endpoint
  // return apiRequest(API_ENDPOINTS.logout, { method: 'POST' });
};
