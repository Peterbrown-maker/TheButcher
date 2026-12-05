import { Plus, Minus } from 'lucide-react';

export function QuantityControl({
  quantity,
  onIncrease,
  onDecrease,
}: {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}) {
  return (
    <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
      <button
        onClick={onDecrease}
        className="p-1 hover:bg-gray-200 rounded transition-colors"
        aria-label="Decrease quantity"
      >
        <Minus size={18} />
      </button>
      <span className="w-8 text-center font-semibold text-gray-900">{quantity}</span>
      <button
        onClick={onIncrease}
        className="p-1 hover:bg-gray-200 rounded transition-colors"
        aria-label="Increase quantity"
      >
        <Plus size={18} />
      </button>
    </div>
  );
}
