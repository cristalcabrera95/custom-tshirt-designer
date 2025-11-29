export const products = [
  {
    id: 1,
    name: 'Playera Clásica Blanca',
    type: 'tshirt',
    price: 299,
    description: 'Playera de algodón 100% de alta calidad. Perfecta para diseños personalizados.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
    colors: ['white', 'black', 'gray', 'navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'playeras'
  },
  {
    id: 2,
    name: 'Playera Premium Negra',
    type: 'tshirt',
    price: 349,
    description: 'Playera premium con acabado suave y duradero. Ideal para diseños vibrantes.',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=500&fit=crop',
    colors: ['black', 'white', 'red', 'blue'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'playeras'
  },
  {
    id: 3,
    name: 'Playera Oversize Gris',
    type: 'tshirt',
    price: 379,
    description: 'Estilo moderno oversize. Comodidad y estilo en una sola prenda.',
    image: 'https://images.unsplash.com/photo-1622445275576-721325763afe?w=500&h=500&fit=crop',
    colors: ['gray', 'black', 'white', 'beige'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'playeras'
  },
  {
    id: 4,
    name: 'Playera Deportiva',
    type: 'tshirt',
    price: 329,
    description: 'Tela técnica que absorbe la humedad. Perfecta para actividades físicas.',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=500&h=500&fit=crop',
    colors: ['navy', 'gray', 'black', 'red'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'playeras'
  },
  {
    id: 5,
    name: 'Sudadera Con Capucha Negra',
    type: 'hoodie',
    price: 699,
    description: 'Sudadera con capucha forrada. Máxima comodidad y calidez.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop',
    colors: ['black', 'gray', 'navy', 'burgundy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'sudaderas'
  },
  {
    id: 6,
    name: 'Sudadera Básica Gris',
    type: 'hoodie',
    price: 649,
    description: 'Sudadera clásica de algodón. Perfecta para el día a día.',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&h=500&fit=crop',
    colors: ['gray', 'black', 'white', 'navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'sudaderas'
  },
  {
    id: 7,
    name: 'Sudadera Oversize',
    type: 'hoodie',
    price: 749,
    description: 'Estilo urbano oversize. Comodidad extrema.',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=500&fit=crop',
    colors: ['beige', 'gray', 'black', 'olive'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    category: 'sudaderas'
  },
  {
    id: 8,
    name: 'Sudadera Con Cierre',
    type: 'hoodie',
    price: 779,
    description: 'Sudadera con cierre frontal completo. Versatilidad y estilo.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=500&fit=crop',
    colors: ['navy', 'black', 'gray', 'red'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'sudaderas'
  },
  {
    id: 9,
    name: 'Playera Cuello V',
    type: 'tshirt',
    price: 319,
    description: 'Elegante playera con cuello en V. Perfecta para ocasiones casuales.',
    image: 'https://images.unsplash.com/photo-1618354691229-88d47f285158?w=500&h=500&fit=crop',
    colors: ['white', 'black', 'navy', 'gray'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'playeras'
  },
  {
    id: 10,
    name: 'Playera Manga Larga',
    type: 'tshirt',
    price: 399,
    description: 'Playera de manga larga. Ideal para climas frescos.',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=500&fit=crop',
    colors: ['black', 'white', 'gray', 'olive'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'playeras'
  },
  {
    id: 11,
    name: 'Sudadera Crop',
    type: 'hoodie',
    price: 679,
    description: 'Sudadera corta estilo crop. Moderna y cómoda.',
    image: 'https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?w=500&h=500&fit=crop',
    colors: ['gray', 'black', 'pink', 'white'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    category: 'sudaderas'
  },
  {
    id: 12,
    name: 'Playera Tie Dye',
    type: 'tshirt',
    price: 429,
    description: 'Playera con diseño tie dye único. Cada pieza es única.',
    image: 'https://images.unsplash.com/photo-1618354691321-fe70209f0f09?w=500&h=500&fit=crop',
    colors: ['multicolor'],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'playeras'
  }
];

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};

export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category);
};

export const getProductsByType = (type) => {
  return products.filter(product => product.type === type);
};
