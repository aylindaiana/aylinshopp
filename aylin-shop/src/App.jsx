import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Categories from './components/Categories'

function App() {
  return (
    <div className="min-h-screen bg-background">

      <Navbar />

      <main>

        <Hero />

        <Benefits />

        <Categories />

        <section
          id="productos"
          className="max-w-7xl mx-auto px-5 py-12 scroll-mt-52"
        >

          <h2 className="text-3xl font-bold text-dark text-center">
            Productos destacados
          </h2>

          <p className="text-gray-500 text-center mt-3">
            Descubrí nuestros favoritos.
          </p>

        </section>

      </main>

    </div>
  )
}

export default App
