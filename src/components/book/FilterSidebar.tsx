interface FilterSidebarProps {
  selectedCategory: string | null;
  selectedRating: number | null;
  onCategoryChange: (category: string) => void;
  onRatingChange: (rating: number) => void;
}

const CATEGORIES = ['Fiction', 'Non-fiction', 'Self-Improve', 'Finance', 'Science', 'Education'];
const RATINGS = [5, 4, 3, 2, 1];

export function FilterSidebar({
  selectedCategory,
  selectedRating,
  onCategoryChange,
  onRatingChange,
}: FilterSidebarProps) {
  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="lg:bg-white lg:rounded-lg lg:p-6 lg:shadow-sm lg:sticky lg:top-24">
        {/* Category Filter */}
        <div className="mb-6 lg:mb-8 pb-6 lg:pb-8 border-b border-neutral-300 lg:mx-[-24px] lg:px-6">
          <h2 className="hidden lg:block text-lg font-bold text-gray-900 mb-4">FILTER</h2>
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Category</h3>
          <div className="space-y-2">
            {CATEGORIES.map((category) => (
              <label key={category} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategory === category}
                  onChange={() => onCategoryChange(category)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-3 text-sm text-gray-700">{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Rating Filter */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Rating</h3>
          <div className="space-y-2">
            {RATINGS.map((rating) => (
              <label key={rating} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedRating === rating}
                  onChange={() => onRatingChange(rating)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-3 text-sm text-gray-700 flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  {rating}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
