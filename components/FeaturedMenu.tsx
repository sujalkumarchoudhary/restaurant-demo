
import * as React from 'react';

const MENU_ITEMS = [
  {
    id: 1,
    title: 'Signature Beetroot Gnocchi',
    description: 'Handmade purple gnocchi tossed in a light brown butter and crispy sage reduction.',
    price: '$24',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCK2dch4PkSBEfjWurlqRmmNQMLa5dhbHP0XmfTKI5dY5zYxNpymckSxDU6IbfOmCs-mcwhmhAXISa-5wsNsHxLmkFQz-6duBOwrZwCvK5voio4RFMrWSnDretqvVcOfqnI0Q2RhKlJQ6M4Sw1oB1zKI_pCu7EcfCmerq5wqtp5unXIyw14TutoviK1Ei3VuvzmQkzrpm226lTQzLnr76LVWa2Oz3xebfF8ESy60BPhxZb-JTdQrjuRxinhhopjZyv_Z0f7KGUdqjs'
  },
  {
    id: 2,
    title: 'Ocean Scallops',
    description: 'Diver-caught scallops, pan-seared and served over a vibrant organic pea and mint puree.',
    price: '$32',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2vP321-MZ-oz1JJOLrKphKBIKxpTx-jQXDoWq76_925fVUGlOlesysTI7-Wl5XXiGhOhN8m9zxoiA4akCDJlltDYq6rRcUay85yktpWFpjLOduF5Mgo5gC08xxd-PFvUz8TYRB41UH8Fh6y9g-uupcJP9jlYqF2ZrfMwGETCXbVPoEESn_lMdm8BuHBMdN4Kp-AuVEOmXeCV7c7g58psTwRLebZCwfbjNs_CbtihVeAYaI0ZGvpckswGVc5Ke2h1rQAAWGUWJMVE'
  },
  {
    id: 3,
    title: 'Rose-infused Pavlova',
    description: 'A light-as-air meringue cloud topped with fresh rose-water cream and seasonal berries.',
    price: '$14',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSbgZorbgwWnwTKG7-Wv43GVdmOFRYQ7_X1FVd1rA9PZWu-BKRg-gPjiL4psdh99zw_528U07LGTIIGp3YGOCrBjLG3o2oshpIEdEvuHrc4RFyjPm09bNIV4xYh1eGR53-1wZYTuRyyHeslZUD0q1373Y1Lhe5nrmmoYn81uEPiU3z9e-bjnA06gqzPa3q4UbRdueRg2dIjio_ccP_oLGAY7jTEEnpN60e0t5kkvCZDUh8AlH4h_LWwxWonQ4qlDeNTOpB10pO-rw'
  }
];

interface FeaturedMenuProps {
  onViewFullMenu: () => void;
}

const FeaturedMenu: React.FC<FeaturedMenuProps> = ({ onViewFullMenu }) => {
  return (
    <section id="menu" className="bg-white py-20 sm:py-32 border-y border-neutral-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-12 sm:mb-20 space-y-3 sm:space-y-4 animate-slide-up">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-text-main">Featured Selections</h2>
          <p className="text-text-muted text-base sm:text-lg max-w-xl mx-auto font-light px-4 sm:px-0">
            A seasonal glimpse into our current curation, focusing on balance, color, and texture.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 lg:gap-16">
          {MENU_ITEMS.map((item, index) => (
            <div
              key={item.id}
              className="group flex flex-col gap-6 sm:gap-8 animate-slide-up"
              style={{ animationDelay: `${(index + 1) * 150}ms` }}
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-lg border border-neutral-soft relative">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt={item.title}
                  src={item.image}
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-white/95 backdrop-blur-sm px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-xs sm:text-sm font-bold text-primary shadow-sm border border-neutral-soft">
                  {item.price}
                </div>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h3 className="text-xl sm:text-2xl font-bold group-hover:text-primary transition-colors text-text-main leading-tight">
                  {item.title}
                </h3>
                <p className="text-text-muted text-sm sm:text-base leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 sm:mt-24 text-center animate-slide-up [animation-delay:600ms]">
          <button
            onClick={onViewFullMenu}
            className="w-full sm:w-auto px-10 py-4 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all transform active:scale-95 text-base sm:text-lg"
          >
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedMenu;
