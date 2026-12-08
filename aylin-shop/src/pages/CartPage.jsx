import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowLeft } from 'lucide-react'

import { useCart } from '../hooks/useCart'

import CartItem from '../components/CartItem'
import CartSummary from '../components/CartSummary'

function CartPage() {

  const {
    cartItems,
    totalItems,
    clearCart
  } = useCart()

  // Estado del carrito vacío
  if (cartItems.length === 0) {

    return (
      <section className="min-h-[65vh] flex flex-col items-center justify-center text-center px-5 py-16">

        <div className="bg-[#F0E8FA] rounded-full p-8">

          <ShoppingBag
            size={65}
            strokeWidth={1.2}
            className="text-[#8966C5]"
          />

        </div>

        <h1 className="mt-6 text-3xl font-bold text-dark">
          Tu carrito está vacío
        </h1>

        <p className="mt-3 text-gray-500">
          Encontrá tus productos favoritos
          y agregalos a tu carrito.
        </p>

        <Link
          to="/productos"
          className="mt-7 bg-[#8966C5] hover:bg-[#7452AF] text-white rounded-full px-7 py-3 font-medium transition-colors"
        >
          Explorar productos
        </Link>

      </section>
    )
  }

  return (
    <section className="max-w-7xl mx-auto px-5 py-10">

      {/* Ruta de navegación */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-7">

        <Link
          to="/"
          className="hover:text-[#8966C5]"
        >
          Inicio
        </Link>

        <span>/</span>

        <span>Mi carrito</span>

      </nav>

      {/* Encabezado */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

        <div>

          <h1 className="text-3xl md:text-4xl font-bold text-dark">
            Mi carrito
          </h1>

          <p className="mt-2 text-gray-500">
            {totalItems} unidades seleccionadas
          </p>

        </div>

        <button
          type="button"
          onClick={() => {

            if (window.confirm('¿Querés vaciar tu carrito?')) {
              clearCart()
            }

          }}
          className="text-sm text-gray-500 hover:text-red-500 transition-colors"
        >
          Vaciar carrito
        </button>

      </div>

      {/* Contenido */}
      <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">

        {/* Productos */}
        <div className="space-y-4">

          {cartItems.map(item => (

            <CartItem
              key={item.id}
              item={item}
            />

          ))}

          <Link
            to="/productos"
            className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-[#8966C5]"
          >

            <ArrowLeft size={17} />

            Seguir comprando

          </Link>

        </div>

        {/* Resumen */}
        <CartSummary />

      </div>

    </section>
  )
}

export default CartPage