import React from 'react';
import Hero from './components/Hero';
import Details from './components/Details';
import Rsvp from './components/Rsvp';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-900 text-white font-sans antialiased">
      <main className="relative z-10">
        <Hero />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-amber-50 text-neutral-800 rounded-2xl shadow-2xl p-6 md:p-12 space-y-12">
            <Details />
            <Rsvp />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;