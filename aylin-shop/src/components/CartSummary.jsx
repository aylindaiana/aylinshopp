import { MessageCircle, Info } from 'lucide-react'

import { useCart } from '../hooks/useCart'
import { formatPrice } from '../utils/formatPrice'
import { useState } from 'react'

import {
  buildOrderMessage,
  buildWhatsAppUrl
} from '../services/whatsapp'

function CartSummary() {

    const {
    cartItems,
    totalItems,
    subtotal,
    hasPendingPrices
    } = useCart()

    const [delivery, setDelivery] = useState('A coordinar')

    const message = buildOrderMessage({
    cartItems,
    totalItems,
    subtotal,
    hasPendingPrices,
    delivery
    })

    const whatsappUrl = buildWhatsAppUrl(message)

    return (
        <aside className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">

        <h2 className="text-xl font-bold text-dark">
            Resumen del pedido
        </h2>

        <div className="mt-6 space-y-4">

            <div className="flex justify-between gap-3 text-sm">

            <span className="text-gray-500">
                Productos
            </span>

            <span className="font-medium">
                {totalItems} unidades
            </span>

            </div>

            <div className="flex justify-between gap-3 text-sm">

            <span className="text-gray-500">
                Subtotal confirmado
            </span>

            <span className="font-medium">
                {formatPrice(subtotal)}
            </span>

            </div>

            <div className="flex justify-between gap-3 text-sm">

            <span className="text-gray-500">
                Envío
            </span>

            <span className="font-medium">
                A coordinar
            </span>

            </div>

        </div>

        <hr className="my-6 border-gray-200" />

        <div className="flex flex-wrap items-center justify-between gap-3">

            <span className="font-semibold text-dark">
            Total de productos
            </span>

            <span className="text-2xl font-bold text-[#8966C5]">
            {hasPendingPrices
                ? 'A confirmar'
                : formatPrice(subtotal)}
            </span>

        </div>

        {hasPendingPrices && (

            <div className="mt-5 flex items-start gap-3 bg-amber-50 text-amber-800 rounded-xl p-3">

            <Info size={18} className="shrink-0" />

            <p className="text-xs leading-relaxed">
                Hay productos con precios pendientes.
                El importe mostrado no representa
                el total definitivo del pedido.
            </p>

            </div>

        )}

        {/* Forma de entrega */}
        <div className="mt-6">

        <label
            htmlFor="delivery"
            className="block text-sm font-medium text-dark mb-2"
        >
            Forma de entrega
        </label>

        <select
            id="delivery"
            value={delivery}
            onChange={event => setDelivery(event.target.value)}
            className="w-full border border-gray-200 rounded-xl bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#8966C5]"
        >

            <option value="A coordinar">
            A coordinar
            </option>

            <option value="Retiro">
            Retiro
            </option>

            <option value="Envío a domicilio">
            Envío a domicilio
            </option>

        </select>

        </div>

        {whatsappUrl && totalItems > 0 ? (

        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-xl py-4 px-3 text-sm font-semibold transition-colors"
        >

            <MessageCircle size={20} />
            Realizar pedido por WhatsApp
        </a>

        ) : (

        <button
            type="button"
            disabled
            className="mt-6 w-full flex items-center justify-center gap-2 bg-gray-300 text-white rounded-xl py-4 px-3 text-sm font-semibold cursor-not-allowed"
        >
            <MessageCircle size={20} />

            WhatsApp no disponible

        </button>
        )}

        <p className="mt-4 text-xs text-center text-gray-400">
            Confirmaremos disponibilidad, precio final
            y forma de entrega.
        </p>

        </aside>
    )
}

export default CartSummary