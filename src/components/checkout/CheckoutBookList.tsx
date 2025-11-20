import { Badge } from '@/components/ui/badge';
import type { Book } from '@/types/api';

interface CheckoutBookListProps {
  books: Book[];
}

export function CheckoutBookList({ books }: CheckoutBookListProps) {
  return (
    <div className="mb-6 md:mb-8">
      <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-4 md:mb-6">Book List</h2>

      <div className="space-y-4 md:space-y-5">
        {books.map((book) => (
          <div key={book.id} className="flex gap-3 md:gap-4">
            {/* Book Cover */}
            <div className="w-16 h-24 md:w-20 md:h-28 shrink-0">
              {book.coverImage ? (
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-full object-cover rounded-md"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 rounded-md flex items-center justify-center">
                  <span className="text-xs text-blue-900 font-semibold text-center px-2">
                    {book.title}
                  </span>
                </div>
              )}
            </div>

            {/* Book Info */}
            <div className="flex-1 min-w-0">
              <Badge className="mb-2 bg-transparent text-xs md:text-sm font-semibold text-neutral-950 border border-neutral-300 px-2 md:px-3 py-0.5 md:py-1 rounded-md hover:bg-transparent">
                {book.category.name}
              </Badge>
              <h3 className="font-bold text-base md:text-lg text-gray-900 mb-1">{book.title}</h3>
              <p className="text-sm md:text-base text-gray-600">{book.author.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
