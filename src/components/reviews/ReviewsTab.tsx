import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Input } from '@/components/ui/input';
import { ReviewItem } from './ReviewItem';
import { reviewsApi } from '@/lib/api/reviews';
import { booksApi } from '@/lib/api/books';

export function ReviewsTab() {
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch user's reviews from API
  const { data: reviewsData, isLoading, error } = useQuery({
    queryKey: ['myReviews'],
    queryFn: () => reviewsApi.getMyReviews(),
  });

  // Fetch books for each review to get book details
  const reviews = reviewsData?.reviews || [];

  // Get unique book IDs from reviews
  const bookIds = useMemo(() => [...new Set(reviews.map(r => r.bookId))], [reviews]);

  // Fetch all books
  const { data: booksMap } = useQuery({
    queryKey: ['reviewBooks', bookIds],
    queryFn: async () => {
      const bookPromises = bookIds.map(id => booksApi.getBookById(String(id)));
      const books = await Promise.all(bookPromises);
      return books.reduce((acc, book) => {
        acc[book.id] = book;
        return acc;
      }, {} as Record<number, any>);
    },
    enabled: bookIds.length > 0,
  });

  // Transform API reviews to component format
  const transformedReviews = useMemo(() => {
    if (!booksMap) return [];

    return reviews.map(review => {
      const book = booksMap[review.bookId];
      return {
        id: String(review.id),
        bookTitle: book?.title || 'Unknown Book',
        bookAuthor: book?.author?.name || 'Unknown Author',
        bookCategory: book?.category?.name || 'Unknown Category',
        bookCover: book?.coverImage || null,
        rating: review.star,
        reviewText: review.comment,
        createdAt: new Date(review.createdAt).toLocaleDateString('en-US', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
    });
  }, [reviews, booksMap]);

  // Filter reviews by search query
  const filteredReviews = transformedReviews.filter(
    (review) =>
      review.bookTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.bookAuthor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Reviews</h1>

      {/* Search Bar */}
      <div className="max-w-lg mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search Reviews"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12"
          />
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-300"></div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="flex justify-center items-center py-20">
          <p className="text-accent-red text-md">Failed to load reviews. Please try again later.</p>
        </div>
      )}

      {/* Reviews List */}
      {!isLoading && !error && (
        <div className="bg-white rounded-lg p-6 shadow-sm">
          {filteredReviews.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">
                {searchQuery ? 'No reviews found matching your search' : 'No reviews yet'}
              </p>
            </div>
          ) : (
            <div>
              {filteredReviews.map((review) => (
                <ReviewItem
                  key={review.id}
                  bookTitle={review.bookTitle}
                  bookAuthor={review.bookAuthor}
                  bookCategory={review.bookCategory}
                  bookCover={review.bookCover}
                  rating={review.rating}
                  reviewText={review.reviewText}
                  createdAt={review.createdAt}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
