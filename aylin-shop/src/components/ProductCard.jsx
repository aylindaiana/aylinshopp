
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { formatPrice } from '../utils/formatPrice'
import { categories } from '../data/categories'
import ProductImage from './ProductImage'

function ProductCard({ product }) {

  const hasStock = product.stock > 0

  const category = categories.find(
    item => item.slug === product.category
  )

  const productUrl = `/producto/${product.id}`

  return (
    <article className="group flex flex-col h-full bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">

      {/* Imagen */}
      <Link
        to={productUrl}
        aria-label={`Ver ${product.name}`}
        className="relative block"
      >

        <ProductImage
          src={product.image}
          alt={product.name}
          className="aspect-square"
        />

        {product.featured && (

          <span className="absolute top-3 left-3 bg-white text-[#8966C5] px-3 py-1 rounded-full text-xs font-semibold">
            Destacado
          </span>

        )}

      </Link>

      {/* Información */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 gap-3">

        <span className="text-xs uppercase tracking-wider text-[#8966C5] font-medium">
          {category?.name || product.category}
        </span>

        <Link to={productUrl}>

          <h3 className="font-semibold text-dark hover:text-[#8966C5] transition-colors">
            {product.name}
          </h3>

        </Link>

        <p className={`text-xs ${
          hasStock
            ? 'text-green-600'
            : 'text-red-500'
        }`}>

          {hasStock ? 'Disponible' : 'Sin stock'}

        </p>

        <p className="mt-auto text-lg sm:text-xl font-bold text-dark">
          {formatPrice(product.price)}
        </p>

        <Link
          to={productUrl}
          className="w-full flex items-center justify-center gap-2 bg-[#8966C5] hover:bg-[#7452AF] text-white rounded-xl py-3 px-2 text-xs sm:text-sm font-medium transition-colors"
        >

          Ver producto

          <ArrowRight size={16} />

        </Link>

      </div>

    </article>
  )
}

export default ProductCard
