/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Landmark, Compass, PhoneCall, HeartHandshake, Image as ImageIcon, BookOpen, Globe } from 'lucide-react';
import { TRUST_META } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import logoImage from '../assets/images/Logo.png.jpeg';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [currentLang, setCurrentLang] = useState('en');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const match = document.cookie.match(/googtrans=\/en\/([a-zA-Z-]+)/);
    if (match && match[1]) {
      setCurrentLang(match[1]);
    }
  }, []);

  useEffect(() => {
    // Google Translate script initialization
    if (!(window as any).googleTranslateElementInit) {
      (window as any).googleTranslateElementInit = () => {
        if ((window as any).google && (window as any).google.translate) {
          new (window as any).google.translate.TranslateElement({
            pageLanguage: 'en',
            includedLanguages: 'en,hi,te,or,ta,kn,ml',
            autoDisplay: false
          }, 'google_translate_element_hidden');
        }
      };

      const script = document.createElement('script');
      script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value;
    setCurrentLang(lang);
    
    const triggerTranslate = () => {
      const selectElement = document.querySelector('.goog-te-combo') as HTMLSelectElement;
      if (!selectElement) return;

      let valueToSet = lang;
      // If english is selected but no 'en' option, try empty string to reset
      if (lang === 'en') {
        let hasEn = false;
        for (let i = 0; i < selectElement.options.length; i++) {
          if (selectElement.options[i].value === 'en') hasEn = true;
        }
        if (!hasEn) valueToSet = '';
      }

      selectElement.value = valueToSet;
      selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
    };

    // Try immediately
    triggerTranslate();
    
    // Try again after a short delay in case the widget is lazy loading the DOM change
    setTimeout(triggerTranslate, 300);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'about', label: 'About Us', icon: BookOpen },
    { id: 'temples', label: 'Temples', icon: Landmark },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'donate', label: 'Donations', icon: HeartHandshake },
    { id: 'contact', label: 'Contact', icon: PhoneCall },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        id="app_navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-amber-50/98 backdrop-blur-lg shadow-lg border-b border-amber-200'
            : 'bg-gradient-to-b from-amber-50/95 via-amber-50/80 to-amber-50/10 backdrop-blur-xs'
        }`}
      >
        <div className={`w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 transition-all duration-300 ${scrolled ? 'py-1 sm:py-2' : 'py-3 sm:py-4'}`}>
          <div className="flex justify-between items-center gap-4 sm:gap-6 lg:gap-8 h-auto min-h-[5rem] w-full">
            {/* Logo and Brand Title */}
            <div
              className="flex items-center gap-3 sm:gap-4 lg:gap-5 cursor-pointer group shrink-0"
              onClick={() => handleNavClick('home')}
              id="brand_logo_section"
            >
              <img
                src={logoImage}
                alt="Trust Logo"
                className="w-auto h-12 sm:h-14 lg:h-16 xl:h-20 object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="text-amber-950 font-serif font-bold text-[10px] sm:text-xs lg:text-base xl:text-lg tracking-wide leading-tight line-clamp-2 max-w-[140px] sm:max-w-[200px] lg:max-w-xs xl:max-w-md">
                  Kalavapudi Krishnamacharyulu
                </span>
                <span className="text-orange-700 font-sans text-[7px] sm:text-[8px] lg:text-[10px] xl:text-[11px] font-extrabold tracking-widest uppercase mt-0.5 max-w-[140px] sm:max-w-none line-clamp-2 sm:line-clamp-none">
                  Memorial Charitable and Dharma Trust
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden xl:flex items-center gap-4" id="desktop_nav_links">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav_btn_${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-4 py-2.5 rounded-lg text-sm font-semibold tracking-wide transition-colors duration-200 flex items-center space-x-2 cursor-pointer shrink-0 ${
                      isActive
                        ? 'text-orange-700 font-extrabold bg-amber-100/50'
                        : 'text-amber-950/90 hover:text-orange-600 hover:bg-amber-100/30'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-orange-600 to-yellow-500 rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}

              <div className="flex items-center shrink-0 bg-white/50 backdrop-blur-sm border border-amber-200/50 rounded-full px-3 py-1 hover:bg-white/80 hover:border-orange-300 transition-all duration-200 notranslate" translate="no">
                <Globe className="w-4 h-4 mr-2 text-orange-500" />
                <select
                  className="bg-transparent font-medium text-sm text-amber-950/90 cursor-pointer outline-none focus:ring-0 appearance-none pr-4"
                  aria-label="Select Language"
                  onChange={handleLanguageChange}
                  value={currentLang}
                >
                  <option value="en">English</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                  <option value="te">తెలుగు (Telugu)</option>
                  <option value="or">ଓଡ଼ିଆ (Oriya)</option>
                  <option value="ta">தமிழ் (Tamil)</option>
                  <option value="kn">ಕನ್ನಡ (Kannada)</option>
                  <option value="ml">മലയാളം (Malayalam)</option>
                </select>
              </div>

              <button
                id="cta_nav_donate"
                onClick={() => handleNavClick('donate')}
                className="px-6 py-3 text-sm font-bold uppercase tracking-wider rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-md hover:shadow-lg hover:from-orange-700 hover:to-amber-600 transition-all cursor-pointer flex items-center space-x-1.5 shrink-0"
              >
                <HeartHandshake className="w-4.5 h-4.5" />
                <span>Donate Now</span>
              </button>
            </div>

            {/* Right Compliance Tag on desktop */}
            <div className="hidden xl:flex items-center space-x-2 text-xs bg-amber-100/90 border border-amber-300 px-3.5 py-1.5 rounded-full text-amber-950 font-bold shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>80G & FCRA Compliant</span>
            </div>

            {/* Mobile menu button */}
            <div className="flex xl:hidden items-center">
              <button
                id="mobile_menu_toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="text-amber-950 p-2 rounded-md hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>


      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />

            {/* Drawer Menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-72 bg-amber-50 shadow-2xl z-50 lg:hidden border-l border-amber-100 flex flex-col justify-between"
              id="mobile_nav_drawer"
            >
              <div className="px-5 pt-5 pb-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white font-bold text-sm">
                      <span className="font-serif">KK</span>
                    </div>
                    <span className="font-serif font-bold text-xs text-amber-900 uppercase tracking-widest">
                      KK Memorial Trust
                    </span>
                  </div>
                  <button
                    id="close_mobile_menu"
                    onClick={() => setIsOpen(false)}
                    className="p-1 rounded-full text-amber-950 hover:bg-amber-100"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-1" id="mobile_drawer_items">
                  {navItems.map((item) => {
                    const IconComponent = item.icon;
                    const isActive = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        id={`mobile_nav_btn_${item.id}`}
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-orange-50 text-orange-700 border-l-4 border-orange-600 font-semibold'
                            : 'text-amber-950/80 hover:bg-amber-100/50 hover:text-orange-600'
                        }`}
                      >
                        <IconComponent className="w-4 h-4 text-orange-500" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                  
                  <div className="px-4 py-3 mt-2 mx-4 border border-amber-200/50 bg-white/50 backdrop-blur-sm rounded-xl flex items-center space-x-3 hover:bg-white/80 transition-all duration-200 notranslate" translate="no">
                    <Globe className="w-5 h-5 text-orange-500" />
                    <select
                      className="w-full bg-transparent text-amber-950/90 text-sm font-medium focus:outline-none cursor-pointer appearance-none"
                       aria-label="Select Language"
                       onChange={handleLanguageChange}
                       value={currentLang}
                    >
                      <option value="en">English</option>
                      <option value="hi">हिन्दी (Hindi)</option>
                      <option value="te">తెలుగు (Telugu)</option>
                      <option value="or">ଓଡ଼ିଆ (Oriya)</option>
                      <option value="ta">தமிழ் (Tamil)</option>
                      <option value="kn">ಕನ್ನಡ (Kannada)</option>
                      <option value="ml">മലയാളം (Malayalam)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Drawer Footer / Trust Compliance details */}
              <div className="p-4 bg-amber-100/50 border-t border-amber-200/50 text-center">
                <p className="text-[10px] text-amber-900 font-bold mb-2">
                  Reg No: {TRUST_META.regNo}
                </p>
                <div className="flex justify-center items-center space-x-1.5 text-[9px] text-orange-700 font-bold uppercase tracking-wider bg-orange-100/60 px-3 py-1 rounded-full w-fit mx-auto mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>80G & FCRA Registrations Active</span>
                </div>
                <button
                  id="mobile_drawer_donate_btn"
                  onClick={() => handleNavClick('donate')}
                  className="w-full py-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-colors cursor-pointer"
                >
                  Donate Securely
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
