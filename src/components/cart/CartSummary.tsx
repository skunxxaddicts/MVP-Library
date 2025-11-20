import { Button } from '@/components/ui/button';

interface CartSummaryProps {
  totalItems: number;
  selectedCount: number;
  onBorrow: () => void;
}

export function CartSummary({
  totalItems: _totalItems,
  selectedCount,
  onBorrow,
}: CartSummaryProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm sticky top-24">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Loan Summary</h2>

      <div className="flex justify-between items-center mb-6">
        <span className="text-gray-700">Total Book</span>
        <span className="font-semibold text-gray-900">
          {selectedCount} {selectedCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      <Button
        onClick={onBorrow}
        disabled={selectedCount === 0}
        className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold"
      >
        Borrow Book
      </Button>

      {selectedCount === 0 && (
        <p className="text-sm text-gray-500 text-center mt-3">
          Select books to borrow
        </p>
      )}
    </div>
  );
}
