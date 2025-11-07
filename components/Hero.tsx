import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-80 sm:h-96 flex items-center justify-center text-center px-4 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      </div>
      <div className="relative z-10 text-white">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold font-serif tracking-tight text-shadow-lg">
          Noite da Pizza
        </h1>
        <p className="mt-4 text-base sm:text-lg md:text-xl max-w-2xl mx-auto text-amber-50">
          Você está oficialmente convidado para uma noite de boa comida e ótima companhia!
        </p>
      </div>
    </div>
  );
};

export default Hero;