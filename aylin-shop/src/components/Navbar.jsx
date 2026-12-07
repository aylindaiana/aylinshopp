import { useState } from 'react'
import {
  ShoppingBag,
  Menu,
  X
} from 'lucide-react'

const categories = [
  'Inicio',
  'Perfumería',
  'Belleza',
  'Tecnología',
  'Accesorios',
  'Hogar'
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">

      {/* Barra promocional */}
      <div className="bg-violet-600 text-white text-center py-2 px-4 text-xs">
        Encontrá el regalo perfecto para esta Navidad ♡
      </div>

      {/* Barra principal */}
      <div className="max-w-7xl mx-auto px-5 py-5 flex items-center justify-between">

        <button
          className="md:hidden"
          aria-label="Abrir o cerrar menú"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <a
          href="/"
          className="text-3xl font-bold text-primary tracking-tight"
        >
          aylin shop.
        </a>

        <div className="flex items-center gap-5">
          <button
            aria-label="Carrito de compras"
            className="relative"
          >
            <ShoppingBag size={25} />

            <span className="absolute -top-2 -right-2 bg-violet-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              0
            </span>
          </button>
        </div>

      </div>

      {/* Categorías para escritorio */}
      <nav className="hidden md:flex justify-center gap-8 border-t border-gray-100 py-4">
        {categories.map((category) => (
          <button
            key={category}
            className="text-sm font-medium hover:text-violet-600 transition"
          >
            {category}
          </button>
        ))}
      </nav>

      {/* Menú para celulares */}
      {menuOpen && (
        <nav className="md:hidden border-t border-gray-100 px-5 py-4 flex flex-col gap-4">
          {categories.map((category) => (
            <button
              key={category}
              className="text-left hover:text-violet-600"
              onClick={() => setMenuOpen(false)}
            >
              {category}
            </button>
          ))}
        </nav>
      )}

    </header>
  )
}

export default Navbar
