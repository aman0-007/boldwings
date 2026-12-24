import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { logoUrl } from '../logo';
import { normalisePath } from '../seo';
import { navItems } from '../site';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const path = normalisePath(useLocation().pathname);
  // Course pages highlight "Courses" too
  const isActive = (itemPath: string) => path === itemPath || path.startsWith(`${itemPath}/`);
  // The transparent header is shown over the dark hero or banner at the top of each page
  const isSolid = isScrolled || isMenuOpen;

  useEffect(() => {
    let lastScrolled = window.scrollY > 20;
    setIsScrolled(lastScrolled);

    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      if (scrolled !== lastScrolled) {
        lastScrolled = scrolled;
        setIsScrolled(scrolled);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-[background-color,box-shadow] duration-300 ${
      isSolid ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <img src={logoUrl} alt="BoldWings Logo" className="h-10 md:h-12 w-auto" />
            <span className={`text-xl md:text-2xl font-bold ${
              isSolid ? 'text-gray-800' : 'text-white'
            } transition-colors duration-300`}>BoldWings</span>
          </Link>
          
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative font-medium text-sm uppercase tracking-wider ${
                  isSolid ? 'text-gray-800 hover:text-amber-600' : 'text-white hover:text-[#f9df54]'
                } transition-colors duration-300 ${
                  isActive(item.path) ? 'after:content-[""] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-0.5 after:bg-[#f9df54]' : ''
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="lg:hidden p-2 -mr-2"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className={`h-6 w-6 ${isSolid ? 'text-gray-800' : 'text-white'}`} />
            ) : (
              <Menu className={`h-6 w-6 ${isSolid ? 'text-gray-800' : 'text-white'}`} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-white border-t"
          >
            <div className="container mx-auto px-4 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block py-3 text-gray-800 hover:text-amber-600 transition-colors duration-300 ${
                    isActive(item.path) ? 'font-semibold text-amber-700' : ''
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
