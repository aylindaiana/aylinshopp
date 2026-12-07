
import { ShoppingBag } from 'lucide-react'

function App() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background">
      <div className="bg-white rounded-3xl shadow-lg p-10 text-center max-w-md">

        <ShoppingBag
          size={60}
          className="mx-auto mb-5 text-primary"
        />

        <h1 className="text-4xl font-bold text-primary">
          Aylin Shop
        </h1>

        <p className="text-gray-500 mt-4">
          Belleza, tecnología y mucho más.
        </p>

        <button className="mt-6 bg-primary text-white px-6 py-3 rounded-full hover:bg-violet-500 transition">
          Descubrir productos
        </button>

      </div>
    </main>
  )
}

export default App
