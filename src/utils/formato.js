// formato.js - formato de precios (las APIs de prueba usan USD)
const formateador = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'USD' })

export const formatearPrecio = (valor) => formateador.format(valor)
