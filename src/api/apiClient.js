import { AUTH_MODE } from '../config';

/**
 * Generic API client with error handling
 */
class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.status = status;
    this.data = data;
    this.name = 'ApiError';
  }
}

/**
 * Make API request with credentials and error handling
 */
export const apiRequest = async (url, options = {}) => {
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include', // For session cookies
  };

  // Add JWT token if using JWT mode
  if (AUTH_MODE === 'jwt') {
    const token = localStorage.getItem('token');
    if (token) {
      defaultOptions.headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    // Handle different status codes
    if (response.status === 401) {
      // Unauthorized - clear auth and redirect to login
      if (AUTH_MODE === 'jwt') {
        localStorage.removeItem('token');
      }
      throw new ApiError('Unauthorized', 401, null);
    }

    if (response.status === 403) {
      throw new ApiError('Forbidden', 403, null);
    }

    if (response.status === 404) {
      throw new ApiError('Resource not found', 404, null);
    }

    if (response.status >= 500) {
      throw new ApiError('Server error', response.status, null);
    }

    // Parse JSON response
    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(
        data.message || data.error || 'Request failed',
        response.status,
        data
      );
    }

    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(error.message || 'Network error', 0, null);
  }
};
