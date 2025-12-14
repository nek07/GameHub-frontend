import { API_ENDPOINTS } from '../config';
import { apiRequest } from './apiClient';

/**
 * Get games list with filters
 * @param {Object} params - { search, genre, owner_id, page, limit }
 * @returns {Promise<Object>} Games list with pagination
 */
export const getGames = async (params = {}) => {
  const queryParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      queryParams.append(key, value);
    }
  });

  const url = `${API_ENDPOINTS.games}?${queryParams.toString()}`;
  return await apiRequest(url);
};

/**
 * Get single game by ID
 * @param {string|number} id - Game ID
 * @returns {Promise<Object>} Game data
 */
export const getGame = async (id) => {
  return await apiRequest(API_ENDPOINTS.game(id));
};

/**
 * Create new game
 * @param {Object} gameData - { title, description, release_year, genre_ids }
 * @returns {Promise<Object>} Created game
 */
export const createGame = async (gameData) => {
  return await apiRequest(API_ENDPOINTS.games, {
    method: 'POST',
    body: JSON.stringify(gameData),
  });
};

/**
 * Update game
 * @param {string|number} id - Game ID
 * @param {Object} gameData - { title, description, release_year, genre_ids }
 * @returns {Promise<Object>} Updated game
 */
export const updateGame = async (id, gameData) => {
  return await apiRequest(API_ENDPOINTS.game(id), {
    method: 'PUT',
    body: JSON.stringify(gameData),
  });
};

/**
 * Delete game
 * @param {string|number} id - Game ID
 * @returns {Promise<void>}
 */
export const deleteGame = async (id) => {
  return await apiRequest(API_ENDPOINTS.game(id), {
    method: 'DELETE',
  });
};
