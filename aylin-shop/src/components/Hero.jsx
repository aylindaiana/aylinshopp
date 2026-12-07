import { ArrowRight, Sparkles } from 'lucide-react'

function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-5 py-8">

      <div className="relative overflow-hidden rounded-3xl bg-secondary grid md:grid-cols-2 items-center">

        {/* Contenido del banner */}
        <div className="p-8 md:p-14 lg:p-16">

          <span className="inline-flex items-center gap-2 bg-white/70 text-violet-700 px-4 py-2 rounded-full text-xs font-semibold">

            <Sparkles size={15} />

            ESPECIAL NAVIDAD 2026

          </span>

          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold text-dark leading-tight">
            Pequeños detalles,
            <span className="block text-violet-700">
              grandes sonrisas.
            </span>
          </h1>

          <p className="mt-6 text-gray-600 text-base md:text-lg max-w-md leading-relaxed">
            Descubrí regalos especiales en belleza,
            perfumería, tecnología y mucho más.
            Encontrá ese detalle que hace la diferencia.
          </p>

          <a
            href="#productos"
            className="inline-flex items-center gap-3 mt-8 bg-violet-700 hover:bg-violet-800 text-white px-7 py-4 rounded-full font-medium transition-colors"
          >
            Explorar productos

            <ArrowRight size={20} />

          </a>

        </div>

        {/* Imagen del banner */}
        <div className="h-72 md:h-full min-h-72 bg-violet-200">

          <img
            src="/images/banners/navidad.webp"
            alt="Selección de regalos navideños de Aylin Shop"
            className="w-full h-full object-cover"
          />

        </div>

      </div>

    </section>
  )
}

export default Hero
