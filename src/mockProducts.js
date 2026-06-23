// Mock data — algunos productos tienen imágenes null o vacías intencionalmente
export const mockProducts = [
  {
    id: 1,
    name: 'Laptop Pro',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop',
    category: 'electronics',
  },
  {
    id: 2,
    name: 'Wireless Mouse',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop', // ← imagen null intencionalmente
    category: 'electronics',
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop',
    category: 'electronics',
  },
  {
    id: 4,
    name: 'Monitor 4K',
    price: 449.99,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop', // ← imagen vacía intencionalmente
    category: 'electronics',
  },
  {
    id: 5,
    name: 'USB Hub',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=500&auto=format&fit=crop',
    category: 'accessories',
  },
]
