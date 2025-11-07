import React from 'react';
import { CalendarIcon, ClockIcon, LocationIcon, GiftIcon } from './IconComponents';

interface DetailItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const DetailItem: React.FC<DetailItemProps> = ({ icon, title, description }) => (
  <div className="flex items-start space-x-4">
    <div className="flex-shrink-0 h-12 w-12 bg-red-600 text-white rounded-full flex items-center justify-center shadow-md">
      {icon}
    </div>
    <div>
      <h3 className="text-lg font-bold text-neutral-700">{title}</h3>
      <p className="text-neutral-600">{description}</p>
    </div>
  </div>
);

const Details: React.FC = () => {
  return (
    <section>
      <h2 className="text-2xl sm:text-3xl font-bold text-center text-neutral-800 mb-8 font-serif">Detalhes do Evento</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <DetailItem 
          icon={<CalendarIcon />}
          title="QUANDO"
          description="Sexta, 07 de novembro"
        />
        <DetailItem 
          icon={<ClockIcon />}
          title="HORÁRIO"
          description="A partir das 19:00h"
        />
        <DetailItem 
          icon={<LocationIcon />}
          title="ONDE"
          description="Á verificar"
        />
        <DetailItem 
          icon={<GiftIcon />}
          title="O QUE TRAZER"
          description="Apenas você!"
        />
      </div>
    </section>
  );
};

export default Details;