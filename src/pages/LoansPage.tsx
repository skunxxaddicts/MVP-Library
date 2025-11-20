import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LoanItem } from '@/components/loans/LoanItem';
import { ProfileTab } from '@/components/profile/ProfileTab';
import { ReviewsTab } from '@/components/reviews/ReviewsTab';
import { ReviewModal } from '@/components/reviews/ReviewModal';
import { useAppSelector } from '@/store/hooks';
import { loansApi } from '@/lib/api/loans';
import { reviewsApi } from '@/lib/api/reviews';
import type { Loan } from '@/types/api';

type LoanStatus = 'all' | 'BORROWED' | 'RETURNED' | 'LATE';
type Tab = 'profile' | 'borrowed' | 'reviews';

export function LoansPage() {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabFromUrl = (searchParams.get('tab') as Tab) || 'borrowed';
  const [activeTab, setActiveTab] = useState<Tab>(tabFromUrl);

  // Sync activeTab with URL params
  useEffect(() => {
    setActiveTab(tabFromUrl);
  }, [tabFromUrl]);
  const [statusFilter, setStatusFilter] = useState<LoanStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);

  // Fetch loans
  const { data, isLoading, error } = useQuery({
    queryKey: ['loans', statusFilter === 'all' ? undefined : statusFilter],
    queryFn: () =>
      loansApi.getMyLoans(
        statusFilter === 'all' ? {} : { status: statusFilter }
      ),
  });

  // Fetch all loans for statistics (without filters)
  const { data: allLoansData } = useQuery({
    queryKey: ['loans'],
    queryFn: () => loansApi.getMyLoans({}),
  });

  // Fetch reviews for statistics
  const { data: reviewsData } = useQuery({
    queryKey: ['my-reviews'],
    queryFn: () => reviewsApi.getMyReviews(),
  });

  // Calculate statistics
  const totalBorrowed = allLoansData?.pagination.total || 0;
  const currentlyBorrowed = allLoansData?.loans.filter((loan) => loan.status === 'BORROWED').length || 0;
  const totalReviews = reviewsData?.pagination.total || 0;

  // Filter loans by search query
  const filteredLoans = data?.loans.filter((loan) =>
    loan.book.title.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  // Review mutation
  const reviewMutation = useMutation({
    mutationFn: (data: { bookId: number; rating: number; review: string }) =>
      reviewsApi.createReview({
        bookId: data.bookId,
        star: data.rating,
        comment: data.review,
      }),
    onSuccess: () => {
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['reviews'] });
      queryClient.invalidateQueries({ queryKey: ['book', selectedLoan?.book.id] });

      // Show success toast
      toast.success('Review submitted successfully!', {
        description: 'Thank you for sharing your thoughts',
      });

      // Close modal and reset
      setIsReviewModalOpen(false);
      setSelectedLoan(null);
    },
    onError: () => {
      toast.error('Failed to submit review', {
        description: 'Please try again later',
      });
    },
  });

  const handleReview = (loan: Loan) => {
    setSelectedLoan(loan);
    setIsReviewModalOpen(true);
  };

  const handleReviewSubmit = (rating: number, review: string) => {
    if (!selectedLoan) return;

    reviewMutation.mutate({
      bookId: selectedLoan.book.id,
      rating,
      review,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header isAuthenticated={isAuthenticated} userName={user?.name} />

      <main className="flex-1 shadow-page">
        <div className="container mx-auto px-4 md:px-6 py-4 md:py-8">
          {/* Tabs */}
          <div className="bg-neutral-100 rounded-2xl p-2 mb-6 flex gap-2 md:bg-[#F5F5F5] md:rounded-2xl md:w-[557px] md:h-[56px] md:p-2 md:gap-2 md:mb-8 md:items-center">
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex-1 md:flex-none px-4 py-3 font-semibold rounded-xl md:rounded-2xl text-sm md:text-base transition-colors ${
                activeTab === 'profile'
                  ? 'bg-white text-neutral-950 shadow-sm md:w-[175px] md:h-[40px] md:py-0'
                  : 'text-neutral-600 md:w-[175px] md:h-[40px] md:py-0 md:bg-[#F5F5F5] border-0'
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setActiveTab('borrowed')}
              className={`flex-1 md:flex-none px-4 py-3 font-semibold rounded-xl md:rounded-2xl text-sm md:text-base transition-colors ${
                activeTab === 'borrowed'
                  ? 'bg-white text-neutral-950 shadow-sm md:w-[175px] md:h-[40px] md:py-0'
                  : 'text-neutral-600 md:w-[175px] md:h-[40px] md:py-0 md:bg-[#F5F5F5] border-0'
              }`}
            >
              Borrowed List
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`flex-1 md:flex-none px-4 py-3 font-semibold rounded-xl md:rounded-2xl text-sm md:text-base transition-colors ${
                activeTab === 'reviews'
                  ? 'bg-white text-neutral-950 shadow-sm md:w-[175px] md:h-[40px] md:py-0'
                  : 'text-neutral-600 md:w-[175px] md:h-[40px] md:py-0 md:bg-[#F5F5F5] border-0'
              }`}
            >
              Reviews
            </button>
          </div>

          {/* Borrowed List Tab Content */}
          {activeTab === 'borrowed' && (
            <>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">
                Borrowed List
              </h1>

              {/* Search Bar */}
              <div className="mb-4 md:mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search book"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-10 md:h-12 text-sm md:text-base rounded-lg"
                  />
                </div>
              </div>

              {/* Status Filters */}
              <div className="flex gap-2 mb-6 md:mb-8 overflow-x-auto pb-2">
                <button
                  onClick={() => setStatusFilter('all')}
                  className={`px-4 md:px-6 py-2 rounded-full font-medium text-sm md:text-base whitespace-nowrap transition-colors ${
                    statusFilter === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-white'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setStatusFilter('BORROWED')}
                  className={`px-4 md:px-6 py-2 rounded-full font-medium text-sm md:text-base whitespace-nowrap transition-colors ${
                    statusFilter === 'BORROWED'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-white'
                  }`}
                >
                  Active
                </button>
                <button
                  onClick={() => setStatusFilter('RETURNED')}
                  className={`px-4 md:px-6 py-2 rounded-full font-medium text-sm md:text-base whitespace-nowrap transition-colors ${
                    statusFilter === 'RETURNED'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-white'
                  }`}
                >
                  Returned
                </button>
                <button
                  onClick={() => setStatusFilter('LATE')}
                  className={`px-4 md:px-6 py-2 rounded-full font-medium text-sm md:text-base whitespace-nowrap transition-colors ${
                    statusFilter === 'LATE'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-white'
                  }`}
                >
                  Overdue
                </button>
              </div>

              {/* Loans List */}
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
                  <p className="text-sm md:text-base text-gray-600">No borrowed books found</p>
                </div>
              ) : (
                <div className="space-y-0 md:space-y-4">
                  {filteredLoans.map((loan) => (
                    <LoanItem key={loan.id} loan={loan} onReview={handleReview} />
                  ))}

                  {/* Load More Button */}
                  {data && data.loans.length < data.pagination.total && (
                    <div className="flex justify-center pt-4">
                      <Button
                        variant="outline"
                        className="px-8 py-3 rounded-full"
                      >
                        Load More
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && user && (
            <ProfileTab
              user={user}
              totalBorrowed={totalBorrowed}
              currentlyBorrowed={currentlyBorrowed}
              totalReviews={totalReviews}
            />
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <ReviewsTab />
          )}
        </div>
      </main>

      <Footer />

      {/* Review Modal */}
      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onSubmit={handleReviewSubmit}
        isLoading={reviewMutation.isPending}
      />
    </div>
  );
}
