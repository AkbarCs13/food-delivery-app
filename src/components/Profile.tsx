import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeftIcon, ChevronRightIcon, UserIcon, MapPinIcon, HeartIcon, SettingsIcon, GiftIcon, LogOutIcon, LinkedInIcon, GitHubIcon, MailIcon, PhoneIcon, CameraIcon, ImageIcon, TrashIcon } from './Icons';

export const Profile: React.FC = () => {
  const { state, dispatch } = useApp();
  const user = state.user;
  const [showImageOptions, setShowImageOptions] = useState(false);
  const [showSaveMessage, setShowSaveMessage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result as string;
        // Save to context and localStorage
        dispatch({ type: 'UPDATE_AVATAR', payload: imageUrl });
        setShowImageOptions(false);
        // Show save confirmation
        setShowSaveMessage(true);
        setTimeout(() => setShowSaveMessage(false), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChooseFromGallery = () => {
    fileInputRef.current?.click();
  };

  const handleRemovePhoto = () => {
    dispatch({ type: 'UPDATE_AVATAR', payload: '' });
    localStorage.removeItem('userAvatar');
    setShowImageOptions(false);
    setShowSaveMessage(true);
    setTimeout(() => setShowSaveMessage(false), 3000);
  };

  const menuItems = [
    { icon: PackageIcon, label: 'My Orders', view: 'orders' as const, badge: state.orders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled').length },
    { icon: HeartIcon, label: 'Favorites', view: 'favorites' as const },
    { icon: MapPinIcon, label: 'Saved Addresses', view: 'profile' as const },
    { icon: GiftIcon, label: 'Loyalty Points', badge: user?.loyaltyPoints },
    { icon: SettingsIcon, label: 'Settings', view: 'profile' as const },
  ];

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
            Profile
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* User Info Card */}
        <div className={`p-6 rounded-2xl mb-6 ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
          <div className="flex items-center space-x-4">
            {/* Profile Picture with Upload Option */}
            <div className="relative">
              {/* Save Confirmation Message */}
              {showSaveMessage && (
                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-xs px-3 py-1.5 rounded-full whitespace-nowrap z-30 shadow-lg">
                  ✓ Profile picture saved!
                </div>
              )}
              
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full object-cover border-4 border-orange-500" />
              ) : (
                <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center">
                  <UserIcon size={40} className="text-orange-500" />
                </div>
              )}
              
              {/* Camera Button */}
              <button
                onClick={() => setShowImageOptions(!showImageOptions)}
                className="absolute bottom-0 right-0 w-8 h-8 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center border-2 border-white shadow-lg transition-colors"
              >
                <CameraIcon size={16} className="text-white" />
              </button>
              
              {/* Hidden File Input */}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                className="hidden"
              />
              
              {/* Image Options Dropdown */}
              {showImageOptions && (
                <div className={`absolute top-24 left-0 z-20 w-52 rounded-xl shadow-xl overflow-hidden ${
                  state.darkMode ? 'bg-gray-700 border border-gray-600' : 'bg-white border border-gray-200'
                }`}>
                  <button
                    onClick={handleChooseFromGallery}
                    className={`w-full flex items-center space-x-3 px-4 py-3 ${
                      state.darkMode ? 'hover:bg-gray-600 text-white' : 'hover:bg-gray-50 text-gray-900'
                    } transition-colors`}
                  >
                    <ImageIcon size={18} className="text-orange-500" />
                    <span className="text-sm font-medium">Choose from Gallery</span>
                  </button>
                  {user?.avatar && (
                    <button
                      onClick={handleRemovePhoto}
                      className={`w-full flex items-center space-x-3 px-4 py-3 border-t ${
                        state.darkMode ? 'border-gray-600 hover:bg-gray-600 text-red-400' : 'border-gray-200 hover:bg-gray-50 text-red-500'
                      } transition-colors`}
                    >
                      <TrashIcon size={18} />
                      <span className="text-sm font-medium">Remove Photo</span>
                    </button>
                  )}
                </div>
              )}
            </div>
            
            <div>
              <h2 className={`text-xl font-bold ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                {user?.name || 'Guest User'}
              </h2>
              <p className={`${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {user?.email}
              </p>
              <p className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {user?.phone}
              </p>
            </div>
          </div>

          {/* Loyalty Points Banner */}
          {user && (
            <div className="mt-6 p-4 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm">Loyalty Points</p>
                  <p className="text-2xl font-bold">{user.loyaltyPoints} pts</p>
                </div>
                <GiftIcon size={40} className="text-white/30" />
              </div>
              <p className="text-sm text-white/80 mt-2">
                Worth Rs {(user.loyaltyPoints / 100).toFixed(0)} in discounts!
              </p>
            </div>
          )}
        </div>

        {/* Menu Items */}
        <div className={`rounded-2xl overflow-hidden ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
          {menuItems.map((item, index) => (
            <button
              key={item.label}
              onClick={() => item.view && dispatch({ type: 'SET_VIEW', payload: item.view })}
              className={`w-full flex items-center justify-between p-4 ${
                index < menuItems.length - 1 ? `border-b ${state.darkMode ? 'border-gray-700' : 'border-gray-100'}` : ''
              } ${state.darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} transition-colors`}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${state.darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                  <item.icon size={20} className="text-orange-500" />
                </div>
                <span className={`font-medium ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {item.label}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-2.5 py-0.5 bg-orange-500 text-white text-xs font-bold rounded-full">
                    {item.badge}
                  </span>
                )}
                <ChevronRightIcon size={20} className={state.darkMode ? 'text-gray-500' : 'text-gray-400'} />
              </div>
            </button>
          ))}
        </div>

        {/* Role Switcher (for demo) */}
        <div className={`mt-6 p-4 rounded-2xl ${state.darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
          <h3 className={`font-semibold mb-3 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
            Switch Dashboard (Demo)
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'admin' })}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-xl transition-colors"
            >
              Admin Panel
            </button>
            <button
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'delivery' })}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-xl transition-colors"
            >
              Delivery Dashboard
            </button>
          </div>
        </div>

        {/* Developer Info */}
        <div className={`mt-6 p-6 rounded-2xl ${state.darkMode ? 'bg-gradient-to-br from-gray-800 to-gray-750' : 'bg-gradient-to-br from-orange-50 to-red-50'}`}>
          <h3 className={`font-bold text-lg mb-4 ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
            👨‍💻 Developed By
          </h3>
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white text-2xl font-bold">
              AA
            </div>
            <div>
              <h4 className={`font-bold text-lg ${state.darkMode ? 'text-white' : 'text-gray-900'}`}>
                Akbar Ali
              </h4>
              <p className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Full-Stack Developer
              </p>
              <p className={`text-sm ${state.darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                📍 Hyderabad, Pakistan
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <a href="tel:03100477555" className={`flex items-center space-x-2 text-sm ${state.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <PhoneIcon size={16} className="text-orange-500" />
              <span>03100477555</span>
            </a>
            <a href="mailto:akberr44@gmail.com" className={`flex items-center space-x-2 text-sm ${state.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <MailIcon size={16} className="text-orange-500" />
              <span>akberr44@gmail.com</span>
            </a>
          </div>

          <div className="flex space-x-3 mt-4">
            <a
              href="https://www.linkedin.com/in/akbar-ali-632705338/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <LinkedInIcon size={20} />
            </a>
            <a
              href="https://github.com/AkbarCs13"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 ${state.darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-800 hover:bg-gray-900'} text-white rounded-lg transition-colors`}
            >
              <GitHubIcon size={20} />
            </a>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={() => dispatch({ type: 'LOGOUT' })}
          className={`w-full mt-6 flex items-center justify-center space-x-2 p-4 rounded-2xl ${
            state.darkMode ? 'bg-gray-800 text-red-400 hover:bg-gray-700' : 'bg-white text-red-500 hover:bg-red-50 shadow-sm'
          } font-medium transition-colors`}
        >
          <LogOutIcon size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

const PackageIcon: React.FC<{ size: number; className?: string }> = ({ size, className }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);
