import React from 'react';
import { DATA } from '../constants';
import { Reveal } from './Reveal';

export const Skills: React.FC = () => {
  return (
    <section className="py-24 bg-arch-light">
      <div className="container mx-auto px-6">
        <Reveal>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight mb-16">
            Technical Profile
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {/* Education */}
            <div className="col-span-1">
                <Reveal delay={100}>
                    <h3 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-gray-300 pb-2">
                        Education
                    </h3>
                    <div>
                        <p className="text-xl font-display font-semibold">{DATA.skills.education.institution}</p>
                        <p className="text-gray-600">{DATA.skills.education.degree}</p>
                        <p className="text-sm text-gray-500 mt-2 font-mono">{DATA.skills.education.years}</p>
                    </div>
                </Reveal>
            </div>

            {/* Software */}
            <div className="col-span-1">
                <Reveal delay={200}>
                    <h3 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-gray-300 pb-2">
                        {DATA.skills.software.category}
                    </h3>
                    <ul className="space-y-3">
                        {DATA.skills.software.items.map((item, i) => (
                            <li key={i} className="flex items-center justify-between group">
                                <span className="text-lg font-light">{item.split('(')[0]}</span>
                                {item.includes('(') && (
                                    <span className="text-xs font-mono text-gray-500 bg-white px-2 py-1 rounded">
                                        {item.split('(')[1].replace(')', '')}
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>

            {/* Coding/Logic */}
            <div className="col-span-1">
                <Reveal delay={300}>
                    <h3 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-gray-300 pb-2">
                        {DATA.skills.coding.category}
                    </h3>
                    <ul className="space-y-3">
                        {DATA.skills.coding.items.map((item, i) => (
                            <li key={i} className="text-lg font-light border-l-2 border-transparent hover:border-black hover:pl-4 transition-all duration-300">
                                {item}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </div>
      </div>
    </section>
  );
};