# Custom T-Shirt Designer

Una aplicación web completa para diseñar y personalizar playeras y sudaderas con Konva.js.

## 🚀 Características

- **Diseñador Visual con Konva.js**: Sube imágenes, posiciona, escala y rota diseños sobre mockups de prendas
- **Catálogo de Productos**: Navegación y filtrado de playeras y sudaderas
- **Carrito de Compras**: Gestión completa del carrito (solo frontend)
- **Wishlist**: Guarda tus productos favoritos en localStorage
- **Sistema de Autenticación**: Login simulado con sessionStorage
- **Cuenta de Usuario**: Perfil, historial de pedidos y wishlist
- **Responsive Design**: Compatible con dispositivos móviles y desktop
- **Estado Global con Zustand**: Gestión eficiente del estado

## 📋 Requisitos Previos

- Node.js 16+ 
- npm o yarn

## 🛠️ Instalación

1. **Instalar dependencias**:
```bash
npm install
```

## 🎯 Ejecutar el Proyecto

```bash
npm run dev
```

La aplicación se abrirá automáticamente en `http://localhost:3000`

## 👤 Credenciales de Prueba

### Usuario Administrador
- **Usuario**: `admin`
- **Contraseña**: `admin123`

### Usuario Demo
- **Usuario**: `user`
- **Contraseña**: `user123`

## 📁 Estructura del Proyecto

```
custom-tshirt-designer/
├── src/
│   ├── components/         # Componentes reutilizables
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ProductCard.jsx
│   ├── pages/             # Páginas principales
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── About.jsx
│   │   ├── FAQ.jsx
│   │   ├── Catalog.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Wishlist.jsx
│   │   ├── Account.jsx
│   │   └── Designer.jsx    # Diseñador con Konva
│   ├── store/             # Estado global (Zustand)
│   │   └── index.js
│   ├── utils/             # Utilidades
│   │   ├── products.js
│   │   └── useImage.js
│   ├── styles/            # Estilos globales
│   │   └── index.css
│   ├── App.jsx            # Configuración de rutas
│   └── main.jsx           # Punto de entrada
├── public/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🎨 Tecnologías Utilizadas

### Frontend
- **React 18**: Framework principal
- **Vite**: Build tool y dev server
- **React Router DOM 6**: Navegación
- **Konva.js + React Konva**: Canvas para diseñador de imágenes
- **Zustand**: Estado global
- **Tailwind CSS**: Estilos
- **Lucide React**: Iconos

## 🔧 Funcionalidades Principales

### 1. Diseñador con Konva
- Subir imágenes (JPG, PNG)
- Drag & drop para posicionar
- Resize con controles visuales
- Rotación de imagen
- Zoom del canvas
- Exportar diseño como imagen
- Selección de tipo de prenda (playera/sudadera)

### 2. Catálogo
- Lista de productos con filtros
- Filtrado por categoría (playeras/sudaderas)
- Ordenamiento por precio y nombre
- Vista detallada de producto
- Selección de color y talla
- Agregar a carrito y wishlist

### 3. Carrito de Compras
- Agregar/eliminar productos
- Modificar cantidades
- Cálculo de subtotal y envío
- Envío gratis en compras > $999
- Selección de método de pago (UI only)
- Persistencia en localStorage

### 4. Wishlist
- Guardar productos favoritos
- Persistencia en localStorage
- Agregar directamente al carrito
- Eliminar de wishlist

### 5. Sistema de Usuario
- Login simulado con validación
- SessionStorage para sesión
- Perfil de usuario
- Historial de pedidos simulado
- Visualización de wishlist

## 🎯 Navegación del Sitio

1. **Inicio (/)**: Hero section, productos destacados, características
2. **Login (/login)**: Formulario de autenticación
3. **Sobre Nosotros (/about)**: Misión, visión, políticas, contacto
4. **FAQ (/faq)**: Preguntas frecuentes, ubicación
5. **Catálogo (/catalogo)**: Lista de productos con filtros
6. **Detalle de Producto (/product/:id)**: Información completa del producto
7. **Diseñador (/designer)**: Herramienta Konva para diseñar
8. **Carrito (/cart)**: Gestión de compras
9. **Wishlist (/wishlist)**: Lista de favoritos
10. **Cuenta (/account)**: Perfil y pedidos (requiere login)

## 🎨 Personalización de Estilos

El proyecto usa Tailwind CSS con clases utilitarias personalizadas:

```css
.btn-primary      /* Botón principal */
.btn-secondary    /* Botón secundario */
.input-field      /* Campo de entrada */
.card             /* Tarjeta */
```

Colores principales configurados en `tailwind.config.js`:
- Primary: Azul (#0ea5e9)

## 📦 Build para Producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`

## 🔒 Estado Persistente

### LocalStorage
- Carrito de compras
- Wishlist
- Pedidos simulados

### SessionStorage
- Usuario autenticado
- Sesión de login

## 🚀 Mejoras Futuras (Sugerencias)

- Integración con backend real
- Pasarela de pagos real
- Sistema de usuarios real con base de datos
- Más opciones de personalización (texto, filtros, stickers)
- Preview 3D de prendas
- Galería de diseños de la comunidad
- Sistema de reviews y ratings
- Panel de administración

## 📝 Notas Técnicas

### Decisiones de Arquitectura

1. **Zustand sobre Context API**: Elegido por su simplicidad y mejor rendimiento para un estado global moderado
2. **Tailwind CSS**: Desarrollo rápido con sistema de diseño consistente
3. **Konva.js**: Librería madura para manipulación de canvas con React
4. **Vite**: Build tool moderno con HMR rápido
5. **Router v6**: Navegación declarativa y moderna

### Buenas Prácticas Implementadas

- Componentes funcionales con hooks
- Separación clara de responsabilidades
- Estado global para datos compartidos
- LocalStorage para persistencia
- Código limpio y comentado
- Responsive design mobile-first
- Validación de formularios
- Feedback visual al usuario

## 🤝 Contribuir

Este es un proyecto de demostración. Siéntete libre de:
- Hacer fork del proyecto
- Crear features nuevos
- Mejorar el diseño
- Optimizar el código
- Agregar tests

## 📄 Licencia

MIT License - Libre para uso educativo y comercial

## 👨‍💻 Autor

Proyecto creado como demostración de una aplicación React completa con Konva.js

---

¡Disfruta diseñando tus prendas personalizadas! 🎨👕
