import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { BookCard } from './BookCard';
import { Button } from '@/components/ui/button';
import { booksApi } from '@/lib/api/books';

export function Recommendations() {
  // Fetch recommended books from API
  const { data: books = [], isLoading, error } = useQuery({
    queryKey: ['recommendedBooks'],
    queryFn: () => booksApi.getRecommendedBooks('rating', 10),
  });

  return (
    <section className="my-6 md:my-12">
      <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-8">Recommendation</h2>

      {/* Loading State */}
      {isLoading && (
        <div className="flex justify-center items-center py-12 md:py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-300"></div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="flex justify-center items-center py-12 md:py-20">
          <p className="text-accent-red text-sm md:text-md">Failed to load recommendations. Please try again later.</p>
        </div>
      )}

      {/* Book Grid */}
      {!isLoading && !error && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-6">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>

          {/* View All Books Button */}
          <div className="flex justify-center mt-6 md:mt-8">
            <Link to="/books">
              <Button variant="outline" size="lg" width="xl">
                Load More
              </Button>
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
