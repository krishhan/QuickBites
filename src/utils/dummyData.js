export const categories = [
  { id: '1', name: 'Burger', image: '🍔' },
  { id: '2', name: 'Pizza', image: '🍕' },
  { id: '3', name: 'Sushi', image: '🍣' },
  { id: '4', name: 'Healthy', image: '🥗' },
  { id: '5', name: 'Dessert', image: '🍩' },
  { id: '6', name: 'Drinks', image: '🥤' },
];

export const restaurants = [
  {
    id: 'r1',
    name: 'Burger Joint',
    rating: 4.8,
    deliveryTime: '20-30 min',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=60',
    tags: ['Burger', 'American', 'Fast Food'],
    menu: [
      { id: 'm1', name: 'Classic Cheeseburger', price: 8.99, description: 'Beef patty, cheddar cheese, lettuce, tomato, special sauce', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=60' },
      { id: 'm2', name: 'Double Bacon Burger', price: 11.99, description: 'Double beef patty, bacon, cheddar cheese, BBQ sauce', image: 'https://images.unsplash.com/photo-1594212202875-10eb0c5a2c42?auto=format&fit=crop&w=300&q=60' },
      { id: 'm3', name: 'Fries', price: 3.99, description: 'Crispy golden french fries', image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=300&q=60' },
    ]
  },
  {
    id: 'r2',
    name: 'Pizza Heaven',
    rating: 4.5,
    deliveryTime: '30-45 min',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=60',
    tags: ['Pizza', 'Italian'],
    menu: [
      { id: 'm4', name: 'Margherita Pizza', price: 12.99, description: 'Fresh tomatoes, mozzarella, basil', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=300&q=60' },
      { id: 'm5', name: 'Pepperoni Pizza', price: 14.99, description: 'Classic pepperoni with mozzarella', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=300&q=60' },
    ]
  },
  {
    id: 'r3',
    name: 'Sushi Master',
    rating: 4.9,
    deliveryTime: '40-50 min',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=60',
    tags: ['Sushi', 'Japanese'],
    menu: [
      { id: 'm6', name: 'Salmon Roll', price: 9.99, description: 'Fresh salmon with avocado', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=300&q=60' },
      { id: 'm7', name: 'Tuna Nigiri', price: 11.99, description: 'Premium cuts of tuna over rice', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=300&q=60' },
    ]
  },
];
