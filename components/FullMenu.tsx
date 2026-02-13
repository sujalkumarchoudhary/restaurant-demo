
import * as React from 'react';

const MENU_DATA = {
  Starters: [
    { name: 'Truffle Arancini', description: 'Crispy risotto balls filled with wild mushroom and black truffle essence.', price: '$18' },
    { name: 'Burrata & Heirloom Tomato', description: 'Creamy burrata, balsamic reduction, basil oil, and local garden tomatoes.', price: '$22' },
    { name: 'Charred Octopus', description: 'Mediterranean octopus, smoked paprika, fingerling potatoes, and lemon aioli.', price: '$26' },
    { name: 'Whipped Ricotta', description: 'Honey-drizzled house ricotta with toasted sourdough and crushed pistachios.', price: '$16' },
  ],
  Mains: [
    { name: 'Wagyu Ribeye', description: 'MB9+ Wagyu, roasted bone marrow, red wine jus, and herb-crusted asparagus.', price: '$78' },
    { name: 'Pan-Seared Sea Bass', description: 'Chilean sea bass, saffron beurre blanc, baby leeks, and wilted spinach.', price: '$52' },
    { name: 'Wild Mushroom Risotto', description: 'Acquerello rice, porcini, shiitake, parmigiano reggiano, and herb oil.', price: '$38' },
    { name: 'Lavender Duck Breast', description: 'Slow-roasted duck, lavender honey glaze, parsnip puree, and cherry reduction.', price: '$46' },
    { name: 'Signature Beetroot Gnocchi', description: 'Handmade purple gnocchi tossed in a light brown butter and crispy sage reduction.', price: '$34' },
  ],
  Desserts: [
    { name: 'Dark Chocolate Fondant', description: '70% cocoa molten cake, salted caramel center, and vanilla bean gelato.', price: '$16' },
    { name: 'Deconstructed Lemon Tart', description: 'Lemon curd, graham cracker crumble, burnt meringue, and mint.', price: '$14' },
    { name: 'Rosewater Panna Cotta', description: 'Silky cream infused with organic rosewater and topped with crushed berries.', price: '$15' },
    { name: 'Selection of Artisanal Cheeses', description: 'A trio of local and imported cheeses with honeycomb and crackers.', price: '$24' },
  ],
  Cocktails: [
    { name: 'The Rose Martini', description: 'Gin, dry vermouth, rose essence, and a single edible petal.', price: '$18' },
    { name: 'Smoked Old Fashioned', description: 'Bourbon, maple syrup, bitters, and hickory smoke.', price: '$20' },
    { name: 'Botanical Spritz', description: 'Elderflower liqueur, prosecco, soda, and fresh cucumber.', price: '$16' },
    { name: 'Midnight Espresso', description: 'Vodka, fresh espresso, coffee liqueur, and vanilla bean.', price: '$18' },
  ]
};

interface FullMenuProps {
  onBackToHome: () => void;
}

const FullMenu: React.FC<FullMenuProps> = ({ onBackToHome }) => {
  return (
    <div className="bg-background-light min-h-screen pb-20 sm:pb-32">
      {/* Header Section */}
      <section className="bg-background-dark pt-32 pb-20 sm:pt-48 sm:pb-32 text-center text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-4">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm mb-6"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to Home
          </button>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight animate-slide-up">Full Curation</h1>
          <p className="text-white/60 text-lg sm:text-xl font-light max-w-2xl mx-auto animate-slide-up [animation-delay:200ms]">
            Experience our seasonal journey, meticulously crafted by Chef Julian Rose.
          </p>
        </div>
      </section>

      {/* Menu Categories */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 mt-16 sm:mt-24 space-y-20 sm:space-y-32">
        {Object.entries(MENU_DATA).map(([category, items], catIndex) => (
          <div key={category} className="space-y-10 sm:space-y-12 animate-slide-up" style={{ animationDelay: `${(catIndex + 1) * 150}ms` }}>
            <div className="flex items-center gap-6">
              <h2 className="text-3xl sm:text-4xl font-black text-text-main tracking-tight uppercase">{category}</h2>
              <div className="flex-1 h-px bg-neutral-soft"></div>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:gap-12">
              {items.map((item, index) => (
                <div key={item.name} className="group flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-2">
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-baseline gap-4">
                      <h3 className="text-xl sm:text-2xl font-bold text-text-main group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                      <span className="hidden sm:block flex-1 border-b border-dotted border-neutral-soft mx-2"></span>
                      <span className="text-lg sm:text-xl font-medium text-text-main">{item.price}</span>
                    </div>
                    <p className="text-text-muted text-sm sm:text-base font-light leading-relaxed max-w-lg">
                      {item.description}
                    </p>
                  </div>
                  {/* Mobile price indicator if stacked */}
                  <span className="sm:hidden text-lg font-bold text-primary">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <div className="mt-32 text-center px-4">
        <p className="text-text-muted italic text-sm sm:text-base font-light">
          * Please inform our staff of any allergies or dietary requirements. <br className="hidden sm:block" />
          Consumption of raw or undercooked meats, poultry, seafood, or eggs may increase your risk of foodborne illness.
        </p>
        <button
          onClick={onBackToHome}
          className="mt-12 text-primary font-bold hover:underline underline-offset-8 transition-all"
        >
          Return Home
        </button>
      </div>
    </div>
  );
};

export default FullMenu;
