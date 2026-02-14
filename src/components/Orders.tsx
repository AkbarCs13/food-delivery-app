import React from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeftIcon, ChevronRightIcon, ClockIcon, CheckIcon, TruckIcon, PackageIcon, MapPinIcon, PhoneIcon } from './Icons';
import { Order } from '../types';

export const Orders: React.FC = () => {
  const { state, dispatch } = useApp();

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'preparing': return 'bg-purple-100 text-purple-800';
      case 'out-for-delivery': return 'bg-orange-100 text-orange-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'Pending';
      case 'confirmed': return 'Confirmed';
      case 'preparing': return 'Preparing';
      case 'out-for-delivery': return 'Out for Delivery';
      case 'delivered': return 'Delivered';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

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
            My Orders
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {state.orders.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📦</div>
            <h2 className={`text-2xl font-bold mb-2 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
              No orders yet
            </h2>
            <p className={`mb-6 ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Your order history will appear here
            </p>
            <button
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'home' })}
              className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors"
            >
              Start Ordering
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {state.orders.map(order => (
              <div
                key={order.id}
                className={`p-4 rounded-2xl ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className={`font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {order.id}
                      </h3>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                        {getStatusLabel(order.status)}
                      </span>
                    </div>
                    <p className={`text-sm mt-1 ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <span className="text-orange-500 font-bold">Rs {order.total.toLocaleString()}</span>
                </div>

                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={order.restaurant.image}
                    alt={order.restaurant.name}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div>
                    <p className={`font-medium ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {order.restaurant.name}
                    </p>
                    <p className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {order.items.length} items
                    </p>
                  </div>
                </div>

                <div className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {order.items.map(item => `${item.quantity}x ${item.name}`).join(', ')}
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  {order.status === 'out-for-delivery' || order.status === 'preparing' || order.status === 'confirmed' ? (
                    <button
                      onClick={() => dispatch({ type: 'SELECT_ORDER', payload: order })}
                      className="flex items-center space-x-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl transition-colors"
                    >
                      <TruckIcon size={18} />
                      <span>Track Order</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        order.items.forEach(item => {
                          dispatch({ type: 'ADD_TO_CART', payload: { ...item, quantity: item.quantity } });
                        });
                        dispatch({ type: 'SET_VIEW', payload: 'cart' });
                      }}
                      className={`flex items-center space-x-2 px-4 py-2 ${
                        state.darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      } font-medium rounded-xl transition-colors`}
                    >
                      <span>Reorder</span>
                    </button>
                  )}
                  <button className={`p-2 ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    <ChevronRightIcon size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const OrderTracking: React.FC = () => {
  const { state, dispatch } = useApp();
  const order = state.selectedOrder;

  if (!order) {
    return (
      <div className={`min-h-screen ${state.darkMode ? 'bg-gray-900' : 'bg-gray-50'} flex items-center justify-center`}>
        <div className="text-center">
          <p className={state.darkMode ? 'text-gray-400' : 'text-gray-500'}>Order not found</p>
          <button
            onClick={() => dispatch({ type: 'SET_VIEW', payload: 'orders' })}
            className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-xl"
          >
            Back to Orders
          </button>
        </div>
      </div>
    );
  }

  const steps = [
    { key: 'confirmed', label: 'Order Confirmed', icon: CheckIcon, time: '2 min ago' },
    { key: 'preparing', label: 'Preparing', icon: PackageIcon, time: '5 min' },
    { key: 'out-for-delivery', label: 'Out for Delivery', icon: TruckIcon, time: '15-20 min' },
    { key: 'delivered', label: 'Delivered', icon: MapPinIcon, time: '' },
  ];

  const currentStepIndex = steps.findIndex(s => s.key === order.status);

  return (
    <div className={`min-h-screen ${state.darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`sticky top-0 z-10 ${state.darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-b`}>
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center">
          <button
            onClick={() => dispatch({ type: 'SET_VIEW', payload: 'orders' })}
            className={`p-2 rounded-full ${state.darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
          >
            <ChevronLeftIcon size={24} className={state.darkMode ? 'text-white' : 'text-gray-800'} />
          </button>
          <h1 className={`ml-4 text-xl font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
            Track Order
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Order Info */}
        <div className={`p-4 rounded-2xl mb-6 ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className={`font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>{order.id}</h3>
              <p className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {order.restaurant.name}
              </p>
            </div>
            <div className="flex items-center space-x-2 text-orange-500">
              <ClockIcon size={18} />
              <span className="font-bold">{order.estimatedDelivery}</span>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;

              return (
                <div key={step.key} className="flex items-start mb-6 last:mb-0">
                  <div className="flex flex-col items-center mr-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isCompleted
                        ? 'bg-green-500 text-white'
                        : state.darkMode
                        ? 'bg-gray-700 text-gray-400'
                        : 'bg-gray-200 text-gray-400'
                    } ${isCurrent ? 'ring-4 ring-green-200' : ''}`}>
                      <Icon size={20} />
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`w-0.5 h-12 mt-2 ${
                        isCompleted ? 'bg-green-500' : state.darkMode ? 'bg-gray-700' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                  <div className="flex-1 pt-2">
                    <p className={`font-medium ${
                      isCompleted
                        ? state.darkMode ? 'text-white' : 'text-gray-900'
                        : state.darkMode ? 'text-gray-500' : 'text-gray-400'
                    }`}>
                      {step.label}
                    </p>
                    {step.time && (
                      <p className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {step.time}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Delivery Person */}
        {order.deliveryPerson && order.status === 'out-for-delivery' && (
          <div className={`p-4 rounded-2xl mb-6 ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
            <h3 className={`font-semibold mb-4 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
              Delivery Partner
            </h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={order.deliveryPerson.avatar}
                  alt={order.deliveryPerson.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className={`font-medium ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {order.deliveryPerson.name}
                  </p>
                  <p className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {order.deliveryPerson.vehicleType} • {order.deliveryPerson.vehicleNumber}
                  </p>
                </div>
              </div>
              <a
                href={`tel:${order.deliveryPerson.phone}`}
                className="p-3 bg-green-500 hover:bg-green-600 text-white rounded-full transition-colors"
              >
                <PhoneIcon size={20} />
              </a>
            </div>
          </div>
        )}

        {/* Map Placeholder */}
        <div className={`rounded-2xl overflow-hidden mb-6 ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
          <div className="h-48 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
            <div className="text-center">
              <MapPinIcon size={40} className="text-orange-500 mx-auto mb-2" />
              <p className={`font-medium ${state.darkMode ? 'text-gray-800' : 'text-gray-700'}`}>
                Live tracking map
              </p>
              <p className={`text-sm ${state.darkMode ? 'text-gray-600' : 'text-gray-500'}`}>
                Real-time location updates
              </p>
            </div>
          </div>
        </div>

        {/* Delivery Address */}
        <div className={`p-4 rounded-2xl ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
          <h3 className={`font-semibold mb-2 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
            Delivery Address
          </h3>
          <div className="flex items-start space-x-2">
            <MapPinIcon size={18} className="text-orange-500 mt-0.5" />
            <p className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {order.address.street}, {order.address.city}, {order.address.state} {order.address.zipCode}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
