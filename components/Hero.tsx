
// import React, { useRef, useEffect } from 'react';
import { useRef, useEffect } from 'react';
import * as React from "react"

interface HeroProps {
  onReserveClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onReserveClick }) => {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (bgRef.current) {
            const scrollY = window.scrollY;
            bgRef.current.style.transform = `translateY(${scrollY * 0.3}px) scale(1.15)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen sm:min-h-[85vh] w-full overflow-hidden flex flex-col" aria-label="Welcome to The Rose Bistro">
      {/* Parallax Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.7)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCuS1pGLVBBFkuW67wwqAhUQ09u07KTmdT01IB_22fGaG4gMeEnaSDxMHZvViVZ7IEXqhc1IuhYqoDPLv_AquFSdfTXeftIleG1ZBWDp5gstmESXUTj2-FELNnFUUgAM0awKrtojEwcSfFE6S1QU7KG7nujXE_rZzG09UMQ15aJHlkRTuHvmVmkJksDFmlJIXbykx3Nhusz5sM1sFTqjIAKN0We-6xVTDHtwNG-6mW_qKlIqdc0etmttjyBfdmqStUQoE-gnYyFd8U")',
        }}
        role="presentation"
      />

      {/* Subtle Animated Overlays */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden hidden sm:block" role="presentation">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-float opacity-40"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-white/10 rounded-full blur-[150px] animate-float-delayed opacity-30"></div>
      </div>

      <div className="relative flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col items-center justify-center text-center pt-24 pb-12">
        <div className="max-w-3xl space-y-4 sm:space-y-6">
          <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 bg-primary/30 backdrop-blur-md border border-white/30 text-white rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] animate-fade-in shadow-xl">
            Est. 2024
          </span>
          <h1 className="text-white text-4xl sm:text-6xl md:text-8xl font-black leading-[1.1] tracking-tight drop-shadow-2xl animate-slide-up">
            Curation <br className="sm:hidden" /> on a Plate
          </h1>
          <p className="text-white/90 text-base sm:text-lg md:text-2xl font-light leading-relaxed max-w-2xl mx-auto drop-shadow-md animate-slide-up [animation-delay:200ms] px-4 sm:px-0">
            Experience a modern culinary journey where every ingredient tells a heartfelt story of freshness and elegance.
          </p>
          <div className="pt-4 sm:pt-6 animate-slide-up [animation-delay:400ms]">
            <button
              onClick={onReserveClick}
              className="bg-primary text-white h-12 sm:h-14 px-8 sm:px-10 rounded-lg text-base sm:text-lg font-bold shadow-2xl hover:bg-primary/90 hover:scale-105 transition-all transform active:scale-95"
            >
              Reserve Experience
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50" aria-hidden="true">
        <span className="material-symbols-outlined text-white text-2xl sm:text-3xl">keyboard_double_arrow_down</span>
      </div>
    </section>
  );
};

export default Hero;
