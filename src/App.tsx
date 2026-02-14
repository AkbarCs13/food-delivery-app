import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { RestaurantDetail } from './components/RestaurantDetail';
import { Cart } from './components/Cart';
import { Orders, OrderTracking } from './components/Orders';
import { Profile } from './components/Profile';
import { AdminDashboard } from './components/AdminDashboard';
import { DeliveryDashboard } from './components/DeliveryDashboard';
import { Favorites } from './components/Favorites';
import { Chatbot } from './components/Chatbot';
import { Footer } from './components/Footer';

const AppContent: React.FC = () => {
  const { state } = useApp();

  const renderView = () => {
    switch (state.currentView) {
      case 'home':
      case 'restaurants':
        return <HomePage />;
      case 'restaurant-detail':
        return <RestaurantDetail />;
      case 'cart':
      case 'checkout':
        return <Cart />;
      case 'orders':
        return <Orders />;
      case 'order-tracking':
        return <OrderTracking />;
      case 'profile':
        return <Profile />;
      case 'admin':
        return <AdminDashboard />;
      case 'delivery':
        return <DeliveryDashboard />;
      case 'favorites':
        return <Favorites />;
      default:
        return <HomePage />;
    }
  };

  const showFooter = ['home', 'restaurants', 'favorites'].includes(state.currentView);

  return (
    <div className={`min-h-screen ${state.darkMode ? 'bg-gray-900' : 'bg-gray-50'}`} style={{ fontFamily: "'Inter', sans-serif" }}>
      <Header />
      <main>{renderView()}</main>
      {showFooter && <Footer />}
      <Chatbot />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
