import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { categories } from '../mockData';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navigation = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#D946EF] sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Mobile/Menu Trigger */}
          <div className="flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center space-x-2 text-white font-bold uppercase tracking-wider hover:bg-[#C935DB] px-4 py-2 rounded-md transition-colors"
            >
              <Menu size={24} />
              <span>Categories</span>
              <ChevronDown size={16} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Quick Links (Optional, showing Home always) */}
          <div className="hidden md:flex items-center space-x-4">
             <Link to="/" className="text-white font-bold uppercase tracking-wider hover:underline">Home</Link>
          </div>
        </div>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 px-4 animate-in fade-in slide-in-from-top-2 duration-200">
            {categories.map((category) => {
              const path = category === 'HOME' ? '/' : `/category/${category.toLowerCase()}`;
              const isActive = 
                (category === 'HOME' && location.pathname === '/') ||
                (location.pathname === path);

              return (
                <Link
                  key={category}
                  to={path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 text-sm font-semibold rounded-md transition-all ${
                    isActive 
                      ? 'bg-[#D946EF] text-white' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;