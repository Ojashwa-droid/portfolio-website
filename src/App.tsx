import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import CompetitiveProgramming from './components/CompetitiveProgramming';
import ContactAndFooter from './components/ContactAndFooter';
import EducationSection from './components/EducationSection';
import FAQSection from './components/FAQSection';
import Header from './components/Header';
import Hero from './components/Hero';
import NameIntro from './components/NameIntro';
import ProjectsShowcase from './components/ProjectsShowcase';
import ProofStrip from './components/ProofStrip';
import TechStack from './components/TechStack';
import WritingSection from './components/WritingSection';
import { useSeason } from './seasons/useSeason';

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

  const { activeSeason, enabled, toggle } = useSeason();
  const SeasonEffect = activeSeason?.Effect;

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
    <>
      <NameIntro />
      {SeasonEffect && enabled && <SeasonEffect />}
      <div className="page-transition min-h-screen bg-canvas text-body selection:bg-skyaccent selection:text-white">
        <Header
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          season={activeSeason}
          seasonEnabled={enabled}
          onToggleSeason={toggle}
        />
        <main>
          <Hero />
          <ProofStrip />
          <ProjectsShowcase />
          <TechStack />
          <CompetitiveProgramming />
          <WritingSection />
          <AboutSection />
          <EducationSection />
          <FAQSection />
        </main>
        <ContactAndFooter />
      </div>
    </>
  );
}

export default App;
