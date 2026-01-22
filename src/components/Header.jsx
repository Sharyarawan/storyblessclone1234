import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col">
          <Link to="/" className="text-4xl font-bold text-gray-900 mb-2">
            Story Bless
          </Link>
          <p className="text-gray-600 text-base">
            Interesting Stories & Entertainment
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;