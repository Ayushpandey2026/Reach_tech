import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Why REACH', href: '#' },
    { name: 'Partner Program', href: '#' },
    { name: 'Partner Types', href: '#' },
    { name: 'Benefits', href: '#' },
    { name: 'Become a Partner', href: '#' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0D1B2A] text-white border-b border-[#1A2D42]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-start">
        
        <div className="hidden md:flex items-center gap-8 w-full">
          {navLinks.map((link) => {
            // Setting specific colors based on link name
            let colorClass = "text-gray-300 hover:text-[#239CA0]"; 
            if (link.name === 'Home') colorClass = "text-[#E8A838]";
            if (link.name === 'Become a Partner') colorClass = "text-white hover:text-[#E8A838]";

            return (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-sm font-medium transition-colors whitespace-nowrap ${colorClass}`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        <div className="md:hidden w-full flex justify-end">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#1A2D42] p-6 flex flex-col gap-4 animate-in slide-in-from-top border-b border-[#0D1B2A]">
          {navLinks.map((link) => {
            let colorClass = "text-gray-300"; 
            if (link.name === 'Home') colorClass = "text-[#E8A838]";
            if (link.name === 'Become a Partner') colorClass = "text-white";

            return (
              <a key={link.name} href={link.href} className={`text-lg py-2 border-b border-[#0D1B2A] ${colorClass}`}>
                {link.name}
              </a>
            );
          })}
        </div>
      )}
    </nav>
  );
};

export default Navbar;