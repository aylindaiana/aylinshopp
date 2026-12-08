import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'

import { useCart } from '../hooks/useCart'
import { formatPrice } from '../utils/formatPrice'

import ProductImage from './ProductImage'
import QuantitySelector from './QuantitySelector'

function CartItem({ item }) {

  const {
    updateQuantity,
    removeFromCart
  } = useCart()

  return (
    <article className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 shadow-sm">

      <div className="flex gap-4">

        {/* Imagen del producto */}
        <Link
          to={`/producto/${item.id}`}
          className="shrink-0"
        >

          <ProductImage
            src={item.image}
            alt={item.name}
            className="w-24 sm:w-32 aspect-square rounded-xl"
          />

        </Link>

        {/* Información */}
        <div className="flex-1 min-w-0">

          <div className="flex items-start justify-between gap-3">

            <Link
              to={`/producto/${item.id}`}
              className="font-semibold text-dark hover:text-[#8966C5]"
            >
              {item.name}
            </Link>

            <button
              type="button"
              aria-label={`Eliminar ${item.name}`}
              onClick={() => removeFromCart(item.id)}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={19} />
            </button>

          </div>

          <p className="mt-2 text-xs text-gray-400">
            SKU: {item.sku}
          </p>

          <p className="mt-3 font-medium text-[#8966C5]">
            {item.hasPrice
              ? formatPrice(item.price)
              : 'Consultar precio'}
          </p>

        </div>

      </div>

      {/* Cantidad y subtotal */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

        <QuantitySelector
          quantity={item.quantity}
          max={item.stock}
          onChange={quantity =>
            updateQuantity(item.id, quantity)
          }
        />

        <div className="text-right">

          <p className="text-xs text-gray-400">
            Subtotal
          </p>

          <p className="font-bold text-dark">

            {item.hasPrice
              ? formatPrice(item.subtotal)
              : 'A confirmar'}

          </p>
        </div>
      </div>

      {item.quantity >= item.stock && (

        <p className="mt-3 text-xs text-gray-500">
          Alcanzaste el stock máximo disponible.
        </p>

      )}

    </article>
  )
}

export default CartItem