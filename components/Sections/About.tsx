import React from 'react';
import SectionLayout from '../Layout/SectionLayout';
import { PERSONAL_INFO, FUN_FACTS } from '../../constants';
import { PenTool, Monitor, Camera } from 'lucide-react';

interface AboutProps {
  scrollToSection: (id: string) => void;
}

const About: React.FC<AboutProps> = ({ scrollToSection }) => {
  return (
    <SectionLayout id="about" title="About Me" scrollToSection={scrollToSection}>
      <div className="space-y-12">
        {/* Intro */}
        <div>
          <h3 className="text-2xl font-bold mb-4">I'm {PERSONAL_INFO.name}, {PERSONAL_INFO.role}</h3>
          <p className="text-gray-600 leading-relaxed max-w-3xl">
            {PERSONAL_INFO.longBio}
            <br /><br />
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>

        {/* What I Do & Fun Facts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Services */}
          <div>
            <span className="bg-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 inline-block">What I Do?</span>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white border border-primary text-primary rounded-lg shrink-0">
                  <PenTool size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase text-sm mb-1">Print Design</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">Veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white border border-primary text-primary rounded-lg shrink-0">
                  <Monitor size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase text-sm mb-1">Web Design</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white border border-primary text-primary rounded-lg shrink-0">
                  <Camera size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase text-sm mb-1">Photography</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Fun Facts */}
          <div>
             <span className="bg-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 inline-block">Fun Facts</span>
             <div className="grid grid-cols-3 gap-6">
                {FUN_FACTS.map((fact, index) => (
                  <div key={index} className="flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full border-4 border-black bg-black text-primary flex flex-col items-center justify-center mb-2 shadow-lg hover:scale-105 transition-transform">
                      <span className="text-xl font-bold">{fact.value}</span>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wide">{fact.label}</span>
                  </div>
                ))}
             </div>
          </div>

        </div>
      </div>
    </SectionLayout>
  );
};

export default About;