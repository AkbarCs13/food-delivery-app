import React from 'react';
import { useApp } from '../context/AppContext';
import { LinkedInIcon, GitHubIcon, MailIcon, PhoneIcon, MapPinIcon } from './Icons';

export const Footer: React.FC = () => {
  const { state } = useApp();

  return (
    <footer className={`${state.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-900'} text-white`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-xl">🍔</span>
              </div>
              <span className="text-xl font-bold">
                Food<span className="text-orange-500">Express</span>
              </span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Full-Stack Web App with real-time order tracking, AI-based recommendations, 
              multi-role dashboards, and advanced analytics. Developed by Akbar Ali.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://www.linkedin.com/in/akbar-ali-632705338/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <LinkedInIcon size={20} />
              </a>
              <a
                href="https://github.com/AkbarCs13"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              >
                <GitHubIcon size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Restaurants</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">My Orders</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Favorites</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Profile</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Developer Contact</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center space-x-2">
                <MapPinIcon size={16} className="text-orange-500" />
                <span>Hyderabad, Pakistan</span>
              </li>
              <li className="flex items-center space-x-2">
                <PhoneIcon size={16} className="text-orange-500" />
                <a href="tel:03100477555" className="hover:text-orange-500 transition-colors">03100477555</a>
              </li>
              <li className="flex items-center space-x-2">
                <MailIcon size={16} className="text-orange-500" />
                <a href="mailto:akberr44@gmail.com" className="hover:text-orange-500 transition-colors">akberr44@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} FoodExpress. Developed with ❤️ by{' '}
              <a href="https://www.linkedin.com/in/akbar-ali-632705338/" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">
                Akbar Ali
              </a>
            </p>
            <div className="flex items-center space-x-4 text-gray-400 text-sm">
              <span>React.js</span>
              <span>•</span>
              <span>Tailwind CSS</span>
              <span>•</span>
              <span>TypeScript</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
