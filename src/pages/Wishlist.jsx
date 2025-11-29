import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlistStore, useCartStore } from '../store';

function Wishlist() {
  const { items, removeFromWishlist } = useWishlistStore();
  const addToCart = useCartStore(state => state.addToCart);

  const handleAddToCart = (product) => {
    addToCart(product);
    // En producción mostrarías un toast
    alert('Producto agregado al carrito');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Heart className="w-24 h-24 text-gray-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Tu wishlist está vacía</h2>
          <p className="text-gray-600 mb-8">
            Guarda tus productos favoritos para comprarlos más tarde
          </p>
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
        <div className="flex items-center mb-8">
          <Heart className="w-8 h-8 text-primary-600 mr-3 fill-primary-600" />
          <h1 className="text-3xl font-bold text-gray-900">
            Mi Lista de Deseos
          </h1>
        </div>

        <p className="text-gray-600 mb-6">
          Tienes <strong>{items.length}</strong> {items.length === 1 ? 'producto' : 'productos'} en tu wishlist
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden group">
              {/* Imagen */}
              <Link to={`/product/${product.id}`} className="block relative overflow-hidden aspect-square">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </Link>

              {/* Información */}
              <div className="p-4">
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-semibold text-lg text-gray-900 mb-1 line-clamp-1 hover:text-primary-600 transition-colors">
                    {product.name}
                  </h3>
                </Link>
                
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-bold text-primary-600">
                    ${product.price}
                  </span>
                </div>

                {/* Acciones */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center font-semibold"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Agregar
                  </button>

                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Botón para continuar comprando */}
        <div className="mt-12 text-center">
          <Link to="/catalogo" className="btn-secondary inline-block">
            Continuar Explorando
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Wishlist;
