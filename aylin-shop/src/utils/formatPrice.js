export function formatPrice(price) {
  if (price === null || price === undefined) {
    return 'Consultar precio'
  }

  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
  }).format(price)
}
