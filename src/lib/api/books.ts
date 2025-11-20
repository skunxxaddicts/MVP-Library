/**
 * Books API Service
 */

import apiClient from '../api-client';
import type {
  Book,
  BookFilters,
  BooksResponse,
  ApiResponse,
  Author,
  Category,
  CreateBookRequest,
  UpdateBookRequest,
} from '@/types/api';

export const booksApi = {
  /**
   * Get all books with filters
   */
  getBooks: async (filters?: BookFilters): Promise<BooksResponse> => {
    const response = await apiClient.get<ApiResponse<BooksResponse>>('/books', {
      params: filters,
    });
    return response.data.data;
  },

  /**
   * Get book by ID
   */
  getBookById: async (id: string): Promise<Book> => {
    const response = await apiClient.get<ApiResponse<Book>>(`/books/${id}`);
    return response.data.data;
  },

  /**
   * Search books
   */
  searchBooks: async (query: string, filters?: Omit<BookFilters, 'q'>): Promise<BooksResponse> => {
    const response = await apiClient.get<ApiResponse<BooksResponse>>('/books', {
      params: {
        q: query,
        ...filters,
      },
    });
    return response.data.data;
  },

  /**
   * Get books by category
   */
  getBooksByCategory: async (category: string, filters?: Omit<BookFilters, 'category'>): Promise<BooksResponse> => {
    const response = await apiClient.get<ApiResponse<BooksResponse>>('/books/category/' + category, {
      params: filters,
    });
    return response.data.data;
  },

  /**
   * Get all categories
   */
  getCategories: async (): Promise<Category[]> => {
    const response = await apiClient.get<ApiResponse<{ categories: Category[] }>>('/categories');
    return response.data.data.categories;
  },

  /**
   * Get popular authors
   */
  getPopularAuthors: async (limit = 10): Promise<Author[]> => {
    const response = await apiClient.get<ApiResponse<{ authors: Author[] }>>('/authors', {
      params: { limit },
    });
    return response.data.data.authors;
  },

  /**
   * Get recommended books (using regular books endpoint)
   */
  getRecommendedBooks: async (
    by: 'rating' | 'popularity' = 'rating',
    limit = 10,
    categoryId?: number
  ): Promise<Book[]> => {
    const response = await apiClient.get<ApiResponse<BooksResponse>>('/books', {
      params: {
        limit,
        ...(categoryId && { categoryId }),
      },
    });
    return response.data.data.books;
  },

  /**
   * Create a new book (Admin only)
   */
  createBook: async (data: CreateBookRequest): Promise<Book> => {
    const response = await apiClient.post<ApiResponse<Book>>('/books', data);
    return response.data.data;
  },

  /**
   * Update a book (Admin only)
   */
  updateBook: async (id: string | number, data: UpdateBookRequest): Promise<Book> => {
    const response = await apiClient.put<ApiResponse<Book>>(`/books/${id}`, data);
    return response.data.data;
  },

  /**
   * Delete a book (Admin only)
   */
  deleteBook: async (id: string | number): Promise<void> => {
    await apiClient.delete(`/books/${id}`);
  },
};
