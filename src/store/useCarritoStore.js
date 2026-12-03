// useCarritoStore.js — estado global del carrito con Zustand
import { create } from 'zustand'

// Cada producto del carrito: { id, titulo, precio, imagen, categoria, cantidad }
export const useCarritoStore = create((set) => ({
  productos: [],

  // AGREGAR: si ya está, +1 cantidad; si no, se añade con cantidad 1
  agregarProducto: (producto) =>
    set((state) => {
      const existe = state.productos.find((p) => p.id === producto.id)
      if (existe) {
        return { productos: state.productos.map((p) => (p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p)) }
      }
      return { productos: [...state.productos, { ...producto, cantidad: 1 }] }
    }),

  // SUMAR: +1 unidad
  sumarCantidad: (id) =>
    set((state) => ({ productos: state.productos.map((p) => (p.id === id ? { ...p, cantidad: p.cantidad + 1 } : p)) })),

  // RESTAR: -1 unidad; si llega a 0, sale del carrito
  restarCantidad: (id) =>
    set((state) => ({
      productos: state.productos.map((p) => (p.id === id ? { ...p, cantidad: p.cantidad - 1 } : p)).filter((p) => p.cantidad > 0),
    })),

  // ELIMINAR: quita el producto completo
  eliminarProducto: (id) => set((state) => ({ productos: state.productos.filter((p) => p.id !== id) })),

  // VACIAR: carrito en cero
  vaciarCarrito: () => set({ productos: [] }),
}))
