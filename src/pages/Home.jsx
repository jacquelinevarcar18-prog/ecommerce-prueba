import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch('https://fakestoreapi.com/products') // API de prueba para productos
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      setProducts(data)
      setError(null)
    } catch (err) {
      setError('Error al cargar los productos')
      console.error('Error completo:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch('https://fakestoreapi.com/products/categories')
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      setCategories(data)
    } catch (err) {
      console.error('Error al cargar categorías:', err)
    }
  }

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    )
  }

  return (
    <div>
      <div className="row mb-4">
        <div className="col text-center">
          <h1 className="mb-3 fw-bold" style={{ color: '#FFC800' }}>
            Bienvenido a nuestra tienda
          </h1>
          <p className="lead text-muted">
            Explora nuestro catálogo de productos y encuentra lo que necesitas
          </p>
        </div>
      </div>

      {/* Filtro de categorías */}
      <div className="row mb-4">
        <div className="col text-center">
          <div className="btn-group flex-wrap" role="group">
            <button
              type="button"
              className={`btn ${selectedCategory === 'all' ? 'btn-elektra' : 'btn-outline-elektra'}`}
              onClick={() => setSelectedCategory('all')}
            >
              Todos
            </button>
            {categories.map(category => (
              <button
                key={category}
                type="button"
                className={`btn ${selectedCategory === category ? 'btn-elektra' : 'btn-outline-elektra'}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Productos */}
      <div className="row">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="alert alert-info">
          No hay productos en esta categoría
        </div>
      )}
    </div>
  )
}

export default Home
