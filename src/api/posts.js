import { API_ENDPOINTS } from '../config';
import { apiRequest } from './apiClient';

/**
 * Get posts list
 * @param {Object} params - { game_id }
 * @returns {Promise<Array>} Posts list
 */
export const getPosts = async (params = {}) => {
  const queryParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      queryParams.append(key, value);
    }
  });

  const url = `${API_ENDPOINTS.posts}?${queryParams.toString()}`;
  return await apiRequest(url);
};

/**
 * Create new post
 * @param {Object} postData - { title, content, game_id }
 * @returns {Promise<Object>} Created post
 */
export const createPost = async (postData) => {
  return await apiRequest(API_ENDPOINTS.posts, {
    method: 'POST',
    body: JSON.stringify(postData),
  });
};

/**
 * Delete post
 * @param {string|number} id - Post ID
 * @returns {Promise<void>}
 */
export const deletePost = async (id) => {
  return await apiRequest(API_ENDPOINTS.post(id), {
    method: 'DELETE',
  });
};
