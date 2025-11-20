/**
 * API Client Configuration
 * Axios instance with interceptors for authentication and error handling
 */

import axios, { AxiosError } from 'axios';
import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import type { ApiError } from '@/types/api';

// API Base URL
export const API_BASE_URL = 'https://be-library-api-xh3x6c5iiq-et.a.run.app/api';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('auth_token');

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError<ApiError>) => {
    // Handle different error scenarios
    if (error.response) {
      const { status, data } = error.response;

      switch (status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user');
          window.location.href = '/login';
          break;

        case 403:
          // Forbidden
          console.error('Access forbidden:', data?.message);
          break;

        case 404:
          // Not found
          console.error('Resource not found:', data?.message);
          break;

        case 422:
          // Validation error
          console.error('Validation error:', data?.errors);
          break;

        case 500:
          // Server error
          console.error('Server error:', data?.message);
          break;

        default:
          console.error('API error:', data?.message);
      }

      return Promise.reject(data || { message: 'An error occurred' });
    }

    if (error.request) {
      // Request made but no response
      console.error('No response from server');
      return Promise.reject({
        success: false,
        message: 'Network error. Please check your connection.',
      });
    }

    // Something else happened
    return Promise.reject({
      success: false,
      message: error.message || 'An unexpected error occurred',
    });
  }
);

export default apiClient;
