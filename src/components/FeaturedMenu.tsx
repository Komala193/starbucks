import { useState } from 'react';
import { Search, Flame, SlidersHorizontal, Plus, Star, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, ProductCategory, CartItem } from '../types';
import { PRODUCTS } from '../data/menu';

interface FeaturedMenuProps {
  onAddToCart: (params: {
    product: Product;
    selectedSize: 'Short' | 'Tall' | 'Grande' | 'Venti';
    selectedSweetness: 'None' | 'Subtle' | 'Standard' | 'Extra';
    selectedMilk: 'None' | 'Whole' | 'Oat' | 'Almond' | 'Soy' | 'Coconut';
    selectedIce: 'None' | 'Light' | 'Standard' | 'Extra';
    quantity: number;
    specialInstructions?: string;
  }) => void;
  searchQuery: string;
}

export default function FeaturedMenu({ onAddToCart, searchQuery }: FeaturedMenuProps) {
  const [activeTab, setActiveTab] = useState<ProductCategory | 'all'>('all');
  const [localSearch, setLocalSearch] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'price-low' | 'price-high' | 'calories'>('name');
  
  // Customization modal/drawer trigger
  const [customizingProduct, setCustomizingProduct] = useState<Product | null>(null);
  
  // Customizable Options state
  const [selectedSize, setSelectedSize] = useState<'Short' | 'Tall' | 'Grande' | 'Venti'>('Grande');
  const [selectedSweetness, setSelectedSweetness] = useState<'None' | 'Subtle' | 'Standard' | 'Extra'>('Standard');
  const [selectedMilk, setSelectedMilk] = useState<'None' | 'Whole' | 'Oat' | 'Almond' | 'Soy' | 'Coconut'>('Oat');
  const [selectedIce, setSelectedIce] = useState<'None' | 'Light' | 'Standard' | 'Extra'>('Standard');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Combine parent searching query with localized filter for high speed responsiveness
  const activeSearch = (searchQuery || localSearch).toLowerCase();

  const handleOpenCustomizer = (product: Product) => {
    setSelectedSize('Grande');
    setSelectedSweetness('Standard');
    setSelectedMilk(product.category === 'refreshers' ? 'None' : 'Oat');
    setSelectedIce(product.category === 'coffee' && !product.name.toLowerCase().includes('cold') ? 'None' : 'Standard');
    setSpecialInstructions('');
    setQuantity(1);
    setCustomizingProduct(product);
  };

  const handleConfirmCustomization = () => {
    if (!customizingProduct) return;
    onAddToCart({
      product: customizingProduct,
      selectedSize,
      selectedSweetness,
      selectedMilk,
      selectedIce,
      quantity,
      specialInstructions
    });
    setCustomizingProduct(null);
  };

  const handleQuickAdd = (product: Product) => {
    // Default config quick-add
    onAddToCart({
      product,
      selectedSize: 'Grande',
      selectedSweetness: 'Standard',
      selectedMilk: product.category === 'refreshers' ? 'None' : 'Oat',
      selectedIce: product.category === 'coffee' && !product.name.toLowerCase().includes('cold') ? 'None' : 'Standard',
      quantity: 1,
      specialInstructions: ''
    });
  };

  // Filter products based on active categories and search strings
  const filteredProducts = PRODUCTS.filter((item) => {
    const matchesCategory = activeTab === 'all' || item.category === activeTab;
    const matchesSearch = item.name.toLowerCase().includes(activeSearch) || 
                          item.description.toLowerCase().includes(activeSearch) ||
                          item.tags?.some(t => t.toLowerCase().includes(activeSearch));
    return matchesCategory && matchesSearch;
  });

  // Sort logic execution
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'calories') return b.calories - a.calories;
    return 0;
  });

  const tabLabels: { id: ProductCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All Items' },
    { id: 'coffee', label: 'Coffee & Espresso' },
    { id: 'frappuccino', label: 'Frappuccino®' },
    { id: 'refreshers', label: 'Refreshers' },
    { id: 'food', label: 'Bakery & Food' },
    { id: 'merchandise', label: 'Beans & Mugs' },
  ];

  return (
    <section id="menu" className="py-16 sm:py-24 bg-white dark:bg-[#1E3932]/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div id="menu-header" className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="font-serif italic font-normal text-3xl sm:text-4xl text-pine dark:text-sand">
            Customer Favorites & Handcrafted Menu
          </h2>
          <div className="w-12 h-0.5 bg-gold mx-auto my-4"></div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300">
            Handcrafted with precision, ethically sourced ingredients, and customized exactly to your liking. Explore our range of daily comforts.
          </p>
        </div>

        {/* Controls: Search, Select Tab, and Sort Options */}
        <div id="menu-controls-wrapper" className="space-y-6 mb-12">
          {/* Tabs header row */}
          <div className="flex flex-wrap items-center justify-center gap-2 border-b border-pine/10 dark:border-white/10 pb-4">
            {tabLabels.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-starbucks-green text-white shadow-none'
                    : 'bg-sand text-pine hover:bg-sand/80 dark:bg-black/20 dark:text-sand'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Filtering inputs and sorting */}
          <div id="filtering-actions-row" className="flex flex-col sm:flex-row items-center gap-4 justify-between">
            {/* Local Search Input */}
            <div className="relative w-full sm:max-w-md">
              <input
                type="text"
                value={localSearch || searchQuery}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search flavor, product, or tags..."
                className="w-full text-xs bg-sand dark:bg-black/10 dark:text-white pl-10 pr-4 py-3 rounded-xl border border-transparent focus:outline-none focus:border-starbucks-green transition-all text-pine"
              />
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
            </div>

            {/* Sorting trigger dropdown */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <SlidersHorizontal className="w-3.5 h-3.5 text-gray-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-400">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-xs bg-sand dark:bg-black/10 dark:text-white px-3 py-2.5 rounded-xl border border-transparent focus:outline-none text-pine dark:text-[#EDE6DB] font-bold uppercase tracking-wide"
              >
                <option value="name">Product Name (A-Z)</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="calories">Calories: Highest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Dynamic Products Grid */}
        <div id="menu-products-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {sortedProducts.map((product) => (
              <motion.div
                key={product.id}
                layoutId={`card-${product.id}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="bg-white dark:bg-pine rounded-2xl border border-pine/10 dark:border-white/5 overflow-hidden shadow-none hover:border-gold/50 transition-colors flex flex-col justify-between group h-full"
              >
                {/* Image and badges wrapper */}
                <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-550"
                  />
                  {/* Category overlay tags */}
                  {product.starsRequired && (
                    <span className="absolute top-2 left-2 bg-pine text-[#F7F3E9] text-[9px] font-bold uppercase tracking-wider py-1 px-2 rounded-full flex items-center gap-1 shadow-none">
                      <Star className="w-3 h-3 text-gold fill-gold" />
                      {product.starsRequired}★
                    </span>
                  )}
                  {/* Calorie tag */}
                  {product.calories > 0 && (
                    <span className="absolute bottom-2 right-2 bg-black/55 backdrop-blur-xs text-white text-[9px] uppercase tracking-wider py-1 px-2 rounded-full flex items-center gap-1">
                      <Flame className="w-3 h-3 text-orange-400" />
                      {product.calories} Cal
                    </span>
                  )}
                </div>

                {/* Core contents */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-serif italic font-normal text-base text-pine dark:text-sand">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                      {product.description}
                    </p>
                    
                    {/* Tags */}
                    {product.tags && product.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {product.tags.map((tag) => (
                          <span key={tag} className="text-[9px] font-bold uppercase text-starbucks-green bg-sand dark:bg-[#1E3932]/40 dark:text-gold px-2 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions line */}
                  <div className="flex items-center justify-between pt-3 border-t border-pine/10 dark:border-white/5 mt-4">
                    <span className="font-serif italic font-normal text-[#1E3932] dark:text-gold text-lg">
                      ${product.price.toFixed(2)}
                    </span>

                    <div className="flex items-center gap-2">
                      {product.customizable && (
                        <button
                          onClick={() => handleOpenCustomizer(product)}
                          className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-starbucks-green dark:text-gold hover:underline cursor-pointer"
                        >
                          Customize
                        </button>
                      )}
                      <button
                        onClick={() => handleQuickAdd(product)}
                        className="bg-starbucks-green hover:bg-pine text-white p-2 rounded-xl transition-all shadow-none cursor-pointer flex items-center justify-center border border-transparent"
                        title="Quick add"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty search results state */}
          {sortedProducts.length === 0 && (
            <div className="col-span-full py-16 text-center">
              <p className="text-gray-500 dark:text-gray-400 font-bold mb-2">No menu products found</p>
              <p className="text-xs text-gray-400">Try modifying your text criteria, clear current filters, or check spelling.</p>
              <button
                onClick={() => { setLocalSearch(''); setActiveTab('all'); }}
                className="mt-4 inline-block bg-[#006241] text-white text-xs font-bold py-2 px-6 rounded-full"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>

        {/* Customization Drawer / Modal overlay */}
        <AnimatePresence>
          {customizingProduct && (
            <div id="customizer-modal-overlay" className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white dark:bg-[#1E3932] rounded-3xl overflow-hidden shadow-2xl max-w-lg w-full border border-[#EDE6DB]/30 text-[#1E3932]"
              >
                {/* Modal Title and Image */}
                <div className="relative aspect-video bg-gray-100 overflow-hidden">
                  <img
                    src={customizingProduct.image}
                    alt={customizingProduct.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setCustomizingProduct(null)}
                    className="absolute top-3 right-3 bg-black/75 hover:bg-black text-white p-2 rounded-full transition-colors"
                  >
                    <Plus className="w-5 h-5 rotate-45" />
                  </button>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-5">
                    <div className="text-white">
                      <span className="text-[10px] bg-amber-400 text-black font-black uppercase px-2 py-0.5 rounded tracking-wide">Handcrafted Customized Recipie</span>
                      <h3 className="font-serif font-black text-2xl mt-1">{customizingProduct.name}</h3>
                      <p className="text-xs opacity-90 mt-1 line-clamp-1">{customizingProduct.description}</p>
                    </div>
                  </div>
                </div>

                {/* Custom Options Panel */}
                <div className="p-6 space-y-5 overflow-y-auto max-h-[50vh] dark:text-[#EDE6DB]">
                  {/* Cup Size */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase text-gray-500 dark:text-gray-400">Select Cup Size</label>
                    <div className="grid grid-cols-4 gap-2">
                      {(['Short', 'Tall', 'Grande', 'Venti'] as const).map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setSelectedSize(sz)}
                          className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                            selectedSize === sz
                              ? 'bg-[#006241] text-white border-transparent shadow'
                              : 'bg-[#F7F3E9] dark:bg-black/10 text-gray-700 dark:text-[#EDE6DB] border-transparent hover:bg-[#EDE6DB]'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Milk Option */}
                  {customizingProduct.category !== 'refreshers' && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-black uppercase text-gray-500 dark:text-gray-400">Choose Milk Alternative</label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['Whole', 'Oat', 'Almond', 'Soy', 'Coconut', 'None'] as const).map((mk) => (
                          <button
                            key={mk}
                            onClick={() => setSelectedMilk(mk)}
                            className={`py-2 px-1 rounded-xl text-[11px] font-bold transition-all border ${
                              selectedMilk === mk
                                ? 'bg-[#006241] text-white border-transparent shadow'
                                : 'bg-[#F7F3E9] dark:bg-black/10 text-gray-700 dark:text-[#EDE6DB] border-transparent hover:bg-[#EDE6DB]'
                            }`}
                          >
                            {mk} Milk
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Espresso Sweetness Pump level */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase text-gray-500 dark:text-gray-400">Sweetness / Sugar Level</label>
                    <div className="grid grid-cols-4 gap-2">
                      {(['None', 'Subtle', 'Standard', 'Extra'] as const).map((swt) => (
                        <button
                          key={swt}
                          onClick={() => setSelectedSweetness(swt)}
                          className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                            selectedSweetness === swt
                              ? 'bg-[#006241] text-white border-transparent shadow'
                              : 'bg-[#F7F3E9] dark:bg-black/10 text-gray-700 dark:text-[#EDE6DB] border-transparent hover:bg-[#EDE6DB]'
                          }`}
                        >
                          {swt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Ice portion amount if not hot beverage strictly */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase text-gray-500 dark:text-gray-400">Ice Density</label>
                    <div className="grid grid-cols-4 gap-2">
                      {(['None', 'Light', 'Standard', 'Extra'] as const).map((ice) => (
                        <button
                          key={ice}
                          onClick={() => setSelectedIce(ice)}
                          className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                            selectedIce === ice
                              ? 'bg-[#006241] text-white border-transparent shadow'
                              : 'bg-[#F7F3E9] dark:bg-black/10 text-gray-700 dark:text-[#EDE6DB] border-transparent hover:bg-[#EDE6DB]'
                          }`}
                        >
                          {ice}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Special barista notes */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-black uppercase text-gray-500 dark:text-gray-400">Barista Special Request Notes</label>
                    <textarea
                      placeholder="e.g. caramel sauce extra splash, no whipped cream, warm temperature..."
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      className="w-full text-xs bg-[#F7F3E9] dark:bg-black/10 p-3 rounded-xl border border-transparent focus:outline-none focus:border-[#006241] h-16 resize-none dark:text-white"
                    ></textarea>
                  </div>

                  {/* Quantity and totals line */}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400">Quantity</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-8 rounded-full border border-gray-300 dark:border-white/20 flex items-center justify-center font-bold text-gray-600 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10"
                      >
                        -
                      </button>
                      <span className="text-sm font-black dark:text-white">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-8 h-8 rounded-full border border-gray-300 dark:border-white/20 flex items-center justify-center font-bold text-gray-600 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Accept Actions */}
                <div className="p-6 bg-[#F7F3E9] dark:bg-black/20 border-t border-gray-200/50 dark:border-white/5 flex items-center justify-between">
                  <div className="text-left">
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 font-bold">Total Custom Item Balance</p>
                    <p className="font-serif font-black text-xl text-[#1E3932] dark:text-amber-400">
                      ${(customizingProduct.price * quantity).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCustomizingProduct(null)}
                      className="bg-white dark:bg-white/10 dark:text-white border border-gray-300 dark:border-transparent px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleConfirmCustomization}
                      className="bg-[#006241] hover:bg-[#1E3932] text-white px-6 py-2.5 rounded-full text-xs font-bold transition-transform shadow flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-4 h-4" /> Add custom to cup
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
