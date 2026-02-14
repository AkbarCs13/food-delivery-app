import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeftIcon, PlusIcon, MinusIcon, TrashIcon, TagIcon, CheckIcon, MapPinIcon, CreditCardIcon, GiftIcon } from './Icons';
import { coupons } from '../data/mockData';

export const Cart: React.FC = () => {
  const { state, dispatch } = useApp();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<typeof coupons[0] | null>(null);
  const [couponError, setCouponError] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(state.user?.addresses[0]?.id || '');
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 1250 ? 0 : 149;
  const discount = appliedCoupon
    ? appliedCoupon.type === 'percentage'
      ? Math.min(subtotal * (appliedCoupon.discount / 100), appliedCoupon.maxDiscount || Infinity)
      : appliedCoupon.discount
    : 0;
  const loyaltyDiscount = state.user ? Math.min(state.user.loyaltyPoints / 100, subtotal * 0.1) : 0;
  const total = subtotal + deliveryFee - discount;

  const handleApplyCoupon = () => {
    const coupon = coupons.find(c => c.code.toLowerCase() === couponCode.toLowerCase());
    if (!coupon) {
      setCouponError('Invalid coupon code');
      return;
    }
    if (subtotal < coupon.minOrder) {
      setCouponError(`Minimum order Rs ${coupon.minOrder} required`);
      return;
    }
    setAppliedCoupon(coupon);
    setCouponError('');
  };

  const handlePlaceOrder = () => {
    const restaurant = state.restaurants.find(r => 
      state.cart.some(item => item.restaurantId === r.id)
    );
    
    if (!restaurant || !state.user) return;

    const selectedAddressObj = state.user.addresses.find(a => a.id === selectedAddress);
    if (!selectedAddressObj) return;

    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      items: [...state.cart],
      restaurant,
      status: 'confirmed' as const,
      total,
      subtotal,
      deliveryFee,
      discount,
      address: selectedAddressObj,
      paymentMethod: selectedPayment === 'card' ? 'Credit Card' : selectedPayment === 'paypal' ? 'PayPal' : 'Cash on Delivery',
      createdAt: new Date(),
      estimatedDelivery: '30-40 min'
    };

    dispatch({ type: 'PLACE_ORDER', payload: newOrder });
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        id: `n-${Date.now()}`,
        type: 'order',
        title: '🎉 Order Confirmed!',
        message: `Your order #${newOrder.id} has been placed successfully`,
        read: false,
        createdAt: new Date()
      }
    });
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className={`min-h-screen ${state.darkMode ? 'bg-gray-900' : 'bg-gray-50'} flex items-center justify-center p-4`}>
        <div className={`max-w-md w-full text-center p-8 rounded-3xl ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-xl'}`}>
          <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-6">
            <CheckIcon size={40} className="text-green-500" />
          </div>
          <h2 className={`text-2xl font-bold mb-2 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
            Order Placed Successfully! 🎉
          </h2>
          <p className={`mb-6 ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Your delicious food is being prepared. Track your order in real-time!
          </p>
          <div className="space-y-3">
            <button
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'orders' })}
              className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors"
            >
              Track Order
            </button>
            <button
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'home' })}
              className={`w-full py-3 ${state.darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'} font-semibold rounded-xl transition-colors`}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (state.cart.length === 0) {
    return (
      <div className={`min-h-screen ${state.darkMode ? 'bg-gray-900' : 'bg-gray-50'} flex items-center justify-center p-4`}>
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className={`text-2xl font-bold mb-2 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
            Your cart is empty
          </h2>
          <p className={`mb-6 ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Add some delicious items to get started
          </p>
          <button
            onClick={() => dispatch({ type: 'SET_VIEW', payload: 'home' })}
            className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors"
          >
            Browse Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${state.darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`sticky top-0 z-10 ${state.darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-b`}>
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center">
          <button
            onClick={() => dispatch({ type: 'SET_VIEW', payload: showCheckout ? 'cart' : 'home' })}
            className={`p-2 rounded-full ${state.darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
          >
            <ChevronLeftIcon size={24} className={state.darkMode ? 'text-white' : 'text-gray-800'} />
          </button>
          <h1 className={`ml-4 text-xl font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
            {showCheckout ? 'Checkout' : 'Your Cart'}
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {!showCheckout ? (
          <>
            {/* Cart Items */}
            <div className="space-y-4 mb-6">
              {state.cart.map(item => (
                <div
                  key={item.id}
                  className={`flex gap-4 p-4 rounded-2xl ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}
                >
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                  <div className="flex-1">
                    <h3 className={`font-semibold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {item.name}
                    </h3>
                    <p className="text-orange-500 font-bold mt-1">Rs {item.price.toLocaleString()}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => dispatch({
                            type: 'UPDATE_CART_QUANTITY',
                            payload: { id: item.id, quantity: item.quantity - 1 }
                          })}
                          className={`p-1.5 rounded-lg ${state.darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-700'}`}
                        >
                          <MinusIcon size={16} />
                        </button>
                        <span className={`font-bold min-w-[20px] text-center ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => dispatch({
                            type: 'UPDATE_CART_QUANTITY',
                            payload: { id: item.id, quantity: item.quantity + 1 }
                          })}
                          className={`p-1.5 rounded-lg ${state.darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-700'}`}
                        >
                          <PlusIcon size={16} />
                        </button>
                      </div>
                      <button
                        onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <TrashIcon size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Coupon Section */}
            <div className={`p-4 rounded-2xl mb-6 ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
              <div className="flex items-center space-x-2 mb-3">
                <TagIcon className="text-orange-500" size={20} />
                <h3 className={`font-semibold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Apply Coupon
                </h3>
              </div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-xl">
                  <div className="flex items-center space-x-2">
                    <CheckIcon className="text-green-500" size={18} />
                    <span className="text-green-700 font-medium">{appliedCoupon.code} applied!</span>
                  </div>
                  <button
                    onClick={() => setAppliedCoupon(null)}
                    className="text-red-500 text-sm font-medium"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className={`flex-1 px-4 py-2.5 rounded-xl border ${
                      state.darkMode
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-500'
                    } focus:outline-none focus:ring-2 focus:ring-orange-500`}
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl transition-colors"
                  >
                    Apply
                  </button>
                </div>
              )}
              {couponError && <p className="text-red-500 text-sm mt-2">{couponError}</p>}
            </div>

            {/* Loyalty Points */}
            {state.user && state.user.loyaltyPoints > 0 && (
              <div className={`p-4 rounded-2xl mb-6 ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <GiftIcon className="text-purple-500" size={20} />
                    <span className={`font-semibold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Loyalty Points
                    </span>
                  </div>
                  <span className="text-purple-500 font-bold">{state.user.loyaltyPoints} pts</span>
                </div>
                <p className={`text-sm mt-2 ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  You can save up to Rs {loyaltyDiscount.toFixed(0)} using your points
                </p>
              </div>
            )}

            {/* Bill Details */}
            <div className={`p-4 rounded-2xl mb-6 ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
              <h3 className={`font-semibold mb-4 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                Bill Details
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className={state.darkMode ? 'text-gray-400' : 'text-gray-600'}>Item Total</span>
                  <span className={state.darkMode ? 'text-gray-300' : 'text-gray-800'}>Rs {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className={state.darkMode ? 'text-gray-400' : 'text-gray-600'}>Delivery Fee</span>
                  <span className={deliveryFee === 0 ? 'text-green-500' : (state.darkMode ? 'text-gray-300' : 'text-gray-800')}>
                    {deliveryFee === 0 ? 'FREE' : `Rs ${deliveryFee}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-500">
                    <span>Discount</span>
                    <span>-Rs {discount.toFixed(0)}</span>
                  </div>
                )}
                <div className={`flex justify-between pt-3 border-t ${state.darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <span className={`font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>Total</span>
                  <span className="font-bold text-orange-500">Rs {total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowCheckout(true)}
              className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-colors"
            >
              Proceed to Checkout • Rs {total.toLocaleString()}
            </button>
          </>
        ) : (
          <>
            {/* Delivery Address */}
            <div className={`p-4 rounded-2xl mb-6 ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
              <div className="flex items-center space-x-2 mb-4">
                <MapPinIcon className="text-orange-500" size={20} />
                <h3 className={`font-semibold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Delivery Address
                </h3>
              </div>
              <div className="space-y-3">
                {state.user?.addresses.map(address => (
                  <label
                    key={address.id}
                    className={`flex items-start p-4 rounded-xl cursor-pointer border-2 transition-colors ${
                      selectedAddress === address.id
                        ? 'border-orange-500 bg-orange-50'
                        : state.darkMode
                        ? 'border-gray-700 bg-gray-750 hover:border-gray-600'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="address"
                      value={address.id}
                      checked={selectedAddress === address.id}
                      onChange={() => setSelectedAddress(address.id)}
                      className="mt-1 mr-3"
                    />
                    <div>
                      <span className={`font-medium capitalize ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {address.type}
                      </span>
                      <p className={`text-sm mt-1 ${state.darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {address.street}, {address.city}, {address.state} {address.zipCode}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Payment Method */}
            <div className={`p-4 rounded-2xl mb-6 ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
              <div className="flex items-center space-x-2 mb-4">
                <CreditCardIcon className="text-orange-500" size={20} />
                <h3 className={`font-semibold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Payment Method
                </h3>
              </div>
              <div className="space-y-3">
                {[
                  { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
                  { id: 'paypal', label: 'PayPal', icon: '🅿️' },
                  { id: 'cash', label: 'Cash on Delivery', icon: '💵' },
                ].map(method => (
                  <label
                    key={method.id}
                    className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-colors ${
                      selectedPayment === method.id
                        ? 'border-orange-500 bg-orange-50'
                        : state.darkMode
                        ? 'border-gray-700 hover:border-gray-600'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={selectedPayment === method.id}
                      onChange={() => setSelectedPayment(method.id)}
                      className="mr-3"
                    />
                    <span className="text-xl mr-3">{method.icon}</span>
                    <span className={`font-medium ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {method.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className={`p-4 rounded-2xl mb-6 ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
              <h3 className={`font-semibold mb-4 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                Order Summary
              </h3>
              <div className="space-y-2">
                {state.cart.map(item => (
                  <div key={item.id} className="flex justify-between">
                    <span className={state.darkMode ? 'text-gray-400' : 'text-gray-600'}>
                      {item.quantity}x {item.name}
                    </span>
                    <span className={state.darkMode ? 'text-gray-300' : 'text-gray-800'}>
                      Rs {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
                <div className={`pt-3 mt-3 border-t ${state.darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <div className="flex justify-between font-bold">
                    <span className={state.darkMode ? 'text-white' : 'text-gray-900'}>Total</span>
                    <span className="text-orange-500">Rs {total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold rounded-xl transition-colors"
            >
              Place Order • Rs {total.toLocaleString()}
            </button>
          </>
        )}
      </div>
    </div>
  );
};
