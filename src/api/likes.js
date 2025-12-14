import { API_ENDPOINTS } from '../config';
import { apiRequest } from './apiClient';

/**
 * Add like to post
 * @param {Object} likeData - { post_id }
 * @returns {Promise<Object>} Created like
 */
export const addLike = async (likeData) => {
  return await apiRequest(API_ENDPOINTS.likes, {
    method: 'POST',
    body: JSON.stringify(likeData),
  });
};

/**
 * Remove like from post
 * @param {string|number} id - Like ID
 * @returns {Promise<void>}
 */
export const removeLike = async (id) => {
  return await apiRequest(API_ENDPOINTS.like(id), {
    method: 'DELETE',
  });
};
