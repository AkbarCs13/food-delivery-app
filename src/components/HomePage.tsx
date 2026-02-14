import React from 'react';
import { useApp } from '../context/AppContext';
import { StarIcon, ClockIcon, MapPinIcon, HeartIcon, HeartFilledIcon, ChevronRightIcon, TagIcon, SparklesIcon } from './Icons';
import { cuisineTypes } from '../data/mockData';

export const HomePage: React.FC = () => {
  const { state, dispatch } = useApp();

  const featuredRestaurants = state.restaurants.filter(r => r.featured);
  const filteredRestaurants = state.restaurants.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      r.cuisine.some(c => c.toLowerCase().includes(state.searchQuery.toLowerCase()));
    const matchesCuisine = state.selectedCuisine === 'All' || r.cuisine.includes(state.selectedCuisine);
    return matchesSearch && matchesCuisine;
  });

  const recommendedItems = state.menuItems.filter(m => m.isBestseller).slice(0, 4);

  return (
    <div className={`min-h-screen ${state.darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Hero Banner */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
              Delicious Food,<br />Delivered Fast! 🚀
            </h1>
            <p className="text-lg text-white/90 mb-6">
              Order from your favorite restaurants with real-time tracking and AI-powered recommendations.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => dispatch({ type: 'SET_VIEW', payload: 'restaurants' })}
                className="px-6 py-3 bg-white text-orange-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
              >
                Browse Restaurants
              </button>
              <button
                onClick={() => dispatch({ type: 'SET_VIEW', payload: 'orders' })}
                className="px-6 py-3 bg-white/20 text-white font-semibold rounded-xl hover:bg-white/30 transition-colors border border-white/30"
              >
                Track Order
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 w-96 h-96 opacity-20">
          <div className="w-full h-full bg-white rounded-full transform translate-x-1/2 translate-y-1/2" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Promotions Carousel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {[
            { title: '🎉 20% OFF', subtitle: 'On your first order', code: 'WELCOME20', color: 'from-purple-500 to-indigo-600' },
            { title: '🍕 Free Delivery', subtitle: 'On orders above Rs 1250', code: 'FREEDEL', color: 'from-green-500 to-emerald-600' },
            { title: '⚡ Flash Sale', subtitle: 'Up to 40% off premium', code: 'FLASH40', color: 'from-orange-500 to-red-500' },
          ].map((promo, idx) => (
            <div key={idx} className={`bg-gradient-to-r ${promo.color} rounded-2xl p-5 text-white cursor-pointer hover:shadow-lg transition-shadow`}>
              <h3 className="text-xl font-bold">{promo.title}</h3>
              <p className="text-white/90 text-sm mt-1">{promo.subtitle}</p>
              <div className="mt-3 inline-block px-3 py-1 bg-white/20 rounded-lg text-sm font-medium">
                Code: {promo.code}
              </div>
            </div>
          ))}
        </div>

        {/* Cuisine Filters */}
        <div className="mb-8">
          <h2 className={`text-xl font-bold mb-4 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
            Explore Cuisines
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {cuisineTypes.map(cuisine => (
              <button
                key={cuisine}
                onClick={() => dispatch({ type: 'SET_CUISINE', payload: cuisine })}
                className={`px-5 py-2.5 rounded-full whitespace-nowrap font-medium transition-all ${
                  state.selectedCuisine === cuisine
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                    : state.darkMode
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                }`}
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <SparklesIcon className="text-orange-500" size={24} />
              <h2 className={`text-xl font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                Recommended For You
              </h2>
            </div>
            <span className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Based on your preferences
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {recommendedItems.map(item => (
              <div
                key={item.id}
                onClick={() => {
                  const restaurant = state.restaurants.find(r => r.id === item.restaurantId);
                  if (restaurant) dispatch({ type: 'SELECT_RESTAURANT', payload: restaurant });
                }}
                className={`rounded-2xl overflow-hidden cursor-pointer group ${
                  state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'
                } hover:shadow-lg transition-all`}
              >
                <div className="relative h-32 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  {item.originalPrice && (
                    <div className="absolute top-2 left-2 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-lg">
                      SALE
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <h3 className={`font-semibold text-sm truncate ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {item.name}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-orange-500 font-bold">Rs {item.price.toLocaleString()}</span>
                    <div className="flex items-center text-yellow-500">
                      <StarIcon size={14} />
                      <span className={`text-xs ml-1 ${state.darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Restaurants */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className={`text-xl font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
              Featured Restaurants
            </h2>
            <button
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'restaurants' })}
              className="flex items-center text-orange-500 font-medium hover:text-orange-600"
            >
              View All <ChevronRightIcon size={20} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>

        {/* All Restaurants */}
        <div>
          <h2 className={`text-xl font-bold mb-4 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
            All Restaurants ({filteredRestaurants.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const RestaurantCard: React.FC<{ restaurant: any }> = ({ restaurant }) => {
  const { state, dispatch } = useApp();

  return (
    <div
      className={`rounded-2xl overflow-hidden cursor-pointer group ${
        state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'
      } hover:shadow-xl transition-all duration-300`}
      onClick={() => dispatch({ type: 'SELECT_RESTAURANT', payload: restaurant })}
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            dispatch({ type: 'TOGGLE_FAVORITE', payload: restaurant.id });
          }}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          {restaurant.isFavorite ? (
            <HeartFilledIcon size={18} className="text-red-500" />
          ) : (
            <HeartIcon size={18} className="text-gray-600" />
          )}
        </button>

        {/* Offer Badge */}
        {restaurant.offers && (
          <div className="absolute top-3 left-3 flex items-center space-x-1 px-2 py-1 bg-orange-500 text-white text-xs font-bold rounded-lg">
            <TagIcon size={12} />
            <span>{restaurant.offers}</span>
          </div>
        )}

        {/* Closed Overlay */}
        {!restaurant.isOpen && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Currently Closed</span>
          </div>
        )}

        {/* Rating Badge */}
        <div className="absolute bottom-3 left-3 flex items-center space-x-1 px-2 py-1 bg-green-600 text-white text-sm font-bold rounded-lg">
          <StarIcon size={14} />
          <span>{restaurant.rating}</span>
        </div>

        {/* Delivery Time */}
        <div className="absolute bottom-3 right-3 flex items-center space-x-1 px-2 py-1 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-medium rounded-lg">
          <ClockIcon size={12} />
          <span>{restaurant.deliveryTime}</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className={`font-bold text-lg truncate ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
          {restaurant.name}
        </h3>
        <p className={`text-sm mt-1 truncate ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          {restaurant.cuisine.join(' • ')}
        </p>
        <div className={`flex items-center justify-between mt-3 pt-3 border-t ${state.darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
          <div className="flex items-center space-x-1 text-gray-500">
            <MapPinIcon size={14} />
            <span className="text-sm">{restaurant.distance}</span>
          </div>
          <div className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {restaurant.deliveryFee === 0 ? (
              <span className="text-green-500 font-medium">Free Delivery</span>
            ) : (
              <span>Rs {restaurant.deliveryFee} delivery</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
