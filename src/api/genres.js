import { API_ENDPOINTS } from '../config';
import { apiRequest } from './apiClient';

/**
 * Get all genres
 * @returns {Promise<Array>} Genres list
 */
export const getGenres = async () => {
  return await apiRequest(API_ENDPOINTS.genres);
};
