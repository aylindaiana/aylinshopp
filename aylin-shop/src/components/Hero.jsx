import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-6">

      <div className="grid md:grid-cols-2 overflow-hidden rounded-3xl bg-[#F0E8FA]">

        {/* Contenido principal */}
        <div className="flex flex-col justify-center items-start p-7 md:p-9 lg:p-12">

          <span className="inline-flex items-center gap-2 bg-white/80 text-[#7954B3] px-4 py-2 rounded-full text-xs font-semibold">

            <Sparkles size={15} />
            ESPECIAL NAVIDAD 2026

          </span>

          <h1 className="mt-5 text-3xl md:text-4xl xl:text-5xl font-bold text-dark leading-tight tracking-tight">

            Pequeños detalles,

            <span className="block text-[#8966C5]">
              grandes sonrisas.
            </span>

          </h1>

          <p className="mt-5 text-gray-600 text-base leading-relaxed max-w-md">

            Descubrí regalos especiales en belleza,
            perfumería, tecnología y mucho más.
            Encontrá ese detalle que hace la diferencia.

          </p>

        <Link
        to="/productos"
        className="inline-flex items-center gap-3 mt-6 bg-[#8966C5] hover:bg-[#7452AF] text-white px-6 py-3 rounded-full font-medium transition-colors"
        >
            Explorar productos
        <ArrowRight size={18} />
        </Link>

        </div>

        {/* Imagen promocional */}
        <div className="relative h-72 md:h-auto md:min-h-[420px]">

          <img
            src="/images/banners/navidad.webp"
            alt="Inspiración de regalos navideños en tonos lilas"
            className="absolute inset-0 w-full h-full object-cover object-center"
            fetchPriority="high"
          />

        </div>

      </div>

    </section>
  )
}

export default Hero
