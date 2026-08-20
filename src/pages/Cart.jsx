import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Cart() {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart()

  if (cart.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-cart-x display-1 text-muted"></i>
        <h2 className="mt-3">Tu carrito está vacío</h2>
        <p className="text-muted">Agrega productos para comenzar a comprar</p>
        <Link to="/" className="btn btn-elektra mt-3">
          <i className="bi bi-shop me-2"></i>
          Ver productos
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="mb-4">
        <i className="bi bi-cart3 me-2"></i>
        Mi Carrito
      </h1>

      <div className="row">
        <div className="col-lg-8">
          {cart.map(item => (
            <div key={item.id} className="card mb-3">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-2">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="img-fluid cart-item-image"
                    />
                  </div>
                  <div className="col-md-4">
                    <h5 className="card-title">{item.title}</h5>
                    <p className="text-muted small mb-0">{item.category}</p>
                  </div>
                  <div className="col-md-2">
                    <p className="mb-0 fw-bold">${(item.price * 20).toFixed(2)} MXN</p>
                  </div>
                  <div className="col-md-2">
                    <div className="input-group">
                      <button 
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <input 
                        type="text" 
                        className="form-control form-control-sm text-center"
                        value={item.quantity}
                        readOnly
                        style={{ maxWidth: '50px' }}
                      />
                      <button 
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="col-md-2 text-end">
                    <p className="mb-2 fw-bold" style={{ color: '#FFC800' }}>
                      ${(item.price * item.quantity * 20).toFixed(2)} MXN
                    </p>
                    <button 
                      className="btn btn-danger btn-sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="col-lg-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Resumen del pedido</h5>
              <hr />
              
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>${(getCartTotal() * 20).toFixed(2)} MXN</span>
              </div>
              
              <div className="d-flex justify-content-between mb-2">
                <span>Envío:</span>
                <span className="text-success">Gratis</span>
              </div>
              
              <hr />
              
              <div className="d-flex justify-content-between mb-3">
                <strong>Total:</strong>
                <strong className="h5" style={{ color: '#FFC800' }}>
                  ${(getCartTotal() * 20).toFixed(2)} MXN
                </strong>
              </div>
              
              <Link to="/checkout" className="btn btn-elektra w-100 mb-2">
                <i className="bi bi-credit-card me-2"></i>
                Proceder al pago
              </Link>
              
              <Link to="/" className="btn btn-outline-secondary w-100">
                <i className="bi bi-arrow-left me-2"></i>
                Seguir comprando
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
