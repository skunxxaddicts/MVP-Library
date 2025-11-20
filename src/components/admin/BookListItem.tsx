import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Book } from '@/types/api';

interface BookListItemProps {
  book: Book;
  onPreview: (book: Book) => void;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
}

export function BookListItem({
  book,
  onPreview,
  onEdit,
  onDelete,
}: BookListItemProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 flex items-center gap-6">
      {/* Book Cover */}
      <div className="w-24 h-32 shrink-0">
        {book.coverImage ? (
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full h-full object-cover rounded"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 rounded flex items-center justify-center">
            <span className="text-xs text-blue-900 font-semibold text-center px-2">
              {book.title}
            </span>
          </div>
        )}
      </div>

      {/* Book Info */}
      <div className="flex-1 min-w-0">
        <Badge className="mb-2 text-xs">{book.category.name}</Badge>
        <h3 className="text-lg font-bold text-gray-900 mb-1">{book.title}</h3>
        <p className="text-sm text-gray-600 mb-2">{book.author.name}</p>
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-semibold text-gray-900">
            {book.rating.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3 shrink-0">
        <Button
          variant="outline"
          onClick={() => onPreview(book)}
          className="px-6 rounded-full"
        >
          Preview
        </Button>
        <Button
          variant="outline"
          onClick={() => onEdit(book)}
          className="px-6 rounded-full"
        >
          Edit
        </Button>
        <Button
          variant="outline"
          onClick={() => onDelete(book)}
          className="px-6 rounded-full text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
        >
          Delete
        </Button>
      </div>
    </div>
  );
}
