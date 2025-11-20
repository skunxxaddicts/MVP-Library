/**
 * Authors API Service
 */

import apiClient from '../api-client';
import type { ApiResponse, Author, Book } from '@/types/api';

export interface AuthorsResponse {
  authors: Author[];
}

export interface AuthorWithBooksResponse {
  author: Author;
  books: Book[];
}

export const authorsApi = {
  /**
   * Get all authors
   */
  getAllAuthors: async (): Promise<Author[]> => {
    const response = await apiClient.get<ApiResponse<AuthorsResponse>>('/authors');
    return response.data.data.authors;
  },

  /**
   * Get author by ID
   */
  getAuthorById: async (id: string | number): Promise<Author> => {
    const response = await apiClient.get<ApiResponse<Author>>(`/authors/${id}`);
    return response.data.data;
  },

  /**
   * Get author with their books
   */
  getAuthorWithBooks: async (id: string | number): Promise<AuthorWithBooksResponse> => {
    const response = await apiClient.get<ApiResponse<AuthorWithBooksResponse>>(`/authors/${id}/books`);
    return response.data.data;
  },

  /**
   * Get popular authors
   */
  getPopularAuthors: async (limit = 10): Promise<Author[]> => {
    const response = await apiClient.get<ApiResponse<{ authors: Author[] }>>('/authors/popular', {
      params: { limit },
    });
    return response.data.data.authors;
  },
};
