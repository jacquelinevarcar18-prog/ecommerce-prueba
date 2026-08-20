import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { getCartItemsCount } = useCart()
  const itemsCount = getCartItemsCount()

  return (
    <nav className="navbar navbar-expand-lg navbar-light sticky-top" style={{ backgroundColor: '#FFC800', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/" style={{ color: '#1a1a1a' }}>
          <i className="bi bi-shop me-2"></i>
          Tienda de prueba
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/" style={{ color: '#1a1a1a' }}>
                <i className="bi bi-house-door me-1"></i>
                Inicio
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link position-relative fw-semibold" to="/cart" style={{ color: '#1a1a1a' }}>
                <i className="bi bi-cart3 me-1"></i>
                Carrito
                {itemsCount > 0 && (
                  <span className="badge bg-dark badge-cart">
                    {itemsCount}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
