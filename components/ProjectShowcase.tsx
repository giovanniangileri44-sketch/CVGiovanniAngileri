import React, { useState } from 'react';
import { DATA } from '../constants';
import { Reveal } from './Reveal';

type FilterType = 'all' | 'render' | 'plan' | 'detail';

export const ProjectShowcase: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filteredImages = activeFilter === 'all' 
    ? DATA.project.images 
    : DATA.project.images.filter(img => img.type === activeFilter);

  return (
    <section className="py-24 bg-white relative">
      {/* Project Header */}
      <div className="container mx-auto px-6 mb-16">
        <Reveal>
            <div className="flex flex-col md:flex-row items-baseline gap-4 md:gap-8 border-b border-black pb-8">
                <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight">
                {DATA.project.title}
                </h2>
                <span className="text-xl md:text-2xl font-light text-arch-gray">
                {DATA.project.subtitle}
                </span>
            </div>
        </Reveal>
        
        <Reveal delay={100}>
            <div className="mt-8 flex flex-col md:flex-row gap-8">
                <div className="md:w-1/3">
                    <p className="font-bold text-sm tracking-widest uppercase">Abstract</p>
                </div>
                <div className="md:w-2/3">
                    {DATA.project.description.map((para, i) => (
                        <p key={i} className="text-lg leading-relaxed text-arch-black mb-4 font-light">
                        {para}
                        </p>
                    ))}
                </div>
            </div>
        </Reveal>
      </div>

      {/* Filter Controls */}
      <div className="container mx-auto px-6 mb-12 sticky top-0 z-20 bg-white/95 backdrop-blur-sm py-4 border-b border-gray-100 transition-all">
        <Reveal delay={200}>
            <div className="flex flex-wrap gap-8">
                {(['all', 'render', 'plan', 'detail'] as const).map((type) => (
                    <button
                        key={type}
                        onClick={() => setActiveFilter(type)}
                        className={`text-sm font-bold uppercase tracking-widest transition-all duration-300 relative pb-1
                            ${activeFilter === type 
                                ? 'text-black' 
                                : 'text-gray-400 hover:text-gray-600'
                            }
                        `}
                    >
                        {type}
                        <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-black transition-transform duration-300 origin-left ${activeFilter === type ? 'scale-x-100' : 'scale-x-0'}`}></span>
                    </button>
                ))}
            </div>
        </Reveal>
      </div>

      {/* Immersive Image Stack */}
      <div className="flex flex-col gap-0 min-h-[50vh]">
        {filteredImages.map((img, index) => (
          <div key={`${img.id}-${activeFilter}`} className="relative group">
            <Reveal delay={100}>
                <div className="w-full h-[60vh] md:h-[90vh] overflow-hidden relative bg-gray-100">
                <img
                    src={img.url}
                    alt={img.caption}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1500ms] ease-in-out"
                />
                </div>
            </Reveal>
            
            {/* Floating Caption */}
            <Reveal delay={300}>
                <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 bg-white/90 backdrop-blur-sm p-4 max-w-sm border-l-2 border-black">
                <p className="text-xs font-bold uppercase tracking-widest mb-1 text-arch-gray">{img.type}</p>
                <p className="text-sm md:text-base font-medium text-black">{img.caption}</p>
                </div>
            </Reveal>
          </div>
        ))}
         {filteredImages.length === 0 && (
             <div className="container mx-auto px-6 py-24 text-gray-400 font-light italic text-center">
                 No materials available for this filter.
             </div>
         )}
      </div>
    </section>
  );
};