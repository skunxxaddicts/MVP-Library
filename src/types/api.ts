/**
 * API Type Definitions
 * Based on Library Management System requirements
 */

// ========== User & Auth Types ==========

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
  createdAt?: string;
  avatar?: string;
  phone?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  id: number;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ProfileResponse {
  profile: User;
  loanStats: {
    borrowed: number;
    late: number;
    returned: number;
    total: number;
  };
  reviewsCount: number;
}

export interface UpdateProfileResponse {
  profile: User;
}

// ========== Book Types ==========

export interface Book {
  id: number;
  title: string;
  description: string;
  isbn: string;
  publishedYear: number;
  coverImage: string | null;
  rating: number;
  reviewCount: number;
  totalCopies: number;
  availableCopies: number;
  borrowCount: number;
  authorId: number;
  categoryId: number;
  createdAt: string;
  updatedAt: string;
  author: {
    id: number;
    name: string;
    bio?: string;
    createdAt?: string;
    updatedAt?: string;
  };
  category: {
    id: number;
    name: string;
    createdAt?: string;
    updatedAt?: string;
  };
  reviews?: Review[];
}

export interface BookFilters {
  category?: string;
  q?: string;
  page?: number;
  limit?: number;
  sortBy?: 'title' | 'author' | 'rating' | 'publishedYear';
  sortOrder?: 'asc' | 'desc';
}

export interface BooksResponse {
  books: Book[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreateBookRequest {
  title: string;
  description: string;
  isbn: string;
  publishedYear: number;
  coverImage?: string;
  authorId: number;
  categoryId: number;
  totalCopies: number;
  availableCopies: number;
}

export interface UpdateBookRequest {
  title?: string;
  description?: string;
  isbn?: string;
  publishedYear?: number;
  coverImage?: string;
  authorId?: number;
  categoryId?: number;
  totalCopies?: number;
  availableCopies?: number;
}

// ========== Loan Types ==========

export interface Loan {
  id: string;
  bookId: string;
  userId: string;
  book: Book;
  borrowedAt: string;
  dueDate: string;
  returnedAt?: string;
  status: 'BORROWED' | 'RETURNED' | 'LATE' | 'OVERDUE';
  createdAt: string;
  updatedAt: string;
}

export interface BorrowBookRequest {
  bookId: number;
  days: number;
}

export interface LoansResponse {
  loans: Loan[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ========== Review Types ==========

export interface Review {
  id: number;
  bookId: number;
  userId: number;
  user: {
    id: number;
    name: string;
    email?: string;
    avatar?: string;
  };
  star: number;
  comment: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateReviewRequest {
  bookId: number;
  star: number;
  comment: string;
}

export interface CreateReviewResponse {
  review: {
    id: number;
    star: number;
    comment: string;
    userId: number;
    bookId: number;
    createdAt: string;
  };
  bookStats: {
    rating: number;
    reviewCount: number;
  };
}

export interface UpdateReviewRequest {
  rating?: number;
  comment?: string;
}

export interface ReviewsResponse {
  bookId?: number;
  reviews: Review[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ========== Author Types ==========

export interface Author {
  id: number;
  name: string;
  bio?: string;
  bookCount?: number;
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
}

// ========== Category Types ==========

export interface Category {
  id: number;
  name: string;
  bookCount?: number;
  icon?: string;
  createdAt?: string;
  updatedAt?: string;
}

// ========== Statistics Types ==========

export interface UserStatistics {
  totalBorrowed: number;
  currentlyBorrowed: number;
  totalReturned: number;
  overdueBooks: number;
  reviewsWritten: number;
}

// ========== API Response Wrapper ==========

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

// ========== Pagination Types ==========

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
