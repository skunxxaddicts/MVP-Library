import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { AdminHeader } from '@/components/layout/AdminHeader';
import { BookListItem } from '@/components/admin/BookListItem';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAppSelector } from '@/store/hooks';
import { booksApi } from '@/lib/api/books';
import type { Book } from '@/types/api';

type AdminTab = 'borrowed' | 'users' | 'books';
type BookStatus = 'all' | 'available' | 'borrowed' | 'returned' | 'damaged';

export function AdminBooksPage() {
  const { user } = useAppSelector((state) => state.auth);
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<BookStatus>('all');

  // Determine active tab from URL
  const getActiveTab = (): AdminTab => {
    if (location.pathname.includes('/admin/borrowed')) return 'borrowed';
    if (location.pathname.includes('/admin/users')) return 'users';
    return 'books';
  };

  const activeTab = getActiveTab();

  // Fetch books
  const { data, isLoading, error } = useQuery({
    queryKey: ['admin-books', searchQuery],
    queryFn: () =>
      booksApi.getBooks({
        q: searchQuery || undefined,
        limit: 100,
      }),
  });

  // Filter books by status (this would ideally come from API)
  const filteredBooks = data?.books || [];

  const handlePreview = (book: Book) => {
    navigate(`/admin/books/${book.id}/preview`);
  };

  const handleEdit = (book: Book) => {
    navigate(`/admin/books/${book.id}/edit`);
  };

  const handleDelete = (book: Book) => {
    if (confirm(`Are you sure you want to delete "${book.title}"?`)) {
      // TODO: Implement delete functionality
      console.log('Delete book:', book.id);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <AdminHeader userName={user?.name} />

      <main className="flex-1 shadow-page">
        <div className="container mx-auto px-4 md:px-6 py-8">
          {/* Tabs */}
          <div className="flex gap-2 mb-8 bg-gray-100 p-1 rounded-lg w-fit">
            <Link
              to="/admin/borrowed"
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'borrowed'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Borrowed List
            </Link>
            <Link
              to="/admin/users"
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'users'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              User
            </Link>
            <Link
              to="/admin/books"
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'books'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Book List
            </Link>
          </div>

          {/* Page Title and Add Button */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Book List</h1>
            <Button
              onClick={() => navigate('/admin/books/add')}
              className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold"
            >
              Add Book
            </Button>
          </div>

          {/* Search Bar */}
          <div className="max-w-md mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search book"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12"
              />
            </div>
          </div>

          {/* Status Filters */}
          <div className="flex gap-2 mb-8">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                statusFilter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-white'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('available')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                statusFilter === 'available'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-white'
              }`}
            >
              Available
            </button>
            <button
              onClick={() => setStatusFilter('borrowed')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                statusFilter === 'borrowed'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-white'
              }`}
            >
              Borrowed
            </button>
            <button
              onClick={() => setStatusFilter('returned')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                statusFilter === 'returned'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-white'
              }`}
            >
              Returned
            </button>
            <button
              onClick={() => setStatusFilter('damaged')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                statusFilter === 'damaged'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-white'
              }`}
            >
              Damaged
            </button>
          </div>

          {/* Books List */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-blue-600" />
              <p className="mt-4 text-gray-600">Loading books...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600">Failed to load books</p>
            </div>
          ) : filteredBooks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No books found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBooks.map((book) => (
                <BookListItem
                  key={book.id}
                  book={book}
                  onPreview={handlePreview}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
