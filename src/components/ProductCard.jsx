import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import { useCartStore, useWishlistStore } from '../store';

function ProductCard({ product }) {
  const addToCart = useCartStore(state => state.addToCart);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistStore();
  
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <Link to={`/product/${product.id}`} className="group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        {/* Imagen */}
        <div className="relative overflow-hidden aspect-square">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          
          {/* Botón wishlist */}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors z-10"
          >
            <Heart 
              className={`w-5 h-5 ${inWishlist ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
            />
          </button>
        </div>

        {/* Información */}
        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-900 mb-1 line-clamp-1">
            {product.name}
          </h3>
          
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {product.description}
          </p>

          {/* Colores disponibles */}
          <div className="flex items-center space-x-1 mb-3">
            {product.colors.slice(0, 4).map((color) => (
              <div
                key={color}
                className="w-5 h-5 rounded-full border-2 border-gray-300"
                style={{ 
                  backgroundColor: color === 'white' ? '#ffffff' : 
                                   color === 'black' ? '#000000' :
                                   color === 'gray' ? '#6b7280' :
                                   color === 'navy' ? '#1e3a8a' :
                                   color === 'red' ? '#dc2626' :
                                   color === 'blue' ? '#2563eb' :
                                   color === 'beige' ? '#d4a574' :
                                   color === 'olive' ? '#556b2f' :
                                   color === 'burgundy' ? '#800020' :
                                   color === 'pink' ? '#ec4899' :
                                   color === 'multicolor' ? 'linear-gradient(to right, red, yellow, green, blue)' : color
                }}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-gray-500">+{product.colors.length - 4}</span>
            )}
          </div>

          {/* Precio y acciones */}
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary-600">
              ${product.price}
            </span>
            
            <button
              onClick={handleAddToCart}
              className="bg-primary-600 text-white p-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
