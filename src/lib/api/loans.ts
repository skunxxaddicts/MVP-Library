/**
 * Loans API Service
 */

import apiClient from '../api-client';
import type {
  Loan,
  LoansResponse,
  BorrowBookRequest,
  ApiResponse,
  PaginationParams,
  UserStatistics,
} from '@/types/api';

export const loansApi = {
  /**
   * Get user's loans
   */
  getMyLoans: async (params?: PaginationParams & { status?: 'BORROWED' | 'RETURNED' | 'LATE' }): Promise<LoansResponse> => {
    const response = await apiClient.get<ApiResponse<LoansResponse>>('/loans/my', {
      params,
    });
    return response.data.data;
  },

  /**
   * Borrow a book
   */
  borrowBook: async (data: BorrowBookRequest): Promise<Loan> => {
    const response = await apiClient.post<ApiResponse<{ loan: Loan }>>('/loans', data);
    return response.data.data.loan;
  },

  /**
   * Return a book
   */
  returnBook: async (loanId: string): Promise<Loan> => {
    const response = await apiClient.patch<ApiResponse<{ loan: Loan }>>(`/loans/${loanId}/return`);
    return response.data.data.loan;
  },

  /**
   * Get loan by ID
   */
  getLoanById: async (id: string): Promise<Loan> => {
    const response = await apiClient.get<ApiResponse<Loan>>(`/loans/${id}`);
    return response.data.data;
  },

  /**
   * Get user statistics
   */
  getUserStatistics: async (): Promise<UserStatistics> => {
    const response = await apiClient.get<ApiResponse<UserStatistics>>('/loans/statistics');
    return response.data.data;
  },

  /**
   * Get all loans (Admin only)
   */
  getAllLoans: async (params?: PaginationParams & { status?: 'BORROWED' | 'RETURNED' | 'LATE' | 'OVERDUE' }): Promise<LoansResponse> => {
    const response = await apiClient.get<ApiResponse<LoansResponse>>('/loans', {
      params,
    });
    return response.data.data;
  },
};
