import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';
import { AdminHeader } from '@/components/layout/AdminHeader';
import { BorrowedListItem } from '@/components/admin/BorrowedListItem';
import { Input } from '@/components/ui/input';
import { useAppSelector } from '@/store/hooks';
import { loansApi } from '@/lib/api/loans';

type AdminTab = 'borrowed' | 'users' | 'books';
type LoanStatus = 'all' | 'BORROWED' | 'RETURNED' | 'OVERDUE';

export function AdminBorrowedListPage() {
  const { user } = useAppSelector((state) => state.auth);
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<LoanStatus>('all');

  // Determine active tab from URL
  const getActiveTab = (): AdminTab => {
    if (location.pathname.includes('/admin/borrowed')) return 'borrowed';
    if (location.pathname.includes('/admin/users')) return 'users';
    return 'books';
  };

  const activeTab = getActiveTab();

  // Fetch all loans (admin view)
  const { data, isLoading, error } = useQuery({
    queryKey: ['admin-loans', statusFilter === 'all' ? undefined : statusFilter],
    queryFn: () =>
      loansApi.getAllLoans(
        statusFilter === 'all' ? {} : { status: statusFilter }
      ),
  });

  // Filter loans by search query
  const filteredLoans = data?.loans.filter((loan) =>
    loan.book.title.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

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

          {/* Page Title */}
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Borrowed List
          </h1>

          {/* Search Bar */}
          <div className="max-w-lg mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search"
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
              onClick={() => setStatusFilter('BORROWED')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                statusFilter === 'BORROWED'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-white'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setStatusFilter('RETURNED')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                statusFilter === 'RETURNED'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-white'
              }`}
            >
              Returned
            </button>
            <button
              onClick={() => setStatusFilter('OVERDUE')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                statusFilter === 'OVERDUE'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-white'
              }`}
            >
              Overdue
            </button>
          </div>

          {/* Borrowed List */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-blue-600" />
              <p className="mt-4 text-gray-600">Loading borrowed books...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600">Failed to load borrowed books</p>
            </div>
          ) : filteredLoans.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No borrowed books found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredLoans.map((loan) => (
                <BorrowedListItem key={loan.id} loan={loan} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
