import { Restaurant, MenuItem, Order, User, Coupon, DeliveryPerson, AnalyticsData } from '../types';

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Spice Garden',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
    cuisine: ['Indian', 'Asian'],
    rating: 4.8,
    reviews: 2847,
    deliveryTime: '25-35 min',
    deliveryFee: 149,
    distance: '1.2 km',
    priceRange: 'Rs',
    isOpen: true,
    isFavorite: true,
    offers: '20% OFF up to Rs 250',
    featured: true
  },
  {
    id: '2',
    name: 'Pizza Paradise',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
    cuisine: ['Italian', 'Pizza'],
    rating: 4.6,
    reviews: 1923,
    deliveryTime: '20-30 min',
    deliveryFee: 99,
    distance: '0.8 km',
    priceRange: 'Rs',
    isOpen: true,
    isFavorite: false,
    offers: 'Free delivery on orders Rs 1000+',
    featured: true
  },
  {
    id: '3',
    name: 'Dragon Wok',
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=300&fit=crop',
    cuisine: ['Chinese', 'Asian'],
    rating: 4.5,
    reviews: 1456,
    deliveryTime: '30-40 min',
    deliveryFee: 125,
    distance: '2.1 km',
    priceRange: 'Rs',
    isOpen: true,
    isFavorite: false,
    featured: true
  },
  {
    id: '4',
    name: 'Burger Barn',
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400&h=300&fit=crop',
    cuisine: ['American', 'Burgers'],
    rating: 4.7,
    reviews: 3210,
    deliveryTime: '15-25 min',
    deliveryFee: 49,
    distance: '0.5 km',
    priceRange: 'Rs',
    isOpen: true,
    isFavorite: true,
    offers: 'Buy 1 Get 1 Free'
  },
  {
    id: '5',
    name: 'Sushi Master',
    image: 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=400&h=300&fit=crop',
    cuisine: ['Japanese', 'Sushi'],
    rating: 4.9,
    reviews: 892,
    deliveryTime: '35-45 min',
    deliveryFee: 199,
    distance: '3.0 km',
    priceRange: 'Rs',
    isOpen: true,
    isFavorite: false,
    featured: true
  },
  {
    id: '6',
    name: 'Taco Fiesta',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
    cuisine: ['Mexican', 'Tacos'],
    rating: 4.4,
    reviews: 1678,
    deliveryTime: '20-30 min',
    deliveryFee: 75,
    distance: '1.5 km',
    priceRange: 'Rs',
    isOpen: false,
    isFavorite: false
  },
  {
    id: '7',
    name: 'Mediterranean Delights',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
    cuisine: ['Mediterranean', 'Healthy'],
    rating: 4.6,
    reviews: 987,
    deliveryTime: '25-35 min',
    deliveryFee: 149,
    distance: '1.8 km',
    priceRange: 'Rs',
    isOpen: true,
    isFavorite: false,
    offers: '15% OFF first order'
  },
  {
    id: '8',
    name: 'Thai Express',
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=300&fit=crop',
    cuisine: ['Thai', 'Asian'],
    rating: 4.3,
    reviews: 756,
    deliveryTime: '30-40 min',
    deliveryFee: 125,
    distance: '2.5 km',
    priceRange: 'Rs',
    isOpen: true,
    isFavorite: true
  }
];

export const menuItems: MenuItem[] = [
  {
    id: 'm1',
    restaurantId: '1',
    name: 'Butter Chicken',
    description: 'Tender chicken in rich, creamy tomato-based curry with aromatic spices',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop',
    price: 749,
    category: 'Main Course',
    rating: 4.9,
    reviews: 456,
    ingredients: ['Chicken', 'Tomatoes', 'Cream', 'Butter', 'Spices'],
    isVeg: false,
    isSpicy: false,
    isBestseller: true,
    customizations: [
      { name: 'Spice Level', options: [{ label: 'Mild', price: 0 }, { label: 'Medium', price: 0 }, { label: 'Hot', price: 0 }] },
      { name: 'Add-ons', options: [{ label: 'Extra Cream', price: 75 }, { label: 'Naan', price: 149 }, { label: 'Rice', price: 125 }] }
    ]
  },
  {
    id: 'm2',
    restaurantId: '1',
    name: 'Paneer Tikka Masala',
    description: 'Grilled cottage cheese cubes in spiced tomato gravy',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop',
    price: 649,
    category: 'Main Course',
    rating: 4.7,
    reviews: 312,
    ingredients: ['Paneer', 'Tomatoes', 'Cream', 'Bell Peppers', 'Spices'],
    isVeg: true,
    isSpicy: true,
    isBestseller: true
  },
  {
    id: 'm3',
    restaurantId: '1',
    name: 'Garlic Naan',
    description: 'Soft leavened bread topped with garlic and butter',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
    price: 175,
    category: 'Breads',
    rating: 4.8,
    reviews: 567,
    ingredients: ['Flour', 'Garlic', 'Butter', 'Yeast'],
    isVeg: true,
    isSpicy: false,
    isBestseller: false
  },
  {
    id: 'm4',
    restaurantId: '1',
    name: 'Biryani',
    description: 'Fragrant basmati rice with tender meat and aromatic spices',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop',
    price: 849,
    originalPrice: 999,
    category: 'Rice',
    rating: 4.9,
    reviews: 892,
    ingredients: ['Basmati Rice', 'Chicken', 'Saffron', 'Spices', 'Fried Onions'],
    isVeg: false,
    isSpicy: true,
    isBestseller: true
  },
  {
    id: 'm5',
    restaurantId: '2',
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh mozzarella, tomatoes, and basil',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
    price: 649,
    category: 'Pizza',
    rating: 4.6,
    reviews: 678,
    ingredients: ['Mozzarella', 'Tomato Sauce', 'Fresh Basil', 'Olive Oil'],
    isVeg: true,
    isSpicy: false,
    isBestseller: true,
    customizations: [
      { name: 'Size', options: [{ label: 'Small', price: 0 }, { label: 'Medium', price: 150 }, { label: 'Large', price: 300 }] },
      { name: 'Crust', options: [{ label: 'Thin', price: 0 }, { label: 'Thick', price: 50 }, { label: 'Stuffed', price: 125 }] }
    ]
  },
  {
    id: 'm6',
    restaurantId: '2',
    name: 'Pepperoni Supreme',
    description: 'Loaded with pepperoni, cheese, and our signature sauce',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',
    price: 799,
    category: 'Pizza',
    rating: 4.8,
    reviews: 923,
    ingredients: ['Pepperoni', 'Mozzarella', 'Tomato Sauce', 'Oregano'],
    isVeg: false,
    isSpicy: false,
    isBestseller: true
  },
  {
    id: 'm7',
    restaurantId: '4',
    name: 'Classic Cheeseburger',
    description: 'Juicy beef patty with melted cheese, lettuce, and special sauce',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    price: 499,
    category: 'Burgers',
    rating: 4.7,
    reviews: 1234,
    ingredients: ['Beef Patty', 'Cheddar Cheese', 'Lettuce', 'Tomato', 'Special Sauce'],
    isVeg: false,
    isSpicy: false,
    isBestseller: true
  },
  {
    id: 'm8',
    restaurantId: '4',
    name: 'Crispy Fries',
    description: 'Golden crispy fries with seasoning',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop',
    price: 249,
    category: 'Sides',
    rating: 4.5,
    reviews: 876,
    ingredients: ['Potatoes', 'Salt', 'Seasoning'],
    isVeg: true,
    isSpicy: false,
    isBestseller: false
  }
];

export const currentUser: User = {
  id: 'u1',
  name: 'Akbar Ali',
  email: 'akberr44@gmail.com',
  phone: '+92 310 047 7555',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  addresses: [
    {
      id: 'a1',
      type: 'home',
      street: '123 Main Street, Sector 5',
      city: 'Hyderabad',
      state: 'Sindh',
      zipCode: '71000',
      isDefault: true
    },
    {
      id: 'a2',
      type: 'work',
      street: '456 Business Park, Block A',
      city: 'Hyderabad',
      state: 'Sindh',
      zipCode: '71100',
      isDefault: false
    }
  ],
  loyaltyPoints: 2450,
  role: 'user'
};

export const deliveryPersons: DeliveryPerson[] = [
  {
    id: 'd1',
    name: 'Ahmed Khan',
    phone: '+92 300 123 4567',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 4.9,
    vehicleType: 'Motorcycle',
    vehicleNumber: 'ABC-1234'
  },
  {
    id: 'd2',
    name: 'Hassan Raza',
    phone: '+92 300 987 6543',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    rating: 4.7,
    vehicleType: 'Motorcycle',
    vehicleNumber: 'XYZ-5678'
  }
];

export const coupons: Coupon[] = [
  { code: 'WELCOME20', discount: 20, type: 'percentage', minOrder: 750, maxDiscount: 500, validUntil: new Date('2025-12-31') },
  { code: 'FLAT50', discount: 250, type: 'fixed', minOrder: 1250, validUntil: new Date('2025-06-30') },
  { code: 'AKBAR10', discount: 10, type: 'percentage', minOrder: 1000, maxDiscount: 400, validUntil: new Date('2025-12-31') }
];

export const sampleOrders: Order[] = [
  {
    id: 'ORD-001',
    items: [
      { ...menuItems[0], quantity: 2, selectedCustomizations: [] },
      { ...menuItems[2], quantity: 3, selectedCustomizations: [] }
    ],
    restaurant: restaurants[0],
    status: 'out-for-delivery',
    total: 2197,
    subtotal: 2023,
    deliveryFee: 149,
    discount: 0,
    address: currentUser.addresses[0],
    paymentMethod: 'Credit Card',
    createdAt: new Date(Date.now() - 30 * 60000),
    estimatedDelivery: '15-20 min',
    deliveryPerson: deliveryPersons[0]
  },
  {
    id: 'ORD-002',
    items: [
      { ...menuItems[4], quantity: 1, selectedCustomizations: [] },
      { ...menuItems[5], quantity: 1, selectedCustomizations: [] }
    ],
    restaurant: restaurants[1],
    status: 'delivered',
    total: 1549,
    subtotal: 1448,
    deliveryFee: 99,
    discount: 0,
    address: currentUser.addresses[0],
    paymentMethod: 'PayPal',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60000),
    estimatedDelivery: 'Delivered'
  }
];

export const analyticsData: AnalyticsData = {
  totalOrders: 15847,
  totalRevenue: 11728394,
  totalCustomers: 8934,
  avgOrderValue: 1422,
  popularDishes: [
    { name: 'Butter Chicken', orders: 2341 },
    { name: 'Pepperoni Pizza', orders: 1987 },
    { name: 'Classic Burger', orders: 1756 },
    { name: 'Biryani', orders: 1543 },
    { name: 'Sushi Roll', orders: 1234 }
  ],
  revenueByDay: [
    { day: 'Mon', revenue: 622500 },
    { day: 'Tue', revenue: 783500 },
    { day: 'Wed', revenue: 716000 },
    { day: 'Thu', revenue: 844500 },
    { day: 'Fri', revenue: 1067000 },
    { day: 'Sat', revenue: 1283500 },
    { day: 'Sun', revenue: 1172500 }
  ],
  ordersByStatus: [
    { status: 'Delivered', count: 14234 },
    { status: 'In Progress', count: 1245 },
    { status: 'Cancelled', count: 368 }
  ]
};

export const cuisineTypes = ['All', 'Indian', 'Italian', 'Chinese', 'American', 'Japanese', 'Mexican', 'Thai', 'Mediterranean'];
export const sortOptions = ['Relevance', 'Rating', 'Delivery Time', 'Distance', 'Price: Low to High', 'Price: High to Low'];
