import { BookCard } from './BookCard';
import type { Book } from '@/types/api';

interface BookGridProps {
  books: Book[];
  isLoading?: boolean;
  error?: Error | null;
}

export function BookGrid({ books, isLoading, error }: BookGridProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12 md:py-20">
        <div className="text-sm md:text-lg text-gray-600">Loading books...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12 md:py-20">
        <div className="text-sm md:text-lg text-red-600">
          Failed to load books. Please try again.
        </div>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="flex items-center justify-center py-12 md:py-20">
        <div className="text-sm md:text-lg text-gray-600">
          No books found. Try adjusting your filters.
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
      {books.map((book: Book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
