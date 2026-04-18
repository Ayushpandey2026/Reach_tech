import React from 'react';


const PartnerCard = ({ number, title, description }) => (
  <div className="flex flex-col border-l-4 border-[#239CA0] pl-6 py-4 bg-white hover:bg-gray-50 transition-colors">
    <div className="flex items-baseline gap-4 mb-2">
      <span className="text-4xl font-black text-[#239CA0]">{number}</span>
      <h3 className="text-xl font-bold text-[#0D1B2A]">{title}</h3>
    </div>
    <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
  </div>
);

const WaysToPartner = () => {
  const paths = [
    { num: '01', title: 'Sell', desc: 'Distribute, resell, or act as a VAR for REACH solutions in your market.' },
    { num: '02', title: 'Implement', desc: 'Deliver implementation, integration, and rollout services.' },
    { num: '03', title: 'Train', desc: 'Provide official training, skilling, and education services.' },
    { num: '04', title: 'Support', desc: 'Offer post-sales support, adoption services, and managed services.' },
    { num: '05', title: 'Build', desc: 'Create extensions, integrations, and connected solutions on REACH.' },
    { num: '06', title: 'Consult', desc: 'Partner through consulting, machinery, and factory digitization channels.' },
  ];

  return (
    <section className="pb-24 pt-4 px-6 bg-white text-[#0D1B2A]">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-16">
          <h2 className="text-[#239CA0] font-bold uppercase tracking-widest text-sm mb-6 inline-block">
            <span className="relative inline-block">
              WAYS TO
              <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-[#E8A838]"></span>
            </span>
            {' '}PARTNER
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold">Six Paths to Partnership</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {paths.map((path) => (
            <PartnerCard 
              key={path.num}
              number={path.num}
              title={path.title}
              description={path.desc}
            />
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default WaysToPartner;