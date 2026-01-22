import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2D2D2D] text-white py-8 relative">
      <div className="container mx-auto px-4">
        <div className="text-center relative">
          <p className="text-gray-400 text-sm flex items-center justify-center gap-2">
            Theme by{' '}
            <a
              href="#"
              className="text-[#00D4FF] hover:text-[#00B8E6] transition-colors"
            >
              Silk Themes
            </a>
            <span className="text-gray-600">|</span>
            <Link 
              to="/dashboard" 
              className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded-sm text-[10px] font-medium hover:bg-gray-700 hover:text-white transition-colors border border-gray-700"
            >
              Dashboard
            </Link>
          </p>
        </div>
      </div>
      
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 bg-[#D946EF] hover:bg-[#C935DB] text-white p-3 rounded-sm shadow-lg transition-all duration-300 hover:scale-110"
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>
    </footer>
  );
};

export default Footer;