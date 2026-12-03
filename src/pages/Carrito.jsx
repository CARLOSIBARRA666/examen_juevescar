// Carrito.jsx — MI CANASTA (Zustand). Ruta /compras
import { useNavigate } from 'react-router-dom'
import { useCarritoStore } from '../store/useCarritoStore.js'
import { formatearPrecio } from '../utils/formato.js'

function Carrito() {
  const navigate = useNavigate()

  const productos = useCarritoStore((state) => state.productos)
  const sumarCantidad = useCarritoStore((state) => state.sumarCantidad)
  const restarCantidad = useCarritoStore((state) => state.restarCantidad)
  const eliminarProducto = useCarritoStore((state) => state.eliminarProducto)

  if (productos.length === 0) {
    return (
      <div className="estado estado--vacio">
        <p>Tu canasta está vacía 🧺</p>
        <button type="button" className="btn btn--primario" onClick={() => navigate('/catalogo')}>Ir a la vitrina</button>
      </div>
    )
  }

  return (
    <ul className="carrito">
      {productos.map((producto) => (
        <li key={producto.id} className="carrito__item">
          <img src={producto.imagen} alt={producto.titulo} className="carrito__imagen" />
          <div className="carrito__info">
            <h3>{producto.titulo}</h3>
            <p>{formatearPrecio(producto.precio)} c/u</p>
          </div>
          <div className="contador">
            <button type="button" className="contador__btn" onClick={() => restarCantidad(producto.id)} aria-label="Bajar una unidad">−</button>
            <span className="contador__valor">{producto.cantidad}</span>
            <button type="button" className="contador__btn" onClick={() => sumarCantidad(producto.id)} aria-label="Subir una unidad">+</button>
          </div>
          <p className="carrito__subtotal">{formatearPrecio(producto.precio * producto.cantidad)}</p>
          <button type="button" className="btn btn--peligro" onClick={() => eliminarProducto(producto.id)}>🗑 Quitar</button>
        </li>
      ))}
    </ul>
  )
}

export default Carrito
