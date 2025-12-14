import React from 'react';
import SectionLayout from '../Layout/SectionLayout';
import { EDUCATION, EXPERIENCE } from '../../constants';
import { GraduationCap, Briefcase } from 'lucide-react';

interface ResumeProps {
  scrollToSection: (id: string) => void;
}

const Resume: React.FC<ResumeProps> = ({ scrollToSection }) => {
  return (
    <SectionLayout id="resume" title="Resume" scrollToSection={scrollToSection}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Education Column */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="p-2 bg-primary rounded-full text-dark"><GraduationCap size={20}/></span>
            <h3 className="text-xl font-black uppercase">Education</h3>
          </div>
          
          <div className="border-l-2 border-gray-300 ml-4 space-y-10 pl-8 relative">
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="relative">
                {/* Timeline Dot */}
                <span className="absolute -left-[41px] top-1 w-5 h-5 bg-dark border-4 border-white rounded-full"></span>
                <span className="text-xs font-bold text-white bg-dark px-2 py-1 rounded mb-2 inline-block">{edu.period}</span>
                <h4 className="text-lg font-bold uppercase mt-1">{edu.degree}</h4>
                <div className="text-sm font-semibold text-gray-500 mb-2">{edu.school}</div>
                <p className="text-sm text-gray-600 leading-relaxed">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Column */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="p-2 bg-primary rounded-full text-dark"><Briefcase size={20}/></span>
            <h3 className="text-xl font-black uppercase">Experience</h3>
          </div>

          <div className="border-l-2 border-gray-300 ml-4 space-y-10 pl-8 relative">
            {EXPERIENCE.map((exp) => (
              <div key={exp.id} className="relative">
                {/* Timeline Dot */}
                <span className="absolute -left-[41px] top-1 w-5 h-5 bg-dark border-4 border-white rounded-full"></span>
                <span className="text-xs font-bold text-white bg-dark px-2 py-1 rounded mb-2 inline-block">{exp.period}</span>
                <h4 className="text-lg font-bold uppercase mt-1">{exp.role}</h4>
                <div className="text-sm font-semibold text-gray-500 mb-2">{exp.company}</div>
                <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </SectionLayout>
  );
};

export default Resume;