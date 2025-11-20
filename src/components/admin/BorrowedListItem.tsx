import { Badge } from '@/components/ui/badge';
import type { Loan } from '@/types/api';
import dayjs from 'dayjs';

interface BorrowedListItemProps {
  loan: Loan;
}

export function BorrowedListItem({ loan }: BorrowedListItemProps) {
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
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
      {/* Status and Due Date Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Status</span>
          <Badge className={statusStyles[status]}>
            {statusLabels[status]}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Due Date</span>
          <span className="text-sm font-semibold text-red-600">
            {dueDateFormatted}
          </span>
        </div>
      </div>

      {/* Book Information and Borrower */}
      <div className="flex gap-4 items-start justify-between">
        {/* Book Info */}
        <div className="flex gap-4 flex-1">
          {/* Book Cover */}
          <div className="w-20 h-28 shrink-0">
            {book.coverImage ? (
              <img
                src={book.coverImage}
                alt={book.title}
                className="w-full h-full object-cover rounded"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 rounded flex items-center justify-center">
                <span className="text-xs text-blue-900 font-semibold text-center px-2">
                  {book.title}
                </span>
              </div>
            )}
          </div>

          {/* Book Details */}
          <div className="flex-1 min-w-0">
            <Badge className="mb-2 text-xs">{book.category.name}</Badge>
            <h3 className="text-lg font-bold text-gray-900 mb-1">{book.title}</h3>
            <p className="text-sm text-gray-600 mb-2">{book.author.name}</p>
            <p className="text-sm text-gray-500">
              {borrowDate} · Duration {duration} Days
            </p>
          </div>
        </div>

        {/* Borrower Info */}
        <div className="text-right">
          <p className="text-sm text-gray-600 mb-1">borrower's name</p>
          <p className="text-base font-semibold text-gray-900">
            {loan.userId || 'John Doee'}
          </p>
        </div>
      </div>
    </div>
  );
}
