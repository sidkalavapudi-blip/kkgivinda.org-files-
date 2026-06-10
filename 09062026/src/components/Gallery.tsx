/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Image as ImageIcon, Sparkles, Database, FileImage, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';

export default function Gallery() {
  const [filter, setFilter] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = ['All', 'Temples', 'Welfare'];

  const filteredItems = filter === 'All' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  // Find selected item details for lightbox
  const selectedItemDetails = GALLERY_ITEMS.find(item => item.image === selectedImage);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-gradient-to-b from-white to-amber-50/40 overflow-hidden min-h-[60vh] flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        
        {/* Under Construction Icon */}
        <div className="inline-flex items-center justify-center p-5 bg-orange-50/80 border border-orange-200/60 rounded-full mb-6 shadow-sm">
          <Sparkles className="w-10 h-10 text-orange-500 animate-pulse" />
        </div>
        
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-amber-950 tracking-wide mb-8">
          Pictorial Gallery
        </h2>
        
        {/* Construction Placeholder Card */}
        <div className="bg-white/60 border border-amber-200/60 rounded-2xl p-8 md:p-12 max-w-2xl mx-auto backdrop-blur-sm shadow-sm relative overflow-hidden">
          {/* subtle decorative background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none">
            <FileImage className="w-48 h-48 text-amber-900" />
          </div>
          
          <div className="relative z-10">
            <h3 className="font-sans text-lg font-bold text-orange-700 uppercase tracking-widest mb-4">
              Under Construction: Work in Progress
            </h3>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base max-w-lg mx-auto">
              We are currently curating and digitizing our extensive archival collection of historical restoration photographs and community welfare initiatives. This interactive visual gallery will be available soon.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
