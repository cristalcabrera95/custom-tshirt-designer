import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Palette, Truck, Shield, ArrowLeft } from 'lucide-react';
import { getProductById } from '../utils/products';
import { useCartStore, useWishlistStore } from '../store';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);

  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || 'white');
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  const addToCart = useCartStore(state => state.addToCart);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistStore();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Producto no encontrado</h2>
          <Link to="/catalogo" className="text-primary-600 hover:text-primary-700">
            Volver al catálogo
          </Link>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    const productWithOptions = {
      ...product,
      selectedColor,
      selectedSize,
      quantity
    };
    
    for (let i = 0; i < quantity; i++) {
      addToCart(productWithOptions);
    }
    
    // Mostrar feedback visual (en producción usarías un toast)
    alert('Producto agregado al carrito');
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const colorMap = {
    white: '#ffffff',
    black: '#000000',
    gray: '#6b7280',
    navy: '#1e3a8a',
    red: '#dc2626',
    blue: '#2563eb',
    beige: '#d4a574',
    olive: '#556b2f',
    burgundy: '#800020',
    pink: '#ec4899'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Imagen del producto */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Información del producto */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            
            <div className="flex items-center mb-6">
              <span className="text-4xl font-bold text-primary-600 mr-4">
                ${product.price}
              </span>
              <span className="text-gray-500">MXN</span>
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Selector de color */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">
                Color: <span className="text-primary-600 capitalize">{selectedColor}</span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      selectedColor === color
                        ? 'border-primary-600 ring-2 ring-primary-200'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    style={{ backgroundColor: colorMap[color] || color }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Selector de talla */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">
                Talla: <span className="text-primary-600">{selectedSize}</span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedSize === size
                        ? 'bg-primary-600 text-white'
                        : 'bg-white text-gray-700 border border-gray-300 hover:border-primary-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Cantidad */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Cantidad</h3>
              <div className="flex items-center">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded-l-lg hover:bg-gray-300 transition-colors font-semibold"
                >
                  -
                </button>
                <span className="bg-white border-t border-b border-gray-300 px-6 py-2 font-semibold">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded-r-lg hover:bg-gray-300 transition-colors font-semibold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-primary-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Agregar al Carrito
              </button>

              <button
                onClick={handleWishlistToggle}
                className={`px-6 py-4 rounded-lg font-semibold transition-colors border-2 ${
                  inWishlist
                    ? 'bg-red-50 border-red-500 text-red-600'
                    : 'bg-white border-gray-300 text-gray-700 hover:border-primary-600'
                }`}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-red-500' : ''}`} />
              </button>
            </div>

            {/* Botón personalizar */}
            <Link
                to="/designer"
                state={{ product }} // Pasa el producto a través de state
                className="w-full bg-white text-primary-600 px-6 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors border-2 border-primary-600 flex items-center justify-center mb-8"
            >
              <Palette className="w-5 h-5 mr-2" />
              Personalizar Este Producto
            </Link>

            {/* Información adicional */}
            <div className="bg-gray-100 rounded-lg p-6 space-y-4">
              <div className="flex items-start">
                <Truck className="w-6 h-6 text-primary-600 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Envío Gratis</h4>
                  <p className="text-sm text-gray-600">En compras superiores a $999</p>
                </div>
              </div>

              <div className="flex items-start">
                <Shield className="w-6 h-6 text-primary-600 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Garantía de Calidad</h4>
                  <p className="text-sm text-gray-600">30 días para devoluciones</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detalles del producto */}
        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Detalles del Producto</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Características</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Material: 100% algodón premium</li>
                <li>• Peso: 180 GSM</li>
                <li>• Corte: Regular fit</li>
                <li>• Cuello: Redondo reforzado</li>
                <li>• Costuras: Doble pespunte</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Cuidados</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Lavar a máquina con agua fría</li>
                <li>• Lavar del revés</li>
                <li>• No usar blanqueador</li>
                <li>• Secar a temperatura baja</li>
                <li>• Planchar a temperatura media</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
