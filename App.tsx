import React, { useEffect, useState } from 'react';
import Hero from './components/Sections/Hero';
import About from './components/Sections/About';
import Resume from './components/Sections/Resume';
import Portfolio from './components/Sections/Portfolio';
import Testimonials from './components/Sections/Testimonials';
import Contact from './components/Sections/Contact';
import RightNavBar from './components/Navigation/RightNavBar';
import Sidebar from './components/Navigation/Sidebar';
import ChatWidget from './components/ChatWidget';
import { NAV_LINKS } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      
      // Find the current section
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id);
        if (section && section.offsetTop <= scrollPosition && (section.offsetTop + section.offsetHeight) > scrollPosition) {
          setActiveSection(link.id);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative font-sans text-gray-800 bg-gray-100">
      
      {/* Global Sidebar for Desktop */}
      <Sidebar activeSection={activeSection} scrollToSection={scrollToSection} />

      {/* Floating Nav for Mobile/Tablet */}
      <div className="md:hidden">
        <RightNavBar activeSection={activeSection} scrollToSection={scrollToSection} />
      </div>

      {/* Main Content Wrapper - Pushed right on desktop to accommodate Sidebar */}
      <main className="flex-1 ml-0 md:ml-64 lg:ml-72 transition-all duration-300">
        <Hero scrollToSection={scrollToSection} />
        <About scrollToSection={scrollToSection} />
        <Resume scrollToSection={scrollToSection} />
        <Portfolio scrollToSection={scrollToSection} />
        <Testimonials scrollToSection={scrollToSection} />
        <Contact scrollToSection={scrollToSection} />
      </main>
      
      <ChatWidget />

    </div>
  );
};

export default App;