import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Package } from 'lucide-react'

function CategoryCard({ category }) {

  const [imageError, setImageError] = useState(false)

  return (
    <Link
      to={`/categoria/${category.slug}`}
      className="group block text-center"
    >

      <div className="aspect-square rounded-full overflow-hidden bg-secondary">

        {category.image && !imageError ? (

          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

        ) : (

          <div className="w-full h-full flex items-center justify-center text-[#8966C5]">

            <Package size={45} strokeWidth={1.2} />

          </div>

        )}

      </div>

      <h3 className="mt-4 text-base font-semibold text-dark group-hover:text-[#8966C5] transition-colors">
        {category.name}
      </h3>

      <p className="mt-1 text-xs text-gray-500">
        {category.description}
      </p>

    </Link>
  )
}

export default CategoryCard