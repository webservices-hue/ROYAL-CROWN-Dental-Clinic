import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Team = () => {
  const { t } = useLanguage();

  return (
    <div className="pt-10 pb-24 bg-gray-50">
       <div className="bg-royal-900 text-white py-20 mb-16">
         <div className="max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-5xl font-serif font-bold mb-4">{t.team.title}</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">{t.team.subtitle}</p>
         </div>
       </div>

       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="space-y-12">
           {t.team.doctors.map((doctor, index) => (
             <div key={doctor.id} className={`flex flex-col md:flex-row bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="md:w-1/3 relative h-80 md:h-auto">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-royal-900/80 to-transparent md:hidden"></div>
                  <div className="absolute bottom-4 left-4 text-white md:hidden">
                      <h3 className="text-xl font-bold">{doctor.name}</h3>
                      <p className="text-sm opacity-90">{doctor.specialty}</p>
                  </div>
                </div>
                
                <div className="md:w-2/3 p-8 md:p-12 flex flex-col justify-center">
                   <h3 className="text-3xl font-serif font-bold text-royal-900 mb-2 hidden md:block">{doctor.name}</h3>
                   <span className="inline-block bg-gold-100 text-gold-700 text-xs font-bold px-3 py-1 rounded-full w-fit mb-6 uppercase tracking-wider">
                       {doctor.role}
                   </span>
                   <p className="text-gray-600 leading-relaxed text-lg mb-6">
                       {doctor.bio}
                   </p>
                   {doctor.isGermanSpeaker && (
                       <div className="flex items-center space-x-2 rtl:space-x-reverse text-royal-800 font-bold bg-royal-50 p-3 rounded-lg w-fit">
                           <span className="text-lg">🇩🇪</span>
                           <span>{t.team.speaksGerman}</span>
                       </div>
                   )}
                </div>
             </div>
           ))}
         </div>
       </div>
    </div>
  );
};

export default Team;