// Header.jsx — RF-01 + RF-02
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import logo from '../assets/logo.svg'        //LOGO
import { useCarritoStore } from '../store/useCarritoStore.js'

const NOMBRE_TIENDA = 'FrutiVALLE'

function Header() {
  const navigate = useNavigate()

  // CUANTAS UNIDADES LLEVA EL CLIENTE
  const totalUnidades = useCarritoStore((state) =>
    state.productos.reduce((acc, p) => acc + p.cantidad, 0)
  )

  // TITULO DE LA APGINA
  useEffect(() => {
    document.title =
      totalUnidades > 0 ? `(${totalUnidades}) ${NOMBRE_TIENDA}` : NOMBRE_TIENDA
  }, [totalUnidades]) 
  return (
    <header className="header">                       

      <div className="header__marca">
        <img src={logo} alt={`Logo de ${NOMBRE_TIENDA}`} className="header__logo" />
        <h1 className="header__titulo">{NOMBRE_TIENDA}</h1>
      </div>

      {/* BOTON INDICA CUANTAS UNIDADES LLEVA EL CLIENTE */}
      <button
        type="button"
        className="header__carrito"
        onClick={() => navigate('/compras')}
        aria-label={`Ver canasta, ${totalUnidades} unidades`}
      >
        🛒
        {totalUnidades > 0 && <span className="header__burbuja">{totalUnidades}</span>}
      </button>
    </header>
  )
}

export default Header