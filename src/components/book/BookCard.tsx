import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import type { Book } from '@/types/api';

type BookCardProps =
  | {
      book: Book;
      id?: never;
      title?: never;
      author?: never;
      rating?: never;
      coverImage?: never;
      coverUrl?: never;
    }
  | {
      book?: never;
      id: number | string;
      title: string;
      author: string | { id: number; name: string };
      rating: number;
      coverImage?: string | null;
      coverUrl?: string;
    };

export function BookCard(props: BookCardProps) {
  // Extract properties from either book object or individual props
  const id = props.book?.id ?? props.id;
  const title = props.book?.title ?? props.title;
  const author = props.book?.author ?? props.author;
  const rating = props.book?.rating ?? props.rating;
  const coverImage = props.book?.coverImage ?? props.coverImage;
  const coverUrl = props.coverUrl;

  const authorName = typeof author === 'string' ? author : author?.name ?? '';
  const authorId = typeof author === 'object' ? author?.id : null;
  const bookCover = coverImage || coverUrl;

  return (
    <Link to={`/books/${id}`} className="block">
      <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow border-0 rounded-xl md:rounded-2xl p-0">
      {/* Book Cover */}
      <div className="aspect-[2/3] bg-neutral-100 relative overflow-hidden">
        {bookCover ? (
          <img
            src={bookCover}
            alt={title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4">
            <p className="text-center text-xs md:text-sm font-semibold text-neutral-600">
              {title}
            </p>
          </div>
        )}
      </div>

      {/* Book Info */}
      <div className="p-2 md:p-3">
        <h3 className="font-bold text-sm md:text-lg text-neutral-900 line-clamp-2 mb-1">{title}</h3>

        {authorId ? (
          <Link
            to={`/authors/${authorId}`}
            onClick={(e) => e.stopPropagation()}
            className="text-xs md:text-md font-medium text-neutral-700 hover:text-primary-300 transition-colors mb-1 md:mb-2 block w-fit"
          >
            {authorName}
          </Link>
        ) : (
          <p className="text-xs md:text-md font-medium text-neutral-700 mb-1 md:mb-2">{authorName}</p>
        )}

        {/* Rating */}
        <div className="flex items-center gap-1">
          <img
            src="/Star.svg"
            alt="Star"
            className="h-4 w-4 md:h-6 md:w-6"
          />
          <span className="text-xs md:text-md font-semibold text-neutral-900">{rating}</span>
        </div>
      </div>
    </Card>
    </Link>
  );
}
