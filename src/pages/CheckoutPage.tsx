import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { removeSelectedItems } from '@/store/slices/cartSlice';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { UserInfo } from '@/components/checkout/UserInfo';
import { CheckoutBookList } from '@/components/checkout/CheckoutBookList';
import { BorrowForm, type BorrowFormData } from '@/components/checkout/BorrowForm';
import { loansApi } from '@/lib/api/loans';

export function CheckoutPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const { items } = useAppSelector((state) => state.cart);

  // Get selected items only
  const selectedItems = items.filter((item) => item.selected);
  const selectedBooks = selectedItems.map((item) => item.book);

  // Redirect if no items selected
  useEffect(() => {
    if (selectedItems.length === 0) {
      navigate('/cart');
    }
  }, [selectedItems.length, navigate]);

  // Borrow mutation
  const borrowMutation = useMutation({
    mutationFn: async (formData: BorrowFormData) => {
      // Borrow each selected book
      const borrowPromises = selectedBooks.map((book) =>
        loansApi.borrowBook({
          bookId: book.id,
          days: formData.duration,
        })
      );
      return Promise.all(borrowPromises);
    },
    onSuccess: (_, formData) => {
      // Calculate return date for success page
      const returnDate = new Date(formData.borrowDate);
      returnDate.setDate(returnDate.getDate() + formData.duration);
      const formattedReturnDate = returnDate.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });

      // Navigate to success page FIRST (before removing items to avoid redirect conflict)
      navigate('/borrow/success', {
        state: { returnDate: formattedReturnDate },
        replace: true,
      });

      // Then remove borrowed books from cart
      dispatch(removeSelectedItems());

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ['loans'] });
      queryClient.invalidateQueries({ queryKey: ['books'] });

      // Show success toast
      toast.success('Books borrowed successfully!', {
        description: `${selectedBooks.length} book${selectedBooks.length > 1 ? 's' : ''} added to your loans`,
      });
    },
    onError: (error) => {
      console.error('Failed to borrow books:', error);
      toast.error('Failed to borrow books', {
        description: 'Please try again or contact support if the problem persists',
      });
    },
  });

  const handleSubmit = (formData: BorrowFormData) => {
    borrowMutation.mutate(formData);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header isAuthenticated={isAuthenticated} userName={user.name} />

      <main className="flex-1 shadow-page">
        <div className="container mx-auto px-4 md:px-6 py-4 md:py-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8">Checkout</h1>

          <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
            {/* Left Column */}
            <div className="w-full lg:w-[466px] shrink-0">
              {/* User Information */}
              <UserInfo user={user} />

              {/* Book List */}
              <CheckoutBookList books={selectedBooks} />
            </div>

            {/* Right Column - Borrow Form */}
            <div className="w-full lg:w-[550px] shrink-0">
              <BorrowForm
                onSubmit={handleSubmit}
                isLoading={borrowMutation.isPending}
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
