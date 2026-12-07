import { Link } from 'react-router-dom'
import { PackageSearch } from 'lucide-react'

function NotFoundPage() {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-5 py-16">

      <PackageSearch
        size={75}
        strokeWidth={1.2}
        className="text-[#8966C5]"
      />

      <h1 className="mt-5 text-7xl font-bold text-[#8966C5]">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold text-dark">
        Página no encontrada
      </h2>

      <p className="mt-3 text-gray-500">
        La página que estás buscando no existe.
      </p>

      <Link
        to="/"
        className="mt-7 bg-[#8966C5] text-white px-6 py-3 rounded-full"
      >
        Volver al inicio
      </Link>

    </section>
  )
}

export default NotFoundPage
