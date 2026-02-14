import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SearchIcon, CartIcon, BellIcon, SunIcon, MoonIcon, MenuIcon, XIcon, HeartIcon, MapPinIcon } from './Icons';

export const Header: React.FC = () => {
  const { state, dispatch } = useApp();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const cartItemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const unreadNotifications = state.notifications.filter(n => !n.read).length;

  return (
    <header className={`sticky top-0 z-50 ${state.darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-b shadow-sm`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'home' })}
              className="flex items-center space-x-2"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-xl">🍔</span>
              </div>
              <span className={`text-xl font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                Food<span className="text-orange-500">Express</span>
              </span>
            </button>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className={`relative w-full ${state.darkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-full`}>
              <SearchIcon className={`absolute left-4 top-1/2 -translate-y-1/2 ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`} size={20} />
              <input
                type="text"
                placeholder="Search restaurants, cuisines, dishes..."
                value={state.searchQuery}
                onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
                className={`w-full pl-12 pr-4 py-2.5 rounded-full ${state.darkMode ? 'bg-gray-800 text-white placeholder-gray-400' : 'bg-gray-100 text-gray-900 placeholder-gray-500'} focus:outline-none focus:ring-2 focus:ring-orange-500`}
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Location */}
            <button className={`flex items-center space-x-1 px-3 py-2 rounded-lg ${state.darkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}>
              <MapPinIcon size={18} className="text-orange-500" />
              <span className="text-sm font-medium">Hyderabad</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
              className={`p-2 rounded-lg ${state.darkMode ? 'hover:bg-gray-800 text-yellow-400' : 'hover:bg-gray-100 text-gray-600'}`}
            >
              {state.darkMode ? <SunIcon size={20} /> : <MoonIcon size={20} />}
            </button>

            {/* Favorites */}
            <button
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'favorites' })}
              className={`p-2 rounded-lg ${state.darkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}
            >
              <HeartIcon size={20} />
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className={`p-2 rounded-lg ${state.darkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}
              >
                <BellIcon size={20} />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadNotifications}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className={`absolute right-0 mt-2 w-80 rounded-xl shadow-lg ${state.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border overflow-hidden`}>
                  <div className={`px-4 py-3 border-b ${state.darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <h3 className={`font-semibold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>Notifications</h3>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {state.notifications.map(notification => (
                      <div
                        key={notification.id}
                        onClick={() => dispatch({ type: 'MARK_NOTIFICATION_READ', payload: notification.id })}
                        className={`px-4 py-3 cursor-pointer ${!notification.read ? (state.darkMode ? 'bg-gray-750' : 'bg-orange-50') : ''} ${state.darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}
                      >
                        <p className={`text-sm font-medium ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>{notification.title}</p>
                        <p className={`text-xs ${state.darkMode ? 'text-gray-400' : 'text-gray-500'} mt-1`}>{notification.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Cart */}
            <button
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'cart' })}
              className="relative p-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white"
            >
              <CartIcon size={20} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* User Menu */}
            {state.isLoggedIn ? (
              <button
                onClick={() => dispatch({ type: 'SET_VIEW', payload: 'profile' })}
                className="flex items-center space-x-2"
              >
                <img
                  src={state.user?.avatar}
                  alt={state.user?.name}
                  className="w-9 h-9 rounded-full object-cover border-2 border-orange-500"
                />
              </button>
            ) : (
              <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium">
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'cart' })}
              className="relative p-2 rounded-lg bg-orange-500 text-white"
            >
              <CartIcon size={20} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className={`p-2 rounded-lg ${state.darkMode ? 'text-white' : 'text-gray-600'}`}
            >
              {showMobileMenu ? <XIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-3">
          <div className={`relative ${state.darkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-full`}>
            <SearchIcon className={`absolute left-4 top-1/2 -translate-y-1/2 ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`} size={20} />
            <input
              type="text"
              placeholder="Search..."
              value={state.searchQuery}
              onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
              className={`w-full pl-12 pr-4 py-2.5 rounded-full ${state.darkMode ? 'bg-gray-800 text-white placeholder-gray-400' : 'bg-gray-100 text-gray-900 placeholder-gray-500'} focus:outline-none focus:ring-2 focus:ring-orange-500`}
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className={`md:hidden ${state.darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-t`}>
          <nav className="px-4 py-3 space-y-2">
            {[
              { label: 'Home', view: 'home' as const },
              { label: 'Orders', view: 'orders' as const },
              { label: 'Favorites', view: 'favorites' as const },
              { label: 'Profile', view: 'profile' as const },
              { label: 'Admin Panel', view: 'admin' as const },
              { label: 'Delivery', view: 'delivery' as const },
            ].map(item => (
              <button
                key={item.view}
                onClick={() => {
                  dispatch({ type: 'SET_VIEW', payload: item.view });
                  setShowMobileMenu(false);
                }}
                className={`block w-full text-left px-4 py-2.5 rounded-lg ${state.darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
              className={`flex items-center w-full px-4 py-2.5 rounded-lg ${state.darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              {state.darkMode ? <SunIcon size={20} className="mr-2" /> : <MoonIcon size={20} className="mr-2" />}
              {state.darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
