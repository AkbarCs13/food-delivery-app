import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeftIcon, MapPinIcon, PhoneIcon, CheckIcon, DollarIcon, TruckIcon } from './Icons';
import { deliveryPersons } from '../data/mockData';

export const DeliveryDashboard: React.FC = () => {
  const { state, dispatch } = useApp();
  const [isOnline, setIsOnline] = useState(true);
  const deliveryPerson = deliveryPersons[0];

  const activeOrders = state.orders.filter(o => 
    o.status === 'out-for-delivery' || o.status === 'preparing' || o.status === 'confirmed'
  );
  const completedOrders = state.orders.filter(o => o.status === 'delivered');

  const todayEarnings = 156.50;
  const weekEarnings = 892.30;
  const totalDeliveries = 47;

  const handleUpdateStatus = (orderId: string, newStatus: 'out-for-delivery' | 'delivered') => {
    dispatch({ type: 'UPDATE_ORDER_STATUS', payload: { orderId, status: newStatus } });
    if (newStatus === 'delivered') {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          id: `n-${Date.now()}`,
          type: 'order',
          title: '✅ Delivery Completed!',
          message: `Order ${orderId} has been delivered successfully`,
          read: false,
          createdAt: new Date()
        }
      });
    }
  };

  return (
    <div className={`min-h-screen ${state.darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`sticky top-0 z-10 ${state.darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-b`}>
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'home' })}
              className={`p-2 rounded-full ${state.darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
            >
              <ChevronLeftIcon size={24} className={state.darkMode ? 'text-white' : 'text-gray-800'} />
            </button>
            <h1 className={`ml-4 text-xl font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
              Delivery Dashboard
            </h1>
          </div>
          <span className={`px-3 py-1 ${isOnline ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'} text-sm font-medium rounded-full`}>
            {isOnline ? '🟢 Online' : '⚫ Offline'}
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Delivery Person Profile */}
        <div className={`p-5 rounded-2xl mb-6 ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img
                src={deliveryPerson.avatar}
                alt={deliveryPerson.name}
                className="w-16 h-16 rounded-full object-cover border-4 border-green-500"
              />
              <div>
                <h2 className={`text-lg font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {deliveryPerson.name}
                </h2>
                <p className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {deliveryPerson.vehicleType} • {deliveryPerson.vehicleNumber}
                </p>
                <div className="flex items-center mt-1">
                  <span className="text-yellow-500">★</span>
                  <span className={`ml-1 font-medium ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {deliveryPerson.rating}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOnline(!isOnline)}
              className={`px-4 py-2 rounded-xl font-medium transition-colors ${
                isOnline
                  ? 'bg-red-100 text-red-600 hover:bg-red-200'
                  : 'bg-green-500 text-white hover:bg-green-600'
              }`}
            >
              {isOnline ? 'Go Offline' : 'Go Online'}
            </button>
          </div>
        </div>

        {/* Earnings Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className={`p-4 rounded-xl text-center ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
            <div className="w-10 h-10 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-2">
              <DollarIcon size={20} className="text-green-600" />
            </div>
            <p className={`text-xl font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
              Rs {todayEarnings.toFixed(0)}
            </p>
            <p className={`text-xs ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Today</p>
          </div>
          <div className={`p-4 rounded-xl text-center ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
            <div className="w-10 h-10 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-2">
              <DollarIcon size={20} className="text-blue-600" />
            </div>
            <p className={`text-xl font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
              Rs {weekEarnings.toFixed(0)}
            </p>
            <p className={`text-xs ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>This Week</p>
          </div>
          <div className={`p-4 rounded-xl text-center ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
            <div className="w-10 h-10 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-2">
              <TruckIcon size={20} className="text-purple-600" />
            </div>
            <p className={`text-xl font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
              {totalDeliveries}
            </p>
            <p className={`text-xs ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Deliveries</p>
          </div>
        </div>

        {/* Active Orders */}
        <div className="mb-6">
          <h3 className={`font-bold mb-4 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
            Active Orders ({activeOrders.length})
          </h3>
          {activeOrders.length === 0 ? (
            <div className={`p-8 rounded-2xl text-center ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
              <div className="text-4xl mb-2">📦</div>
              <p className={state.darkMode ? 'text-gray-400' : 'text-gray-500'}>
                No active deliveries
              </p>
              <p className={`text-sm ${state.darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                New orders will appear here
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {activeOrders.map(order => (
                <div
                  key={order.id}
                  className={`p-4 rounded-2xl ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className={`font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {order.id}
                        </h4>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                          order.status === 'out-for-delivery' ? 'bg-orange-100 text-orange-800' :
                          order.status === 'preparing' ? 'bg-purple-100 text-purple-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {order.status.replace('-', ' ')}
                        </span>
                      </div>
                      <p className={`text-sm mt-1 ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {order.restaurant.name}
                      </p>
                    </div>
                    <span className="text-orange-500 font-bold">Rs {order.total.toLocaleString()}</span>
                  </div>

                  {/* Pickup Location */}
                  <div className={`p-3 rounded-xl mb-3 ${state.darkMode ? 'bg-gray-750' : 'bg-gray-50'}`}>
                    <div className="flex items-start space-x-2">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-xs">P</span>
                      </div>
                      <div>
                        <p className={`text-xs font-medium ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>PICKUP</p>
                        <p className={`text-sm ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {order.restaurant.name}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Delivery Location */}
                  <div className={`p-3 rounded-xl mb-4 ${state.darkMode ? 'bg-gray-750' : 'bg-gray-50'}`}>
                    <div className="flex items-start space-x-2">
                      <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <MapPinIcon size={12} className="text-white" />
                      </div>
                      <div>
                        <p className={`text-xs font-medium ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>DROP-OFF</p>
                        <p className={`text-sm ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {order.address.street}, {order.address.city}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Items */}
                  <div className={`text-sm mb-4 ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {order.items.map(item => `${item.quantity}x ${item.name}`).join(', ')}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <a
                      href={`tel:${state.user?.phone}`}
                      className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl ${
                        state.darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      } font-medium transition-colors`}
                    >
                      <PhoneIcon size={18} />
                      <span>Call</span>
                    </a>
                    {order.status === 'confirmed' || order.status === 'preparing' ? (
                      <button
                        onClick={() => handleUpdateStatus(order.id, 'out-for-delivery')}
                        className="flex-1 flex items-center justify-center space-x-2 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl transition-colors"
                      >
                        <TruckIcon size={18} />
                        <span>Start Delivery</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleUpdateStatus(order.id, 'delivered')}
                        className="flex-1 flex items-center justify-center space-x-2 py-2.5 bg-green-500 hover:bg-green-600 text-white font-medium rounded-xl transition-colors"
                      >
                        <CheckIcon size={18} />
                        <span>Mark Delivered</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Completed Today */}
        <div>
          <h3 className={`font-bold mb-4 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
            Completed Today ({completedOrders.length})
          </h3>
          <div className="space-y-3">
            {completedOrders.slice(0, 3).map(order => (
              <div
                key={order.id}
                className={`p-4 rounded-2xl flex items-center justify-between ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckIcon size={20} className="text-green-600" />
                  </div>
                  <div>
                    <p className={`font-medium ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {order.id}
                    </p>
                    <p className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {order.restaurant.name}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-green-500 font-bold">+Rs 50</p>
                  <p className={`text-xs ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Tip included
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
