import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Checkout() {
  const navigate = useNavigate()
  const { cart, getCartTotal, clearCart } = useCart()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  })
  const [processing, setProcessing] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setProcessing(true)

    // Simulamos un procesamiento de pago
    setTimeout(() => {
      clearCart()
      setProcessing(false)
      navigate('/success')
    }, 2000)
  }

  if (cart.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-exclamation-triangle display-1 text-warning"></i>
        <h2 className="mt-3">No hay productos en el carrito</h2>
        <p className="text-muted">Agrega productos antes de proceder al pago</p>
        <button 
          className="btn btn-elektra mt-3"
          onClick={() => navigate('/')}
        >
          Ver productos
        </button>
      </div>
    )
  }

  return (
    <div>
      <h1 className="mb-4">
        Finalizar compra
      </h1>

      <div className="row">
        <div className="col-lg-8">
          <form onSubmit={handleSubmit}>
            {/* Información de contacto */}
            <div className="card mb-4">
              <div className="card-header">
                <h5 className="mb-0">Información de contacto</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Nombre completo</label>
                    <input 
                      type="text" 
                      className="form-control"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Email</label>
                    <input 
                      type="email" 
                      className="form-control"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-12 mb-3">
                    <label className="form-label">Teléfono</label>
                    <input 
                      type="tel" 
                      className="form-control"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Dirección de envío */}
            <div className="card mb-4">
              <div className="card-header">
                <h5 className="mb-0">Dirección de envío</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-12 mb-3">
                    <label className="form-label">Dirección</label>
                    <input 
                      type="text" 
                      className="form-control"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Ciudad</label>
                    <input 
                      type="text" 
                      className="form-control"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Código Postal</label>
                    <input 
                      type="text" 
                      className="form-control"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Información de pago (simulada) */}
            <div className="card mb-4">
              <div className="card-header">
                <h5 className="mb-0">Información de pago</h5>
              </div>
              <div className="card-body">
                
                <div className="row">
                  <div className="col-md-12 mb-3">
                    <label className="form-label">Número de tarjeta</label>
                    <input 
                      type="text" 
                      className="form-control"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      placeholder="1234 5678 9012 3456"
                      required
                    />
                  </div>
                  <div className="col-md-12 mb-3">
                    <label className="form-label">Nombre en la tarjeta</label>
                    <input 
                      type="text" 
                      className="form-control"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Fecha de expiración</label>
                    <input 
                      type="text" 
                      className="form-control"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      placeholder="MM/AA"
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">CVV</label>
                    <input 
                      type="text" 
                      className="form-control"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleChange}
                      placeholder="123"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-elektra btn-lg w-100 mb-5"
              disabled={processing}
            >
              {processing ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Procesando...
                </>
              ) : (
                <>
                  <i className="bi bi-check-circle me-2"></i>
                  Confirmar compra
                </>
              )}
            </button>
          </form>
        </div>

        {/* Resumen del pedido */}
        <div className="col-lg-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Resumen del pedido</h5>
            </div>
            <div className="card-body">
              {cart.map(item => (
                <div key={item.id} className="d-flex justify-content-between mb-2">
                  <span className="text-truncate me-2" style={{ maxWidth: '200px' }}>
                    {item.title} x{item.quantity}
                  </span>
                  <span>${(item.price * item.quantity * 20).toFixed(2)} MXN</span>
                </div>
              ))}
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
              <div className="d-flex justify-content-between">
                <strong>Total:</strong>
                <strong className="h5" style={{ color: '#FFC800' }}>
                  ${(getCartTotal() * 20).toFixed(2)} MXN
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
