import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Scissors, Phone } from 'lucide-react';
import { cn } from '../utils';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled || isOpen ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex flex-col items-start leading-[1] group">
            <span className={cn(
              "text-2xl font-black tracking-tighter uppercase sm:text-3xl",
              scrolled || isOpen ? "text-brand-blue" : "text-white"
            )}>
              Bella's
            </span>
            <span className={cn(
              "text-[0.6rem] font-bold uppercase tracking-[0.3em] sm:text-[0.7rem]",
              scrolled || isOpen ? "text-gray-500" : "text-brand-gold"
            )}>
              Family Salon & Nail Bar
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) => cn(
                  "text-sm font-medium transition-colors hover:text-brand-blue",
                  isActive 
                    ? "text-brand-blue" 
                    : scrolled ? "text-gray-600" : "text-white/90"
                )}
              >
                {link.name}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95",
                scrolled ? "bg-brand-blue text-white" : "bg-white text-brand-blue"
              )}
            >
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "p-2 rounded-md",
                scrolled || isOpen ? "text-gray-600" : "text-white"
              )}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 right-0 border-t border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) => cn(
                  "block px-3 py-3 text-base font-medium rounded-md",
                  isActive ? "text-brand-blue bg-blue-50" : "text-gray-600 hover:bg-gray-50"
                )}
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-4 px-3">
              <Link
                to="/contact"
                className="w-full flex justify-center items-center gap-2 px-4 py-3 bg-brand-blue text-white rounded-lg font-bold"
              >
                <Phone size={18} /> Book Appointment
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
