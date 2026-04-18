import React from 'react';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6 bg-[#0D1B2A] text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Content Wrapper with Light Blue Vertical Scrollbar Line */}
        <div className="relative pl-6 md:pl-10 border-l-4 border-[#239CA0]">
          
          <div className="mb-10">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-widest text-[#239CA0]">
              REACH
            </h2>
            <h3 className="text-xl md:text-2xl text-[#E8A838] tracking-wide mt-2">
              Partner Programs
            </h3>
            <div className="h-[3px] bg-[#E8A838] w-24 mt-4"></div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight max-w-4xl">
            Grow with REACH in the <br />
            <span className="text-[#E8A838]">Global Apparel Software Market</span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mb-10 leading-relaxed">
            Partner with REACH to sell, implement, train, support, integrate, and expand apparel 
            technology solutions across fashion, textiles, manufacturing, education, and related sectors worldwide.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-start">
            <button className="bg-[#E8A838] text-[#0D1B2A] px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:translate-y-[-2px] transition-transform w-fit">
              Become a REACH Partner 
            </button>
            <button className="border border-[#1A2D42] bg-[#1A2D42]/30 px-8 py-4 rounded-2xl font-bold hover:bg-[#1A2D42] transition-all w-fit">
              Explore Partner Types
            </button>
          </div>
          
        </div>
        
      </div>
    </section>
  );
};

export default Hero;