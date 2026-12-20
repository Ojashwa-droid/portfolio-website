import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import CompetitiveProgramming from './components/CompetitiveProgramming';
import ContactAndFooter from './components/ContactAndFooter';
import EducationSection from './components/EducationSection';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectsShowcase from './components/ProjectsShowcase';
import ProofStrip from './components/ProofStrip';
import SnowEffect from './components/SnowEffect';
import TechStack from './components/TechStack';
import WritingSection from './components/WritingSection';

function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // Ignore storage errors in private mode.
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in private mode.
    }
  }, [isDark]);

  return (
    <div className="page-transition relative isolate min-h-screen bg-canvas text-body selection:bg-skyaccent selection:text-white">
      <SnowEffect />
      <div className="relative z-10">
        <Header isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
        <main>
          <Hero />
          <ProofStrip />
          <ProjectsShowcase />
          <TechStack />
          <CompetitiveProgramming />
          <WritingSection />
          <AboutSection />
          <EducationSection />
        </main>
        <ContactAndFooter />
      </div>
    </div>
  );
}

export default App;
