// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// Authentication mode: "session" or "jwt"
export const AUTH_MODE = import.meta.env.VITE_AUTH_MODE || 'session';

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  login: `${API_BASE_URL}/api/login`,
  register: `${API_BASE_URL}/api/register`,
  profile: `${API_BASE_URL}/api/profile`,
  
  // Games
  games: `${API_BASE_URL}/api/games`,
  game: (id) => `${API_BASE_URL}/api/games/${id}`,
  
  // Genres
  genres: `${API_BASE_URL}/api/genres`,
  
  // Posts
  posts: `${API_BASE_URL}/api/posts`,
  post: (id) => `${API_BASE_URL}/api/posts/${id}`,
  
  // Likes
  likes: `${API_BASE_URL}/api/likes`,
  like: (id) => `${API_BASE_URL}/api/likes/${id}`,
};
