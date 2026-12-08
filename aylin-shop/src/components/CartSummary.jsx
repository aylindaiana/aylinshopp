import { MessageCircle, Info } from 'lucide-react'

import { useCart } from '../hooks/useCart'
import { formatPrice } from '../utils/formatPrice'

function CartSummary() {

  const {
    totalItems,
    subtotal,
    hasPendingPrices
  } = useCart()

  return (
    <aside className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">

      <h2 className="text-xl font-bold text-dark">
        Resumen del pedido
      </h2>

      <div className="mt-6 space-y-4">

        <div className="flex justify-between gap-3 text-sm">

          <span className="text-gray-500">
            Productos
          </span>

          <span className="font-medium">
            {totalItems} unidades
          </span>

        </div>

        <div className="flex justify-between gap-3 text-sm">

          <span className="text-gray-500">
            Subtotal confirmado
          </span>

          <span className="font-medium">
            {formatPrice(subtotal)}
          </span>

        </div>

        <div className="flex justify-between gap-3 text-sm">

          <span className="text-gray-500">
            Envío
          </span>

          <span className="font-medium">
            A coordinar
          </span>

        </div>

      </div>

      <hr className="my-6 border-gray-200" />

      <div className="flex flex-wrap items-center justify-between gap-3">

        <span className="font-semibold text-dark">
          Total de productos
        </span>

        <span className="text-2xl font-bold text-[#8966C5]">
          {formatPrice(subtotal)}
        </span>

      </div>

      {hasPendingPrices && (

        <div className="mt-5 flex items-start gap-3 bg-amber-50 text-amber-800 rounded-xl p-3">

          <Info size={18} className="shrink-0" />

          <p className="text-xs leading-relaxed">
            Hay productos con precios pendientes.
            El importe mostrado no representa
            el total definitivo del pedido.
          </p>

        </div>

      )}

      <button
        type="button"
        disabled
        className="mt-6 w-full flex items-center justify-center gap-2 bg-[#8966C5] text-white rounded-xl py-4 px-3 text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
      >

        <MessageCircle size={20} />

        Pedir por WhatsApp próximamente

      </button>

      <p className="mt-4 text-xs text-center text-gray-400">
        Confirmaremos disponibilidad, precio final
        y forma de entrega.
      </p>

    </aside>
  )
}

export default CartSummary