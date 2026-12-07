import { Minus, Plus } from 'lucide-react'

function QuantitySelector({
  quantity,
  onChange,
  max = 1
}) {
  return (
    <div className="inline-flex items-center border border-gray-200 bg-white rounded-xl overflow-hidden">

      <button
        type="button"
        aria-label="Disminuir cantidad"
        disabled={quantity <= 1}
        onClick={() => onChange(quantity - 1)}
        className="p-3 hover:bg-violet-50 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <Minus size={18} />
      </button>

      <span
        aria-live="polite"
        className="min-w-12 text-center font-semibold"
      >
        {quantity}
      </span>

      <button
        type="button"
        aria-label="Aumentar cantidad"
        disabled={quantity >= max}
        onClick={() => onChange(quantity + 1)}
        className="p-3 hover:bg-violet-50 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <Plus size={18} />
      </button>

    </div>
  )
}

export default QuantitySelector
