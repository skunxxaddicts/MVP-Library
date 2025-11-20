import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Share2 } from 'lucide-react';
import { toast } from 'sonner';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookStats } from '@/components/book/BookStats';
import { ReviewCard } from '@/components/book/ReviewCard';
import { BookCard } from '@/components/book/BookCard';
import { booksApi } from '@/lib/api/books';
import { reviewsApi } from '@/lib/api/reviews';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addToCart } from '@/store/slices/cartSlice';
import type { Book } from '@/types/api';

const REVIEWS_PER_PAGE = 6;
const RELATED_BOOKS_LIMIT = 5;

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [reviewsPage, setReviewsPage] = useState(1);
  const { items: cartItems } = useAppSelector((state) => state.cart);
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  // Fetch book details
  const { data: book, isLoading: isLoadingBook } = useQuery({
    queryKey: ['book', id],
    queryFn: () => booksApi.getBookById(id!),
    enabled: !!id,
  });

  // Fetch book reviews
  const { data: reviewsData, isLoading: isLoadingReviews } = useQuery({
    queryKey: ['reviews', id, reviewsPage],
    queryFn: () =>
      reviewsApi.getBookReviews(id!, {
        page: reviewsPage,
        limit: REVIEWS_PER_PAGE,
      }),
    enabled: !!id,
  });

  // Fetch related books from the same category
  const { data: relatedBooks } = useQuery({
    queryKey: ['relatedBooks', book?.categoryId],
    queryFn: async () => {
      // Use the books endpoint with categoryId filter
      const books = await booksApi.getRecommendedBooks('rating', RELATED_BOOKS_LIMIT + 1, book!.categoryId);
      return { books };
    },
    enabled: !!book?.categoryId,
  });

  if (isLoadingBook) {
    return (
      <div className="min-h-screen bg-white">
        <Header isAuthenticated={isAuthenticated} userName={user?.name} />
        <div className="flex items-center justify-center py-20">
          <div className="text-lg text-gray-600">Loading...</div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-white">
        <Header isAuthenticated={isAuthenticated} userName={user?.name} />
        <div className="flex flex-col items-center justify-center py-20">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Book not found
          </h1>
          <Link to="/">
            <Button>Return to Home</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Category', href: `/category/${book.category.name}` },
    { label: book.title },
  ];

  // Check if book is already in cart
  const isInCart = cartItems.some((item) => item.book.id === book.id);

  const handleAddToCart = () => {
    if (!isInCart) {
      dispatch(addToCart(book));
      toast.success('Added to cart', {
        description: `"${book.title}" has been added to your cart`,
      });
    } else {
      toast.info('Already in cart', {
        description: `"${book.title}" is already in your cart`,
      });
    }
    // Navigate to cart after adding
    navigate('/cart');
  };

  // Filter out the current book from related books
  const filteredRelatedBooks =
    relatedBooks?.books
      .filter((b: Book) => b.id !== book.id)
      .slice(0, RELATED_BOOKS_LIMIT) || [];

  const hasMoreReviews = reviewsData
    ? reviewsPage < reviewsData.pagination.totalPages
    : false;

  return (
    <div className="min-h-screen bg-white">
      <Header isAuthenticated={isAuthenticated} userName={user?.name} />

      {/* Main Content */}
      <main className="container mx-auto px-4 md:px-6 py-4 md:py-6 pb-24 lg:pb-6 shadow-page">
        {/* Breadcrumb */}
        <Breadcrumb items={breadcrumbItems} className="mb-4 md:mb-6" />

        {/* Book Details Section */}
        <div className="flex flex-col lg:grid lg:grid-cols-[400px_1fr] gap-6 md:gap-12 mb-12">
          {/* Book Cover */}
          <div className="flex justify-center lg:justify-start">
            <div className="w-full max-w-sm lg:max-w-none">
              {book.coverImage ? (
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-auto rounded-xl md:rounded-2xl object-cover"
                />
              ) : (
                <div className="w-full aspect-[2/3] bg-blue-200 rounded-xl md:rounded-2xl flex items-center justify-center p-8">
                  <h2 className="text-2xl font-bold text-blue-900 text-center">
                    {book.title}
                  </h2>
                </div>
              )}
            </div>
          </div>

          {/* Book Info */}
          <div className="flex flex-col">
            <Badge className="w-fit mb-3 md:mb-4 bg-transparent text-xs md:text-sm font-semibold text-neutral-950 border border-neutral-300 px-3 md:px-4 py-1 rounded-md hover:bg-transparent">
              {book.category.name}
            </Badge>

            <h1 className="text-2xl md:text-display-md font-bold text-neutral-950 mb-2">
              {book.title}
            </h1>

            <Link
              to={`/authors/${book.author.id}`}
              className="text-sm md:text-md text-neutral-700 mb-3 hover:text-primary-300 transition-colors w-fit font-medium"
            >
              {book.author.name}
            </Link>

            <div className="flex items-center gap-1 mb-4 md:mb-6">
              <img src="/Star.svg" alt="Star" className="h-5 w-5 md:h-6 md:w-6" />
              <span className="text-lg md:text-xl font-bold text-neutral-950">{book.rating}</span>
            </div>

            {/* Stats */}
            <BookStats
              pageCount={320}
              ratingCount={212}
              reviewCount={book.reviewCount}
              className="mb-6 md:mb-8 pb-6 md:pb-8 border-b border-neutral-200"
            />

            {/* Description */}
            <div className="mb-6 md:mb-8">
              <h2 className="text-lg md:text-xl font-bold text-neutral-950 mb-3">
                Description
              </h2>
              <p className="text-sm md:text-md text-neutral-700 leading-relaxed">
                {book.description}
              </p>
            </div>

            {/* Action Buttons - Desktop */}
            <div className="hidden lg:flex gap-3 mt-auto">
              <Button
                size="lg"
                onClick={handleAddToCart}
                variant="outline"
                className="px-8"
              >
                Add to Cart
              </Button>
              <Button size="lg" className="px-8">
                Borrow Book
              </Button>
              <Button size="icon" variant="outline" className="h-12 w-12">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Action Buttons - Fixed at bottom */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 p-4 flex gap-3 z-40 shadow-lg">
          <Button
            size="lg"
            onClick={handleAddToCart}
            variant="outline"
            className="flex-1"
          >
            Add to Cart
          </Button>
          <Button size="lg" className="flex-1">
            Borrow Book
          </Button>
          <Button size="icon" variant="outline" className="h-12 w-12 flex-shrink-0">
            <Share2 className="w-5 h-5" />
          </Button>
        </div>

        {/* Reviews Section */}
        <section className="mb-8 md:mb-12">
          <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
            <h2 className="text-xl md:text-display-sm font-bold text-neutral-950">Review</h2>
            <div className="flex items-center gap-1">
              <img src="/Star.svg" alt="Star" className="h-4 w-4 md:h-5 md:w-5" />
              <span className="text-sm md:text-lg font-bold text-neutral-950">{book.rating}</span>
            </div>
            <span className="text-xs md:text-sm text-neutral-600">
              ({book.reviewCount} Ulasan)
            </span>
          </div>

          {isLoadingReviews ? (
            <div className="text-center py-8 text-sm md:text-base text-gray-600">
              Loading reviews...
            </div>
          ) : reviewsData && reviewsData.reviews.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                {reviewsData.reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>

              {hasMoreReviews && (
                <div className="flex justify-center mt-4">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setReviewsPage((prev) => prev + 1)}
                    className="min-w-[200px]"
                  >
                    Load More
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-8 text-sm md:text-base text-gray-600">
              No reviews yet. Be the first to review this book!
            </div>
          )}
        </section>

        {/* Related Books Section */}
        {filteredRelatedBooks.length > 0 && (
          <section className="mb-8 md:mb-0">
            <h2 className="text-xl md:text-display-sm font-bold text-neutral-950 mb-4 md:mb-6">
              Related Books
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6">
              {filteredRelatedBooks.map((relatedBook: Book) => (
                <BookCard key={relatedBook.id} book={relatedBook} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
