import React, { useState } from 'react';
import { getPizzaFact } from '../services/geminiService';
import { SparklesIcon } from './IconComponents';

const Rsvp: React.FC = () => {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [pizzaFact, setPizzaFact] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleRsvpClick = () => {
    setIsConfirmed(true);
  };

  const handleFactClick = async () => {
    setIsLoading(true);
    setError('');
    setPizzaFact('');
    try {
      const fact = await getPizzaFact();
      setPizzaFact(fact);
    } catch (err: any) {
      setError('Desculpe, não foi possível buscar um fato curioso. Tente novamente!');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="text-center">
      <div className="border-t-2 border-dashed border-neutral-300 my-8"></div>
      <h2 className="text-2xl sm:text-3xl font-bold text-neutral-800 mb-6 font-serif">Confirme sua Presença</h2>
      <button
        onClick={handleRsvpClick}
        disabled={isConfirmed}
        className={`px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 shadow-lg transform hover:scale-105 ${
          isConfirmed
            ? 'bg-green-600 text-white cursor-not-allowed'
            : 'bg-yellow-400 text-neutral-800 hover:bg-yellow-500'
        }`}
      >
        {isConfirmed ? 'Presença Confirmada! 🎉' : 'Confirmar Presença'}
      </button>

      <div className="mt-12">
         <h3 className="text-lg sm:text-xl font-bold text-neutral-700 mb-4 flex items-center justify-center gap-2">
           <SparklesIcon />
           Fato Curioso Sobre Pizza
         </h3>
        <button
          onClick={handleFactClick}
          disabled={isLoading}
          className="px-6 py-2 bg-red-600 text-white rounded-full font-semibold disabled:bg-red-400 disabled:cursor-wait hover:bg-red-700 transition-colors"
        >
          {isLoading ? 'Gerando...' : 'Gerar Novo Fato'}
        </button>
        {isLoading && <div className="mt-4 text-neutral-600 animate-pulse">Buscando um fato quentinho...</div>}
        {error && <div className="mt-4 text-red-600 font-semibold bg-red-100 p-3 rounded-lg">{error}</div>}
        {pizzaFact && (
          <div className="mt-4 p-4 bg-amber-100 border-l-4 border-yellow-500 text-neutral-700 rounded-r-lg text-left shadow-inner">
            <p>{pizzaFact}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Rsvp;