import { store } from '../config/store'
import { formatPrice } from '../utils/formatPrice'

export function buildOrderMessage({
  cartItems,
  totalItems,
  subtotal,
  hasPendingPrices,
  delivery = 'A coordinar'
}) {

  const lines = [
    `¡Hola, ${store.name}! 💜`,
    'Quiero realizar el siguiente pedido:',
    ''
  ]

  cartItems.forEach(item => {

    lines.push(`• ${item.name}`)
    lines.push(`  SKU: ${item.sku}`)
    lines.push(`  Cantidad: ${item.quantity}`)

    if (item.hasPrice) {

      lines.push(
        `  Precio unitario: ${formatPrice(item.price)}`
      )

      lines.push(
        `  Subtotal: ${formatPrice(item.subtotal)}`
      )

    } else {

      lines.push('  Precio: A confirmar')

    }

    lines.push('')
  })

  lines.push(`Total de unidades: ${totalItems}`)

  lines.push(
    `Subtotal confirmado: ${formatPrice(subtotal)}`
  )

  lines.push(
    `Total del pedido: ${
      hasPendingPrices
        ? 'A confirmar'
        : formatPrice(subtotal)
    }`
  )

  lines.push(`Entrega: ${delivery}`)
  lines.push('Costo de envío: A coordinar')
  lines.push('')

  lines.push(
    '¿Podrían confirmarme disponibilidad y medios de pago?'
  )

  return lines.join('\n')
}

export function buildWhatsAppUrl(message) {

  const phone = store.whatsapp

  if (!/^[1-9]\d{7,14}$/.test(phone)) {
    return null
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}