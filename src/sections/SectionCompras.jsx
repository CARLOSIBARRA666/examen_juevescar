
import { NavLink, Outlet } from 'react-router-dom'

import banner from '../assets/banner-compras.svg'   
import { useCarritoStore } from '../store/useCarritoStore.js'

function SectionCompras() {
  const distintos = useCarritoStore((state) => state.productos.length)

  return (
    <section className="seccion">
      <img src={banner} alt="Portada de mis compras con canasta de frutas y abarrotes" className="seccion__banner" />
      <div className="pestanas">
        <NavLink to="/compras" end className="pestanas__item">
          Canasta ({distintos})          
        </NavLink>
        <NavLink to="/compras/resumen" className="pestanas__item">
          Pedido                
        </NavLink>
      </div>

      <div className="seccion__contenido">
        <Outlet /> 
      </div>
    </section>
  )
}

export default SectionCompras