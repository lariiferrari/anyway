
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="text-center py-6 px-4 text-neutral-400">
      <p>&copy; {new Date().getFullYear()} Noite da Pizza. Feito com ❤️ e muito queijo.</p>
    </footer>
  );
};

export default Footer;
