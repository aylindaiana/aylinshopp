import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'

import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import NotFoundPage from './pages/NotFoundPage'
import ProductDetailPage from './pages/ProductDetailPage'

function App() {
  return (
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

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  )
}

export default App
