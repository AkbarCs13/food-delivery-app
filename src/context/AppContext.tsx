import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, Order, User, Restaurant, MenuItem, Notification } from '../types';
import { currentUser, sampleOrders, restaurants as initialRestaurants, menuItems } from '../data/mockData';

interface AppState {
  user: User | null;
  cart: CartItem[];
  orders: Order[];
  restaurants: Restaurant[];
  menuItems: MenuItem[];
  notifications: Notification[];
  darkMode: boolean;
  currentView: 'home' | 'restaurants' | 'restaurant-detail' | 'cart' | 'checkout' | 'orders' | 'order-tracking' | 'profile' | 'admin' | 'delivery' | 'favorites';
  selectedRestaurant: Restaurant | null;
  selectedOrder: Order | null;
  isLoggedIn: boolean;
  searchQuery: string;
  selectedCuisine: string;
  showChatbot: boolean;
}

type Action =
  | { type: 'SET_VIEW'; payload: AppState['currentView'] }
  | { type: 'ADD_TO_CART'; payload: CartItem }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'PLACE_ORDER'; payload: Order }
  | { type: 'UPDATE_ORDER_STATUS'; payload: { orderId: string; status: Order['status'] } }
  | { type: 'SELECT_RESTAURANT'; payload: Restaurant }
  | { type: 'SELECT_ORDER'; payload: Order }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'TOGGLE_FAVORITE'; payload: string }
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_CUISINE'; payload: string }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'MARK_NOTIFICATION_READ'; payload: string }
  | { type: 'TOGGLE_CHATBOT' }
  | { type: 'UPDATE_AVATAR'; payload: string };

// Load saved avatar from localStorage
const savedAvatar = localStorage.getItem('userAvatar');
const initialUser = savedAvatar ? { ...currentUser, avatar: savedAvatar } : currentUser;

const initialState: AppState = {
  user: initialUser,
  cart: [],
  orders: sampleOrders,
  restaurants: initialRestaurants,
  menuItems: menuItems,
  notifications: [
    { id: 'n1', type: 'order', title: 'Order On The Way!', message: 'Your order #ORD-001 is out for delivery', read: false, createdAt: new Date() },
    { id: 'n2', type: 'promo', title: '🎉 Special Offer!', message: 'Get 25% off on your next order. Use code SAVE25', read: false, createdAt: new Date(Date.now() - 3600000) }
  ],
  darkMode: false,
  currentView: 'home',
  selectedRestaurant: null,
  selectedOrder: null,
  isLoggedIn: true,
  searchQuery: '',
  selectedCuisine: 'All',
  showChatbot: false
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          )
        };
      }
      return { ...state, cart: [...state.cart, action.payload] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.id !== action.payload) };
    case 'UPDATE_CART_QUANTITY':
      if (action.payload.quantity <= 0) {
        return { ...state, cart: state.cart.filter(item => item.id !== action.payload.id) };
      }
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item
        )
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'PLACE_ORDER':
      return { ...state, orders: [action.payload, ...state.orders], cart: [] };
    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.orderId ? { ...order, status: action.payload.status } : order
        )
      };
    case 'SELECT_RESTAURANT':
      return { ...state, selectedRestaurant: action.payload, currentView: 'restaurant-detail' };
    case 'SELECT_ORDER':
      return { ...state, selectedOrder: action.payload, currentView: 'order-tracking' };
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    case 'TOGGLE_FAVORITE':
      return {
        ...state,
        restaurants: state.restaurants.map(r =>
          r.id === action.payload ? { ...r, isFavorite: !r.isFavorite } : r
        )
      };
    case 'LOGIN':
      return { ...state, user: action.payload, isLoggedIn: true };
    case 'LOGOUT':
      return { ...state, user: null, isLoggedIn: false, currentView: 'home' };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload };
    case 'SET_CUISINE':
      return { ...state, selectedCuisine: action.payload };
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.payload, ...state.notifications] };
    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map(n =>
          n.id === action.payload ? { ...n, read: true } : n
        )
      };
    case 'TOGGLE_CHATBOT':
      return { ...state, showChatbot: !state.showChatbot };
    case 'UPDATE_AVATAR':
      if (state.user) {
        const updatedUser = { ...state.user, avatar: action.payload };
        localStorage.setItem('userAvatar', action.payload);
        return { ...state, user: updatedUser };
      }
      return state;
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
