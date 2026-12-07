import ProductCard from './ProductCard'

function ProductList({ products }) {

  if (products.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No encontramos productos.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">

      {products.map((product) => (

        <ProductCard
          key={product.id}
          product={product}
        />

      ))}

    </div>
  )
}

export default ProductList
