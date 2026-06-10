import { useState, useEffect } from 'react';
import { Coffee, Search, ShoppingBag, MapPin, Moon, Sun, Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface HeaderProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onNavigate: (section: string) => void;
  stars: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Header({
  cart,
  onOpenCart,
  onNavigate,
  stars,
  darkMode,
  onToggleDarkMode,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { id: 'menu', name: 'Menu' },
    { id: 'rewards', name: 'Rewards' },
    { id: 'sustainability', name: 'Sustainability' },
    { id: 'journey', name: 'Coffee Journey' },
    { id: 'locations', name: 'Locations' },
    { id: 'app-section', name: 'Mobile App' },
    { id: 'merch', name: 'Merchandise' },
    { id: 'careers', name: 'Careers' },
    { id: 'contact', name: 'Contact' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/98 dark:bg-pine/98 backdrop-blur-md border-b border-pine/15 py-3 shadow-none'
          : 'bg-white dark:bg-pine border-b border-pine/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo and Brand Name */}
        <div id="header-logo-group" className="flex items-center gap-3 cursor-pointer" onClick={() => handleLinkClick('home')}>
          <div className="rounded-full bg-starbucks-green p-2 flex items-center justify-center">
            <Coffee className="w-5 h-5 text-white" />
          </div>
          <span className="font-serif italic font-normal text-xl text-pine dark:text-sand tracking-widest">
            STARBUCKS
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="text-[11px] font-bold uppercase tracking-widest text-pine dark:text-sand/80 hover:text-gold dark:hover:text-gold transition-colors cursor-pointer"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div id="header-actions" className="flex items-center gap-3 sm:gap-4">
          {/* Search Bar Toggle */}
          <div className="relative flex items-center">
            {isSearchOpen && (
              <motion.input
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 140, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="text-xs bg-sand dark:bg-white/10 dark:text-white px-3 py-1.5 rounded-full border border-pine/10 dark:border-white/20 focus:outline-none focus:border-starbucks-green"
              />
            )}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-1.5 text-pine dark:text-sand hover:text-gold dark:hover:text-gold rounded-full hover:bg-sand/30 dark:hover:bg-white/10 transition-colors"
              title="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-1.5 text-pine dark:text-sand hover:text-gold dark:hover:text-gold rounded-full hover:bg-sand/30 dark:hover:bg-white/10 transition-colors"
            title="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Star Rewards status */}
          <div
            onClick={() => handleLinkClick('rewards')}
            className="hidden sm:flex items-center gap-1.5 bg-sand/80 dark:bg-black/20 hover:bg-sand dark:hover:bg-black/30 border border-pine/10 px-2.5 py-1 rounded-full cursor-pointer transition-colors"
            title="Rewards Status"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-pine dark:text-sand">
              {stars} ★
            </span>
          </div>

          {/* Shopping Bag Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2 bg-pine text-white dark:bg-sand dark:text-pine hover:scale-105 transition-all rounded-full flex items-center justify-center cursor-pointer border border-pine/15"
            title="Open Bag"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-400 text-pine font-black text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white dark:border-pine animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-1.5 text-[#1E3932] dark:text-[#EDE6DB]"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-gray-100 dark:border-white/10 bg-white dark:bg-[#1E3932] overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2 flex flex-col">
              {/* Rewards link for mobile */}
              <div className="flex items-center justify-between bg-emerald-50 dark:bg-black/10 p-3 rounded-xl mb-2">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-[#006241] dark:text-amber-400" />
                  <span className="text-sm font-bold text-[#1E3932] dark:text-[#F7F3E9]">My Starbucks Rewards</span>
                </div>
                <div className="bg-[#006241] text-white text-xs font-black px-3 py-1 rounded-full">
                  {stars} Stars Available
                </div>
              </div>

              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="w-full text-left py-2.5 px-3 text-sm font-bold text-[#1E3932] dark:text-[#EDE6DB] hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                >
                  {link.name}
                </button>
              ))}

              <div className="h-px bg-gray-100 dark:bg-white/10 my-2"></div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => handleLinkClick('rewards')}
                  className="flex-1 bg-white dark:bg-transparent border border-[#006241] dark:border-[#CBA258] text-[#006241] dark:text-[#CBA258] text-xs font-bold py-2 rounded-full text-center"
                >
                  Sign In / Join
                </button>
                <button
                  onClick={() => handleLinkClick('menu')}
                  className="flex-1 bg-[#006241] text-white text-xs font-bold py-2 rounded-full text-center hover:bg-[#1E3932]"
                >
                  Order Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
