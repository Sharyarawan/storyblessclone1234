import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm);
    }
  };

  return (
    <div className="bg-white p-6 rounded-sm shadow-sm">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Search</h3>
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#D946EF] focus:border-transparent"
        />
        <button
          type="submit"
          className="absolute right-0 top-0 h-full px-4 bg-[#D946EF] text-white hover:bg-[#C935DB] transition-colors rounded-r-sm"
          aria-label="Search"
        >
          <Search size={20} />
        </button>
      </form>
    </div>
  );
};

export default SearchBar;