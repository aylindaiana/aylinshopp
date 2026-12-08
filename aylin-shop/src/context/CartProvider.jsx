import { useState, useEffect } from 'react'

import { CartContext } from './CartContext'
import { products } from '../data/products'

const STORAGE_KEY = 'aylin-shop-cart'

// Buscar un producto activo
function getProduct(id) {
  return products.find(
    product => product.id === id && product.active
  )
}
// Recuperar el carrito guardado
function loadCart() {

  try {

    const savedCart = localStorage.getItem(STORAGE_KEY)
    if (!savedCart) {
      return []
    }

    const parsedCart = JSON.parse(savedCart)

    if (!Array.isArray(parsedCart)) {
      return []
    }

    const validCart = []

    for (const item of parsedCart) {

      if (!item || typeof item !== 'object') {
        continue
      }

      const product = getProduct(item.id)

      if (
        !product ||
        product.stock <= 0 ||
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0
      ) {
        continue
      }

      const existing = validCart.find(
        entry => entry.id === item.id
      )

      if (existing) {

        existing.quantity = Math.min(
          existing.quantity + item.quantity,
          product.stock
        )

      } else {

        validCart.push({
          id: item.id,
          quantity: Math.min(
            item.quantity,
            product.stock
          )
        })

      }
    }

    return validCart

  } catch {
    return []
  }
}

function CartProvider({ children }) {

  const [cart, setCart] = useState(loadCart)

  // Guardar el carrito cuando cambia
  useEffect(() => {

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cart)
      )
    } catch (error) {
      console.error('No se pudo guardar el carrito', error)
    }

  }, [cart])

  // Agregar un producto
  function addToCart(productId, quantity = 1) {

    const product = getProduct(productId)

    if (
      !product ||
      product.stock <= 0 ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      return
    }

    setCart(previousCart => {

      const existingItem = previousCart.find(
        item => item.id === productId
      )

      if (existingItem) {

        return previousCart.map(item =>

          item.id === productId

            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + quantity,
                  product.stock
                )
              }

            : item

        )
      }

      return [
        ...previousCart,
        {
          id: productId,
          quantity: Math.min(
            quantity,
            product.stock
          )
        }
      ]

    })
  }

  // Actualizar la cantidad
  function updateQuantity(productId, quantity) {

    const product = getProduct(productId)

    if (
      !product ||
      product.stock <= 0 ||
      !Number.isInteger(quantity)
    ) {
      return
    }

    const validQuantity = Math.max(
      1,
      Math.min(quantity, product.stock)
    )

    setCart(previousCart =>

      previousCart.map(item =>

        item.id === productId

          ? {
              ...item,
              quantity: validQuantity
            }

          : item

      )

    )
  }

  // Eliminar un producto
  function removeFromCart(productId) {

    setCart(previousCart =>

      previousCart.filter(
        item => item.id !== productId
      )

    )
  }

  // Vaciar el carrito
  function clearCart() {
    setCart([])
  }

  // Combinar el carrito con los datos del inventario
  const cartItems = cart

    .map(item => {

      const product = getProduct(item.id)

      if (!product) {
        return null
      }

      const hasPrice =
        Number.isFinite(product.price) &&
        product.price >= 0

      return {
        ...product,
        quantity: item.quantity,
        hasPrice,
        subtotal: hasPrice
          ? product.price * item.quantity
          : null
      }

    })

    .filter(Boolean)

  // Cantidad total de unidades
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  // Sumar únicamente los precios confirmados
  const subtotal = cartItems.reduce(
    (total, item) => total + (item.subtotal ?? 0),
    0
  )

  // Verificar si existen precios pendientes
  const hasPendingPrices = cartItems.some(
    item => !item.hasPrice
  )

  const value = {
    cartItems,
    totalItems,
    subtotal,
    hasPendingPrices,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider
