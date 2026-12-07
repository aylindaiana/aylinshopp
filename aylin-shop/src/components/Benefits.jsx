import {
  Gift,
  ShoppingBag,
  MessageCircle
} from 'lucide-react'

const benefits = [
  {
    id: 1,
    icon: Gift,
    title: 'Regalos especiales',
    description: 'Detalles para cada ocasión'
  },
  {
    id: 2,
    icon: ShoppingBag,
    title: 'Compras fáciles',
    description: 'Elegí tus productos favoritos'
  },
  {
    id: 3,
    icon: MessageCircle,
    title: 'Atención personalizada',
    description: 'Estamos para ayudarte'
  }
]

function Benefits() {
  return (
    <section className="max-w-7xl mx-auto px-5 py-4">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {benefits.map((benefit) => {

          const Icon = benefit.icon

          return (
            <article
              key={benefit.id}
              className="flex items-center gap-4 bg-white border border-violet-100 rounded-2xl p-5"
            >

              <div className="bg-secondary text-violet-700 p-3 rounded-full">
                <Icon size={26} />
              </div>

              <div>

                <h3 className="font-semibold text-dark">
                  {benefit.title}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {benefit.description}
                </p>

              </div>

            </article>
          )
        })}

      </div>

    </section>
  )
}

export default Benefits
