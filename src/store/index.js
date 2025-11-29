import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ============================================
// DESIGNER STORE
// ============================================
export const useDesignerStore = create((set) => ({
    selectedGarment: 'tshirt',
    setSelectedGarment: (garment) => set({ selectedGarment: garment }),
    uploadedImage: null,
    setUploadedImage: (image) => set({ uploadedImage: image }),

    // NUEVO: Agregar producto base para personalizar
    baseProduct: null,
    setBaseProduct: (product) => set({ baseProduct: product }),

    clearDesign: () => set({
        uploadedImage: null,
    }),
}));

// ============================================
// AUTH STORE
// ============================================
export const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,

            // Ahora login recibe username y password
            login: (username, password) => {
                // Credenciales de prueba
                const validUsers = [
                    { username: "admin", password: "admin123", role: "admin" },
                    { username: "user", password: "user123", role: "user" },
                ];

                const found = validUsers.find(
                    (u) => u.username === username && u.password === password
                );

                if (!found) return false;

                // Guarda usuario
                set({
                    user: { username: found.username, role: found.role },
                    isAuthenticated: true,
                });

                return true;
            },

            logout: () =>
                set({
                    user: null,
                    isAuthenticated: false,
                }),

            updateUser: (userData) =>
                set((state) => ({
                    user: { ...state.user, ...userData },
                })),
        }),
        {
            name: "auth-storage",
        }
    )
);

// ============================================
// CART STORE
// ============================================
export const useCartStore = create(
    persist(
        (set, get) => ({
            items: [],

            addToCart: (item) => set((state) => {
                const existingItem = state.items.find(
                    (i) => i.id === item.id && i.size === item.size && i.color === item.color
                );

                if (existingItem) {
                    return {
                        items: state.items.map((i) =>
                            i.id === item.id && i.size === item.size && i.color === item.color
                                ? { ...i, quantity: i.quantity + (item.quantity || 1) }
                                : i
                        ),
                    };
                }

                return {
                    items: [...state.items, { ...item, quantity: item.quantity || 1 }],
                };
            }),

            removeFromCart: (itemId, size, color) => set((state) => ({
                items: state.items.filter(
                    (item) => !(item.id === itemId && item.size === size && item.color === color)
                ),
            })),

            updateQuantity: ({ itemId, size, color, quantity }) =>
                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === itemId &&
                        item.size === size &&
                        item.color === color
                            ? { ...item, quantity: Math.max(1, quantity) }
                            : item
                    ),
                })),

            clearCart: () => set({ items: [] }),

            getItemCount: () => {
                const state = get();
                return state.items.reduce((total, item) => total + item.quantity, 0);
            },

            getTotal: () => {
                const state = get();
                return state.items.reduce((total, item) => total + (item.price * item.quantity), 0);
            },
        }),
        {
            name: 'cart-storage',
        }
    )
);

// ============================================
// WISHLIST STORE
// ============================================
export const useWishlistStore = create(
    persist(
        (set, get) => ({
            items: [],

            addToWishlist: (item) => set((state) => {
                const exists = state.items.some((i) => i.id === item.id);

                if (exists) {
                    return state;
                }

                return {
                    items: [...state.items, item],
                };
            }),

            removeFromWishlist: (itemId) => set((state) => ({
                items: state.items.filter((item) => item.id !== itemId),
            })),

            toggleItem: (item) => {
                const state = get();
                const exists = state.items.some((i) => i.id === item.id);

                if (exists) {
                    state.removeFromWishlist(item.id);
                } else {
                    state.addToWishlist(item);
                }
            },

            isInWishlist: (itemId) => {
                const state = get();
                return state.items.some((item) => item.id === itemId);
            },

            clearWishlist: () => set({ items: [] }),
        }),
        {
            name: 'wishlist-storage',
        }
    )
);

// ============================================
// ORDERS STORE
// ============================================
export const useOrdersStore = create(
    persist(
        (set, get) => ({
            orders: [],

            // Crear nueva orden
            createOrder: (orderData) => set((state) => {
                const newOrder = {
                    id: Date.now(),
                    date: new Date().toISOString(),
                    status: 'pending',
                    ...orderData,
                };

                return {
                    orders: [newOrder, ...state.orders],
                };
            }),

            // Actualizar estado de orden
            updateOrderStatus: (orderId, status) => set((state) => ({
                orders: state.orders.map((order) =>
                    order.id === orderId
                        ? { ...order, status }
                        : order
                ),
            })),

            // Obtener orden por ID
            getOrderById: (orderId) => {
                const state = get();
                return state.orders.find((order) => order.id === orderId);
            },

            // Obtener órdenes por estado
            getOrdersByStatus: (status) => {
                const state = get();
                return state.orders.filter((order) => order.status === status);
            },

            // Limpiar órdenes
            clearOrders: () => set({ orders: [] }),
        }),
        {
            name: 'orders-storage',
        }
    )
);