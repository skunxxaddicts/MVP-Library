import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Loan } from '@/types/api';
import dayjs from 'dayjs';

interface LoanItemProps {
  loan: Loan;
  onReview?: (loan: Loan) => void;
}

export function LoanItem({ loan, onReview }: LoanItemProps) {
  const { book, borrowedAt, dueDate, status } = loan;

  // Format dates
  const borrowDate = dayjs(borrowedAt).format('DD MMM YYYY');
  const dueDateFormatted = dayjs(dueDate).format('DD MMMM YYYY');

  // Calculate duration in days
  const duration = dayjs(dueDate).diff(dayjs(borrowedAt), 'day');

  // Status badge styles
  const statusStyles = {
    BORROWED: 'bg-green-100 text-green-800 hover:bg-green-100',
    RETURNED: 'bg-gray-100 text-gray-800 hover:bg-gray-100',
    LATE: 'bg-orange-100 text-orange-800 hover:bg-orange-100',
    OVERDUE: 'bg-red-100 text-red-800 hover:bg-red-100',
  };

  const statusLabels = {
    BORROWED: 'Active',
    RETURNED: 'Returned',
    LATE: 'Late',
    OVERDUE: 'Overdue',
  };

  return (
    <div className="bg-white rounded-lg p-4 md:p-6 border-b md:border md:border-gray-100 md:shadow-sm">
      {/* Status and Due Date Header */}
      <div className="flex justify-between items-center mb-3 md:mb-4">
        <div className="flex items-center gap-1.5 md:gap-2">
          <span className="text-xs md:text-sm text-gray-600 font-medium">Status</span>
          <Badge className={`text-xs md:text-sm font-semibold ${statusStyles[status]}`}>
            {statusLabels[status]}
          </Badge>
        </div>
        <div className="flex items-center gap-1.5 md:gap-2">
          <span className="text-xs md:text-sm text-gray-600 font-medium">Due Date</span>
          <span className="text-xs md:text-sm font-bold text-red-600">
            {dueDateFormatted}
          </span>
        </div>
      </div>

      {/* Book Information */}
      <div className="flex gap-3 md:gap-4">
        {/* Book Cover */}
        <div className="w-16 h-24 md:w-20 md:h-28 shrink-0">
          {book.coverImage ? (
            <img
              src={book.coverImage}
              alt={book.title}
              className="w-full h-full object-cover rounded-md"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 rounded-md flex items-center justify-center">
              <span className="text-xs text-blue-900 font-semibold text-center px-2">
                {book.title}
              </span>
            </div>
          )}
        </div>

        {/* Book Details */}
        <div className="flex-1 min-w-0">
          <Badge className="mb-1.5 md:mb-2 bg-transparent text-xs md:text-sm font-semibold text-neutral-950 border border-neutral-300 px-2 md:px-3 py-0.5 rounded-md hover:bg-transparent">
            {book.category.name}
          </Badge>
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1">{book.title}</h3>
          <p className="text-sm md:text-base text-gray-600 mb-2 md:mb-3">{book.author.name}</p>
          <p className="text-xs md:text-sm text-gray-500">
            {borrowDate} · Duration {duration} Days
          </p>
        </div>
      </div>

      {/* Action Button - Full Width on Mobile */}
      <div className="mt-3 md:mt-4">
        <Button
          onClick={() => onReview?.(loan)}
          className="w-full h-10 md:h-11 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-sm md:text-base"
        >
          Give Review
        </Button>
      </div>
    </div>
  );
}
