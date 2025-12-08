import React from 'react';
import { GALLERY_ITEMS } from '../constants';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Gallery = () => {
  const { t } = useLanguage();

  return (
    <div className="pt-10 pb-24 bg-gray-50">
      {/* Header */}
      <div className="bg-royal-900 text-white py-20 mb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
           <h1 className="text-5xl font-serif font-bold mb-6">{t.gallery.title}</h1>
           <p className="text-xl text-gray-300 max-w-2xl mx-auto">
             {t.gallery.subtitle}
           </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {GALLERY_ITEMS.map((item, index) => {
            const categoryTitle = t.gallery.categories[item.category] || item.category;
            return (
              <div key={index} className="scroll-mt-24">
                 <div className="flex items-center mb-10">
                    <h2 className="text-3xl font-serif font-bold text-royal-900 mr-6 rtl:mr-0 rtl:ml-6">{categoryTitle}</h2>
                    <div className="h-px bg-gray-200 flex-grow"></div>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {item.images.map((imgUrl, imgIndex) => (
                     <div key={imgIndex} className="group relative rounded-3xl overflow-hidden shadow-lg border border-gray-100 aspect-[4/3] bg-gray-100">
                        <img 
                          src={imgUrl} 
                          alt={`${categoryTitle} result ${imgIndex + 1}`} 
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-royal-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                           <span className="text-white font-bold tracking-widest uppercase text-sm">{categoryTitle} Case</span>
                        </div>
                     </div>
                   ))}
                 </div>
              </div>
            );
        })}

        {/* Call to Action */}
        <div className="bg-gold-500 rounded-3xl p-12 text-center relative overflow-hidden shadow-xl mt-16">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10">
                <h3 className="text-3xl font-serif font-bold text-white mb-4">{t.gallery.ctaTitle}</h3>
                <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
                   {t.gallery.ctaText}
                </p>
                <Link to="/contact" className="inline-block bg-white text-gold-600 px-10 py-4 rounded-full font-bold shadow-lg hover:bg-gray-50 transition-colors uppercase tracking-wide">
                    {t.gallery.ctaBtn}
                </Link>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Gallery;