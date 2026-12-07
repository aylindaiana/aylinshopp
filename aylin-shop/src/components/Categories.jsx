import { categories } from '../data/categories'
import CategoryCard from './CategoryCard'

function Categories() {
  return (
    <section
      id="categorias"
      className="max-w-7xl mx-auto px-5 py-12"
    >

      {/* Encabezado */}
      <div className="text-center mb-10">

        <span className="text-sm font-semibold tracking-widest text-[#8966C5] uppercase">
          Explorá nuestra tienda
        </span>

        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-dark">
          Encontrá tus favoritos
        </h2>

        <p className="mt-3 text-gray-500">
          Descubrí un mundo de productos para cada estilo.
        </p>

      </div>

      {/* Categorías + le agrego diseño responsive */} 
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">

        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
          />
        ))}

      </div>

    </section>
  )
}

export default Categories
