import { useCart } from '../context/CartContext'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart(product)
  }

  // Convertir precio a pesos mexicanos (aproximado)
  const precioMXN = (product.price * 20).toFixed(2)

  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card h-100">
        <img 
          src={product.image} 
          className="card-img-top product-image" 
          alt={product.title}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title" style={{ fontSize: '1rem', minHeight: '3em' }}>
            {product.title}
          </h5>
          <p className="card-text text-muted" style={{ fontSize: '0.85rem' }}>
            {product.category}
          </p>
          <div className="mt-auto">
            <div className="d-flex justify-content-end align-items-center mb-2">
              <span className="h5 mb-0" style={{ color: '#FFC800' }}>${precioMXN} MXN</span>
            </div>
            <button 
              className="btn btn-elektra w-100"
              onClick={handleAddToCart}
            >
              <i className="bi bi-cart-plus me-2"></i>
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
