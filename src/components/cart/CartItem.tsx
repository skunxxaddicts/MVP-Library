import { Badge } from '@/components/ui/badge';
import type { Book } from '@/types/api';

interface CartItemProps {
  book: Book;
  selected: boolean;
  onToggle: () => void;
  isLast?: boolean;
}

export function CartItem({ book, selected, onToggle, isLast = false }: CartItemProps) {
  return (
    <div className={`flex items-start gap-3 md:gap-4 py-4 ${!isLast ? 'border-b border-gray-200' : ''}`}>
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={selected}
        onChange={onToggle}
        className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1"
      />

      {/* Book Cover */}
      <div className="w-20 h-28 md:w-24 md:h-32 shrink-0">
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
        <h3 className="font-bold text-base md:text-lg text-gray-900 mb-1">
          {book.title}
        </h3>
        <p className="text-sm md:text-base text-gray-600">{book.author.name}</p>
      </div>
    </div>
  );
}
