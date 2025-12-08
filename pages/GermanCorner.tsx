import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const GermanCorner = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="relative h-[60vh] bg-royal-900 flex items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1445583934509-4152fbc78902?auto=format&fit=crop&q=80&w=2070')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/10"></div>
        <div className="relative z-10 text-white max-w-3xl">
           <span className="text-gold-400 tracking-[0.3em] uppercase text-sm font-bold mb-4 block">{t.germanCorner.welcome}</span>
           <h1 className="text-6xl md:text-7xl font-serif font-bold mb-6">{t.germanCorner.title}</h1>
           <p className="text-xl text-gray-200 max-w-2xl mx-auto">
             {t.germanCorner.subtitle}
           </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-24">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
             <div>
                 <h2 className="text-3xl font-serif font-bold text-royal-900 mb-6">{t.germanCorner.philosophyTitle}</h2>
                 <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {t.germanCorner.philosophyText1}
                 </p>
                 <p className="text-gray-600 text-lg leading-relaxed">
                    {t.germanCorner.philosophyText2}
                 </p>
             </div>
             <div className="bg-royal-50 p-10 rounded-3xl border border-royal-100">
                 <h3 className="text-xl font-bold text-royal-900 mb-6">{t.germanCorner.whyTitle}</h3>
                 <ul className="space-y-4">
                     {t.germanCorner.whyPoints.map((item, i) => (
                         <li key={i} className="flex items-start">
                             <CheckCircle2 className="w-6 h-6 text-gold-500 mr-3 rtl:ml-3 rtl:mr-0 flex-shrink-0 mt-0.5" />
                             <span className="text-gray-700 font-medium">{item}</span>
                         </li>
                     ))}
                 </ul>
             </div>
         </div>

         <div className="border-t border-gray-100 pt-16">
             <h2 className="text-3xl font-serif font-bold text-center text-royal-900 mb-12">{t.germanCorner.teamTitle}</h2>
             
             <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 flex flex-col md:flex-row mb-12">
                 <div className="md:w-1/3 bg-gray-200">
                     <img src="https://lh3.googleusercontent.com/iQbueSX07E_sVOVuAsAukGsD8tFuUoMtTBU2xjQqPFQUjisnzFVyj7wfigTjMGW56gTzuw5bUaUK_kNj0bw69BcMgoXVn0K9rtY=w549" className="w-full h-full object-cover" alt="Dr Amir" />
                 </div>
                 <div className="md:w-2/3 p-8">
                     <h3 className="text-2xl font-bold text-royal-900">Dr. Amir Lila</h3>
                     <p className="text-gold-600 font-bold uppercase text-xs mb-4">{t.germanCorner.specialist}</p>
                     <ul className="space-y-2 text-gray-600 text-sm">
                         <li>• BDS Oral and Dental Surgery Kairo Ägypten 2007</li>
                         <li>• 2010 Diplom der Laser in der Zahnmedizin Kairo Universität</li>
                         <li>• 2015 DGZI-Mitgliedschaft aus Deutschland</li>
                         <li>• 2019 Deutsch lernen bei Vishta Universität</li>
                     </ul>
                 </div>
             </div>
         </div>

         {/* Call to Action */}
         <div className="bg-gradient-to-r from-royal-900 to-royal-800 rounded-3xl p-12 text-center text-white shadow-2xl relative overflow-hidden">
             <div className="relative z-10">
                 <h3 className="text-3xl font-serif font-bold mb-4">{t.germanCorner.ctaTitle}</h3>
                 <p className="text-lg text-gray-300 mb-8">{t.germanCorner.ctaText}</p>
                 <Link to="/contact" className="inline-block bg-gold-500 text-royal-900 px-10 py-4 rounded-full font-bold hover:bg-gold-400 transition-colors">
                      {t.germanCorner.ctaBtn}
                 </Link>
             </div>
         </div>
      </div>
    </div>
  );
};

export default GermanCorner;