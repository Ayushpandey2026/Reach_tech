import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ValueProp from './components/ValueProp';
import WaysToPartner from './components/WaysToPartner';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen font-sans bg-[#0D1B2A] selection:bg-[#239CA0] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ValueProp />
        <WaysToPartner />
      </main>
      <Footer />
    </div>
  );
};

export default App;