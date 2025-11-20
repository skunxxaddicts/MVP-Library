import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import dayjs from 'dayjs';

interface BorrowFormProps {
  onSubmit: (data: BorrowFormData) => void;
  isLoading?: boolean;
}

export interface BorrowFormData {
  borrowDate: string;
  duration: number;
  agreedToReturn: boolean;
  agreedToPolicy: boolean;
}

export function BorrowForm({ onSubmit, isLoading = false }: BorrowFormProps) {
  const [borrowDate, setBorrowDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [duration, setDuration] = useState(3);
  const [agreedToReturn, setAgreedToReturn] = useState(false);
  const [agreedToPolicy, setAgreedToPolicy] = useState(false);

  // Calculate return date
  const returnDate = dayjs(borrowDate).add(duration, 'day');
  const formattedReturnDate = returnDate.format('DD MMMM YYYY');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!agreedToReturn || !agreedToPolicy) {
      alert('Please agree to all terms before confirming');
      return;
    }

    onSubmit({
      borrowDate,
      duration,
      agreedToReturn,
      agreedToPolicy,
    });
  };

  const isFormValid = agreedToReturn && agreedToPolicy;

  return (
    <div className="lg:bg-white lg:rounded-lg lg:p-6 lg:sticky lg:top-24">
      <h2 className="text-lg md:text-display-sm font-bold text-neutral-950 mb-4 md:mb-6">
        Complete Your Borrow Request
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
        {/* Borrow Date */}
        <div>
          <label className="block text-sm md:text-md font-bold text-neutral-950 mb-2">
            Borrow Date
          </label>
          <div className="relative">
            <Input
              type="date"
              value={borrowDate}
              onChange={(e) => setBorrowDate(e.target.value)}
              min={dayjs().format('YYYY-MM-DD')}
              className="w-full bg-neutral-100 text-sm md:text-md font-semibold text-neutral-950 h-11"
            />
          </div>
        </div>

        {/* Borrow Duration */}
        <div>
          <label className="block text-sm md:text-md font-bold text-neutral-950 mb-3">
            Borrow Duration
          </label>
          <div className="space-y-2 md:space-y-3">
            {[3, 5, 10].map((days) => (
              <label key={days} className="flex items-center cursor-pointer">
                <div className="relative flex items-center">
                  <input
                    type="radio"
                    name="duration"
                    value={days}
                    checked={duration === days}
                    onChange={() => setDuration(days)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                      duration === days
                        ? 'bg-primary-300'
                        : 'border-2 border-neutral-400'
                    }`}
                  >
                    {duration === days && (
                      <div className="w-2.5 h-2.5 rounded-full bg-white"></div>
                    )}
                  </div>
                </div>
                <span className="ml-3 text-sm md:text-md font-medium text-neutral-950">
                  {days} Days
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Return Date */}
        <div className="rounded-lg p-3 md:p-4" style={{ backgroundColor: '#F6F9FE' }}>
          <h3 className="text-sm md:text-md font-bold text-neutral-950 mb-1 md:mb-2">
            Return Date
          </h3>
          <p className="text-xs md:text-sm font-medium text-neutral-950">
            Please return the book no later than{' '}
            <span className="font-bold text-[#EE1D52]">
              {formattedReturnDate}
            </span>
          </p>
        </div>

        {/* Agreements */}
        <div className="space-y-2.5 md:space-y-3">
          <label className="flex items-start cursor-pointer">
            <input
              type="checkbox"
              checked={agreedToReturn}
              onChange={(e) => setAgreedToReturn(e.target.checked)}
              className="w-4 h-4 text-primary-300 border-gray-300 rounded focus:ring-primary-300 mt-0.5 shrink-0"
            />
            <span className="ml-2.5 text-xs md:text-sm font-medium text-neutral-950">
              I agree to return the book(s) before the due date.
            </span>
          </label>

          <label className="flex items-start cursor-pointer">
            <input
              type="checkbox"
              checked={agreedToPolicy}
              onChange={(e) => setAgreedToPolicy(e.target.checked)}
              className="w-4 h-4 text-primary-300 border-gray-300 rounded focus:ring-primary-300 mt-0.5 shrink-0"
            />
            <span className="ml-2.5 text-xs md:text-sm font-medium text-neutral-950">
              I accept the library borrowing policy.
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={!isFormValid || isLoading}
          className="w-full h-11 md:h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-sm md:text-base"
        >
          {isLoading ? 'Processing...' : 'Confirm & Borrow'}
        </Button>
      </form>
    </div>
  );
}
