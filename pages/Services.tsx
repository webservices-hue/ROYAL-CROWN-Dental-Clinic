import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Services = () => {
  const { t } = useLanguage();

  return (
    <div className="pb-24 bg-gray-50">
        {/* Header */}
        <div className="bg-royal-900 text-white py-24 mb-16 relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
             <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl"></div>
             <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
                <span className="text-gold-400 font-bold tracking-widest uppercase text-sm mb-4 block">{t.servicesPage.subtitle}</span>
                <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">{t.servicesPage.title}</h1>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">{t.servicesPage.desc}</p>
             </div>
       </div>

       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="grid grid-cols-1 gap-16">
            {t.servicesPage.items.map((service, index) => {
                const IconComponent = (Icons as any)[service.icon] || Icons.Activity;
                const isEven = index % 2 === 0;

                return (
                  <div key={service.id} className={`flex flex-col lg:flex-row items-stretch gap-0 bg-white rounded-3xl overflow-hidden shadow-xl shadow-gray-200 border border-gray-100 hover:shadow-2xl transition-shadow duration-500 ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                      
                      {/* Image Side */}
                      <div className="w-full lg:w-1/2 relative min-h-[300px] lg:min-h-[400px]">
                          <img 
                            src={`https://source.unsplash.com/random/800x600?dental,${service.id}`} 
                            // Fallback to picsum if unsplash source is unreliable in environment
                            onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${service.id}/800/600` }}
                            alt={service.title} 
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-royal-900/60 to-transparent lg:bg-gradient-to-r"></div>
                          
                          {/* Floating Icon */}
                          <div className="absolute bottom-6 left-6 lg:bottom-10 lg:left-10 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg">
                              <IconComponent className="w-8 h-8 text-gold-600" />
                          </div>
                      </div>

                      {/* Content Side */}
                      <div className="w-full lg:w-1/2 p-10 lg:p-14 flex flex-col justify-center">
                          <h2 className="text-3xl font-serif font-bold text-royal-900 mb-4">{service.title}</h2>
                          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                              {service.description}
                          </p>
                          
                          <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-100">
                            <h4 className="font-bold text-royal-800 mb-4 uppercase text-xs tracking-wider">{t.servicesPage.keyProcedures}</h4>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                                {service.detailedPoints.map((point, idx) => (
                                    <li key={idx} className="flex items-center space-x-2 rtl:space-x-reverse text-gray-700 text-sm font-medium">
                                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-500"></div>
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                          </div>

                          <div className="mt-auto">
                            <Link to="/contact" className="inline-flex items-center text-gold-600 font-bold hover:text-gold-700 transition-colors group">
                                {t.servicesPage.bookConsultation}
                                <Icons.ArrowRight className="w-5 h-5 ml-2 rtl:rotate-180 transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                            </Link>
                          </div>
                      </div>
                  </div>
                );
            })}
         </div>
       </div>
    </div>
  );
};

export default Services;