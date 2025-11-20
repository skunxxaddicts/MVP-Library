/**
 * Reviews API Service
 */

import apiClient from '../api-client';
import type {
  Review,
  ReviewsResponse,
  CreateReviewRequest,
  CreateReviewResponse,
  UpdateReviewRequest,
  ApiResponse,
  PaginationParams,
} from '@/types/api';

export const reviewsApi = {
  /**
   * Get reviews for a book
   */
  getBookReviews: async (bookId: string | number, params?: PaginationParams): Promise<ReviewsResponse> => {
    const response = await apiClient.get<ApiResponse<ReviewsResponse>>(`/reviews/book/${bookId}`, {
      params,
    });
    return response.data.data;
  },

  /**
   * Create a review
   */
  createReview: async (data: CreateReviewRequest): Promise<CreateReviewResponse> => {
    const response = await apiClient.post<ApiResponse<CreateReviewResponse>>('/reviews', data);
    return response.data.data;
  },

  /**
   * Update a review
   */
  updateReview: async (id: string, data: UpdateReviewRequest): Promise<Review> => {
    const response = await apiClient.put<ApiResponse<Review>>(`/reviews/${id}`, data);
    return response.data.data;
  },

  /**
   * Delete a review
   */
  deleteReview: async (id: string): Promise<void> => {
    await apiClient.delete(`/reviews/${id}`);
  },

  /**
   * Get user's reviews
   */
  getMyReviews: async (params?: PaginationParams): Promise<ReviewsResponse> => {
    const response = await apiClient.get<ApiResponse<ReviewsResponse>>('/me/reviews', {
      params,
    });
    return response.data.data;
  },

  /**
   * Get review by ID
   */
  getReviewById: async (id: string): Promise<Review> => {
    const response = await apiClient.get<ApiResponse<Review>>(`/reviews/${id}`);
    return response.data.data;
  },
};
