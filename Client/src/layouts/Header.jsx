import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Verses', href: '#' },
    { name: 'Meetings', href: '#' },
  ];

  const handleLogout = async () => {
    await signOut();
    navigate('/login', { replace: true });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 glass-morphism py-4 transition-all duration-300">
      <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="text-3xl text-[var(--color-saffron-muted)] opacity-90 transition-opacity duration-500 group-hover:opacity-100" aria-label="Om">🕉️</span>
          <span className="text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] font-heading">
            Geeta for GenZ
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <nav className="flex gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-ui text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-400 font-normal relative group"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4 border-l border-[var(--color-saffron-subtle)] pl-6 space-x-2">
            {user ? (
              <>
                <span className="font-ui text-sm text-[var(--color-text-tertiary)] truncate max-w-[160px]">
                  {user.user_metadata?.full_name || user.email}
                </span>
                <Button variant="secondary" className="px-5 py-2" onClick={handleLogout}>
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="secondary" className="px-5 py-2">Login</Button>
                </Link>
                <Link to="/signup">
                  <Button variant="primary" className="px-5 py-2">Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>

        <button
          className="lg:hidden text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] p-2 transition-colors duration-300"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="lg:hidden bg-[var(--color-sacred-dark)]/95 backdrop-blur-xl border-b border-[var(--color-saffron-subtle)]"
          >
            <div className="flex flex-col px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-ui text-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-400 py-2 border-b border-[var(--color-saffron-subtle)]"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-4">
                {user ? (
                  <Button variant="secondary" className="w-full" onClick={handleLogout}>
                    Sign Out
                  </Button>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setIsOpen(false)}>
                      <Button variant="secondary" className="w-full">Login</Button>
                    </Link>
                    <Link to="/signup" onClick={() => setIsOpen(false)}>
                      <Button variant="primary" className="w-full">Sign Up</Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
