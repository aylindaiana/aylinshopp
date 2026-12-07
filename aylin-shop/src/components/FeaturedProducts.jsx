import { products } from '../data/products'
import ProductList from './ProductList'

function FeaturedProducts() {

  const featuredProducts = products
    .filter(product =>
      product.featured &&
      product.active &&
      product.stock > 0
    )
    .slice(0, 8)

  return (
    <section
      id="productos"
      className="max-w-7xl mx-auto px-5 py-12 scroll-mt-52"
    >

      <div className="text-center mb-10">

        <span className="text-sm font-semibold tracking-widest text-[#8966C5] uppercase">
          Selección especial
        </span>

        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-dark">
          Nuestros favoritos
        </h2>

        <p className="mt-3 text-gray-500">
          Descubrí los productos que tenemos para vos.
        </p>

      </div>

      <ProductList products={featuredProducts} />

    </section>
  )
}

export default FeaturedProducts
