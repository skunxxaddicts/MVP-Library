import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useAppSelector } from '@/store/hooks';

export function BorrowSuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  // Get return date from location state (passed from checkout page)
  const returnDate = location.state?.returnDate || '31 August 2025';

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header isAuthenticated={isAuthenticated} userName={user?.name} />

      <main className="flex-1 flex items-center justify-center shadow-page">
        <div className="container mx-auto px-4 md:px-6 py-16">
          <div className="max-w-2xl mx-auto text-center">
            {/* Success Icon */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                {/* Outer rings */}
                <div className="absolute inset-0 bg-blue-100 rounded-full opacity-20 animate-ping" />
                <div className="absolute inset-2 bg-blue-100 rounded-full opacity-40" />

                {/* Icon container */}
                <div className="relative bg-blue-600 rounded-full p-8">
                  <CheckCircle className="w-16 h-16 text-white" strokeWidth={3} />
                </div>
              </div>
            </div>

            {/* Success Message */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Borrowing Successful!
            </h1>

            <p className="text-lg text-gray-700 mb-8">
              Your book has been successfully borrowed. Please return it by{' '}
              <span className="font-semibold text-red-600">{returnDate}</span>
            </p>

            {/* Action Button */}
            <Button
              onClick={() => navigate('/loans')}
              className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-base"
            >
              See Borrowed List
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
