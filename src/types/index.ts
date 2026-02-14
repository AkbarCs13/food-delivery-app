export interface Restaurant {
  id: string;
  name: string;
  image: string;
  cuisine: string[];
  rating: number;
  reviews: number;
  deliveryTime: string;
  deliveryFee: number;
  distance: string;
  priceRange: string;
  isOpen: boolean;
  isFavorite: boolean;
  offers?: string;
  featured?: boolean;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  image: string;
  price: number;
  originalPrice?: number;
  category: string;
  rating: number;
  reviews: number;
  ingredients: string[];
  isVeg: boolean;
  isSpicy: boolean;
  isBestseller: boolean;
  customizations?: Customization[];
}

export interface Customization {
  name: string;
  options: { label: string; price: number }[];
}

export interface CartItem extends MenuItem {
  quantity: number;
  selectedCustomizations?: { name: string; option: string; price: number }[];
}

export interface Order {
  id: string;
  items: CartItem[];
  restaurant: Restaurant;
  status: 'pending' | 'confirmed' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';
  total: number;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  address: Address;
  paymentMethod: string;
  createdAt: Date;
  estimatedDelivery: string;
  deliveryPerson?: DeliveryPerson;
}

export interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  street: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  addresses: Address[];
  loyaltyPoints: number;
  role: 'user' | 'admin' | 'delivery';
}

export interface DeliveryPerson {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  rating: number;
  vehicleType: string;
  vehicleNumber: string;
}

export interface Coupon {
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
  minOrder: number;
  maxDiscount?: number;
  validUntil: Date;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: Date;
  images?: string[];
}

export interface Notification {
  id: string;
  type: 'order' | 'promo' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

export interface AnalyticsData {
  totalOrders: number;
  totalRevenue: number;
  totalCustomers: number;
  avgOrderValue: number;
  popularDishes: { name: string; orders: number }[];
  revenueByDay: { day: string; revenue: number }[];
  ordersByStatus: { status: string; count: number }[];
}
