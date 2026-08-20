import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Menu,
  X,
  User,
  LogOut,
  FileText,
  Video,
  Building2,
  CheckCircle,
  ArrowRight,
  Info,
} from 'lucide-react';

interface NavbarProps {
  user: { name: string; email: string; avatar?: string } | null;
  onLogout: () => void;
  onOpenKnowMore: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onOpenKnowMore }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Resume builder', path: '/resume-hub' },
    { name: 'Resume Reference', path: '/resume-reference' },
    { name: 'Interview-Prep. Tool', path: '/interview-prep' },
    { name: 'Companies', path: '/companies' },
    { name: 'About us', path: '/about-us' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-xs">
      {/* Top Lavender Notification Banner */}
      <div className="w-full bg-[#B784CE] text-white text-xs sm:text-sm font-medium py-1.5 px-4 flex items-center justify-center gap-2">
        <span>Prepare Smart.Impress Strong.Get placed</span>
        <button
          onClick={onOpenKnowMore}
          className="bg-white text-[#581C87] hover:bg-purple-50 text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full transition-colors shadow-xs ml-1"
        >
          Know More
        </button>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#7E22CE] flex items-center justify-center text-white shadow-md shadow-purple-900/10 group-hover:scale-105 transition-transform">
              <div className="relative flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#1E1B4B] font-['Outfit']">
                Prep2Ready<span className="text-[#9333EA]">.AI</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-[14.5px] font-medium transition-colors duration-150 ${
                    active
                      ? 'text-[#1E1B4B] font-bold border-b-2 border-[#1E1B4B] pb-1'
                      : 'text-[#475569] hover:text-[#1E1B4B]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Login / User Profile */}
          <div className="hidden sm:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-purple-200 transition-all"
                  aria-label="User profile menu"
                >
                  <div className="w-10 h-10 rounded-full ring-2 ring-[#B784CE] overflow-hidden bg-purple-100 flex items-center justify-center">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <span className="font-bold text-[#581C87] text-sm">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                </button>

                {/* Dropdown */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-purple-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-bold text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                    <Link
                      to="/resume-hub"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-purple-50"
                    >
                      <FileText className="w-4 h-4 text-purple-600" />
                      Resume Studio
                    </Link>
                    <Link
                      to="/interview-dashboard"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-purple-50"
                    >
                      <Video className="w-4 h-4 text-purple-600" />
                      Interview Dashboard
                    </Link>
                    <Link
                      to="/companies"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-purple-50"
                    >
                      <Building2 className="w-4 h-4 text-purple-600" />
                      Company Directory
                    </Link>
                    <div className="border-t border-gray-100 mt-1 pt-1">
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onLogout();
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left font-medium"
                      >
                        <LogOut className="w-4 h-4 text-red-500" />
                        Log out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-[#2E1065] hover:bg-[#3B0764] text-white text-sm font-semibold px-6 py-2 rounded-full transition-all duration-200 shadow-sm hover:shadow-md hover:scale-[1.02]"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            {user && (
              <div className="w-8 h-8 rounded-full ring-2 ring-[#B784CE] overflow-hidden">
                <img
                  src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              aria-label="Open mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 pt-2 pb-6 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-xl text-base font-medium ${
                isActive(link.path)
                  ? 'bg-purple-50 text-[#2E1065] font-bold'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-gray-100">
            {user ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogout();
                }}
                className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 py-2.5 rounded-xl font-semibold text-sm"
              >
                <LogOut className="w-4 h-4" />
                Sign Out ({user.name})
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full block text-center bg-[#2E1065] text-white py-2.5 rounded-xl font-semibold text-sm shadow-sm"
              >
                Log In / Register
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
