import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAppDispatch } from '@/store/hooks';
import { setSelectedCategory } from '@/store/slices/uiSlice';
import { booksApi } from '@/lib/api/books';

// Map category names to icon paths
const getCategoryIcon = (categoryName: string): string => {
  const iconMap: Record<string, string> = {
    'Fiction': '/fiction.svg',
    'Sci-Fi': '/science.svg',
    'Business': '/finance.svg',
    'Self-Help': '/improvement.svg',
    'Technology': '/science.svg',
    'Non-Fiction': '/nonfiction.svg',
    'Education': '/education.svg',
  };

  return iconMap[categoryName] || '/education.svg'; // default icon
};

export function Categories() {
  const dispatch = useAppDispatch();

  // Fetch categories from API
  const { data: categories = [], isLoading, error } = useQuery({
    queryKey: ['categories'],
    queryFn: () => booksApi.getCategories(),
  });

  const handleCategoryClick = (categoryName: string) => {
    dispatch(setSelectedCategory(categoryName));
  };

  return (
    <div className="mb-8 md:mb-12">
      {/* Categories Grid */}
      {!isLoading && !error && (
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to="/books"
              onClick={() => handleCategoryClick(category.name)}
              className="flex flex-col items-center"
            >
              <div className="w-full aspect-[3/2] bg-white rounded-xl md:rounded-2xl flex flex-col items-center justify-between p-3 md:p-4 cursor-pointer shadow-sm hover:shadow-lg transition-all hover:scale-105">
                <img
                  src={getCategoryIcon(category.name)}
                  alt={category.name}
                  className="w-full h-full object-contain"
                />
                <p className="text-sm md:text-md font-semibold text-neutral-950 text-left mt-2 w-full">
                  {category.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="flex justify-center items-center py-12 md:py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-300"></div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="flex justify-center items-center py-12 md:py-20">
          <p className="text-accent-red text-sm md:text-md">Failed to load categories. Please try again later.</p>
        </div>
      )}
    </div>
  );
}
