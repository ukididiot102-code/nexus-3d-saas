import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Gamepad2, User } from 'lucide-react';

const Navbar = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <nav className="fixed w-full z-50 bg-dark-bg/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Gamepad2 className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">Nexus 3D</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className="text-dark-muted hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</Link>
              <a href="/#pricing" className="text-dark-muted hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Pricing</a>
              {user ? (
                <>
                  <Link to="/dashboard" className="text-dark-muted hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Dashboard</Link>
                  <div className="flex items-center gap-4 ml-4">
                    <span className="text-sm text-dark-text flex items-center gap-2">
                      <User className="h-4 w-4" /> {user.name}
                    </span>
                    <button
                      onClick={handleSignOut}
                      className="bg-red-600/20 text-red-400 hover:bg-red-600/30 px-4 py-2 rounded-full text-sm font-medium transition-all"
                    >
                      Sign Out
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-dark-text hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Login</Link>
                  <Link to="/register" className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-full text-sm font-medium transition-all shadow-lg shadow-primary/25">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-dark-muted hover:text-white hover:bg-white/10 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-dark-card border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="text-dark-muted hover:text-white block px-3 py-2 rounded-md text-base font-medium">Home</Link>
            <a href="/#pricing" className="text-dark-muted hover:text-white block px-3 py-2 rounded-md text-base font-medium">Pricing</a>
            {user ? (
              <>
                <Link to="/dashboard" className="text-dark-muted hover:text-white block px-3 py-2 rounded-md text-base font-medium">Dashboard</Link>
                <button onClick={handleSignOut} className="text-red-400 hover:text-red-300 block w-full text-left px-3 py-2 rounded-md text-base font-medium">Sign Out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-dark-muted hover:text-white block px-3 py-2 rounded-md text-base font-medium">Login</Link>
                <Link to="/register" className="text-primary hover:text-primary-hover block px-3 py-2 rounded-md text-base font-medium">Get Started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;