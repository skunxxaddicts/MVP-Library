import { Star } from 'lucide-react';
// import type { Book } from '@/types/api';

interface ReviewItemProps {
  bookTitle: string;
  bookAuthor: string;
  bookCategory: string;
  bookCover: string | null;
  rating: number;
  reviewText: string;
  createdAt: string;
}

export function ReviewItem({
  bookTitle,
  bookAuthor,
  bookCategory,
  bookCover,
  rating,
  reviewText,
  createdAt,
}: ReviewItemProps) {
  return (
    <div className="border-b border-gray-100 pb-6 mb-6 last:border-0">
      {/* Date */}
      <p className="text-sm text-gray-600 mb-4">{createdAt}</p>

      {/* Book Info */}
      <div className="flex gap-4 mb-4">
        {/* Book Cover */}
        <div className="w-16 h-24 shrink-0">
          {bookCover ? (
            <img
              src={bookCover}
              alt={bookTitle}
              className="w-full h-full object-cover rounded"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 rounded flex items-center justify-center">
              <span className="text-xs text-blue-900 font-semibold text-center px-2">
                {bookTitle}
              </span>
            </div>
          )}
        </div>

        {/* Book Details */}
        <div>
          <p className="text-xs text-gray-600 mb-1">{bookCategory}</p>
          <h3 className="font-bold text-gray-900 mb-1">{bookTitle}</h3>
          <p className="text-sm text-gray-600">{bookAuthor}</p>
        </div>
      </div>

      {/* Rating */}
      <div className="flex gap-1 mb-3">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-5 h-5 ${
              star <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'fill-gray-300 text-gray-300'
            }`}
          />
        ))}
      </div>

      {/* Review Text */}
      <p className="text-sm text-gray-700 leading-relaxed">{reviewText}</p>
    </div>
  );
}
