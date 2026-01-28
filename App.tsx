import React from 'react';
import { Hero } from './components/Hero';
import { ProjectShowcase } from './components/ProjectShowcase';
import { Skills } from './components/Skills';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="w-full overflow-hidden">
      <Hero />
      <ProjectShowcase />
      <Skills />
      <Footer />
    </main>
  );
};

export default App;