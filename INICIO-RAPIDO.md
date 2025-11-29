# 🚀 INICIO RÁPIDO - Custom T-Shirt Designer

## ⚡ Instalación y Ejecución (3 pasos)

1. **Instalar dependencias**:
```bash
cd custom-tshirt-designer
npm install
```

2. **Ejecutar proyecto**:
```bash
npm run dev
```

3. **Abrir en navegador**:
El proyecto se abrirá automáticamente en `http://localhost:3000`

## 🔐 Credenciales de Prueba

**Usuario Admin**:
- Usuario: `admin`
- Contraseña: `admin123`

**Usuario Demo**:
- Usuario: `user`  
- Contraseña: `user123`

## 📱 Vistas Principales

✅ **Inicio** (/) - Hero, productos destacados
✅ **Login** (/login) - Autenticación con validación
✅ **Sobre Nosotros** (/about) - Misión, visión, políticas, contacto
✅ **FAQ** (/faq) - Preguntas frecuentes, ubicación
✅ **Catálogo** (/catalogo) - Lista con filtros y ordenamiento
✅ **Detalle Producto** (/product/:id) - Vista individual, agregar a carrito
✅ **Diseñador** (/designer) - **Konva.js** para diseñar con imagen
✅ **Carrito** (/cart) - Gestión completa, métodos de pago
✅ **Wishlist** (/wishlist) - Productos favoritos
✅ **Cuenta** (/account) - Perfil, pedidos, wishlist (requiere login)

## 🎨 Características del Diseñador Konva

- ✅ Subir imagen (JPG, PNG)
- ✅ Drag & drop para posicionar
- ✅ Resize con controles visuales
- ✅ Rotar imagen (45° por clic)
- ✅ Zoom in/out del canvas
- ✅ Exportar diseño como PNG
- ✅ Seleccionar tipo de prenda (playera/sudadera)
- ✅ Vista previa en tiempo real

## 🛠️ Tecnologías

- **React 18** + **Vite**
- **React Router DOM 6**
- **Konva.js + React Konva** (diseñador de imágenes)
- **Zustand** (estado global)
- **Tailwind CSS**
- **Lucide React** (iconos)

## 📦 Estructura del Proyecto

```
src/
├── components/          # Navbar, Footer, ProductCard
├── pages/              # Todas las vistas (10 páginas)
├── store/              # Estado global con Zustand
├── utils/              # Productos mock, hooks
├── styles/             # Tailwind CSS
├── App.jsx             # Router principal
└── main.jsx            # Entry point
```

## ✨ Estado Global (Zustand)

1. **useAuthStore** - Autenticación (sessionStorage)
2. **useCartStore** - Carrito (localStorage)
3. **useWishlistStore** - Favoritos (localStorage)
4. **useDesignerStore** - Diseñador Konva
5. **useOrdersStore** - Pedidos simulados

## 🎯 Funcionalidades Completas

✅ Sistema de login simulado con validación
✅ Carrito con cálculo de subtotal y envío
✅ Wishlist persistente
✅ Diseñador Konva completamente funcional
✅ Filtros y ordenamiento en catálogo
✅ Responsive design (mobile + desktop)
✅ Persistencia en localStorage/sessionStorage
✅ Navegación completa con React Router

## 🔧 Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 📝 Notas Importantes

- **Frontend-only**: Todo funciona sin backend
- **Datos mock**: Productos hardcodeados en `src/utils/products.js`
- **Login simulado**: Validación simple, 2 usuarios de prueba
- **Persistencia**: localStorage (carrito, wishlist) y sessionStorage (auth)
- **Imágenes**: URLs de Unsplash como placeholders

## 🚀 Para Producción

Para conectar con backend real:
1. Reemplazar stores con llamadas a API
2. Implementar autenticación real (JWT/OAuth)
3. Conectar pasarela de pagos
4. Base de datos para productos y usuarios
5. Upload de imágenes a servidor/CDN

---

**¡Todo listo para usar! 🎉**

Si tienes dudas, revisa el README.md completo en el proyecto.
