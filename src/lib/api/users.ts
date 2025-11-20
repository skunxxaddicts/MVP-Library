/**
 * Users API Service (Admin)
 */

import apiClient from '../api-client';
import type { User, ApiResponse, PaginationParams } from '@/types/api';

export interface UsersResponse {
  data: User[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const usersApi = {
  /**
   * Get all users (Admin only)
   */
  getAllUsers: async (params?: PaginationParams & { search?: string }): Promise<UsersResponse> => {
    const response = await apiClient.get<ApiResponse<UsersResponse>>('/users', {
      params,
    });
    return response.data.data;
  },

  /**
   * Get user by ID (Admin only)
   */
  getUserById: async (id: string): Promise<User> => {
    const response = await apiClient.get<ApiResponse<User>>(`/users/${id}`);
    return response.data.data;
  },

  /**
   * Delete user (Admin only)
   */
  deleteUser: async (id: string): Promise<void> => {
    await apiClient.delete(`/users/${id}`);
  },
};
