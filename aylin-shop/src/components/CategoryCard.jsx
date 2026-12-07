function CategoryCard({ category }) {
  return (
    <article className="group text-center">

      {/* Imagen de la categoría */}
      <div className="aspect-square rounded-full overflow-hidden bg-secondary">

        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

      </div>

      {/* Nombre */}
      <h3 className="mt-4 text-base font-semibold text-dark group-hover:text-[#8966C5] transition-colors">

        {category.name}

      </h3>

      {/* Descripción */}
      <p className="mt-1 text-xs text-gray-500">

        {category.description}

      </p>

    </article>
  )
}

export default CategoryCard
