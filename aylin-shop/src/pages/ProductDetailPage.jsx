import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import {
  ShoppingBag,
  CheckCircle,
  ArrowLeft
} from 'lucide-react'

import { products } from '../data/products'
import { categories } from '../data/categories'
import { formatPrice } from '../utils/formatPrice'
import { useCart } from '../hooks/useCart'

import ProductImage from '../components/ProductImage'
import QuantitySelector from '../components/QuantitySelector'
import ProductList from '../components/ProductList'
import NotFoundPage from './NotFoundPage'

function ProductDetail({ product }) {

    const [quantity, setQuantity] = useState(1)
    {/*Para obtener la funcion del carrito */}
    const { addToCart, cartItems } = useCart()
    
    const navigate = useNavigate()

    const quantityInCart = cartItems.find(
    item => item.id === product.id
    )?.quantity ?? 0

    const availableStock = Math.max(
    0,
    product.stock - quantityInCart
    )

    const selectedQuantity = Math.min(
    quantity,
    Math.max(1, availableStock)
    )

    function handleAddToCart() {

    if (availableStock <= 0) {
        return
    }

    addToCart(product.id, selectedQuantity)

    navigate('/carrito')
    }

    {/*Para encontrar Categoria*/}
    const category = categories.find(
        item => item.slug === product.category
    )

    const hasStock = product.stock > 0

    const relatedProducts = products
        .filter(item =>
        item.category === product.category &&
        item.id !== product.id &&
        item.active &&
        item.stock > 0
        )
        .slice(0, 4)

    return (
        <section className="max-w-7xl mx-auto px-5 py-10">

        {/* Ruta de navegación */}
        <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-8"
        >

            <Link to="/" className="hover:text-[#8966C5]">
            Inicio
            </Link>

            <span>/</span>

            <Link
            to={`/categoria/${product.category}`}
            className="hover:text-[#8966C5]"
            >
            {category?.name || product.category}
            </Link>

            <span>/</span>

            <span className="text-dark">
            {product.name}
            </span>

        </nav>

        {/* Información principal */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-14">

            {/* Imagen */}
            <ProductImage
            src={product.image}
            alt={product.name}
            loading="eager"
            className="aspect-square rounded-3xl"
            />

            {/* Información comercial */}
            <div className="flex flex-col justify-center">

            <span className="text-sm uppercase tracking-widest text-[#8966C5] font-semibold">
                {category?.name || product.category}
            </span>

            <h1 className="mt-3 text-3xl md:text-4xl font-bold text-dark">
                {product.name}
            </h1>

            <p className="mt-3 text-xs text-gray-400">
                SKU: {product.sku}
            </p>

            {/* Disponibilidad */}
            <div className="mt-5">

                {hasStock ? (

                <span className="inline-flex items-center gap-2 text-sm text-green-600">
                    <CheckCircle size={17} />
                    Disponible
                </span>

                ) : (

                <span className="text-sm text-red-500">
                    Sin stock
                </span>

                )}

            </div>

            {/* Precio */}
            <p className="mt-5 text-3xl font-bold text-dark">
                {formatPrice(product.price)}
            </p>

            <hr className="my-6 border-gray-200" />

            {/* Descripción */}
            <h2 className="font-semibold text-dark">
                Descripción
            </h2>

            <p className="mt-3 text-gray-600 leading-relaxed">
                {product.description ||
                'Descripción próximamente.'}
            </p>

            {/* Selector de cantidad */}

            {availableStock > 0 && (

            <div className="mt-7">

                <p className="font-medium text-dark mb-3">
                Cantidad
                </p>

                <QuantitySelector
                quantity={selectedQuantity}
                onChange={setQuantity}
                max={availableStock}
                />

                <p className="mt-2 text-xs text-gray-500">
                {availableStock} unidades disponibles
                para agregar
                </p>

            </div>
            )}

            {/* Agregar al carrito próximamente */}

            <button
                type="button"
                disabled={availableStock <= 0}
                onClick={handleAddToCart}
                className="mt-7 w-full flex items-center justify-center gap-3 bg-[#8966C5] hover:bg-[#7452AF] text-white py-4 rounded-xl font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >

                <ShoppingBag size={20} />

                {!hasStock
                    ? 'Producto agotado'
                    : availableStock <= 0
                    ? 'Stock máximo en tu carrito'
                    : 'Agregar al carrito'}
            </button>

            {quantityInCart > 0 && (

            <p className="mt-3 text-sm text-[#8966C5]">
                Ya tenés {quantityInCart} unidades
                de este producto en tu carrito.
            </p>
            )}

            </div>

        </div>

        {/* Productos relacionados */}
        {relatedProducts.length > 0 && (

            <section className="mt-20">

            <h2 className="text-2xl md:text-3xl font-bold text-dark mb-8">
                También te puede interesar
            </h2>

            <ProductList products={relatedProducts} />

            </section>

        )}

        </section>
    )
    }

    function ProductDetailPage() {

    const { id } = useParams()

    const product = products.find(
        item => item.id === id && item.active
    )

    if (!product) {
        return <NotFoundPage />
    }

    return (
        <ProductDetail
        key={product.id}
        product={product}
        />
    )
    }

export default ProductDetailPage
