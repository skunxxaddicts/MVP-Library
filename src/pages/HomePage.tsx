import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/layout/Hero';
import { Categories } from '@/components/layout/Categories';
import { Recommendations } from '@/components/book/Recommendations';
import { PopularAuthors } from '@/components/author/PopularAuthors';
import { Footer } from '@/components/layout/Footer';
import { useAppSelector } from '@/store/hooks';

export function HomePage() {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header isAuthenticated={isAuthenticated} userName={user?.name} />

      <main className="flex-1 shadow-page">
        <div className="container mx-auto px-4 md:px-6 py-4 md:py-6">
          <Hero />
          <Categories />
          <Recommendations />
          <PopularAuthors />
        </div>
      </main>

      <Footer />
    </div>
  );
}
