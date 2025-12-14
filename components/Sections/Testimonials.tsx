import React from 'react';
import SectionLayout from '../Layout/SectionLayout';
import { TESTIMONIALS } from '../../constants';
import { Quote } from 'lucide-react';

interface TestimonialsProps {
  scrollToSection: (id: string) => void;
}

const Testimonials: React.FC<TestimonialsProps> = ({ scrollToSection }) => {
  return (
    <SectionLayout id="testimonials" title="Testimonials" scrollToSection={scrollToSection}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {TESTIMONIALS.map((t) => (
          <div key={t.id} className="bg-white p-8 shadow-sm rounded border-l-4 border-primary relative">
            <Quote className="text-gray-200 absolute top-4 right-4" size={48} />
            <p className="text-gray-600 italic mb-6 relative z-10">"{t.text}"</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h5 className="font-bold text-dark text-sm">{t.name}</h5>
                <span className="text-xs text-gray-400 uppercase tracking-wide">{t.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
};

export default Testimonials;