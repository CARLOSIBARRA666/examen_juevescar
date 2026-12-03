// ProductosAxios.jsx — RF-09
import { useState, useEffect } from 'react'
import axios from 'axios'                                   // para axios.isCancel

import { apiDummy } from '../services/apiDummy.js'         // instancia con baseURL
import { useCarritoStore } from '../store/useCarritoStore.js'
import { formatearPrecio } from '../utils/formato.js'

// categorías que existen en DummyJSON
const CATEGORIAS = [
  { valor: 'todas', texto: 'Todas' },
  { valor: 'groceries', texto: 'Mercado' },
  { valor: 'beauty', texto: 'Belleza' },
  { valor: 'smartphones', texto: 'Celulares' },
  { valor: 'laptops', texto: 'Portátiles' },
  { valor: 'home-decoration', texto: 'Hogar' },
]

function ProductosAxios() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [categoria, setCategoria] = useState('todas')     // estado del selector

  const agregarProducto = useCarritoStore((state) => state.agregarProducto)

  // se ejecuta al montar Y CADA VEZ QUE CAMBIA "categoria" -> re-consulta la API
  useEffect(() => {
    const controlador = new AbortController()

    const cargarProductos = async () => {
      try {
        setCargando(true)
        // endpoint según categoría (DummyJSON por categoría)
        const endpoint = categoria === 'todas' ? '/products?limit=24' : `/products/category/${categoria}`
        const respuesta = await apiDummy.get(endpoint, { signal: controlador.signal })  // .data automático
        const normalizados = respuesta.data.products.map((p) => ({                      // DummyJSON: { products:[...] }
          id: `dj-${p.id}`,
          titulo: p.title,
          precio: p.price,
          imagen: p.thumbnail,            // DummyJSON usa "thumbnail"
          categoria: p.category,
        }))
        setProductos(normalizados)
        setError(null)
      } catch (err) {
        if (!axios.isCancel(err)) setError('No se pudieron cargar los productos. ' + err.message) // no es error si fue cancelación
      } finally {
        if (!controlador.signal.aborted) setCargando(false)
      }
    }

    cargarProductos()
    return () => controlador.abort()      // limpieza: si la categoría cambia rápido, cancela la anterior
  }, [categoria])                         // <- DEPENDENCIA: re-consultar al cambiar categoría

  return (
    <div>
      <div className="catalogo__barra">
        <h2 className="catalogo__titulo">DummyJSON <span className="etiqueta etiqueta--axios">Axios</span></h2>

        {/* SELECTOR DE CATEGORÍA (controlado); al cambiar, dispara el useEffect */}
        <select className="buscador" value={categoria} onChange={(e) => setCategoria(e.target.value)} aria-label="Filtrar por categoría">
          {CATEGORIAS.map((c) => <option key={c.valor} value={c.valor}>{c.texto}</option>)}
        </select>
      </div>

      {cargando ? (
        <div className="estado estado--cargando"><span className="spinner" aria-hidden="true"></span>Cargando productos con Axios...</div>
      ) : error ? (
        <div className="estado estado--error">⚠️ {error}</div>
      ) : (
        <div className="grilla">
          {productos.map((producto) => (
            <article key={producto.id} className="tarjeta">
              <div className="tarjeta__imagen"><img src={producto.imagen} alt={producto.titulo} loading="lazy" /></div>
              <span className="tarjeta__categoria">{producto.categoria}</span>
              <h3 className="tarjeta__titulo">{producto.titulo}</h3>
              <p className="tarjeta__precio">{formatearPrecio(producto.precio)}</p>
              <button type="button" className="btn btn--primario" onClick={() => agregarProducto(producto)}>Agregar al carrito</button>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductosAxios