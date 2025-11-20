import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { SlidersHorizontal } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setSelectedCategory } from '@/store/slices/uiSlice';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FilterSidebar } from '@/components/book/FilterSidebar';
import { BookGrid } from '@/components/book/BookGrid';
import { Pagination } from '@/components/ui/pagination';
import { Button } from '@/components/ui/button';
import { booksApi } from '@/lib/api/books';

export function BookListPage() {
  const dispatch = useAppDispatch();
  const { searchQuery, selectedCategory, sortBy, sortOrder } = useAppSelector(
    (state) => state.ui
  );
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const ITEMS_PER_PAGE = 12;

  // Fetch books with filters
  const { data: booksData, isLoading, error } = useQuery({
    queryKey: ['books', { searchQuery, selectedCategory, sortBy, sortOrder, page }],
    queryFn: () =>
      booksApi.getBooks({
        q: searchQuery || undefined,
        category: selectedCategory || undefined,
        sortBy: sortBy,
        sortOrder: sortOrder,
        page: page,
        limit: ITEMS_PER_PAGE,
      }),
    enabled: isAuthenticated,
  });

  // Filter by rating (client-side for now)
  const filteredBooks = booksData?.books.filter((book) => {
    if (selectedRating === null) return true;
    return Math.floor(book.rating) >= selectedRating;
  }) || [];

  const handleCategoryChange = (category: string) => {
    if (selectedCategory === category) {
      dispatch(setSelectedCategory(null));
    } else {
      dispatch(setSelectedCategory(category));
    }
    setPage(1); // Reset to first page
  };

  const handleRatingChange = (rating: number) => {
    if (selectedRating === rating) {
      setSelectedRating(null);
    } else {
      setSelectedRating(rating);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header isAuthenticated={isAuthenticated} userName={user?.name} />

      <main className="flex-1 shadow-page">
        <div className="container mx-auto px-4 md:px-6 py-4 md:py-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Book List</h1>

          {/* Mobile Filter Button */}
          <div className="flex items-center justify-between mb-4 lg:hidden">
            <span className="text-sm font-bold text-neutral-950">FILTER</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="h-8 w-8"
            >
              <SlidersHorizontal className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
            {/* Filter Sidebar - Desktop */}
            <div className="hidden lg:block">
              <FilterSidebar
                selectedCategory={selectedCategory}
                selectedRating={selectedRating}
                onCategoryChange={handleCategoryChange}
                onRatingChange={handleRatingChange}
              />
            </div>

            {/* Filter Sidebar - Mobile Drawer */}
            {isFilterOpen && (
              <div className="lg:hidden">
                <div
                  className="fixed inset-0 bg-black bg-opacity-50 z-40"
                  onClick={() => setIsFilterOpen(false)}
                />
                <div className="fixed inset-y-0 left-0 w-3/4 max-w-sm bg-white z-50 overflow-y-auto">
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-bold">Filters</h2>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsFilterOpen(false)}
                      >
                        ✕
                      </Button>
                    </div>
                    <FilterSidebar
                      selectedCategory={selectedCategory}
                      selectedRating={selectedRating}
                      onCategoryChange={handleCategoryChange}
                      onRatingChange={handleRatingChange}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Books Grid */}
            <div className="flex-1">
              <BookGrid books={filteredBooks} isLoading={isLoading} error={error} />

              {/* Pagination */}
              {booksData && booksData.pagination.totalPages > 1 && (
                <div className="mt-6 md:mt-8">
                  <Pagination
                    currentPage={page}
                    totalPages={booksData.pagination.totalPages}
                    onPageChange={setPage}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
