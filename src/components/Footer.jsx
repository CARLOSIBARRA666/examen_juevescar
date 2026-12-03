// APIS PIE FIJO
function Footer() {
  const anio = new Date().getFullYear()
  const NOMBRE_APRENDIZ = 'CARLOS IBARRA'
  const NUMERO_FICHA = '3223899'    

  //NOMBRE TIENDA VALLE
  const NOMBRE_TIENDA = 'FrutiVALLE'

  //API
  const APIS = [
    { nombre: 'FakeStoreAPI', url: 'https://fakestoreapi.com' }, // fetch
    { nombre: 'DummyJSON', url: 'https://dummyjson.com' },       // axios 
  ]

  return (
    <footer className="footer">
      <p className="footer__tienda">© {anio} {NOMBRE_TIENDA} · Cali, Valle del Cauca</p>

      <p className="footer__aprendiz">
        Aprendiz: <strong>{NOMBRE_APRENDIZ}</strong> · Ficha: <strong>{NUMERO_FICHA}</strong>
      </p>
      <p className="footer__apis">
        Datos de prueba:{' '}
        {APIS.map((api, i) => (
          <span key={api.url}>
            {i > 0 && ' y '}
            <a href={api.url} target="_blank" rel="noreferrer">{api.nombre}</a>
          </span>
        ))}
      </p>
    </footer>
  )
}

export default Footer