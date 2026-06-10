/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Facebook, Twitter, Youtube, Shield, Award, Landmark, ExternalLink, Mail, Heart } from 'lucide-react';
import { TRUST_META } from '../data';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="app_footer" className="bg-amber-950 text-white font-sans border-t border-amber-900 overflow-hidden relative">
      
      {/* Visual background splash */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-orange-700/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Upper Footer Segment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 relative z-10 flex items-center justify-center min-h-[300px]">
        <p className="italic text-stone-400/80 text-xl font-serif tracking-widest text-center">Under construction</p>
      </div>

      {/* Solid compliance panel & Legal Copyright */}
      <div className="bg-amber-955 py-6 text-center text-[10px] text-stone-400 font-mono border-t border-amber-900/50 relative z-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-[11px]" id="compliance_info_footer_section">
            <div className="flex items-center gap-2.5 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1.5 rounded-lg shrink-0" id="amber_status_badge">
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-emerald-400 font-bold uppercase tracking-wider text-[10px]">Active & Verified</span>
            </div>
            <p className="text-stone-400 text-xs text-center md:text-left" id="compliance_text_p">
              Statutory verification ledgers, audited compliance logs, and tax exemption certification assets are maintained with full transparency under Indian Trust Laws.
            </p>
          </div>

          <div className="text-xs text-stone-300 font-sans md:text-right" id="copyright_info_footer">
            © Kalavapudi Krishnamacharylu Charitable & Dharma Trust | All Rights Reserved
          </div>
          
        </div>
      </div>

    </footer>
  );
}
