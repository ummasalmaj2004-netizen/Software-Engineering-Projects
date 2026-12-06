import React from 'react';
import { ArrowRight, Info } from 'lucide-react';

export default function HeroSection({ onStartAssessment, onLearnMore }) {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Background Soft Organic Curves */}
      <div className="absolute top-0 right-0 -z-10 w-full h-full max-w-4xl pointer-events-none opacity-80">
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover transform translate-x-20 -translate-y-12"
        >
          <path
            d="M300 50C480 -20 620 40 700 120C790 210 820 340 760 460C700 580 550 620 420 590C280 560 160 480 120 360C80 230 130 110 300 50Z"
            fill="url(#organic-gradient)"
            opacity="0.4"
          />
          <defs>
            <linearGradient id="organic-gradient" x1="100" y1="50" x2="750" y2="600" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D5EFE2" />
              <stop offset="0.6" stopColor="#EAF5EF" />
              <stop offset="1" stopColor="#F5FAF7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Copy & CTAs */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-6">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF5EF] border border-[#D1EADB] text-brand-800 text-xs sm:text-sm font-semibold tracking-wide">
              <span>AI-Powered Sleep Assessment</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.15]">
              Sleep<span className="text-brand-800">Wise</span> <span className="text-gray-900">AI</span>
            </h1>

            {/* Description Subtitle */}
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
              Predict and understand your sleep health with AI. A student-focused platform to identify potential sleep disorders and get personalised recommendations for better sleep.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onStartAssessment}
                className="inline-flex items-center gap-2.5 bg-brand-800 hover:bg-brand-900 text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-pill hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>Start Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onLearnMore}
                className="inline-flex items-center gap-2 bg-white/90 hover:bg-white text-gray-700 hover:text-brand-800 border border-emerald-200/90 font-medium text-sm sm:text-base px-6 py-3.5 rounded-full shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
              >
                <Info className="w-4 h-4 text-brand-700" />
                <span>Learn More</span>
              </button>
            </div>

          </div>

          {/* Right Column: Sleep Visual & Organic Presentation */}
          <div className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg">
              
              {/* Organic Soft Sage Backdrop Blob */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-100/70 via-sage-100/90 to-brand-50 rounded-3xl sm:rounded-[2.5rem] transform rotate-1 scale-105 -z-10 shadow-inner" />
              
              {/* Card Container for the Student Sleep Visual */}
              <div className="relative rounded-3xl sm:rounded-[2.2rem] overflow-hidden bg-white/80 p-2 sm:p-3 shadow-card border border-emerald-100/80">
                <div className="relative rounded-2xl sm:rounded-[1.8rem] overflow-hidden bg-[#EDF6F1]">
                  
                  {/* Student Image */}
                  <img
                    src="/hero-student.png"
                    alt="University student sleeping peacefully"
                    className="w-full h-auto object-cover transform hover:scale-102 transition-transform duration-500"
                    loading="eager"
                  />

                  {/* Playful Floating "z Z z" Overlay */}
                  <div className="absolute top-4 left-6 pointer-events-none select-none">
                    <div className="flex flex-col items-center">
                      <span className="text-brand-800 font-extrabold text-2xl tracking-widest drop-shadow-sm animate-pulse">
                        z
                      </span>
                      <span className="text-brand-700 font-black text-xl tracking-wider -mt-1 ml-4 drop-shadow-sm">
                        Z
                      </span>
                      <span className="text-brand-600 font-bold text-sm tracking-wide -mt-1 ml-7 drop-shadow-sm">
                        z
                      </span>
                    </div>
                  </div>

                  {/* Gentle gradient overlay at bottom edge */}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Decorative Restful Sleep Indicator Pill (floating accent) */}
              <div className="absolute -bottom-4 -left-3 sm:-bottom-5 sm:-left-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-card border border-emerald-100 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-50 flex items-center justify-center text-brand-800">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900 leading-none">Restful Sleep</p>
                  <p className="text-[11px] text-gray-500 leading-tight mt-0.5">Optimized for students</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
