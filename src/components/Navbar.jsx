import {Link, useNavigate} from 'react-router-dom';
import {ShoppingCart, Heart, User, Menu, X, Palette} from 'lucide-react';
import {useState} from 'react';
import {useAuthStore, useCartStore, useWishlistStore} from '../store';

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const {isAuthenticated, user, logout} = useAuthStore();
    const {getItemCount} = useCartStore();
    const wishlist = useWishlistStore(state => state.items);
    const navigate = useNavigate();
    const [openUserMenu, setOpenUserMenu] = useState(false);


    const handleLogout = () => {
        logout();
        navigate('/');
        setIsMenuOpen(false);
    };

    const cartCount = getItemCount();
    const wishlistCount = wishlist.length;

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <Palette className="w-8 h-8 text-primary-600"/>
                        <span
                            className="text-3xl font-bold bg-gradient-to-br from-blue-900 to-blue-600 bg-clip-text text-transparent">Custom Wear</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-gray-700 hover:text-primary-600 transition-colors">
                            Inicio
                        </Link>
                        <Link to="/catalogo" className="text-gray-700 hover:text-primary-600 transition-colors">
                            Catálogo
                        </Link>
                        <Link to="/designer" className="text-gray-700 hover:text-primary-600 transition-colors">
                            Diseñador
                        </Link>
                        <Link to="/about" className="text-gray-700 hover:text-primary-600 transition-colors">
                            Nosotros
                        </Link>
                        <Link to="/faq" className="text-gray-700 hover:text-primary-600 transition-colors">
                            FAQ
                        </Link>
                    </div>

                    {/* Icons */}
                    <div className="hidden md:flex items-center space-x-4">
                        <Link to="/wishlist"
                              className="relative text-gray-700 hover:text-primary-600 transition-colors">
                            <Heart className="w-6 h-6"/>
                            {wishlistCount > 0 && (
                                <span
                                    className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
                            )}
                        </Link>

                        <Link to="/cart" className="relative text-gray-700 hover:text-primary-600 transition-colors">
                            <ShoppingCart className="w-6 h-6"/>
                            {cartCount > 0 && (
                                <span
                                    className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
                            )}
                        </Link>

                        {isAuthenticated ? (
                            <div className="relative group inline-block">
                                <button
                                    className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors">
                                    <User className="w-6 h-6"/>
                                    <span className="text-sm">{user?.name}</span>
                                </button>

                                <div className="
                                      absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg py-2
                                      opacity-0 group-hover:opacity-100
                                      pointer-events-none group-hover:pointer-events-auto
                                      transition
                                ">
                                    <Link
                                        to="/account"
                                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                                    >
                                        Mi Cuenta
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                                    >
                                        Cerrar Sesión
                                    </button>
                                </div>
                            </div>

                        ) : (
                            <Link
                                to="/login"
                                className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors"
                            >
                                <User className="w-6 h-6"/>
                                <span className="text-sm">Iniciar Sesión</span>
                            </Link>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden text-gray-700"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t">
                    <div className="px-4 py-3 space-y-3">
                        <Link
                            to="/"
                            className="block text-gray-700 hover:text-primary-600"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Inicio
                        </Link>
                        <Link
                            to="/catalogo"
                            className="block text-gray-700 hover:text-primary-600"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Catálogo
                        </Link>
                        <Link
                            to="/designer"
                            className="block text-gray-700 hover:text-primary-600"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Diseñador
                        </Link>
                        <Link
                            to="/about"
                            className="block text-gray-700 hover:text-primary-600"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Nosotros
                        </Link>
                        <Link
                            to="/faq"
                            className="block text-gray-700 hover:text-primary-600"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            FAQ
                        </Link>

                        <div className="border-t pt-3 space-y-3">
                            <Link
                                to="/wishlist"
                                className="flex items-center space-x-2 text-gray-700"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <Heart className="w-5 h-5"/>
                                <span>Wishlist ({wishlistCount})</span>
                            </Link>
                            <Link
                                to="/cart"
                                className="flex items-center space-x-2 text-gray-700"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <ShoppingCart className="w-5 h-5"/>
                                <span>Carrito ({cartCount})</span>
                            </Link>

                            {isAuthenticated ? (
                                <>
                                    <Link
                                        to="/account"
                                        className="flex items-center space-x-2 text-gray-700"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <User className="w-5 h-5"/>
                                        <span>{user?.name}</span>
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center space-x-2 text-gray-700"
                                    >
                                        <span>Cerrar Sesión</span>
                                    </button>
                                </>
                            ) : (
                                <Link
                                    to="/login"
                                    className="flex items-center space-x-2 text-gray-700"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <User className="w-5 h-5"/>
                                    <span>Iniciar Sesión</span>
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
