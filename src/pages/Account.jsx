import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { User, Package, Heart, LogOut, Edit } from 'lucide-react';
import { useAuthStore, useWishlistStore, useOrdersStore } from '../store';

function Account() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const wishlist = useWishlistStore(state => state.items);
  const orders = useOrdersStore(state => state.orders);
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('profile');

  // Redirect si no está autenticado
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Generar pedidos de ejemplo si no hay
  const sampleOrders = orders.length > 0 ? orders : [
    {
      id: 1001,
      date: '2024-11-15T10:30:00',
      status: 'delivered',
      total: 698,
      items: 2
    },
    {
      id: 1002,
      date: '2024-11-20T15:45:00',
      status: 'pending',
      total: 1247,
      items: 3
    }
  ];

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  };

  const statusLabels = {
    pending: 'Pendiente',
    processing: 'Procesando',
    shipped: 'Enviado',
    delivered: 'Entregado',
    cancelled: 'Cancelado'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Mi Cuenta</h1>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-center mb-6">
                <div className="bg-primary-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <User className="w-10 h-10 text-primary-600" />
                </div>
                <h2 className="font-semibold text-lg text-gray-900">{user?.name}</h2>
                <p className="text-sm text-gray-600">{user?.email}</p>
              </div>

              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center ${
                    activeTab === 'profile'
                      ? 'bg-primary-100 text-primary-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <User className="w-5 h-5 mr-3" />
                  Mi Perfil
                </button>

                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center ${
                    activeTab === 'orders'
                      ? 'bg-primary-100 text-primary-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Package className="w-5 h-5 mr-3" />
                  Mis Pedidos
                  {sampleOrders.length > 0 && (
                    <span className="ml-auto bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">
                      {sampleOrders.length}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('wishlist')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center ${
                    activeTab === 'wishlist'
                      ? 'bg-primary-100 text-primary-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Heart className="w-5 h-5 mr-3" />
                  Mi Wishlist
                  {wishlist.length > 0 && (
                    <span className="ml-auto bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">
                      {wishlist.length}
                    </span>
                  )}
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors flex items-center"
                >
                  <LogOut className="w-5 h-5 mr-3" />
                  Cerrar Sesión
                </button>
              </nav>
            </div>
          </div>

          {/* Contenido principal */}
          <div className="lg:col-span-3">
            {/* Tab: Perfil */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Información Personal</h2>
                  <button className="text-primary-600 hover:text-primary-700 font-semibold flex items-center">
                    <Edit className="w-4 h-4 mr-2" />
                    Editar
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Nombre Completo</label>
                    <p className="text-lg text-gray-900">{user?.name}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-600">Usuario</label>
                    <p className="text-lg text-gray-900">{user?.username}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-600">Email</label>
                    <p className="text-lg text-gray-900">{user?.email}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-600">Dirección</label>
                    <p className="text-lg text-gray-900">Av. Principal 123, Zapopan, Jalisco</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-600">Teléfono</label>
                    <p className="text-lg text-gray-900">+52 33 1234 5678</p>
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Pedidos */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Historial de Pedidos</h2>

                {sampleOrders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No tienes pedidos aún</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {sampleOrders.map((order) => (
                      <div key={order.id} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
                          <div>
                            <p className="font-semibold text-gray-900">
                              Pedido #{order.id}
                            </p>
                            <p className="text-sm text-gray-600">
                              {new Date(order.date).toLocaleDateString('es-MX', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </p>
                          </div>
                          <span className={`mt-2 sm:mt-0 inline-block px-3 py-1 rounded-full text-sm font-semibold ${statusColors[order.status]}`}>
                            {statusLabels[order.status]}
                          </span>
                        </div>

                        <div className="flex justify-between items-center">
                          <div className="text-sm text-gray-600">
                            {order.items} {order.items === 1 ? 'producto' : 'productos'}
                          </div>
                          <div className="text-lg font-bold text-gray-900">
                            ${order.total}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab: Wishlist */}
            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Mi Lista de Deseos</h2>

                {wishlist.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">Tu wishlist está vacía</p>
                    <button
                      onClick={() => navigate('/catalogo')}
                      className="btn-primary"
                    >
                      Explorar Productos
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="text-gray-600 mb-6">
                      Tienes {wishlist.length} {wishlist.length === 1 ? 'producto' : 'productos'} guardados
                    </p>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {wishlist.slice(0, 4).map((item) => (
                        <div key={item.id} className="flex gap-4 border border-gray-200 rounded-lg p-4">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-20 h-20 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-1">
                              {item.name}
                            </h3>
                            <p className="text-primary-600 font-bold">${item.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => navigate('/wishlist')}
                      className="mt-6 text-primary-600 hover:text-primary-700 font-semibold"
                    >
                      Ver todos →
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Account;
