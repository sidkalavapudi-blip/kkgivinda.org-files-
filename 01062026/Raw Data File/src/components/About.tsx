/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Quote } from 'lucide-react';
import { PROFESSOR_BIO, TRUST_META } from '../data';
import { motion } from 'motion/react';
import Founder from './Founder';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-gradient-to-b from-amber-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="about_header">
          {/* Trust Constitution status */}
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/80 px-4 py-1.5 rounded-full mb-4 shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
            </span>
            <span className="text-[10px] text-amber-900 font-bold uppercase tracking-wider">Trust Constitution Under Routine Construction</span>
          </div>

          <span className="text-xs font-bold text-orange-600 block mb-1">
            Inspiration & Legacy
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-amber-950 tracking-wide">
            Our History & Sacred Foundation
          </h2>
          <p className="mt-4 text-stone-600 text-sm sm:text-base leading-relaxed">
            The Kalavapudi Krishnamacharyulu Memorial Charitable and Dharma Trust was founded in 2026 to formalize the persistent charitable activities championed by Professor Krishnamacharyulu during his lifetime.
          </p>
        </div>

        {/* Biography Text Centered Layout */}
        <div className="max-w-3xl mx-auto space-y-6" id="professor_biography_text">
          <Founder />

          <div className="space-y-6 text-stone-700 text-sm leading-relaxed text-justify font-sans">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-serif font-bold text-amber-950 flex justify-center items-center gap-2">
                Biography of Late Professor Kalavapudi Krishnamacharyulu
              </h3>
              <p className="italic text-base text-amber-900/80 mt-1">(Prof. K. Krishnamacharyulu)</p>
            </div>

            <div>
              <h4 className="flex items-center gap-2 font-bold text-amber-950 border-b-2 border-amber-200/60 pb-2 mb-3 text-lg uppercase tracking-wide font-serif">
                <span className="text-xl">🌟</span> Overview
              </h4>
              <p className="mb-3">
                Late Professor Kalavapudi Krishnamacharyulu, fondly remembered as <em>Prof. K. Krishnamacharyulu</em>, was a towering figure in the academic and administrative landscape of Andhra Pradesh. A distinguished scholar, visionary pioneer of engineering education, and eminent administrator, he devoted his life to advancing higher learning and shaping future generations.
              </p>
              <p>
                He is most revered for his instrumental role in founding and nurturing the <strong>Andhra University College of Engineering (AUCE), Visakhapatnam</strong> — a living monument to his dedication to education and public service.
              </p>
            </div>

            <div>
              <h4 className="flex items-center gap-2 font-bold text-amber-950 border-b-2 border-amber-200/60 pb-2 mb-3 text-lg uppercase tracking-wide font-serif">
                <span className="text-xl">🏛️</span> 1. Pioneer of Andhra University College of Engineering
              </h4>
              <ul className="list-none space-y-3 pl-2">
                <li className="relative pl-5 before:content-[''] before:w-1.5 before:h-1.5 before:bg-orange-500 before:rounded-full before:absolute before:left-0 before:top-2">
                  <strong>The Inception (1955):</strong> In 1955, Prof. Krishnamacharyulu (Civil Engineering) and Prof. Devaguptapu Seethapathi Rao (Electrical Engineering) spearheaded the creation of the <em>Department of Engineering</em> under Andhra University — the seed that grew into AUCE.
                </li>
                <li className="relative pl-5 before:content-[''] before:w-1.5 before:h-1.5 before:bg-orange-500 before:rounded-full before:absolute before:left-0 before:top-2">
                  <strong>Visionary Leadership:</strong> Guided by Vice‑Chancellors V.S. Krishna and A.L. Narayana, he established the foundational branches of Civil, Mechanical, and Electrical Engineering. His foresight laid the academic and physical infrastructure that continues to nurture generations of engineers.
                </li>
              </ul>
            </div>

            <div>
              <h4 className="flex items-center gap-2 font-bold text-amber-950 border-b-2 border-amber-200/60 pb-2 mb-3 text-lg uppercase tracking-wide font-serif">
                <span className="text-xl">🏗️</span> 2. Stewardship of the Civil Engineering Department
              </h4>
              <ul className="list-none space-y-3 pl-2 mb-4">
                <li className="relative pl-5 before:content-[''] before:w-1.5 before:h-1.5 before:bg-orange-500 before:rounded-full before:absolute before:left-0 before:top-2">
                  <strong>Longest‑Serving Head:</strong> Prof. Krishnamacharyulu led the Civil Engineering Department for an extraordinary <strong>25 years (1955–1980)</strong>, transforming it from a modest section into a full‑fledged, autonomous department.
                </li>
                <li className="relative pl-5 before:content-[''] before:w-1.5 before:h-1.5 before:bg-orange-500 before:rounded-full before:absolute before:left-0 before:top-2">
                  <strong>Academic Expansion:</strong> Under his stewardship, the department gained autonomy in <strong>1969</strong>, becoming one of the most sought‑after engineering disciplines in South India.
                </li>
                <li className="relative pl-5 before:content-[''] before:w-1.5 before:h-1.5 before:bg-orange-500 before:rounded-full before:absolute before:left-0 before:top-2">
                  <strong>Postgraduate Leadership:</strong> He introduced postgraduate programs (M.E./M.Tech) as early as <strong>1963</strong>, beginning with <em>Structural Engineering</em> and <em>Public Health Engineering</em>, enriched by faculty returning from advanced studies abroad.
                </li>
              </ul>
              <div className="bg-orange-50/70 border-l-4 border-orange-400 p-4 rounded-r-lg">
                <p className="text-amber-950">
                  <strong>Legacy Impact:</strong> His rigorous standards and structural vision enabled the department to expand into doctoral programs and internationally recognized consultancy services, elevating AUCE to national prominence.
                </p>
              </div>
            </div>

            <div>
              <h4 className="flex items-center gap-2 font-bold text-amber-950 border-b-2 border-amber-200/60 pb-2 mb-3 text-lg uppercase tracking-wide font-serif">
                <span className="text-xl">⚖️</span> 3. Legal and Academic Legacy
              </h4>
              <p className="mb-3">
                Prof. Krishnamacharyulu’s name is immortalized in Indian legal and educational history through the landmark Supreme Court case:
              </p>
              <p className="text-center font-serif text-amber-900 font-bold mb-3 italic">
                K. Krishnamacharyulu v. Sri Venkateswara Hindu College of Engineering (1997)
              </p>
              <p>
                This case, involving non‑aided teachers seeking parity in pay scales, established a crucial precedent — recognizing that even private, unaided educational institutions perform a <strong>public function</strong> and are subject to <strong>public duty</strong> under Articles 12 and 226 of the Indian Constitution. It remains a cornerstone in Indian constitutional law and education policy.
              </p>
            </div>

            <div>
              <h4 className="flex items-center gap-2 font-bold text-amber-950 border-b-2 border-amber-200/60 pb-2 mb-3 text-lg uppercase tracking-wide font-serif">
                <span className="text-xl">🌿</span> 4. Enduring Legacy
              </h4>
              <p>
                Prof. Krishnamacharyulu’s life and work embody the ideals of <strong>education, service, and integrity</strong>. His contributions continue to inspire through the <strong>Kalavapudi Krishnamacharyulu Charitable & Dharma Trust</strong>, which upholds his vision by supporting temples, education, and community welfare initiatives in and around Visakhapatnam.
              </p>
            </div>
          </div>

          <div className="relative bg-amber-50/70 border border-amber-200/50 rounded-xl p-6 italic text-stone-700 text-sm leading-relaxed font-serif text-amber-950/90 shadow-sm mt-8">
            <Quote className="w-6 h-6 text-orange-400 absolute -top-3 left-6 fill-amber-50 bg-white rounded-full p-0.5" />
            <h4 className="flex items-center gap-2 font-bold text-orange-700 mb-2 not-italic font-sans text-xs uppercase tracking-widest">
              <span className="text-sm">🔥</span> Motto
            </h4>
            <p className="text-base text-center font-medium">&ldquo;Service to Humanity is Service to God. May no lamp in any village ever fade for want of support.&rdquo;</p>
          </div>

          <p className="text-stone-700 text-sm leading-relaxed text-justify font-sans">
            Established with legal trust guidelines, we focus heavily on temples in and around Visakhapatnam that require immediate structural remediation and daily puja funds, ensuring transparency and professional monitoring.
          </p>

          {/* Regulatory Credentials & Verification Status - Certified */}
          <div className="bg-amber-50/20 border border-amber-200/50 rounded-xl p-5 mt-6 flex items-center justify-center min-h-[100px]" id="regulatory_wip_section">
             <p className="italic text-stone-400/80 text-sm font-sans tracking-wide text-center">This section is under construction</p>
          </div>
        </div>

      </div>
    </section>
  );
}
