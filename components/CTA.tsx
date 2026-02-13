
import * as React from "react"

interface CTAProps {
  onBookClick: () => void;
}

const CTA: React.FC<CTAProps> = ({ onBookClick }) => {
  return (
    <section id="reservations" className="py-12 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
      <div className="bg-primary rounded-[1.5rem] sm:rounded-[2rem] p-8 sm:p-12 lg:p-24 text-center relative overflow-hidden shadow-2xl">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 size-60 sm:size-80 bg-white/10 rounded-full blur-3xl animate-pulse-subtle"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 size-60 sm:size-80 bg-black/10 rounded-full blur-3xl animate-pulse-subtle [animation-delay:2s]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>

        <div className="relative z-10 space-y-8 sm:space-y-10">
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-white text-3xl sm:text-5xl md:text-7xl font-black tracking-tight leading-tight">
              Reserve Your Table <br className="hidden sm:block" /> Tonight
            </h2>
            <p className="text-white/80 text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto font-light leading-relaxed px-2">
              Join us for an evening of exquisite taste and intimate ambiance. Tables are limited.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
            <button
              onClick={onBookClick}
              className="bg-white text-primary px-8 py-4 sm:px-10 sm:py-5 rounded-xl text-base sm:text-lg font-black shadow-lg hover:shadow-2xl hover:scale-105 transition-all transform active:scale-95"
            >
              Book Online
            </button>
            <a
              href="tel:+12125551234"
              className="bg-primary border-2 border-white/40 text-white px-8 py-4 sm:px-10 sm:py-5 rounded-xl text-base sm:text-lg font-bold hover:bg-white/10 transition-all transform active:scale-95 flex items-center justify-center gap-2"
              aria-label="Call The Rose Bistro at (212) 555-1234"
            >
              <span className="material-symbols-outlined text-xl">call</span>
              Call Us Directly
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
