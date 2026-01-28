import React, { useState } from 'react';
import { DATA } from '../constants';
import { Mail, Linkedin, Instagram, ArrowUpRight, Copy, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(DATA.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="bg-black text-white py-24">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        
        <div className="space-y-6">
            <h2 className="font-display text-4xl font-bold">Let's build something.</h2>
            <div className="flex items-center gap-4">
                <a 
                    href={`mailto:${DATA.contact.email}`} 
                    className="inline-flex items-center gap-2 text-xl font-light hover:text-gray-400 transition-colors border-b border-white/30 pb-1"
                >
                    <Mail size={20} />
                    {DATA.contact.email}
                </a>
                <button
                    onClick={handleCopy}
                    className="p-2 rounded-full border border-white/20 hover:bg-white/10 hover:border-white transition-all duration-300 group"
                    aria-label="Copy email address"
                    title="Copy email to clipboard"
                >
                    {copied ? (
                        <Check size={16} className="text-green-400" />
                    ) : (
                        <Copy size={16} className="text-gray-400 group-hover:text-white transition-colors" />
                    )}
                </button>
            </div>
        </div>

        <div className="flex gap-8">
            <a 
                href={DATA.contact.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                className="group flex items-center gap-2 text-sm uppercase tracking-widest hover:text-gray-400 transition-colors"
            >
                <Linkedin size={18} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity -translate-y-1 translate-x-1" />
            </a>
            <a 
                href={DATA.contact.instagram} 
                target="_blank" 
                rel="noreferrer" 
                className="group flex items-center gap-2 text-sm uppercase tracking-widest hover:text-gray-400 transition-colors"
            >
                <Instagram size={18} />
                <span>Instagram</span>
                <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity -translate-y-1 translate-x-1" />
            </a>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-24 pt-8 border-t border-white/10 flex justify-between text-xs text-gray-500 font-mono">
        <p>&copy; {new Date().getFullYear()} Giovanni Angileri.</p>
        <p>Politecnico di Milano</p>
      </div>
    </footer>
  );
};