import React from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeftIcon, StarIcon, ClockIcon, MapPinIcon, HeartFilledIcon, TagIcon } from './Icons';

export const Favorites: React.FC = () => {
  const { state, dispatch } = useApp();

  const favoriteRestaurants = state.restaurants.filter(r => r.isFavorite);

  return (
    <div className={`min-h-screen ${state.darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`sticky top-0 z-10 ${state.darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-b`}>
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center">
          <button
            onClick={() => dispatch({ type: 'SET_VIEW', payload: 'home' })}
            className={`p-2 rounded-full ${state.darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
          >
            <ChevronLeftIcon size={24} className={state.darkMode ? 'text-white' : 'text-gray-800'} />
          </button>
          <h1 className={`ml-4 text-xl font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
            Favorites
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {favoriteRestaurants.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">❤️</div>
            <h2 className={`text-2xl font-bold mb-2 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
              No favorites yet
            </h2>
            <p className={`mb-6 ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Start adding restaurants to your favorites!
            </p>
            <button
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'home' })}
              className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors"
            >
              Browse Restaurants
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {favoriteRestaurants.map(restaurant => (
              <div
                key={restaurant.id}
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
                    <HeartFilledIcon size={18} className="text-red-500" />
                  </button>

                  {/* Offer Badge */}
                  {restaurant.offers && (
                    <div className="absolute top-3 left-3 flex items-center space-x-1 px-2 py-1 bg-orange-500 text-white text-xs font-bold rounded-lg">
                      <TagIcon size={12} />
                      <span>{restaurant.offers}</span>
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
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
