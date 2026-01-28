import React from 'react';
import { DATA } from '../constants';
import { Reveal } from './Reveal';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col lg:flex-row relative">
      {/* Left Content */}
      <div className="w-full lg:w-1/2 p-6 lg:p-12 flex flex-col justify-between order-2 lg:order-1 pt-20 lg:pt-12 bg-white z-10">
        <div className="flex-grow flex flex-col justify-center">
          <Reveal>
            <h2 className="text-sm font-medium tracking-widest mb-4 text-arch-gray uppercase">
              {DATA.hero.role}
            </h2>
          </Reveal>
          
          <Reveal delay={100}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tighter mb-8 text-black">
              {DATA.hero.name.split(' ').map((word, i) => (
                <span key={i} className="block">{word}</span>
              ))}
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <div className="w-12 h-1 bg-black mb-8"></div>
          </Reveal>

          <Reveal delay={300}>
            <p className="text-xl md:text-2xl font-light text-arch-black max-w-md leading-relaxed">
              {DATA.hero.manifesto}
            </p>
          </Reveal>
        </div>

        <Reveal delay={500} className="hidden lg:block">
           <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-arch-gray animate-pulse">
             <ArrowDown size={16} />
             <span>Scroll for Project</span>
           </div>
        </Reveal>
      </div>

      {/* Right Image */}
      <div className="w-full lg:w-1/2 h-[50vh] lg:h-auto relative order-1 lg:order-2 overflow-hidden">
        <Reveal className="w-full h-full" delay={200}>
            <img 
              src={DATA.hero.portraitUrl} 
              alt={DATA.hero.name} 
              className="w-full h-full object-cover grayscale contrast-125 hover:contrast-100 transition-all duration-1000 ease-in-out scale-105 hover:scale-100"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent lg:hidden"></div>
        </Reveal>
      </div>
    </section>
  );
};