import React from 'react';

const PartnerPathCard = ({ number, title, description, icon: Icon }) => {
  return (
    <div className="group bg-[#0D1B2A] p-8 border border-[#1A2D42] hover:border-[#239CA0] transition-all duration-300">
      <div className="flex justify-between items-start mb-6">
        <span className="text-3xl font-black text-[#1A2D42] group-hover:text-[#239CA0]/20 transition-colors">
          {number}
        </span>
        <Icon className="text-[#E8A838]" size={32} />
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-6">{description}</p>
      <div className="h-1 w-12 bg-[#239CA0] group-hover:w-full transition-all duration-500"></div>
    </div>
  );
};

export default PartnerPathCard;