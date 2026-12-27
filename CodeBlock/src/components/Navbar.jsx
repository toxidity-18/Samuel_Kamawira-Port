import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Code2 } from 'lucide-react';
import { navLinks } from '../data/navigation';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border transition-colors duration-300">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Branding */}
          <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight transition-colors">
            <Code2 className="w-6 h-6 text-accent" />
            <span>Samuel Kamawira</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`relative text-sm font-medium transition-colors duration-200 py-1 group ${
                  location.pathname === link.href ? 'text-accent' : 'text-secondary hover:text-primary'
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-accent transition-all duration-300 ${
                  location.pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
            <ThemeToggle />
            <a 
              href="/documents/SAMUEL KAMAWIRA JUNIOR SOFTWARE DEVELOPER _ TECHNICAL SUPPORT & QA _  RESUME|CV.pdf" 
              className="btn-primary text-sm px-4 py-2"
              download
            >
              Download CV
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button 
              className="p-2 text-primary hover:bg-surface rounded-md transition-colors"
              onClick={toggleMenu}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border bg-background">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-base font-medium text-secondary hover:text-accent transition-colors px-2 py-1"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <a 
                href="/documents/SAMUEL KAMAWIRA JUNIOR SOFTWARE DEVELOPER _ TECHNICAL SUPPORT & QA _  RESUME|CV.pdf" 
                className="btn-primary text-center text-sm px-4 py-2 mx-2"
                download
              >
                Download CV
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}