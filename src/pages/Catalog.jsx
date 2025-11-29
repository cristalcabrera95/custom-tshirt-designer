import { useState } from 'react';
import { Filter } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../utils/products';

function Catalog() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  // Filtrar productos
  let filteredProducts = [...products];
  
  if (selectedCategory !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
  }

  // Ordenar productos
  switch (sortBy) {
    case 'price-asc':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'name':
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      // featured - mantener orden original
      break;
  }

  const categories = [
    { id: 'all', name: 'Todos los Productos', count: products.length },
    { id: 'playeras', name: 'Playeras', count: products.filter(p => p.category === 'playeras').length },
    { id: 'sudaderas', name: 'Sudaderas', count: products.filter(p => p.category === 'sudaderas').length }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-primary-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Catálogo de Productos</h1>
          <p className="text-xl text-primary-100">
            Descubre nuestra colección de playeras y sudaderas premium
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar - Filtros */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
                <div className="flex items-center mb-6">
                  <Filter className="w-5 h-5 mr-2 text-primary-600" />
                  <h2 className="text-lg font-semibold">Filtros</h2>
                </div>

                {/* Categorías */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Categorías</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedCategory === category.id
                            ? 'bg-primary-100 text-primary-700 font-semibold'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <span>{category.name}</span>
                        <span className="float-right text-sm text-gray-500">
                          ({category.count})
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ordenar por */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Ordenar por</h3>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="featured">Destacados</option>
                    <option value="name">Nombre (A-Z)</option>
                    <option value="price-asc">Precio: Menor a Mayor</option>
                    <option value="price-desc">Precio: Mayor a Menor</option>
                  </select>
                </div>
              </div>
            </aside>

            {/* Grid de productos */}
            <div className="flex-1">
              <div className="mb-6">
                <p className="text-gray-600">
                  Mostrando <strong>{filteredProducts.length}</strong> productos
                </p>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">
                    No se encontraron productos con los filtros seleccionados
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Tienes un diseño en mente?</h2>
          <p className="text-xl text-primary-100 mb-8">
            Usa nuestro diseñador para crear algo único
          </p>
          <a 
            href="/designer"
            className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
          >
            Ir al Diseñador
          </a>
        </div>
      </section>
    </div>
  );
}

export default Catalog;
