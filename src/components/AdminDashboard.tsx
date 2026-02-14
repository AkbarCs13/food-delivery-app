import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeftIcon, TrendingUpIcon, UsersIcon, DollarIcon, PackageIcon } from './Icons';
import { analyticsData } from '../data/mockData';

export const AdminDashboard: React.FC = () => {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'restaurants' | 'analytics'>('overview');

  const stats = [
    { label: 'Total Orders', value: analyticsData.totalOrders.toLocaleString(), icon: PackageIcon, color: 'bg-blue-500', change: '+12%' },
    { label: 'Revenue', value: `Rs ${(analyticsData.totalRevenue / 1000).toFixed(0)}K`, icon: DollarIcon, color: 'bg-green-500', change: '+8%' },
    { label: 'Customers', value: analyticsData.totalCustomers.toLocaleString(), icon: UsersIcon, color: 'bg-purple-500', change: '+15%' },
    { label: 'Avg Order', value: `Rs ${analyticsData.avgOrderValue.toFixed(0)}`, icon: TrendingUpIcon, color: 'bg-orange-500', change: '+3%' },
  ];

  return (
    <div className={`min-h-screen ${state.darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`sticky top-0 z-10 ${state.darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-b`}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'home' })}
              className={`p-2 rounded-full ${state.darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
            >
              <ChevronLeftIcon size={24} className={state.darkMode ? 'text-white' : 'text-gray-800'} />
            </button>
            <h1 className={`ml-4 text-xl font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
              Admin Dashboard
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
              Admin
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
          {[
            { key: 'overview', label: 'Overview' },
            { key: 'orders', label: 'Orders' },
            { key: 'restaurants', label: 'Restaurants' },
            { key: 'analytics', label: 'Analytics' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`px-5 py-2.5 rounded-xl whitespace-nowrap font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                  : state.darkMode
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(stat => (
            <div
              key={stat.label}
              className={`p-5 rounded-2xl ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <stat.icon size={24} className="text-white" />
                </div>
                <span className="text-green-500 text-sm font-medium">{stat.change}</span>
              </div>
              <p className={`text-2xl font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                {stat.value}
              </p>
              <p className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Chart */}
          <div className={`p-5 rounded-2xl ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
            <h3 className={`font-bold mb-4 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
              Weekly Revenue
            </h3>
            <div className="flex items-end justify-between h-48 gap-2">
              {analyticsData.revenueByDay.map(day => {
                const height = (day.revenue / 30000) * 100;
                return (
                  <div key={day.day} className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all hover:from-blue-600 hover:to-blue-500"
                      style={{ height: `${height}%` }}
                    />
                    <span className={`text-xs mt-2 ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {day.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Status */}
          <div className={`p-5 rounded-2xl ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
            <h3 className={`font-bold mb-4 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
              Order Status Distribution
            </h3>
            <div className="space-y-4">
              {analyticsData.ordersByStatus.map(item => {
                const total = analyticsData.ordersByStatus.reduce((sum, s) => sum + s.count, 0);
                const percentage = (item.count / total) * 100;
                const colors: Record<string, string> = {
                  'Delivered': 'bg-green-500',
                  'In Progress': 'bg-blue-500',
                  'Cancelled': 'bg-red-500'
                };
                return (
                  <div key={item.status}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className={state.darkMode ? 'text-gray-300' : 'text-gray-700'}>{item.status}</span>
                      <span className={state.darkMode ? 'text-gray-400' : 'text-gray-500'}>{item.count.toLocaleString()}</span>
                    </div>
                    <div className={`h-2 rounded-full ${state.darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <div
                        className={`h-full rounded-full ${colors[item.status] || 'bg-gray-500'}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Popular Dishes */}
        <div className={`p-5 rounded-2xl mb-8 ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
          <h3 className={`font-bold mb-4 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
            Top Selling Dishes
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {analyticsData.popularDishes.map((dish, idx) => (
              <div
                key={dish.name}
                className={`p-4 rounded-xl ${state.darkMode ? 'bg-gray-750' : 'bg-gray-50'}`}
              >
                <div className="flex items-center space-x-3">
                  <span className={`w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm ${
                    idx === 0 ? 'bg-yellow-500 text-white' :
                    idx === 1 ? 'bg-gray-400 text-white' :
                    idx === 2 ? 'bg-orange-600 text-white' :
                    state.darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-600'
                  }`}>
                    #{idx + 1}
                  </span>
                  <div>
                    <p className={`font-medium text-sm ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {dish.name}
                    </p>
                    <p className={`text-xs ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {dish.orders.toLocaleString()} orders
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className={`p-5 rounded-2xl ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
              Recent Orders
            </h3>
            <button className="text-blue-500 text-sm font-medium">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`text-left ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  <th className="pb-3 font-medium text-sm">Order ID</th>
                  <th className="pb-3 font-medium text-sm">Customer</th>
                  <th className="pb-3 font-medium text-sm">Restaurant</th>
                  <th className="pb-3 font-medium text-sm">Amount</th>
                  <th className="pb-3 font-medium text-sm">Status</th>
                  <th className="pb-3 font-medium text-sm">Action</th>
                </tr>
              </thead>
              <tbody>
                {state.orders.slice(0, 5).map(order => (
                  <tr key={order.id} className={`border-t ${state.darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                    <td className={`py-3 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {order.id}
                    </td>
                    <td className={`py-3 ${state.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {state.user?.name}
                    </td>
                    <td className={`py-3 ${state.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {order.restaurant.name}
                    </td>
                    <td className={`py-3 font-medium ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Rs {order.total.toLocaleString()}
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                        order.status === 'out-for-delivery' ? 'bg-orange-100 text-orange-800' :
                        order.status === 'preparing' ? 'bg-purple-100 text-purple-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {order.status.replace('-', ' ')}
                      </span>
                    </td>
                    <td className="py-3">
                      <button className="text-blue-500 text-sm font-medium">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
