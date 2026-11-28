import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  // Read scroll position immediately so the first render is correct for light-mode users
  const [scrolled, setScrolled] = useState(() => window.scrollY > 16);

  const solid = scrolled || isOpen;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#courses', label: 'Courses' },
    { href: '#books', label: 'Books' },
    { href: '#blog', label: 'Blog' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[100]"
      style={{
        background: solid ? 'rgba(255,255,255,0.97)' : 'transparent',
        backdropFilter: solid ? 'blur(12px)' : undefined,
        boxShadow: solid ? '0 1px 24px rgba(0,0,0,0.08)' : undefined,
        borderBottomWidth: solid ? 1 : 0,
        borderStyle: 'solid',
        borderColor: 'rgba(0,0,0,0.06)',
        transition: 'background-color 0.3s ease, box-shadow 0.3s ease, backdrop-filter 0.3s ease',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 flex-shrink-0 md:justify-self-start">
            <div className="w-9 h-9 bg-academy-red rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-sm">CM</span>
            </div>
            <div className="hidden sm:block">
              <h1 className={`font-bold leading-tight ${solid ? 'text-academy-navy ' : 'text-white'}`}>
                Chong Mong
              </h1>
              <p className={`text-[10px] leading-none ${solid ? 'text-gray-500 ' : 'text-white/70'}`}>
                Chinese Academy
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center justify-center gap-5 lg:gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-xs lg:text-sm font-medium hover:text-academy-red transition-colors duration-200 cursor-pointer ${
                  solid ? 'text-gray-600 ' : 'text-white/90'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center justify-end gap-1">
            <a
              href="#contact"
              className="hidden md:inline-flex btn-primary text-xs lg:text-sm shadow-md hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
              style={{ minWidth: '90px', padding: '10px 20px' }}
            >
              Enroll Now
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-lg cursor-pointer z-50 ${
                solid ? 'text-academy-navy ' : 'text-white'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t bg-white shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-academy-cream hover:text-academy-red transition-colors font-medium cursor-pointer text-sm"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center btn-primary mt-3 text-sm"
              style={{ padding: '12px 20px' }}
            >
              Enroll Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
