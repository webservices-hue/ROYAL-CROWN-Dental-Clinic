import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const PrivacyPolicy = () => {
  const { t } = useLanguage();

  return (
    <div className="pt-10 pb-24 bg-gray-50">
      {/* Header */}
      <div className="bg-royal-900 text-white py-16 mb-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
           <h1 className="text-4xl font-serif font-bold mb-4">{t.nav.privacy}</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 space-y-8 text-gray-700 leading-relaxed">
          
          <p>
            This Privacy Policy explains the process in which Royal Crown Dental Clinic uses and protects any information that you provide us when you use our website, Social media or any other communication platform. In this document, "we", "our", or "us" refer to Royal Crown Dental Clinic.
          </p>

          <p>
            We only keep relevant information about our patients and interested clients to provide them with safe and appropriate dental care as well as informing them about our treatment procedures and services.
          </p>

          <div>
            <h3 className="text-2xl font-serif font-bold text-royal-900 mb-4">Information we may collect from you</h3>
            <p className="mb-4">
              When you visit our website or communicate with us through our website forms, telephone calls, emails, text messages, social media platforms or other methods, you may provide us information about yourself.
            </p>
            <p className="mb-4">
              This information includes and is not limited to your name, date of birth, health information and concerns, address, telephone number, mobile number and email.
            </p>
            <p>
              During your dental appointment we may collect further information about you. This includes personal identifications, x-rays and clinical radiographs, past and existing medical and dental conditions, treatment plants, records of treatment consent, clinical notes and records, details of appointments and any correspondence relating to you and other healthcare professionals.
            </p>
            <p className="mt-4">
              We use this information to fulfill and provide continuing care to our patients and for the purposes of booking your appointments and referrals, sending you reminders and recall appointments.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-serif font-bold text-royal-900 mb-4">How we store information</h3>
            <p>
              We store electronic and hard records securely and confidentially. Records are securely destroyed which are no longer required. Confidential information is only seen by staff who need to see it and the team are trained on our policies and procedures to keep patient information confidential.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-serif font-bold text-royal-900 mb-4">Confidentiality</h3>
            <p>
              We are subject to the law like all other businesses operating in the country. We do not sell, share or disclose to a third party, any information collected through our website. If legal authorities with proper authorization, search warrant or court order request personal information, we may do so in compliance to the law.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-serif font-bold text-royal-900 mb-4">Cookies</h3>
            <p className="mb-4">
              We use cookies and tracking pixels on this site like most websites. Cookies are small pieces of information that a website places on your computer or mobile device that enable the site to remember actions, preferences and browsing habits.
            </p>
            <p className="mb-4">
              Our cookies do not store personal information (such as your name, mobile number and address). Cookies simply allow our website to retrieve information in order to improve your experience of our website and to track responses to our online marketing channels.
            </p>
            <p>
              All information collected by cookies are aggregated and therefore anonymous. Cookies do not provide us with access to your computer or any information about you, other than that which you choose to share with us.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;