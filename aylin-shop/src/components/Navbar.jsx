import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ShoppingBag, Menu, X } from 'lucide-react'

import { categories } from '../data/categories'
import { useCart } from '../hooks/useCart'

const navigation = [
  {
    name: 'Inicio',
    path: '/'
  },
  {
    name: 'Productos',
    path: '/productos'
  },
  ...categories.map(category => ({
    name: category.name,
    path: `/categoria/${category.slug}`
  }))
]

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)
  const { totalItems } = useCart()

  const navClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-[#8966C5]'
        : 'text-dark hover:text-[#8966C5]'
    }`

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">

      {/* Barra promocional */}
      <div className="bg-[#8966C5] text-white text-center py-2 px-4 text-xs">
        Encontrá el regalo perfecto para esta Navidad ♡
      </div>

      {/* Barra principal */}
      <div className="max-w-7xl mx-auto px-5 py-5 flex items-center justify-between">

        <button
          className="lg:hidden"
          aria-label="Abrir o cerrar menú"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="text-3xl font-bold text-primary tracking-tight"
        >
          aylin shop.
        </Link>

        <Link
        to="/carrito"
        onClick={() => setMenuOpen(false)}
        aria-label={`Carrito con ${totalItems} unidades`}
        className="relative hover:text-[#8966C5] transition-colors"
        >
        <ShoppingBag size={25} />

        <span className="absolute -top-2 -right-2 bg-[#8966C5] text-white text-xs rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
            {totalItems}
        </span>
        </Link>

      </div>

      {/* Navegación de escritorio */}
      <nav className="hidden lg:flex justify-center gap-6 border-t border-gray-100 py-4">

        {navigation.map(item => (

          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={navClass}
          >
            {item.name}
          </NavLink>

        ))}

      </nav>

      {/* Navegación móvil */}
      {menuOpen && (

        <nav className="lg:hidden border-t border-gray-100 px-5 py-4 flex flex-col gap-4">

          {navigation.map(item => (

            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </NavLink>

          ))}

        </nav>

      )}

    </header>
  )
}

export default Navbar
