import React from 'react';
import SectionLayout from '../Layout/SectionLayout';
import { PERSONAL_INFO } from '../../constants';
import { Phone, Mail, MapPin, Globe, Facebook, Twitter, Instagram } from 'lucide-react';

interface ContactProps {
  scrollToSection: (id: string) => void;
}

const Contact: React.FC<ContactProps> = ({ scrollToSection }) => {
  return (
    <SectionLayout id="contact" title="Contact" scrollToSection={scrollToSection}>
      <div className="flex flex-col md:flex-row gap-12">
        
        {/* Contact Info */}
        <div className="w-full md:w-1/2 space-y-8">
            <p className="text-gray-600 mb-8">
                Feel free to contact me for any project or collaboration. I'm available for freelance work.
            </p>

            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md text-primary">
                        <Phone size={20} />
                    </div>
                    <div>
                        <h5 className="font-bold text-sm uppercase text-gray-400">Phone</h5>
                        <p className="font-semibold text-dark">{PERSONAL_INFO.phone}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md text-primary">
                        <Mail size={20} />
                    </div>
                    <div>
                        <h5 className="font-bold text-sm uppercase text-gray-400">Email</h5>
                        <p className="font-semibold text-dark">{PERSONAL_INFO.email}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md text-primary">
                        <MapPin size={20} />
                    </div>
                    <div>
                        <h5 className="font-bold text-sm uppercase text-gray-400">Address</h5>
                        <p className="font-semibold text-dark">{PERSONAL_INFO.address}</p>
                    </div>
                </div>
                
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md text-primary">
                        <Globe size={20} />
                    </div>
                    <div>
                        <h5 className="font-bold text-sm uppercase text-gray-400">Website</h5>
                        <p className="font-semibold text-dark">www.sarita.design</p>
                    </div>
                </div>
            </div>

            <div className="pt-8">
                <h5 className="font-bold text-sm uppercase text-dark mb-4">Follow Me</h5>
                <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 bg-dark text-white rounded-full flex items-center justify-center hover:bg-primary hover:text-dark transition-colors"><Facebook size={18} /></a>
                    <a href="#" className="w-10 h-10 bg-dark text-white rounded-full flex items-center justify-center hover:bg-primary hover:text-dark transition-colors"><Twitter size={18} /></a>
                    <a href="#" className="w-10 h-10 bg-dark text-white rounded-full flex items-center justify-center hover:bg-primary hover:text-dark transition-colors"><Instagram size={18} /></a>
                </div>
            </div>
        </div>

        {/* Message / Call to Action */}
        <div className="w-full md:w-1/2 bg-white p-8 md:p-12 shadow-sm rounded-lg flex flex-col items-center justify-center text-center">
             <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mb-6 animate-pulse">
                <Mail size={40} className="text-dark" />
             </div>
             <h3 className="text-2xl font-black uppercase text-dark mb-2">Thanks for Patience!</h3>
             <p className="text-gray-500 mb-8">I usually reply within 24 hours.</p>
             <button className="px-8 py-3 border-2 border-dark text-dark font-bold hover:bg-dark hover:text-white transition-colors uppercase tracking-widest text-sm rounded">
                Send a Message
             </button>
             
             <p className="mt-8 text-xs text-gray-400">
                Or chat with my AI assistant by clicking the icon in the bottom right corner!
             </p>
        </div>

      </div>
    </SectionLayout>
  );
};

export default Contact;