import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { booksApi } from '@/lib/api/books';

export function PopularAuthors() {
  // Fetch popular authors from API
  const { data: authors = [], isLoading, error } = useQuery({
    queryKey: ['popularAuthors'],
    queryFn: () => booksApi.getPopularAuthors(4),
  });

  return (
    <section className="my-12">
      <h2 className="text-display-sm font-bold mb-8">Popular Authors</h2>

      {/* Loading State */}
      {isLoading && (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-300"></div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="flex justify-center items-center py-20">
          <p className="text-accent-red text-md">Failed to load authors. Please try again later.</p>
        </div>
      )}

      {/* Authors Grid */}
      {!isLoading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {authors.map((author) => (
            <Link key={author.id} to={`/authors/${author.id}`}>
              <Card className="p-4 flex flex-row items-center gap-4 cursor-pointer hover:shadow-lg transition-shadow border-0">
                <Avatar className="h-20 w-20 shrink-0">
                  <AvatarImage src={author.avatar} alt={author.name} />
                  <AvatarFallback className="bg-primary-300 text-white text-lg">
                    {author.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>

                <div className="flex flex-col">
                  <h3 className="font-bold text-md text-neutral-900 mb-1">
                    {author.name}
                  </h3>

                  <div className="flex items-center gap-1.5 text-neutral-950">
                    <img
                      src="/Book.svg"
                      alt="Book icon"
                      className="h-6 w-6"
                    />
                    <span className="text-md font-medium">
                      {author.bookCount || 0} books
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
