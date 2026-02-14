import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeftIcon, StarIcon, ClockIcon, MapPinIcon, HeartIcon, HeartFilledIcon, PlusIcon, MinusIcon, TagIcon, CheckIcon } from './Icons';
import { MenuItem } from '../types';

export const RestaurantDetail: React.FC = () => {
  const { state, dispatch } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAddedToast, setShowAddedToast] = useState(false);

  const restaurant = state.selectedRestaurant;
  if (!restaurant) return null;

  const menuItems = state.menuItems.filter(item => item.restaurantId === restaurant.id);
  const categories = ['All', ...new Set(menuItems.map(item => item.category))];
  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const handleAddToCart = (item: MenuItem) => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: { ...item, quantity: 1, selectedCustomizations: [] }
    });
    setShowAddedToast(true);
    setTimeout(() => setShowAddedToast(false), 2000);
  };

  const cartItem = (id: string) => state.cart.find(item => item.id === id);

  return (
    <div className={`min-h-screen ${state.darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Toast */}
      {showAddedToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center space-x-2 px-4 py-3 bg-green-500 text-white rounded-xl shadow-lg animate-bounce">
          <CheckIcon size={20} />
          <span className="font-medium">Added to cart!</span>
        </div>
      )}

      {/* Hero Image */}
      <div className="relative h-64 sm:h-80">
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        {/* Back Button */}
        <button
          onClick={() => dispatch({ type: 'SET_VIEW', payload: 'home' })}
          className="absolute top-4 left-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          <ChevronLeftIcon size={24} className="text-gray-800" />
        </button>

        {/* Favorite Button */}
        <button
          onClick={() => dispatch({ type: 'TOGGLE_FAVORITE', payload: restaurant.id })}
          className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          {restaurant.isFavorite ? (
            <HeartFilledIcon size={24} className="text-red-500" />
          ) : (
            <HeartIcon size={24} className="text-gray-600" />
          )}
        </button>

        {/* Restaurant Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h1 className="text-2xl sm:text-3xl font-bold">{restaurant.name}</h1>
          <p className="text-white/80 mt-1">{restaurant.cuisine.join(' • ')}</p>
          <div className="flex flex-wrap items-center gap-4 mt-3">
            <div className="flex items-center space-x-1 px-2 py-1 bg-green-600 rounded-lg">
              <StarIcon size={16} />
              <span className="font-bold">{restaurant.rating}</span>
              <span className="text-white/80">({restaurant.reviews})</span>
            </div>
            <div className="flex items-center space-x-1">
              <ClockIcon size={16} />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPinIcon size={16} />
              <span>{restaurant.distance}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Offers Banner */}
      {restaurant.offers && (
        <div className="bg-gradient-to-r from-orange-500 to-red-500 py-3 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-center space-x-2 text-white">
            <TagIcon size={18} />
            <span className="font-medium">{restaurant.offers}</span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Menu Section */}
          <div className="flex-1">
            {/* Category Tabs */}
            <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide sticky top-16 z-10 pt-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 rounded-full whitespace-nowrap font-medium transition-all ${
                    selectedCategory === category
                      ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                      : state.darkMode
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Menu Items */}
            <div className="space-y-4 mt-4">
              {filteredItems.map(item => {
                const inCart = cartItem(item.id);
                return (
                  <div
                    key={item.id}
                    className={`flex gap-4 p-4 rounded-2xl ${
                      state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'
                    }`}
                  >
                    <div className="relative w-28 h-28 flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover rounded-xl"
                      />
                      {item.isBestseller && (
                        <div className="absolute -top-2 -left-2 px-2 py-0.5 bg-yellow-500 text-white text-xs font-bold rounded-lg">
                          ⭐ BEST
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className={`w-4 h-4 border-2 rounded-sm ${item.isVeg ? 'border-green-500' : 'border-red-500'}`}>
                              <span className={`block w-2 h-2 m-0.5 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                            </span>
                            {item.isSpicy && <span className="text-red-500">🌶️</span>}
                          </div>
                          <h3 className={`font-semibold mt-1 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {item.name}
                          </h3>
                        </div>
                        <div className="text-right">
                          <span className="text-orange-500 font-bold">Rs {item.price.toLocaleString()}</span>
                          {item.originalPrice && (
                            <span className={`block text-sm line-through ${state.darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                              Rs {item.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <p className={`text-sm mt-1 line-clamp-2 ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {item.description}
                      </p>
                      
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center text-yellow-500">
                          <StarIcon size={14} />
                          <span className={`text-sm ml-1 ${state.darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {item.rating} ({item.reviews})
                          </span>
                        </div>
                        
                        {inCart ? (
                          <div className="flex items-center space-x-3 bg-orange-500 rounded-xl px-2">
                            <button
                              onClick={() => dispatch({
                                type: 'UPDATE_CART_QUANTITY',
                                payload: { id: item.id, quantity: inCart.quantity - 1 }
                              })}
                              className="p-1.5 text-white"
                            >
                              <MinusIcon size={18} />
                            </button>
                            <span className="text-white font-bold min-w-[20px] text-center">
                              {inCart.quantity}
                            </span>
                            <button
                              onClick={() => dispatch({
                                type: 'UPDATE_CART_QUANTITY',
                                payload: { id: item.id, quantity: inCart.quantity + 1 }
                              })}
                              className="p-1.5 text-white"
                            >
                              <PlusIcon size={18} />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleAddToCart(item)}
                            className="flex items-center space-x-1 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl transition-colors"
                          >
                            <PlusIcon size={18} />
                            <span>Add</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cart Summary - Desktop */}
          {state.cart.length > 0 && (
            <div className="hidden lg:block w-80 flex-shrink-0">
              <div className={`sticky top-20 rounded-2xl p-5 ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
                <h3 className={`font-bold text-lg mb-4 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Your Cart ({state.cart.reduce((sum, item) => sum + item.quantity, 0)} items)
                </h3>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {state.cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className={`text-sm ${state.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          {item.quantity}x {item.name}
                        </span>
                      </div>
                      <span className={`text-sm font-medium ${state.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        Rs {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
                <div className={`mt-4 pt-4 border-t ${state.darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <div className="flex justify-between font-bold">
                    <span className={state.darkMode ? 'text-white' : 'text-gray-900'}>Subtotal</span>
                    <span className="text-orange-500">
                      Rs {state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toLocaleString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => dispatch({ type: 'SET_VIEW', payload: 'cart' })}
                  className="w-full mt-4 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors"
                >
                  View Cart & Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Cart Bar */}
      {state.cart.length > 0 && (
        <div className={`lg:hidden fixed bottom-0 left-0 right-0 p-4 ${state.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-t shadow-2xl`}>
          <button
            onClick={() => dispatch({ type: 'SET_VIEW', payload: 'cart' })}
            className="w-full flex items-center justify-between py-3 px-5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors"
          >
            <span>{state.cart.reduce((sum, item) => sum + item.quantity, 0)} items</span>
            <span>View Cart</span>
            <span>Rs {state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toLocaleString()}</span>
          </button>
        </div>
      )}
    </div>
  );
};
