import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'

import { products } from '../data/products'
import { categories } from '../data/categories'
import ProductList from '../components/ProductList'

function CatalogPage() {

  // Obtener la categoría desde la URL
  const { slug } = useParams()

  // Estados del buscador y ordenamiento
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('default')

  // Buscar la categoría seleccionada
  const currentCategory = categories.find(
    category => category.slug === slug
  )

  // Filtrar productos
  const filteredProducts = products.filter(product => {

    const matchesCategory =
      !slug || product.category === slug

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.trim().toLowerCase())

    return (
      product.active &&
      matchesCategory &&
      matchesSearch
    )
  })

  // Crear una copia para ordenar
  const sortedProducts = [...filteredProducts]

  if (sortBy === 'name-asc') {
    sortedProducts.sort((a, b) =>
      a.name.localeCompare(b.name, 'es')
    )
  }

  if (sortBy === 'name-desc') {
    sortedProducts.sort((a, b) =>
      b.name.localeCompare(a.name, 'es')
    )
  }

  // Validar que la categoría exista
  if (slug && !currentCategory) {
    return (
      <section className="text-center py-20 px-5">
        <h1 className="text-3xl font-bold text-dark">
          Categoría no encontrada
        </h1>

        <Link
          to="/productos"
          className="inline-block mt-6 text-[#8966C5]"
        >
          Ver todos los productos
        </Link>
      </section>
    )
  }

  return (
    <section className="max-w-7xl mx-auto px-5 py-10">

      {/* Ruta de navegación */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">

        <Link to="/" className="hover:text-[#8966C5]">
          Inicio
        </Link>

        <span>/</span>

        <span>
          {currentCategory?.name || 'Productos'}
        </span>

      </div>

      {/* Encabezado */}
      <div className="mb-8">

        <h1 className="text-3xl md:text-4xl font-bold text-dark">
          {currentCategory?.name || 'Todos los productos'}
        </h1>

        <p className="mt-3 text-gray-500">
          {currentCategory?.description ||
            'Encontrá tus productos favoritos.'}
        </p>

      </div>

      {/* Buscador */}
      <div className="relative max-w-xl mb-6">

        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="search"
          aria-label="Buscar productos"
          placeholder="¿Qué estás buscando?"
          value={search}
          onChange={event => setSearch(event.target.value)}
          className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-12 pr-12 outline-none focus:ring-2 focus:ring-[#8966C5]"
        />

        {search && (
          <button
            type="button"
            aria-label="Limpiar búsqueda"
            onClick={() => setSearch('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
          >
            <X size={18} />
          </button>
        )}

      </div>

      {/* Filtros de categorías */}
      <div className="flex flex-wrap gap-3 mb-8">

        <Link
          to="/productos"
          onClick={() => setSearch('')}
          className={`px-5 py-2 rounded-full text-sm border transition-colors ${
            !slug
              ? 'bg-[#8966C5] text-white border-[#8966C5]'
              : 'bg-white border-gray-200 text-gray-600 hover:border-[#8966C5]'
          }`}
        >
          Todos
        </Link>

        {categories.map(category => (

          <Link
            key={category.id}
            to={`/categoria/${category.slug}`}
            onClick={() => setSearch('')}
            className={`px-5 py-2 rounded-full text-sm border transition-colors ${
              slug === category.slug
                ? 'bg-[#8966C5] text-white border-[#8966C5]'
                : 'bg-white border-gray-200 text-gray-600 hover:border-[#8966C5]'
            }`}
          >
            {category.name}
          </Link>

        ))}

      </div>

      {/* Cantidad y ordenamiento */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

        <p className="text-sm text-gray-500">
          {sortedProducts.length} productos encontrados
        </p>

        <select
          aria-label="Ordenar productos"
          value={sortBy}
          onChange={event => setSortBy(event.target.value)}
          className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none"
        >
          <option value="default">
            Predeterminado
          </option>

          <option value="name-asc">
            Nombre: A-Z
          </option>

          <option value="name-desc">
            Nombre: Z-A
          </option>
        </select>

      </div>

      {/* Listado de productos */}
      <ProductList products={sortedProducts} />

    </section>
  )
}

export default CatalogPage
