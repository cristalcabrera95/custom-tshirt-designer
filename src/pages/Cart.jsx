import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store';
import { useState } from 'react';

function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, getTotal } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState('credit-card');

  const total = getTotal();
  const shipping = total > 999 ? 0 : 150;
  const finalTotal = total + shipping;

  const handleCheckout = () => {
    alert('Función de pago en desarrollo. Pedido procesado exitosamente.');
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-gray-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Tu carrito está vacío</h2>
          <p className="text-gray-600 mb-8">Descubre nuestros productos y agrega algo increíble</p>
          <Link to="/catalogo" className="btn-primary inline-block">
            Explorar Catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Carrito de Compras</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Lista de productos */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {items.map((item, index) => (
                <div 
                  key={`${item.id}-${index}`}
                  className="flex flex-col sm:flex-row gap-4 p-6 border-b last:border-b-0"
                >
                  {/* Imagen */}
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full sm:w-32 h-32 object-cover rounded-lg"
                  />

                  {/* Info */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-gray-900 mb-1">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {item.selectedColor && `Color: ${item.selectedColor} • `}
                      {item.selectedSize && `Talla: ${item.selectedSize}`}
                    </p>
                    <p className="text-primary-600 font-bold text-lg">
                      ${item.price}
                    </p>
                  </div>

                  {/* Cantidad y acciones */}
                  <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-4">
                    <div className="flex items-center">
                      <button
                          onClick={() =>
                              updateQuantity({
                                itemId: item.id,
                                size: item.size,
                                color: item.color,
                                quantity: item.quantity - 1,
                              })
                          }
                        className="bg-gray-200 text-gray-700 p-1 rounded hover:bg-gray-300 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="mx-3 font-semibold w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                          onClick={() =>
                              updateQuantity({
                                itemId: item.id,
                                size: item.size,
                                color: item.color,
                                quantity: item.quantity + 1,
                              })
                          }
                        className="bg-gray-200 text-gray-700 p-1 rounded hover:bg-gray-300 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={clearCart}
              className="mt-4 text-red-600 hover:text-red-700 font-semibold flex items-center"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Vaciar carrito
            </button>
          </div>

          {/* Resumen y checkout */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Resumen del Pedido</h2>

              {/* Subtotal */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Envío</span>
                  <span>{shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`}</span>
                </div>
                {shipping === 0 && (
                  <p className="text-sm text-green-600">
                    ¡Has desbloqueado envío gratis!
                  </p>
                )}
                {total < 999 && (
                  <p className="text-sm text-gray-500">
                    Agrega ${(999 - total).toFixed(2)} más para envío gratis
                  </p>
                )}
              </div>

              {/* Total */}
              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Método de pago */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Método de Pago</h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="credit-card"
                      checked={paymentMethod === 'credit-card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-gray-700">Tarjeta de Crédito/Débito</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="paypal"
                      checked={paymentMethod === 'paypal'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-gray-700">PayPal</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="oxxo"
                      checked={paymentMethod === 'oxxo'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-gray-700">OXXO</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="transfer"
                      checked={paymentMethod === 'transfer'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-gray-700">Transferencia Bancaria</span>
                  </label>
                </div>
              </div>

              {/* Botones */}
              <button
                onClick={handleCheckout}
                className="btn-primary w-full mb-3 flex items-center justify-center"
              >
                Proceder al Pago
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>

              <Link
                to="/catalogo"
                className="block text-center text-primary-600 hover:text-primary-700 font-semibold"
              >
                Continuar Comprando
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
