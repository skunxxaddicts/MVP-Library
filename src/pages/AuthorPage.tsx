import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAppSelector } from '@/store/hooks';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AuthorProfile } from '@/components/author/AuthorProfile';
import { BookGrid } from '@/components/book/BookGrid';
import { authorsApi } from '@/lib/api/authors';

export function AuthorPage() {
  const { authorId } = useParams<{ authorId: string }>();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  // Fetch author with their books
  const { data: authorData, isLoading, error } = useQuery({
    queryKey: ['author', authorId, 'books'],
    queryFn: () => authorsApi.getAuthorWithBooks(authorId!),
    enabled: isAuthenticated && !!authorId,
  });

  const author = authorData?.author;
  const books = authorData?.books || [];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header isAuthenticated={isAuthenticated} userName={user?.name} />

      <main className="flex-1 shadow-page">
        <div className="container mx-auto px-4 md:px-6 py-4 md:py-8">
          {/* Author Profile */}
          {author && (
            <AuthorProfile
              author={{
                ...author,
                bookCount: books.length,
              }}
            />
          )}

          {/* Book List Heading */}
          <h1 className="text-xl md:text-display-sm font-bold text-neutral-950 mb-4 md:mb-8">Book List</h1>

          {/* Books Grid */}
          <BookGrid
            books={books}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
