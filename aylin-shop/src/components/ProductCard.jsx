import { useState } from 'react'
import { ShoppingBag, Package } from 'lucide-react'
import { formatPrice } from '../utils/formatPrice'

function ProductCard({ product }) {

  const [imageError, setImageError] = useState(false)
  {/* True o FALSE DEPENDIENDO LA DISPONIBILIDAD*/}
  const hasStock = product.stock > 0

  return (
    <article className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">

      {/* Imagen del producto */}
      <div className="relative aspect-square bg-[#F0E8FA] overflow-hidden">

        {product.image && !imageError ? (

          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

        ) : (

          <div className="w-full h-full flex flex-col items-center justify-center text-[#8966C5] gap-3">

            <Package size={45} strokeWidth={1.3} />

            <span className="text-xs">
              Imagen próximamente
            </span>

          </div>
        )}

        {product.featured && (
          <span className="absolute top-3 left-3 bg-white text-[#8966C5] px-3 py-1 rounded-full text-xs font-semibold">
            Destacado
          </span>
        )}

      </div>

      {/* Información */}
      <div className="p-4 flex flex-col gap-3">

        <span className="text-xs uppercase tracking-wider text-[#8966C5] font-medium">
          {product.category}
        </span>

        <h3 className="font-semibold text-dark min-h-12">
          {product.name}
        </h3>

        <p className={`text-xs ${
          hasStock ? 'text-green-600' : 'text-red-500'
        }`}>
          {hasStock ? 'Disponible' : 'Sin stock'}
        </p>

        <p className="text-xl font-bold text-dark">
          {formatPrice(product.price)}
        </p>

        <button
          type="button"
          disabled
          className="w-full flex items-center justify-center gap-2 bg-[#8966C5] text-white rounded-xl py-3 text-sm font-medium disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <ShoppingBag size={18} />

          {!hasStock
            ? 'Agotado'
            : 'Próximamente'}
        </button>

      </div>

    </article>
  )
}

export default ProductCard
