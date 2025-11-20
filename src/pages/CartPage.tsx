import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import {
  toggleItemSelection,
  toggleSelectAll,
} from '@/store/slices/cartSlice';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartItem } from '@/components/cart/CartItem';
import { CartSummary } from '@/components/cart/CartSummary';

export function CartPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { items } = useAppSelector((state) => state.cart);
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  const selectedItems = items.filter((item) => item.selected);
  const allSelected = items.length > 0 && items.every((item) => item.selected);

  const handleBorrow = () => {
    if (selectedItems.length > 0) {
      navigate('/checkout');
    }
  };

  const handleToggleAll = () => {
    dispatch(toggleSelectAll());
  };

  const handleToggleItem = (bookId: number) => {
    dispatch(toggleItemSelection(bookId));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header isAuthenticated={isAuthenticated} userName={user?.name} />

      <main className="flex-1 pb-24 lg:pb-0 shadow-page">
        <div className="container mx-auto px-4 md:px-6 py-4 md:py-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8">My Cart</h1>

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 md:py-20">
              <div className="text-base md:text-lg text-gray-600 mb-4">
                Your cart is empty
              </div>
              <button
                onClick={() => navigate('/books')}
                className="text-blue-600 hover:underline"
              >
                Browse books
              </button>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
              {/* Cart Items */}
              <div className="flex-1">
                {/* Select All */}
                <div className="mb-4 md:mb-6">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={handleToggleAll}
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="ml-3 font-medium text-gray-900">
                      Select All
                    </span>
                  </label>
                </div>

                {/* Cart Items List */}
                <div className="space-y-0">
                  {items.map((item, index) => (
                    <CartItem
                      key={item.book.id}
                      book={item.book}
                      selected={item.selected}
                      onToggle={() => handleToggleItem(item.book.id)}
                      isLast={index === items.length - 1}
                    />
                  ))}
                </div>
              </div>

              {/* Cart Summary Sidebar - Desktop Only */}
              <div className="hidden lg:block w-80 shrink-0">
                <CartSummary
                  totalItems={items.length}
                  selectedCount={selectedItems.length}
                  onBorrow={handleBorrow}
                />
              </div>
            </div>
          )}

          {/* Mobile Floating Bottom Bar */}
          {items.length > 0 && (
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">Total Book</p>
                  <p className="text-lg font-bold text-gray-900">
                    {selectedItems.length} {selectedItems.length === 1 ? 'Item' : 'Items'}
                  </p>
                </div>
                <button
                  onClick={handleBorrow}
                  disabled={selectedItems.length === 0}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-semibold px-8 py-3 rounded-full transition-colors"
                >
                  Borrow Book
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
