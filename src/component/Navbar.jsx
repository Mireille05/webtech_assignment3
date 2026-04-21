import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Users, MapPin, LogOut } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  // Don't show navbar on login/register pages
  if (location.pathname === '/' || location.pathname === '/register') {
    return null;
  }

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            AdminPanel
          </span>
          
          <div className="flex items-center gap-1">
            <Link 
              to="/users" 
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                location.pathname === '/users' 
                ? 'bg-blue-50 text-blue-600' 
                : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Users size={18} />
              Users
            </Link>
            <Link 
              to="/locations" 
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                location.pathname === '/locations' 
                ? 'bg-indigo-50 text-indigo-600' 
                : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <MapPin size={18} />
              Locations
            </Link>
          </div>
        </div>

        <Link 
          to="/" 
          className="flex items-center gap-2 text-slate-400 hover:text-red-500 transition-colors text-sm font-medium"
        >
          <LogOut size={18} />
          Logout
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
