
// import React from 'react';
import * as React from "react"


const About: React.FC = () => {
  return (
    <section id="story" className="py-16 sm:py-24 lg:py-40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-center">
        <div className="space-y-8 sm:space-y-10 animate-slide-up">
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-primary font-bold text-xs sm:text-sm uppercase tracking-[0.2em]">Our Philosophy</h2>
            <h3 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight leading-tight text-text-main">
              Born from a passion for seasonal simplicity.
            </h3>
          </div>

          <p className="text-text-muted text-base sm:text-lg md:text-xl leading-relaxed font-light">
            The Rose Bistro brings a minimalist approach to high-end dining. We believe in the beauty of simplicity and the power of fresh, locally-sourced produce. Our kitchen is a laboratory of flavors where traditional techniques meet modern aesthetics.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 pt-2 sm:pt-4">
            <div className="flex items-start gap-4 p-5 sm:p-6 bg-white rounded-2xl shadow-sm border border-neutral-soft hover:shadow-md transition-shadow">
              <span className="material-symbols-outlined text-primary p-2.5 sm:p-3 bg-primary/10 rounded-xl">eco</span>
              <div>
                <h4 className="font-bold text-base sm:text-lg">Organic Sourcing</h4>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">Daily harvests from local sustainable farms.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 sm:p-6 bg-white rounded-2xl shadow-sm border border-neutral-soft hover:shadow-md transition-shadow">
              <span className="material-symbols-outlined text-primary p-2.5 sm:p-3 bg-primary/10 rounded-xl">palette</span>
              <div>
                <h4 className="font-bold text-base sm:text-lg">Artisanal Craft</h4>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">Plating as a form of fine art and balance.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative group mt-8 sm:mt-12 lg:mt-0 animate-slide-up [animation-delay:200ms]">
          <div className="absolute -inset-2 sm:-inset-4 bg-primary/5 rounded-3xl transition-transform group-hover:scale-[1.02] duration-500"></div>
          <div className="relative aspect-[4/5] sm:aspect-[4/5] rounded-2xl overflow-hidden border border-neutral-soft shadow-2xl">
            <img
              alt="Chef carefully garnishing a delicate appetizer"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDO1sJssImwHDCkhZffErP4i6N4I1D_rhC4_KbyVL_Qo2IJQOZnHu5bYJ_NrrvaHfhn_IRfRdTjeAc0GCQ79VdJXOaYx935BnbOMquHFmRiTn95Y2I6cEo83dhZO15d7OTjOneQHdvYJux-vBKczj3xJvu-Z--Kf3TkkhEHjT4GOOWXyfc-XeOAoaEvwjtz_TRjrubnZhx8dlPazJyOvaMbRoAqELe5NaEUmuBanUE9z6fAPEVOb9-oAjJenTjFxesV6bj3gPE3o6M"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>

          {/* Floating Badge - Hidden on very small screens */}
          <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white p-4 sm:p-6 rounded-2xl shadow-xl border border-neutral-soft max-w-[160px] sm:max-w-[200px] hidden xs:block">
            <p className="text-[10px] sm:text-xs text-text-muted italic mb-1">"Cooking is like painting, but you can taste the art."</p>
            <p className="text-xs sm:text-sm font-bold text-primary">— Executive Chef</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
