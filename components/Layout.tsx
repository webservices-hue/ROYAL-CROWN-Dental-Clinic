import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Instagram, Facebook, Clock, Mail, Youtube } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../constants';
import VoiceAgent from './VoiceAgent';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t, dir } = useLanguage();

  const navLinks = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.team, path: '/team' },
    { name: t.nav.services, path: '/services' },
    { name: t.nav.gallery, path: '/gallery' },
    { name: t.nav.contact, path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setIsMenuOpen(false);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans ${language === Language.ARABIC ? 'font-arabic' : ''}`} dir={dir}>
      {/* Top Bar */}
      <div className="bg-royal-900 text-white/90 py-3 px-4 hidden md:block text-xs font-medium tracking-wide z-50 relative border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6 rtl:space-x-reverse">
             <span className="flex items-center hover:text-gold-400 transition-colors cursor-pointer">
                <Phone className="w-3.5 h-3.5 mr-2 rtl:ml-2 rtl:mr-0 text-gold-500" /> {CONTACT_INFO.phone}
             </span>
             <span className="flex items-center hover:text-gold-400 transition-colors cursor-pointer">
                <Mail className="w-3.5 h-3.5 mr-2 rtl:ml-2 rtl:mr-0 text-gold-500" /> {CONTACT_INFO.email}
             </span>
          </div>
          <div className="flex items-center space-x-6 rtl:space-x-reverse">
            <span className="flex items-center text-green-400">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2 rtl:ml-2 rtl:mr-0"></div>
                OPEN 24/7
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 w-full ${
            scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-white py-4 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse group">
               <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-royal-800 to-royal-900 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                    <span className="text-2xl text-gold-400 drop-shadow-md">♛</span>
                  </div>
               </div>
               <div className="flex flex-col">
                 <span className="font-serif text-xl font-bold text-royal-900 tracking-tight leading-none group-hover:text-royal-700 transition-colors">ROYAL CROWN</span>
                 <span className="text-[10px] tracking-[0.25em] text-gold-600 uppercase font-semibold">Dental Clinic</span>
               </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-1 rtl:space-x-reverse items-center bg-gray-50/50 p-1 rounded-full border border-gray-100">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                    location.pathname === link.path 
                        ? 'bg-white text-royal-900 shadow-md text-gold-600' 
                        : 'text-gray-500 hover:text-royal-900 hover:bg-gray-100/50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

             <div className="hidden md:flex items-center gap-4">
                 {/* Large Language Toggles */}
                 <div className="flex items-center bg-gray-100 rounded-lg p-1 rtl:flex-row-reverse">
                    <button 
                      onClick={() => handleLanguageChange(Language.ARABIC)}
                      className={`px-3 py-1.5 rounded-md text-sm font-bold transition-all ${language === Language.ARABIC ? 'bg-white text-royal-900 shadow-sm' : 'text-gray-400 hover:text-royal-900'}`}
                    >
                      عربي
                    </button>
                    <button 
                      onClick={() => handleLanguageChange(Language.ENGLISH)}
                      className={`px-3 py-1.5 rounded-md text-sm font-bold transition-all ${language === Language.ENGLISH ? 'bg-white text-royal-900 shadow-sm' : 'text-gray-400 hover:text-royal-900'}`}
                    >
                      ENG
                    </button>
                    <button 
                      onClick={() => handleLanguageChange(Language.GERMAN)}
                      className={`px-3 py-1.5 rounded-md text-sm font-bold transition-all ${language === Language.GERMAN ? 'bg-white text-royal-900 shadow-sm' : 'text-gray-400 hover:text-royal-900'}`}
                    >
                      DEU
                    </button>
                 </div>

                <Link 
                    to="/contact" 
                    className="bg-royal-900 text-white px-6 py-2.5 rounded-full font-bold shadow-lg hover:bg-royal-800 hover:shadow-xl transform hover:-translate-y-0.5 transition-all text-sm uppercase tracking-wide flex items-center"
                >
                    {t.nav.bookNow}
                </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-royal-900 p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <div className="flex justify-center space-x-4 rtl:space-x-reverse py-4 bg-gray-50 rounded-xl mb-4">
                  <button onClick={() => handleLanguageChange(Language.ARABIC)} className={`px-4 py-2 rounded-lg font-bold ${language === Language.ARABIC ? 'bg-royal-900 text-white' : 'bg-white text-gray-600'}`}>عربي</button>
                  <button onClick={() => handleLanguageChange(Language.ENGLISH)} className={`px-4 py-2 rounded-lg font-bold ${language === Language.ENGLISH ? 'bg-royal-900 text-white' : 'bg-white text-gray-600'}`}>ENG</button>
                  <button onClick={() => handleLanguageChange(Language.GERMAN)} className={`px-4 py-2 rounded-lg font-bold ${language === Language.GERMAN ? 'bg-royal-900 text-white' : 'bg-white text-gray-600'}`}>DEU</button>
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block px-4 py-4 rounded-xl text-lg font-bold text-gray-700 hover:text-royal-900 hover:bg-gray-50 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 mt-4 border-t border-gray-100">
                 <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block w-full text-center bg-gold-500 text-white py-4 rounded-xl font-bold shadow-md text-lg">
                    {t.nav.bookNow}
                 </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-royal-900 text-white pt-20 pb-10 border-t border-gold-600/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
               <div className="flex items-center space-x-2">
                 <span className="font-serif text-3xl font-bold text-white tracking-wide">ROYAL CROWN</span>
               </div>
               <p className="text-gray-300 leading-relaxed text-sm">
                 {t.footer.about}
               </p>
               <div className="flex space-x-4 rtl:space-x-reverse">
                 <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all transform hover:scale-110">
                    <Instagram className="w-5 h-5" />
                 </a>
                 <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all transform hover:scale-110">
                    <Facebook className="w-5 h-5" />
                 </a>
                 <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all transform hover:scale-110">
                    <Youtube className="w-5 h-5" />
                 </a>
               </div>
            </div>

            <div>
              <h4 className="text-sm font-bold mb-6 text-gold-500 uppercase tracking-widest">{t.footer.treatments}</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block">Cosmetic Dentistry</Link></li>
                <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block">Dental Implants</Link></li>
                <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block">Orthodontics</Link></li>
                <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block">Hollywood Smile</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-bold mb-6 text-gold-500 uppercase tracking-widest">{t.footer.clinic}</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/team" className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block">{t.nav.team}</Link></li>
                <li><Link to="/gallery" className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block">{t.nav.gallery}</Link></li>
                <li><Link to="/privacy" className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block">{t.nav.privacy}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold mb-6 text-gold-500 uppercase tracking-widest">{t.footer.contact}</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 text-gold-500 mr-3 rtl:ml-3 rtl:mr-0 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300 max-w-[200px]">{CONTACT_INFO.address}</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-5 h-5 text-gold-500 mr-3 rtl:ml-3 rtl:mr-0 flex-shrink-0" />
                  <span className="text-gray-300">{CONTACT_INFO.phone}</span>
                </li>
                <li className="flex items-center p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
                   <Clock className="w-5 h-5 text-green-400 mr-3 rtl:ml-3 rtl:mr-0 flex-shrink-0" />
                   <div>
                       <p className="text-green-400 font-bold uppercase text-xs">Emergency</p>
                       <p className="text-white font-bold">Open 24 Hours / 7 Days</p>
                   </div>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>© {new Date().getFullYear()} {t.footer.rights}</p>
            <p className="mt-2 md:mt-0">{t.footer.designed}</p>
          </div>
        </div>
      </footer>
      
      {/* Voice Agent Overlay */}
      <VoiceAgent />

      {/* WhatsApp Sticky */}
      <a 
        href={CONTACT_INFO.whatsapp} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-40 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center gap-3 group rtl:right-6 rtl:left-auto"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
        <span className="hidden md:inline font-bold">WhatsApp</span>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-pulse"></div>
      </a>
    </div>
  );
};

export default Layout;