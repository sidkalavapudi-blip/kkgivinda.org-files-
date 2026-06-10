/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu as HamburgerIcon, 
  X as CloseIcon, 
  Landmark, 
  Compass, 
  PhoneCall, 
  HeartHandshake, 
  Globe, 
  ChevronDown, 
  Sparkles,
  ScrollText,
  Image as GalleryIcon,
  Info
} from 'lucide-react';
import { TRUST_META } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import logoImage from '../assets/images/Logo.png.jpeg';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false); // Mobile menu toggle
  const [scrolled, setScrolled] = useState(false);
  const [currentLang, setCurrentLang] = useState('en');

  const navbarRef = useRef<HTMLDivElement>(null);

  // List of flat navigation links for the Trust website
  const NAV_LINKS = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'about', label: 'About Us', icon: Info },
    { id: 'temples', label: 'Supported Temples', icon: Landmark },
    { id: 'gallery', label: 'Media Gallery', icon: GalleryIcon },
    { id: 'structure', label: 'Trust Structure', icon: ScrollText },
    { id: 'contact', label: 'Contact Us', icon: PhoneCall },
  ];

  // Detect scroll to handle styling of sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 45);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Listen to mouse clicks outside to close mobile drawer
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Sync translation language state from standard googtrans cookies
  useEffect(() => {
    const match = document.cookie.match(/googtrans=\/en\/([a-zA-Z-]+)/);
    if (match && match[1]) {
      setCurrentLang(match[1]);
    }
  }, []);

  // Google Translate script initialization
  useEffect(() => {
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

  // Triggers the Google Translate dropdown change event
  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value;
    setCurrentLang(lang);
    
    try {
      if (lang === 'en') {
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + window.location.hostname;
        document.cookie = "googtrans=/en/en; path=/;";
      } else {
        document.cookie = "googtrans=/en/" + lang + "; path=/;";
        document.cookie = "googtrans=/en/" + lang + "; path=/; domain=" + window.location.hostname;
      }
    } catch (err) {
      console.warn("Failed to set language cookie:", err);
    }

    const triggerTranslate = () => {
      const selectElement = document.querySelector('.goog-te-combo') as HTMLSelectElement;
      if (!selectElement) return;

      let valueToSet = lang;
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

    triggerTranslate();
    setTimeout(triggerTranslate, 300);
  };

  // Navigations click router with offsetting
  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    
    const targetEl = document.getElementById(id);
    if (targetEl) {
      const yOffset = -110; // offset spacer for sticky navbar
      const y = targetEl.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div ref={navbarRef}>
      {/* 
        ========================================================================
        DESKTOP VIEW - STICKY COMPACT TOP NAVBAR (Royal Kumkum Red theme)
        ========================================================================
      */}
      <nav
        id="app_navbar"
        className={`fixed z-50 left-4 right-4 max-w-7xl mx-auto rounded-l-2xl rounded-r-2xl md:rounded-[20px] transition-all duration-500 ease-out bg-[#7A0C16] text-white border-b border-amber-500/30 shadow-2xl ${
          scrolled ? 'top-2 py-1.5' : 'top-4 md:top-6 py-2.5 md:py-3.5'
        }`}
      >
        <div className="w-full mx-auto px-4 lg:px-6">
          <div className="flex justify-between items-center h-14 md:h-16 w-full gap-4">
            
            {/* Logo and Brand Title (Left aligned & overlap resistant) */}
            <div
              className="flex items-center gap-3 cursor-pointer group shrink-0 notranslate select-none max-w-[50%] md:max-w-[40%] xl:max-w-[35%]"
              translate="no"
              onClick={() => handleNavClick('home')}
              id="brand_logo_section"
            >
              <img
                src={logoImage}
                alt="Prof. K. Krishnamacharyulu Trust Logo"
                className="w-auto h-11 md:h-13 xl:h-14 object-contain rounded-lg border border-amber-400/20 group-hover:scale-103 transition-transform duration-300 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col min-w-0">
                <span className="text-amber-100 font-serif font-black text-[10px] md:text-xs xl:text-sm tracking-wide leading-tight whitespace-nowrap overflow-hidden text-ellipsis block">
                  Prof. K. Krishnamacharyulu
                </span>
                <span className="text-amber-400 font-sans text-[7px] md:text-[9px] font-extrabold tracking-widest uppercase mt-0.5 whitespace-nowrap overflow-hidden text-ellipsis block font-mono">
                  Memorial Charitable & Dharma Trust
                </span>
              </div>
            </div>

            {/* Desktop Center Menu Links */}
            <div className="hidden xl:flex flex-1 justify-center">
              <ul className="flex items-center gap-1 font-sans">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <li key={link.id} className="relative">
                      <button
                        onClick={() => handleNavClick(link.id)}
                        className={`relative px-3 py-2 hover:bg-[#911622] rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center space-x-1 whitespace-nowrap ${
                          isActive ? 'text-yellow-300 font-extrabold bg-[#911622]/45' : 'text-stone-100'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <motion.div
                            layoutId="activeNavIndicatorDot"
                            className="absolute bottom-0 left-3 right-3 h-0.5 bg-yellow-400 rounded-full"
                            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Desktop Badges, Language Selector & CTA Button */}
            <div className="hidden xl:flex items-center gap-3 shrink-0">
              {/* Compliance Indicator Badge */}
              <div className="flex items-center space-x-1.5 text-[9px] font-sans font-black text-emerald-400 tracking-wider bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-full notranslate select-none" translate="no">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>80G ACTIVE</span>
              </div>

              {/* Language Selector Dropdown */}
              <div className="relative flex items-center bg-red-950/40 border border-amber-500/20 rounded-full pl-2.5 pr-7 py-1.5 hover:bg-stone-900/10 hover:border-amber-400/50 transition-all duration-200 notranslate text-xs select-none" translate="no">
                <Globe className="w-3.5 h-3.5 mr-1 text-amber-400" />
                <select
                  className="bg-[#7A0C16] font-bold text-[11px] text-white cursor-pointer outline-none focus:ring-0 appearance-none pr-0.5 border-none"
                  aria-label="Select Language"
                  onChange={handleLanguageChange}
                  value={currentLang}
                >
                  <option value="en" className="bg-[#7A0C16] text-white">EN</option>
                  <option value="hi" className="bg-[#7A0C16] text-white">हिन्दी</option>
                  <option value="te" className="bg-[#7A0C16] text-white">తెలుగు</option>
                  <option value="or" className="bg-[#7A0C16] text-white">ଓଡ଼ିଆ</option>
                  <option value="ta" className="bg-[#7A0C16] text-white">தமிழ்</option>
                  <option value="kn" className="bg-[#7A0C16] text-white">ಕನ್ನಡ</option>
                  <option value="ml" className="bg-[#7A0C16] text-white">മലയാളം</option>
                </select>
                <ChevronDown className="w-3 h-3 text-amber-400 absolute right-2 pointer-events-none" />
              </div>

              {/* CTA Donate Now Trigger Button */}
              <button
                id="cta_nav_donate"
                onClick={() => handleNavClick('donate')}
                className="relative overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 text-white font-extrabold uppercase tracking-widest text-[9px] shadow-sm border border-amber-450/20 hover:border-amber-400/50 hover:shadow-lg hover:shadow-amber-500/20 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex items-center gap-1.5"
              >
                <HeartHandshake className="w-3.5 h-3.5 text-yellow-300" />
                <span>Donate Now</span>
              </button>
            </div>

            {/* Mobile/Tablet Hamburger Toggle */}
            <div className="flex xl:hidden items-center shrink-0">
              <button
                id="mobile_menu_toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="text-stone-100 p-2.5 rounded-xl hover:bg-[#911622] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <CloseIcon className="h-6 w-6 text-amber-400" /> : <HamburgerIcon className="h-6 w-6 text-amber-400" />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* 
        ========================================================================
        MOBILE DRAWERS & NAVIGATION LINKS (Slide out vertical list - Royal Kumkum)
        ========================================================================
      */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-stone-950/70 backdrop-blur-xs z-40 xl:hidden"
            />

            {/* Sliding Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 w-80 sm:w-96 bg-[#7A0C16] border-l border-amber-500/25 shadow-2xl z-50 xl:hidden flex flex-col justify-between"
              id="mobile_nav_drawer"
            >
              {/* Drawer Scrollable Area */}
              <div className="flex-1 overflow-y-auto px-5 py-6">
                
                {/* Header inside drawer */}
                <div className="flex items-center justify-between border-b border-amber-500/20 pb-4 mb-6">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white font-bold text-[11px] select-none">
                      <span className="font-serif font-black">KK</span>
                    </div>
                    <span className="font-serif font-extrabold text-[10px] text-amber-100 tracking-wider uppercase">
                      KK Memorial Trust
                    </span>
                  </div>
                  
                  <button
                    id="close_mobile_menu"
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-full text-stone-300 hover:text-white hover:bg-[#911622] transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Close menu"
                  >
                    <CloseIcon className="h-5 w-5" />
                  </button>
                </div>

                {/* Flat Navigation Drawer Items */}
                <nav className="space-y-1.5 mt-2" id="mobile_drawer_items">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.id;
                    const IconComp = link.icon;
                    return (
                      <div key={link.id} className="py-0.5">
                        <button
                          onClick={() => handleNavClick(link.id)}
                          className={`w-full min-h-[44px] px-4 rounded-xl flex items-center space-x-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#911622] text-yellow-300 border-l-4 border-amber-400'
                              : 'text-stone-100 hover:bg-[#911622]/60 hover:text-white'
                          }`}
                        >
                          <IconComp className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>{link.label}</span>
                        </button>
                      </div>
                    );
                  })}

                  {/* Language Switching Dropdown for mobile */}
                  <div className="relative px-4 py-3 bg-[#911622] border border-amber-500/20 rounded-xl flex items-center space-x-3 hover:bg-[#911622]/85 transition-all duration-200 notranslate mt-4 select-none" translate="no">
                    <Globe className="w-5 h-5 text-amber-400 shrink-0" />
                    <select
                      className="w-full bg-transparent text-white text-xs font-bold focus:outline-none cursor-pointer appearance-none pr-8 border-none"
                      aria-label="Select Language"
                      onChange={handleLanguageChange}
                      value={currentLang}
                    >
                      <option value="en" className="bg-[#7A0C16] text-white">English (EN)</option>
                      <option value="hi" className="bg-[#7A0C16] text-white">हिन्दी (Hindi)</option>
                      <option value="te" className="bg-[#7A0C16] text-white">తెలుగు (Telugu)</option>
                      <option value="or" className="bg-[#7A0C16] text-white">ଓଡ଼ିଆ (Oriya)</option>
                      <option value="ta" className="bg-[#7A0C16] text-white">தமிழ் (Tamil)</option>
                      <option value="kn" className="bg-[#7A0C16] text-white">ಕನ್ನಡ (Kannada)</option>
                      <option value="ml" className="bg-[#7A0C16] text-white">മലയാളം (Malayalam)</option>
                    </select>
                    <ChevronDown className="w-5 h-5 text-amber-400 absolute right-4 pointer-events-none" />
                  </div>

                </nav>
              </div>

              {/* Secure Trust Drawer Footer */}
              <div className="p-4 bg-[#5E050D] border-t border-amber-500/20 text-center select-none">
                <p className="text-[10px] text-amber-150 font-bold mb-2">
                  Reg No: {TRUST_META.regNo}
                </p>
                <div className="flex justify-center items-center space-x-1.5 text-[9px] text-emerald-400 font-black uppercase tracking-wider bg-emerald-550/10 border border-emerald-500/20 px-3 py-1.5 rounded-full w-fit mx-auto mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>80G Active Welfare</span>
                </div>
                <button
                  id="mobile_drawer_donate_btn"
                  onClick={() => handleNavClick('donate')}
                  className="w-full min-h-[44px] rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs uppercase tracking-widest shadow-md transition-colors cursor-pointer"
                >
                  Donate Securely
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
