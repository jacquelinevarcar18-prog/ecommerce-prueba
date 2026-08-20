import { Link } from 'react-router-dom'
import { useEffect } from 'react'

function Success() {
  useEffect(() => {
    // Generar un número de orden aleatorio
    const orderNumber = Math.floor(100000 + Math.random() * 900000)
    sessionStorage.setItem('orderNumber', orderNumber)
  }, [])

  const orderNumber = sessionStorage.getItem('orderNumber')

  return (
    <div className="text-center py-5">
      <div className="mb-4">
        <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '6rem' }}></i>
      </div>
      
      <h1 className="mb-3">¡Compra exitosa!</h1>
      
      <p className="lead text-muted mb-4">
        Tu pedido ha sido procesado correctamente
      </p>
      
      <div className="card mx-auto mb-4" style={{ maxWidth: '500px' }}>
        <div className="card-body">
          <h5 className="card-title">Detalles del pedido</h5>
          <hr />
          <p className="mb-2">
            <strong>Número de orden:</strong> #{orderNumber}
          </p>
          <p className="mb-2">
            <strong>Estado:</strong> <span className="badge bg-success">Confirmado</span>
          </p>
          <p className="mb-0 text-muted small">
            Recibirás un correo de confirmación con los detalles de tu pedido
          </p>
        </div>
      </div>

      <div className="alert alert-info mx-auto" style={{ maxWidth: '600px' }}>
        <i className="bi bi-info-circle me-2"></i>
        Esta es una compra simulada. No se ha procesado ningún pago real.
      </div>
      
      <Link to="/" className="btn btn-elektra btn-lg mt-3">
        <i className="bi bi-house-door me-2"></i>
        Volver al inicio
      </Link>
    </div>
  )
}

export default Success
