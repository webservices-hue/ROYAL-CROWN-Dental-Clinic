import React from 'react';
import { CONTACT_INFO } from '../constants';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Contact = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50 pt-10 pb-24">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
             <h1 className="text-5xl font-serif font-bold text-royal-900 mb-4">{t.contact.title}</h1>
             <p className="text-gray-500">{t.contact.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              {/* Contact Info */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <h3 className="text-2xl font-bold text-royal-900 mb-8">{t.contact.getInTouch}</h3>
                  
                  <div className="space-y-8">
                      <div className="flex items-start">
                          <div className="bg-royal-50 p-3 rounded-lg mr-4 rtl:ml-4 rtl:mr-0">
                              <MapPin className="w-6 h-6 text-royal-900" />
                          </div>
                          <div>
                              <p className="font-bold text-gray-900">{t.contact.ourLocation}</p>
                              <p className="text-gray-600">{CONTACT_INFO.address}</p>
                              <p className="text-sm text-gray-500 mt-1">{CONTACT_INFO.landmark}</p>
                          </div>
                      </div>

                      <div className="flex items-start">
                          <div className="bg-royal-50 p-3 rounded-lg mr-4 rtl:ml-4 rtl:mr-0">
                              <Phone className="w-6 h-6 text-royal-900" />
                          </div>
                          <div>
                              <p className="font-bold text-gray-900">{t.contact.phoneNumbers}</p>
                              <p className="text-gray-600">Landline: {CONTACT_INFO.phone}</p>
                              <p className="text-gray-600">WhatsApp: {CONTACT_INFO.whatsapp}</p>
                          </div>
                      </div>

                      <div className="flex items-start">
                          <div className="bg-royal-50 p-3 rounded-lg mr-4 rtl:ml-4 rtl:mr-0">
                              <Mail className="w-6 h-6 text-royal-900" />
                          </div>
                          <div>
                              <p className="font-bold text-gray-900">{t.contact.emailAddress}</p>
                              <p className="text-gray-600">{CONTACT_INFO.email}</p>
                          </div>
                      </div>

                       <div className="flex items-start">
                          <div className="bg-royal-50 p-3 rounded-lg mr-4 rtl:ml-4 rtl:mr-0">
                              <Clock className="w-6 h-6 text-royal-900" />
                          </div>
                          <div>
                              <p className="font-bold text-gray-900">{t.contact.workingHours}</p>
                              <p className="text-green-600 font-bold">{t.contact.open247}</p>
                          </div>
                      </div>
                  </div>
              </div>

              {/* Booking Form */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-gold-500">
                  <h3 className="text-2xl font-bold text-royal-900 mb-6">{t.contact.requestAppointment}</h3>
                  <form className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                          <input type="text" placeholder={t.contact.form.firstName} className="w-full p-3 bg-gray-50 rounded-lg border focus:border-gold-500 outline-none" />
                          <input type="text" placeholder={t.contact.form.lastName} className="w-full p-3 bg-gray-50 rounded-lg border focus:border-gold-500 outline-none" />
                      </div>
                      <input type="tel" placeholder={t.contact.form.phone} className="w-full p-3 bg-gray-50 rounded-lg border focus:border-gold-500 outline-none" />
                      <select className="w-full p-3 bg-gray-50 rounded-lg border focus:border-gold-500 outline-none text-gray-500">
                          <option>{t.contact.form.service}</option>
                          <option>Orthodontics</option>
                          <option>Implants</option>
                          <option>Cosmetic</option>
                          <option>Emergency Pain</option>
                      </select>
                      <input type="date" className="w-full p-3 bg-gray-50 rounded-lg border focus:border-gold-500 outline-none text-gray-500" />
                      <textarea placeholder={t.contact.form.message} rows={4} className="w-full p-3 bg-gray-50 rounded-lg border focus:border-gold-500 outline-none"></textarea>
                      <button type="submit" className="w-full bg-royal-900 text-white py-4 rounded-lg font-bold hover:bg-royal-800 transition-colors">
                          {t.contact.form.submit}
                      </button>
                  </form>
              </div>
          </div>

          {/* Map Embed */}
          <div className="w-full h-96 bg-gray-200 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center relative">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.6489486959044!2d55.3375688!3d25.2487463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5d18b9c655c9%3A0x1b7929c150d5f8ff!2sRoyal%20Crown%20Dental%20Clinic!5e0!3m2!1sen!2sso!4v1765218779564!5m2!1sen!2sso"
                 width="100%" 
                 height="100%" 
                 style={{border:0}} 
                 allowFullScreen 
                 loading="lazy"
                 referrerPolicy="no-referrer-when-downgrade"
               ></iframe>
          </div>
       </div>
    </div>
  );
};

export default Contact;