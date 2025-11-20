import { useQuery } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Share2 } from 'lucide-react';
import { AdminHeader } from '@/components/layout/AdminHeader';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAppSelector } from '@/store/hooks';
import { booksApi } from '@/lib/api/books';

export function AdminBookPreviewPage() {
  const { user } = useAppSelector((state) => state.auth);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Fetch book details
  const { data: book, isLoading, error } = useQuery({
    queryKey: ['book', id],
    queryFn: () => booksApi.getBookById(id!),
    enabled: !!id,
  });

  const handleShare = () => {
    // TODO: Implement share functionality
    console.log('Share book:', book?.id);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <AdminHeader userName={user?.name} />
        <main className="flex-1 flex items-center justify-center shadow-page">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-blue-600" />
            <p className="mt-4 text-gray-600">Loading book details...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <AdminHeader userName={user?.name} />
        <main className="flex-1 flex items-center justify-center shadow-page">
          <div className="text-center">
            <p className="text-red-600">Failed to load book details</p>
            <Button
              onClick={() => navigate('/admin/books')}
              className="mt-4"
            >
              Go Back
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <AdminHeader userName={user?.name} />

      <main className="flex-1 shadow-page">
        <div className="container mx-auto px-4 md:px-6 py-8">
          {/* Back Button and Title */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigate('/admin/books')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-3xl font-bold text-gray-900">Preview Book</h1>
          </div>

          {/* Book Details */}
          <div className="flex gap-12">
            {/* Book Cover */}
            <div className="w-80 shrink-0">
              {book.coverImage ? (
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full rounded-lg shadow-lg"
                />
              ) : (
                <div className="w-full aspect-[2/3] bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg shadow-lg flex items-center justify-center">
                  <span className="text-2xl text-blue-900 font-semibold text-center px-8">
                    {book.title}
                  </span>
                </div>
              )}
            </div>

            {/* Book Information */}
            <div className="flex-1">
              <Badge className="mb-4 text-sm">{book.category.name}</Badge>

              <h2 className="text-4xl font-bold text-gray-900 mb-3">
                {book.title}
              </h2>

              <p className="text-xl text-gray-700 mb-4">{book.author.name}</p>

              <div className="flex items-center gap-1 mb-8">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="text-lg font-semibold text-gray-900">
                  {book.rating.toFixed(1)}
                </span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {book.publishedYear || 320}
                  </div>
                  <div className="text-sm text-gray-600">Page</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {book.reviewCount || 212}
                  </div>
                  <div className="text-sm text-gray-600">Rating</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {book.reviewCount || 179}
                  </div>
                  <div className="text-sm text-gray-600">Reviews</div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Description
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {book.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  className="h-12 px-8 rounded-full font-semibold"
                  onClick={() => navigate(`/books/${book.id}`)}
                >
                  Add to Cart
                </Button>
                <Button
                  className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold"
                  onClick={() => navigate(`/books/${book.id}`)}
                >
                  Borrow Book
                </Button>
                <button
                  onClick={handleShare}
                  className="p-3 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <Share2 className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
