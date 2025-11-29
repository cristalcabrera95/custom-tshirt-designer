# 🖼️ Guía Visual del Proyecto

## 📱 Todas las Vistas del Sitio

### 1. 🏠 Página de Inicio (/)

**Elementos**:
- Hero section con gradient azul
- Texto principal: "Diseña Tu Estilo Único"
- 2 botones CTA: "Empezar a Diseñar" y "Ver Catálogo"
- Sección "¿Por Qué Elegirnos?" con 3 tarjetas:
  - Diseñador Intuitivo
  - Calidad Premium
  - Envío Rápido
- Grid de 4 productos destacados
- CTA grande: "¿Listo para crear algo increíble?"
- Sección de confianza con 3 íconos

**Colores**: Azul primary (#0ea5e9), Blanco, Gris

---

### 2. 🔐 Login (/login)

**Elementos**:
- Formulario centrado con shadow
- Ícono de login arriba
- Título: "Iniciar Sesión"
- 2 inputs: Usuario y Contraseña
- Botón "Iniciar Sesión"
- Cuadro azul con credenciales de prueba
- Link: "¿No tienes una cuenta? Explorar catálogo"

**Funcionalidad**:
- Validación de campos vacíos
- Mensaje de error si credenciales incorrectas
- Redirección a home después de login exitoso

---

### 3. ℹ️ Sobre Nosotros (/about)

**Secciones**:
1. **Hero azul** con título
2. **Misión y Visión** en grid 2 columnas con íconos
3. **Historia** - texto narrativo
4. **Políticas** - 4 tarjetas:
   - Política de Calidad
   - Política de Devoluciones
   - Política de Privacidad
   - Política de Envíos
5. **Contacto** - 3 columnas con íconos:
   - Ubicación (Zapopan, Jalisco)
   - Teléfono
   - Email
6. **Redes Sociales** - 3 botones circulares

---

### 4. ❓ FAQ (/faq)

**Estructura**:
- Hero azul con ícono de ayuda
- 5 categorías de FAQs con acordeones:
  1. Pedidos y Envíos (3 preguntas)
  2. Diseño y Personalización (4 preguntas)
  3. Pagos y Facturación (3 preguntas)
  4. Productos y Tallas (3 preguntas)
  5. Devoluciones y Cambios (3 preguntas)
- Sección de ubicación con:
  - Dirección completa
  - Horario de atención
  - Datos de contacto
  - Mapa placeholder
- CTA final: "¿No encontraste lo que buscabas?"

---

### 5. 🛍️ Catálogo (/catalogo)

**Layout**:
- Sidebar izquierdo con filtros:
  - Categorías (Todos, Playeras, Sudaderas)
  - Ordenar por (dropdown)
- Grid principal de productos (3 columnas)
- Cada ProductCard muestra:
  - Imagen
  - Botón wishlist (corazón)
  - Nombre
  - Descripción
  - Colores disponibles (círculos)
  - Precio
  - Botón agregar al carrito

**Funcionalidades**:
- Filtro por categoría (actualización inmediata)
- Ordenamiento por precio/nombre
- Contador de productos mostrados
- Hover effects en cards

---

### 6. 👕 Detalle de Producto (/product/:id)

**Layout**:
- Botón "Volver" arriba
- Grid 2 columnas:
  - **Izquierda**: Imagen grande del producto
  - **Derecha**: 
    - Nombre y precio
    - Descripción
    - Selector de color (círculos)
    - Selector de talla (botones)
    - Cantidad (+/-)
    - Botón "Agregar al Carrito"
    - Botón wishlist (corazón)
    - Botón "Personalizar Este Producto"
    - Información de envío y garantía

- **Abajo**: Detalles del producto
  - Características (2 columnas)
  - Cuidados

---

### 7. 🛒 Carrito (/cart)

**Si vacío**:
- Ícono grande de bolsa
- Mensaje: "Tu carrito está vacío"
- Botón a catálogo

**Si tiene productos**:
- Lista de productos con:
  - Imagen
  - Nombre, color, talla
  - Precio
  - Controles de cantidad (+/-)
  - Botón eliminar
- Sidebar derecho:
  - Resumen del pedido
  - Subtotal
  - Envío (o "Gratis")
  - Total
  - Radio buttons de métodos de pago:
    - Tarjeta
    - PayPal
    - OXXO
    - Transferencia
  - Botón "Proceder al Pago"
  - Link "Continuar Comprando"

---

### 8. 💖 Wishlist (/wishlist)

**Si vacía**:
- Ícono de corazón grande
- Mensaje: "Tu wishlist está vacía"
- Botón a catálogo

**Si tiene productos**:
- Grid de productos (4 columnas)
- Cada card muestra:
  - Imagen
  - Nombre
  - Descripción corta
  - Precio
  - Botón "Agregar" al carrito
  - Botón eliminar (basurero)

---

### 9. 👤 Cuenta (/account)

**Requiere login** - Redirect a /login si no autenticado

**Layout**:
- Sidebar izquierdo con:
  - Avatar circular
  - Nombre y email
  - 4 botones de navegación:
    - Mi Perfil
    - Mis Pedidos (con badge)
    - Mi Wishlist (con badge)
    - Cerrar Sesión (rojo)

**3 Tabs**:

**Tab 1: Perfil**
- Información personal
- Nombre completo
- Usuario
- Email
- Dirección
- Teléfono
- Botón "Editar" arriba

**Tab 2: Pedidos**
- Lista de pedidos con:
  - Número de pedido
  - Fecha
  - Badge de estado (color según estado)
  - Cantidad de productos
  - Total
- Estados: Pendiente, Procesando, Enviado, Entregado

**Tab 3: Wishlist**
- Grid 2x2 de primeros 4 productos
- Link "Ver todos"
- Si vacía: mensaje y botón a catálogo

---

### 10. 🎨 Diseñador (/designer) - **LA ESTRELLA DEL PROYECTO**

**Layout completo**:

**Sidebar Izquierdo** (3 paneles):

1. **Tipo de Prenda**
   - 2 botones con imagen:
     - Playera
     - Sudadera
   - Seleccionado con borde azul

2. **Tu Diseño**
   - Botón "Subir Imagen" (azul)
   - Botón "Eliminar Imagen" (rojo, si hay imagen)
   - Tip: "Usa imágenes PNG con fondo transparente"

3. **Herramientas**
   - Botón "Rotar 45°"
   - Grid 2x2:
     - Zoom +
     - Zoom -
   - Botón "Exportar Diseño" (verde)
   - Botón "Guardar y Continuar" (azul)

4. **Instrucciones**
   - Lista numerada 1-6 con pasos

**Panel Principal** (Canvas):
- Fondo gris claro
- Canvas de Konva (500x600px)
- Mockup de prenda (playera o sudadera)
- Imagen del usuario (si subió):
  - Draggable
  - Controles de resize (esquinas)
  - Rotación con manijas
- Barra inferior:
  - Zoom actual (%)
  - Rotación actual (°)

**Interacciones del Canvas**:
- Click fuera deselecciona
- Click en imagen selecciona (muestra transformer)
- Drag para mover
- Esquinas para resize
- Rotación con control circular

**Estados visuales**:
- Imagen sin subir: solo mockup visible
- Imagen seleccionada: transformer visible con manijas
- Zoom cambia el scale del stage

---

## 🎯 Componentes Reutilizables

### Navbar
**Elementos**:
- Logo (ícono + "CustomTees")
- Links: Inicio, Catálogo, Diseñador, Nosotros, FAQ
- Íconos: Wishlist (con contador), Carrito (con contador), User
- Dropdown en hover de usuario (si autenticado)
- Menú hamburguesa en mobile

### Footer
**4 Columnas**:
1. Sobre nosotros + redes sociales
2. Enlaces rápidos
3. Atención al cliente
4. Contacto (dirección, teléfono, email)
- Copyright abajo

### ProductCard
**Estructura**:
- Imagen con hover scale
- Botón wishlist arriba-derecha
- Nombre
- Descripción (2 líneas max)
- Colores disponibles (círculos)
- Precio grande + botón carrito

---

## 🎨 Paleta de Colores

```
Primary:    #0ea5e9 (Azul cielo)
Primary-50: #f0f9ff (Azul muy claro)
Primary-600: #0284c7 (Azul oscuro)
Gray-50:    #f9fafb (Fondo)
Gray-900:   #111827 (Texto)
Red-500:    #ef4444 (Eliminar)
Green-600:  #16a34a (Éxito)
```

## 📐 Medidas y Espaciados

- Max width container: 7xl (1280px)
- Padding horizontal: px-4 sm:px-6 lg:px-8
- Padding vertical sections: py-8 / py-16
- Border radius: rounded-lg (8px)
- Sombras: shadow-md

## 🔤 Tipografía

- Font family: System fonts (Apple, Segoe UI, Roboto)
- Títulos principales: text-3xl / text-4xl font-bold
- Subtítulos: text-xl / text-2xl font-semibold
- Texto normal: text-base text-gray-600
- Botones: font-semibold

## 📱 Responsive Breakpoints

```
sm:  640px  (móviles grandes)
md:  768px  (tablets)
lg:  1024px (laptops)
xl:  1280px (desktop)
2xl: 1536px (pantallas grandes)
```

## ✨ Animaciones y Transiciones

- Hover en botones: `transition-colors duration-200`
- Hover en cards: `hover:shadow-xl transition-shadow duration-300`
- Hover en imágenes: `hover:scale-110 transition-transform duration-300`
- Apertura de acordeones: suave con Tailwind

## 🎭 Estados Visuales

**Botones**:
- Normal: bg-primary-600
- Hover: bg-primary-700
- Disabled: opacity-50 cursor-not-allowed

**Inputs**:
- Normal: border-gray-300
- Focus: ring-2 ring-primary-500

**Cards**:
- Normal: shadow-md
- Hover: shadow-xl

## 🚀 Performance Visual

- Imágenes: lazy loading con URLs optimizadas
- Grid: CSS Grid nativo (rápido)
- Transitions: solo transform y opacity (GPU)
- Canvas Konva: renderizado eficiente

---

## 📋 Checklist de Vistas

✅ Inicio - Hero, features, productos destacados  
✅ Login - Formulario con validación  
✅ Sobre Nosotros - Misión, visión, políticas  
✅ FAQ - 15+ preguntas en 5 categorías  
✅ Catálogo - Filtros y 12 productos  
✅ Detalle Producto - Completo con opciones  
✅ Carrito - Cálculo, métodos de pago  
✅ Wishlist - Persistente con localStorage  
✅ Cuenta - 3 tabs con info completa  
✅ Diseñador - Konva completamente funcional  

**Total: 10/10 vistas ✅**

---

¡Todo el proyecto está completo y listo para usar! 🎉
