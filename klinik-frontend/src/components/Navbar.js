import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    authAPI.logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Tentang', path: '/about' },
    { name: 'Layanan', path: '/services' },
    { name: 'Dokter', path: '/doctors' },
    { name: 'Booking', path: '/booking' },
    { name: 'Kontak', path: '/contact' },
  ];

  const dashboardLink = user.role === 'Patient' ? '/patient/dashboard' : '/admin/dashboard';

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-[#f0f4f4]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-10 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 text-text-main cursor-pointer">
          <img src="/images/logo.png" alt="Klinik Sehat" className="h-20 w-auto object-contain" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Auth Buttons & Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                to={dashboardLink}
                className="h-10 px-6 flex items-center justify-center rounded-xl bg-primary hover:bg-primary-dark transition-colors text-text-main text-sm font-bold shadow-soft"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="h-10 px-4 flex items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-text-muted text-sm font-bold"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden sm:flex h-10 px-6 items-center justify-center rounded-xl bg-primary hover:bg-primary-dark transition-colors text-text-main text-sm font-bold shadow-soft"
            >
              <span>Login</span>
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-text-main"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="material-symbols-outlined">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-lg py-4 px-4 flex flex-col gap-4 animate-in slide-in-from-top-2">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-medium p-2 hover:bg-slate-50 rounded-lg hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            {isLoggedIn ? (
              <>
                <Link
                  to={dashboardLink}
                  className="h-10 px-6 flex items-center justify-center rounded-xl bg-primary text-text-main text-sm font-bold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                  className="h-10 px-4 flex items-center justify-center rounded-xl border border-slate-200 text-text-muted text-sm font-bold"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="h-10 px-6 flex items-center justify-center rounded-xl bg-primary text-text-main text-sm font-bold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;