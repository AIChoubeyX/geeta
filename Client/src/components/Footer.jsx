import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[var(--color-sacred-dark-sec)] text-[var(--color-text-secondary)] py-12 border-t border-[var(--color-saffron-muted)] border-opacity-10">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-2xl font-heading font-semibold mb-4 tracking-wider text-[var(--color-text-sanskrit)]">Geeta for GenZ</h3>
        <p className="font-body text-lg text-[var(--color-text-tertiary)] mb-8 max-w-md mx-auto">
          Inspiring global transformation through cosmic truth and disciplined action.
        </p>
        <div className="flex justify-center space-x-6 mb-8 font-ui">
          <a href="#" className="hover:text-[var(--color-text-primary)] transition-colors duration-300">Facebook</a>
          <a href="#" className="hover:text-[var(--color-text-primary)] transition-colors duration-300">Twitter</a>
          <a href="#" className="hover:text-[var(--color-text-primary)] transition-colors duration-300">Instagram</a>
          <a href="#" className="hover:text-[var(--color-text-primary)] transition-colors duration-300">YouTube</a>
        </div>
        <div className="border-t border-[var(--color-saffron-muted)] border-opacity-10 pt-8 mt-4">
          <p className="text-sm font-ui text-[var(--color-text-tertiary)]">
            &copy; {new Date().getFullYear()} Geeta for GenZ. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
