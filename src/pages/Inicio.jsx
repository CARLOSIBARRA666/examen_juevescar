// PAGINA DE BIENVENIDA
import { useNavigate } from 'react-router-dom'

import bannerCatalogo from '../assets/banner-catalogo.svg'  // imagen SECCIÓN 1 (Vitrina)
import bannerCompras   from '../assets/banner-compras.svg'  // imagen SECCIÓN 2 (Mi canasta / Mi pedido)

function Inicio() {
  const navigate = useNavigate()

  return (
    <div className="inicio">
      <h2 className="inicio__titulo">Bienvenido a FrutiVALLE</h2>
      <p className="inicio__texto">
        Frutería y tienda de abarrotes en Cali, Valle del Cauca.
        Explora productos reales, arma tu canasta y revisa el total antes de confirmar tu pedido.
      </p>

      <div className="inicio__tarjetas">
        {/* Tarjeta de la SECCIÓN 1 */}
        <article className="tarjeta-inicio">
          <img src={bannerCatalogo} alt="Vista previa de la vitrina de productos" />
          <h3>Vitrina</h3>
          <p>Productos con fetch (FakeStoreAPI) y con Axios (DummyJSON).</p>
          <button
            type="button"
            className="btn btn--primario"
            onClick={() => navigate('/catalogo')} 
          >
            Ver vitrina
          </button>
        </article>
        <article className="tarjeta-inicio">
          <img src={bannerCompras} alt="Vista previa de mi canasta" />
          <h3>Mi canasta</h3>
          <p>Canasta global con Zustand: agregar, subir, bajar y quitar.</p>
          <button
            type="button"
            className="btn btn--secundario"
            onClick={() => navigate('/compras')}
          >
            Ver mi canasta
          </button>
        </article>
      </div>
    </div>
  )
}

export default Inicio