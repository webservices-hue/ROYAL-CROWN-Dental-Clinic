import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ChevronRight, Quote, Send, MapPin } from 'lucide-react';
import { HOME_SERVICES_IMAGES, SMILE_QUOTES, INSURANCE_LOGOS, TESTIMONIAL_IMAGES, GOOGLE_REVIEW_URL } from '../constants';
import { Review, Language } from '../types';
import { useLanguage } from '../context/LanguageContext';

const Home = () => {
  const { t, language } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>([
      { id: '0', name: 'Sarah J.', rating: 5, comment: 'Amazing experience! The best clinic in Dubai.', date: '2023-10-15' }
  ]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ name: '', comment: '', rating: 5 });

  const handleSubmitReview = (e: React.FormEvent) => {
      e.preventDefault();
      if (newReview.name && newReview.comment) {
          const review: Review = {
              id: Date.now().toString(),
              name: newReview.name,
              rating: newReview.rating,
              comment: newReview.comment,
              date: new Date().toISOString().split('T')[0]
          };
          setReviews([review, ...reviews]);
          setNewReview({ name: '', comment: '', rating: 5 });
          setShowReviewForm(false);
      }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  // Safe title rendering for multilingual support
  const renderHeroTitle = () => {
    const title = t.home.welcomeTitle;
    // Replace Clinic names with gold styled span
    const styledTitle = title
        .replace('Royal Crown', '<span class="text-gold-400">Royal Crown</span>')
        .replace('رويال كراون', '<span class="text-gold-400">رويال كراون</span>');
    
    return <span dangerouslySetInnerHTML={{ __html: styledTitle }}></span>;
  };

  return (
    <div className="overflow-hidden bg-white font-sans">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-royal-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-royal-900 via-[#0d1b45] to-black z-0"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center pt-24 md:pt-0 gap-12">
            
            <motion.div 
                className="w-full md:w-1/2 order-2 md:order-1"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/20 transform hover:scale-[1.02] transition-transform duration-500">
                    <img 
                        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2068" 
                        alt="Doctors operating on patient" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-royal-900/90 via-royal-900/40 to-transparent flex flex-col justify-end p-8 md:p-12">
                         <div className="absolute top-6 right-6 rtl:right-auto rtl:left-6 bg-green-500 text-white font-bold px-4 py-2 rounded-full animate-pulse shadow-lg flex items-center">
                             <div className="w-2 h-2 bg-white rounded-full mr-2 rtl:ml-2 rtl:mr-0"></div>
                             24/7
                         </div>
                         <p className="text-xl md:text-2xl font-serif leading-relaxed text-white drop-shadow-md border-l-4 rtl:border-l-0 rtl:border-r-4 border-gold-500 pl-6 rtl:pl-0 rtl:pr-6">
                            {t.home.heroGoal}
                         </p>
                    </div>
                </div>
            </motion.div>

            <motion.div 
                className="w-full md:w-1/2 order-1 md:order-2"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-6">
                   {renderHeroTitle()}
                </h1>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                    {t.home.welcomeText}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link to="/contact" className="px-8 py-4 bg-gold-500 text-royal-900 font-bold rounded-full shadow-lg hover:bg-gold-400 transition-all text-center hover:scale-105 active:scale-95">
                        {t.home.bookBtn}
                    </Link>
                    <Link to="/services" className="px-8 py-4 bg-white/10 border border-white/20 text-white font-bold rounded-full hover:bg-white/20 transition-all text-center backdrop-blur-sm hover:scale-105 active:scale-95">
                        {t.home.servicesBtn}
                    </Link>
                </div>
            </motion.div>
        </div>
      </section>

      {/* UNIQUE & VISION SECTION */}
      <section className="py-24 bg-white relative">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* What makes us unique */}
            <motion.div 
                className="mb-24 flex flex-col md:flex-row items-center gap-12 bg-gray-50 rounded-[3rem] p-12 hover:shadow-xl transition-shadow duration-500"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
            >
                 <div className="md:w-1/3">
                     <h2 className="text-4xl font-serif font-bold text-royal-900 mb-6">{t.home.uniqueTitle}</h2>
                     <div className="w-20 h-1.5 bg-gold-500 rounded-full mb-6"></div>
                 </div>
                 <div className="md:w-2/3">
                     <p className="text-lg text-gray-600 leading-relaxed">{t.home.uniqueText}</p>
                 </div>
            </motion.div>

            {/* Vision Points */}
            <div className="text-center mb-16">
                <motion.h2 
                    className="text-4xl font-serif font-bold text-royal-900 mb-12"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    {t.home.visionTitle}
                </motion.h2>
                <motion.div 
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {t.home.visionPoints.map((point, idx) => (
                        <motion.div 
                            key={idx}
                            variants={fadeInUp}
                            whileHover={{ y: -10, transition: { duration: 0.3 } }}
                            className="p-8 bg-white rounded-2xl border border-gray-100 shadow-xl relative overflow-hidden group cursor-pointer"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-400 to-royal-600"></div>
                            <h3 className="text-xl font-bold text-royal-900 mb-4 group-hover:text-gold-600 transition-colors">{point.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{point.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
         </div>
      </section>

      {/* SERVICES WITH IMAGES */}
      <section className="py-24 bg-royal-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-16">
                 <h2 className="text-4xl font-serif font-bold text-royal-900">{t.home.servicesTitle}</h2>
                 <p className="text-gray-500 mt-4">{t.home.servicesSubtitle}</p>
             </div>

             <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
             >
                 {HOME_SERVICES_IMAGES.map((service, idx) => (
                     <motion.div 
                        key={idx} 
                        variants={fadeInUp}
                        whileHover={{ y: -5 }}
                        className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                     >
                         <div className="h-64 overflow-hidden relative">
                             <img 
                                src={service.image} 
                                alt={service.title} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                             />
                             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                         </div>
                         <div className="p-8 relative">
                             <div className="absolute -top-10 right-8 rtl:right-auto rtl:left-8 w-20 h-20 bg-gold-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg transform rotate-3 group-hover:rotate-0 transition-all">
                                 {idx + 1}
                             </div>
                             <h3 className="text-2xl font-serif font-bold text-royal-900 mb-3">{service.title}</h3>
                             <p className="text-gray-600 mb-6">{service.desc}</p>
                             <Link to="/services" className="inline-flex items-center text-royal-900 font-bold hover:text-gold-600 transition-colors">
                                 {t.home.readMore} <ChevronRight className="w-4 h-4 ml-1 rtl:rotate-180" />
                             </Link>
                         </div>
                     </motion.div>
                 ))}
             </motion.div>
          </div>
      </section>

      {/* SMILE QUOTES */}
      <section className="py-24 bg-white overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-16">
                 <h2 className="text-4xl font-serif font-bold text-royal-900">{t.home.quotesTitle}</h2>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {SMILE_QUOTES.map((item, i) => (
                     <motion.div 
                        key={i} 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: i * 0.2 }}
                        whileHover={{ scale: 1.03 }}
                        viewport={{ once: true }}
                        className="relative group rounded-3xl overflow-hidden aspect-[4/5] shadow-xl"
                     >
                         <img src={item.image} alt={item.name} className="absolute inset-0 w-full h-full object-cover filter brightness-50 group-hover:brightness-75 transition-all duration-500" />
                         <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                             <Quote className="w-8 h-8 text-gold-400 mb-4 opacity-80" />
                             <p className="font-serif text-xl italic mb-4 leading-relaxed">"{item.quote}"</p>
                             <div className="h-px w-12 bg-gold-500 mb-4"></div>
                             <span className="font-bold tracking-widest uppercase text-sm">{item.name}</span>
                         </div>
                     </motion.div>
                 ))}
             </div>
         </div>
      </section>

      {/* VIDEOS */}
      <section className="py-16 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
                      <iframe 
                          width="100%" 
                          height="100%" 
                          src="https://www.youtube.com/embed/V5epdjrtNw0" 
                          title="YouTube video player" 
                          frameBorder="0" 
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                          allowFullScreen
                      ></iframe>
                  </div>
                  <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
                      <iframe 
                          width="100%" 
                          height="100%" 
                          src="https://www.youtube.com/embed/eyy9gFShqUk" 
                          title="YouTube video player" 
                          frameBorder="0" 
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                          allowFullScreen
                      ></iframe>
                  </div>
              </div>
          </div>
      </section>

      {/* TESTIMONIALS & REVIEWS */}
      <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                  <h2 className="text-4xl font-serif font-bold text-royal-900">{t.home.patientStories}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                  {TESTIMONIAL_IMAGES.map((img, idx) => (
                      <motion.div 
                        key={idx} 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        whileHover={{ scale: 1.02 }}
                        className="rounded-3xl overflow-hidden shadow-lg"
                      >
                          <img src={img} alt="Testimonial" className="w-full h-auto object-cover" />
                      </motion.div>
                  ))}
              </div>

              {/* Review Section */}
              <motion.div 
                className="bg-white rounded-3xl shadow-xl p-8 md:p-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                  <div className="flex flex-col md:flex-row justify-between items-center mb-8 border-b border-gray-100 pb-6 gap-4">
                      <h3 className="text-2xl font-bold text-royal-900">{t.home.recentReviews}</h3>
                      
                      <div className="flex flex-col sm:flex-row gap-4">
                        <a 
                           href={GOOGLE_REVIEW_URL} 
                           target="_blank" 
                           rel="noopener noreferrer"
                           className="flex items-center justify-center bg-blue-500 text-white px-6 py-2.5 rounded-full font-bold hover:bg-blue-600 transition-colors shadow-md hover:scale-105"
                        >
                            <MapPin className="w-4 h-4 mr-2" />
                            {t.home.reviewOnGoogle}
                        </a>
                        <button 
                            onClick={() => setShowReviewForm(!showReviewForm)}
                            className="bg-royal-900 text-white px-6 py-2.5 rounded-full font-bold hover:bg-gold-500 transition-all hover:scale-105 shadow-md"
                        >
                            {showReviewForm ? t.home.cancel : t.home.writeReview}
                        </button>
                      </div>
                  </div>

                  {showReviewForm && (
                      <form onSubmit={handleSubmitReview} className="mb-12 bg-gray-50 p-6 rounded-2xl border border-gray-200 animate-fadeIn">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                              <input 
                                type="text" 
                                placeholder="Name" 
                                className="p-3 rounded-xl border border-gray-300 w-full focus:ring-2 focus:ring-gold-400 outline-none transition-all"
                                value={newReview.name}
                                onChange={e => setNewReview({...newReview, name: e.target.value})}
                                required
                              />
                              <select 
                                className="p-3 rounded-xl border border-gray-300 w-full focus:ring-2 focus:ring-gold-400 outline-none transition-all"
                                value={newReview.rating}
                                onChange={e => setNewReview({...newReview, rating: Number(e.target.value)})}
                              >
                                  <option value={5}>★★★★★ (Excellent)</option>
                                  <option value={4}>★★★★☆ (Good)</option>
                                  <option value={3}>★★★☆☆ (Average)</option>
                              </select>
                          </div>
                          <textarea 
                             placeholder="Share your experience..." 
                             className="p-3 rounded-xl border border-gray-300 w-full mb-4 h-24 focus:ring-2 focus:ring-gold-400 outline-none transition-all"
                             value={newReview.comment}
                             onChange={e => setNewReview({...newReview, comment: e.target.value})}
                             required
                          ></textarea>
                          <button type="submit" className="flex items-center justify-center w-full bg-gold-500 text-royal-900 font-bold py-3 rounded-xl hover:bg-gold-400 hover:scale-[1.01] transition-all">
                              <Send className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {t.home.submitReview}
                          </button>
                      </form>
                  )}

                  <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                      {reviews.map((review) => (
                          <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0 hover:bg-gray-50 p-4 rounded-xl transition-colors">
                              <div className="flex justify-between items-start mb-2">
                                  <div>
                                      <span className="font-bold text-lg text-royal-900">{review.name}</span>
                                      <span className="text-gray-400 text-sm ml-2 rtl:mr-2 rtl:ml-0">{review.date}</span>
                                  </div>
                                  <div className="flex text-gold-400">
                                      {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                                  </div>
                              </div>
                              <p className="text-gray-600 italic">"{review.comment}"</p>
                          </div>
                      ))}
                  </div>
              </motion.div>
          </div>
      </section>

      {/* WE ACCEPT / INSURANCE */}
      <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                  <h2 className="text-3xl font-serif font-bold text-royal-900 uppercase tracking-widest">{t.home.weAccept}</h2>
                  <div className="w-24 h-1 bg-gold-500 mx-auto mt-4"></div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                  {INSURANCE_LOGOS.map((logo, idx) => (
                      <div key={idx} className="bg-white border border-gray-100 p-4 rounded-xl shadow-sm hover:shadow-md flex items-center justify-center h-24 hover:-translate-y-1 transition-transform duration-300">
                          <img src={logo} alt={`Partner ${idx}`} className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300" />
                      </div>
                  ))}
              </div>
          </div>
      </section>
    </div>
  );
};

export default Home;