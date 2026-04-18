import React from 'react';
import { ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full">
      
      <div className="bg-[#1A2D42] py-20 px-6 flex flex-col items-center justify-center text-center">
        <div className="max-w-3xl">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
            Join a partner ecosystem built for the apparel industry.
          </h3>
          <p className="text-gray-300 text-lg mb-8">
            Explore the partner path that fits your business model and growth ambition.
          </p>
          
          <button className="bg-[#E8A838] text-[#0D1B2A] px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-white hover:translate-y-[-2px] transition-all mx-auto w-fit">
            Explore Partner Types <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <div className="bg-[#0D1B2A]">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} REACH Technologies | reach-tech.com
          </p>
          <p className="text-center md:text-right">
            REACH Partner Programs | Global Apparel Software Partnership
          </p>
        </div>
      </div>
      
    </footer>
  );
};

export default Footer;