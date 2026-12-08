import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import CartProvider from './context/CartProvider'

import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'

import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import ProductDetailPage from './pages/ProductDetailPage'
import NotFoundPage from './pages/NotFoundPage'

import CartPage from './pages/CartPage'

function App() {
  return (
    <CartProvider>

      <BrowserRouter>

        <ScrollToTop />

        <div className="min-h-screen bg-background">

          <Navbar />

          <main>

            <Routes>

              <Route
                path="/"
                element={<HomePage />}
              />

              <Route
                path="/productos"
                element={<CatalogPage />}
              />

              <Route
                path="/categoria/:slug"
                element={<CatalogPage />}
              />

              <Route
                path="/producto/:id"
                element={<ProductDetailPage />}
              />

              <Route
                path="*"
                element={<NotFoundPage />}
              />
              
              <Route
                path="/carrito"
                element={<CartPage />}
              />

            </Routes>

          </main>

        </div>

      </BrowserRouter>

    </CartProvider>
  )
}

export default App
