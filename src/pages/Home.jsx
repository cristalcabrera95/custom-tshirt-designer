import { Link } from 'react-router-dom';
import { Palette, Shirt, Sparkles, Truck, Shield, HeartHandshake } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../utils/products';

function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Diseña Tu Estilo Único
              </h1>
              <p className="text-xl mb-8 text-primary-100">
                Crea playeras y sudaderas personalizadas con nuestro diseñador intuitivo. 
                Tu creatividad, nuestra calidad.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/designer" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Empezar a Diseñar
                </Link>
                <Link to="/catalogo" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors">
                  Ver Catálogo
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=600&fit=crop" 
                alt="Custom T-Shirts"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ¿Por Qué Elegirnos?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ofrecemos la mejor experiencia en personalización de ropa con calidad garantizada
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Palette className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Diseñador Intuitivo</h3>
              <p className="text-gray-600">
                Crea diseños únicos con nuestra herramienta fácil de usar
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shirt className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Calidad Premium</h3>
              <p className="text-gray-600">
                Materiales de la más alta calidad para tus diseños
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Envío Rápido</h3>
              <p className="text-gray-600">
                Entrega en 5-7 días hábiles a todo México
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Productos Destacados
            </h2>
            <p className="text-gray-600">
              Descubre nuestra selección de productos más populares
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/catalogo" className="btn-primary inline-block">
              Ver Todo el Catálogo
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">
            ¿Listo para crear algo increíble?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Únete a miles de clientes satisfechos que han creado sus diseños únicos con nosotros
          </p>
          <Link to="/designer" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors inline-block">
            Crear Mi Diseño Ahora
          </Link>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <Shield className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Compra Segura</h3>
              <p className="text-gray-600">Protegemos tus datos y transacciones</p>
            </div>
            <div>
              <HeartHandshake className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Satisfacción Garantizada</h3>
              <p className="text-gray-600">30 días para devoluciones sin preguntas</p>
            </div>
            <div>
              <Truck className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Envío Gratis</h3>
              <p className="text-gray-600">En compras superiores a $999</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
