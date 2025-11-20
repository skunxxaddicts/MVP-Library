import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useLocation } from 'react-router-dom';
import { AdminHeader } from '@/components/layout/AdminHeader';
import { UserTable } from '@/components/admin/UserTable';
import { useAppSelector } from '@/store/hooks';
import { usersApi } from '@/lib/api/users';

type AdminTab = 'borrowed' | 'users' | 'books';

export function AdminUsersPage() {
  const { user } = useAppSelector((state) => state.auth);
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const pageSize = 10;

  // Determine active tab from URL
  const getActiveTab = (): AdminTab => {
    if (location.pathname.includes('/admin/borrowed')) return 'borrowed';
    if (location.pathname.includes('/admin/books')) return 'books';
    return 'users';
  };

  const activeTab = getActiveTab();

  // Fetch users
  const { data, isLoading, error } = useQuery({
    queryKey: ['admin-users', currentPage, searchQuery],
    queryFn: () =>
      usersApi.getAllUsers({
        page: currentPage,
        limit: pageSize,
        search: searchQuery || undefined,
      }),
  });

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page on search
  };

  // Format users data for table
  const formattedUsers = data?.data.map((user) => ({
    ...user,
    phone: user.phone || '081234567890',
    createdAt: user.createdAt || new Date().toISOString(),
  })) || [];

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
          <h1 className="text-3xl font-bold text-gray-900 mb-8">User</h1>

          {/* User Table */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-blue-600" />
              <p className="mt-4 text-gray-600">Loading users...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600">Failed to load users</p>
            </div>
          ) : (
            <UserTable
              users={formattedUsers}
              totalUsers={data?.total || 0}
              currentPage={currentPage}
              pageSize={pageSize}
              onPageChange={handlePageChange}
              onSearch={handleSearch}
            />
          )}
        </div>
      </main>
    </div>
  );
}
