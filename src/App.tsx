import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedMenu from './components/FeaturedMenu';
import SeasonalPromos from './components/SeasonalPromos';
import RewardsDashboard from './components/RewardsDashboard';
import Sustainability from './components/Sustainability';
import CoffeeJourney from './components/CoffeeJourney';
import StoreLocator from './components/StoreLocator';
import MobileApp from './components/MobileApp';
import Testimonials from './components/Testimonials';
import CareersAndContact from './components/CareersAndContact';
import CartDrawer from './components/CartDrawer';
import AIRecommend from './components/AIRecommend';
import Notifications, { ToastMessage } from './components/Notifications';
import Footer from './components/Footer';
import { CartItem, Product } from './types';
import { PRODUCTS } from './data/menu';

export default function App() {
  // Application-wide States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [stars, setStars] = useState<number>(150); // Generous initial starting stars to make redemption simulator immediately playable
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Apply Tailwind dark mode class to root body node on changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Initial welcome barista greeting popup
  useEffect(() => {
    setTimeout(() => {
      addNotification('Barista: Welcome! Try our AI drink generator to craft customized recipes matching your mood today! ☕✨', 'barista');
    }, 1500);
  }, []);

  const addNotification = (text: string, type: 'success' | 'info' | 'barista' = 'success') => {
    const id = Date.now().toString() + Math.random().toString().substr(2, 3);
    const newToast: ToastMessage = { id, text, type };
    setToasts((prev) => [...prev, newToast]);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      handleRemoveToast(id);
    }, 5500);
  };

  const handleRemoveToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Add Item to cart with rich configurations
  const handleAddToCart = (params: {
    product: Product;
    selectedSize: 'Short' | 'Tall' | 'Grande' | 'Venti';
    selectedSweetness: 'None' | 'Subtle' | 'Standard' | 'Extra';
    selectedMilk: 'None' | 'Whole' | 'Oat' | 'Almond' | 'Soy' | 'Coconut';
    selectedIce: 'None' | 'Light' | 'Standard' | 'Extra';
    quantity: number;
    specialInstructions?: string;
  }) => {
    const cartId = `${params.product.id}-${params.selectedSize}-${params.selectedMilk}-${params.selectedSweetness}-${params.selectedIce}`;

    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.cartId === cartId);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += params.quantity;
        return updated;
      } else {
        const newItem: CartItem = {
          cartId,
          product: params.product,
          quantity: params.quantity,
          selectedSize: params.selectedSize,
          selectedSweetness: params.selectedSweetness,
          selectedMilk: params.selectedMilk,
          selectedIce: params.selectedIce,
          specialInstructions: params.specialInstructions,
        };
        return [...prev, newItem];
      }
    });

    addNotification(`Added ${params.quantity}x ${params.product.name} to your basket!`, 'success');
  };

  // Quick add to cart for matchers / seasonal drinks
  const handleAddDirectToCart = (product: Product) => {
    handleAddToCart({
      product,
      selectedSize: 'Grande',
      selectedSweetness: 'Standard',
      selectedMilk: product.category === 'refreshers' ? 'None' : 'Oat',
      selectedIce: product.category === 'coffee' && !product.name.toLowerCase().includes('cold') ? 'None' : 'Standard',
      quantity: 1,
    });
  };

  const handleUpdateQuantity = (cartId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) => (item.cartId === cartId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (cartId: string) => {
    const itemToRemove = cart.find((i) => i.cartId === cartId);
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
    if (itemToRemove) {
      addNotification(`Removed "${itemToRemove.product.name}" from your order.`, 'info');
    }
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleUpdateStars = (newStars: number) => {
    setStars(Math.max(0, newStars));
  };

  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Smooth scroll routing to anchors
  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Seasonal hero triggers quick add
  const handleAddSeasonalToCartSim = (seasonalId: string) => {
    // Find real product that aligns with search or default to latte
    let matchedProd: Product | undefined;
    if (seasonalId === 'pumpkin-latte') {
      matchedProd = PRODUCTS.find((p) => p.id === 'caffe-latte');
    } else if (seasonalId === 'pistachio-brew') {
      matchedProd = PRODUCTS.find((p) => p.id === 'cold-brew');
    } else {
      matchedProd = PRODUCTS.find((p) => p.id === 'mocha-frappuccino');
    }

    if (matchedProd) {
      // Return custom seasonal names in order
      const seasonalTitle = seasonalId === 'pumpkin-latte' ? 'Pumpkin Spice Latte (Grande)' :
                            seasonalId === 'pistachio-brew' ? 'Pistachio Cream Cold Brew (Grande)' : 'Toasted Peppermint Mocha (Grande)';
      
      const customProductCopy = {
        ...matchedProd,
        name: seasonalTitle
      };

      handleAddDirectToCart(customProductCopy);
    }
  };

  return (
    <div
      id="app-root-container"
      className="min-h-screen flex flex-col justify-between bg-white dark:bg-[#1E3932] dark:text-[#EDE6DB] transition-colors duration-300"
    >
      {/* Dynamic Notifications Alerts hub */}
      <Notifications toasts={toasts} onRemoveToast={handleRemoveToast} />

      {/* Corporate sticky header */}
      <Header
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={handleNavigate}
        stars={stars}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Sections flow */}
      <main className="flex-1">
        {/* Hero Banner Section */}
        <Hero
          onNavigate={handleNavigate}
          onAddSeasonalToCart={handleAddSeasonalToCartSim}
        />

        {/* AI Recommendations companion Section */}
        <AIRecommend
          onAddProductToCart={handleAddDirectToCart}
          onNotify={addNotification}
        />

        {/* Featured customer favorite tabbed Menu with customization */}
        <FeaturedMenu
          onAddToCart={handleAddToCart}
          searchQuery={searchQuery}
        />

        {/* Seasonal Promo Countdown Section */}
        <SeasonalPromos />

        {/* Rewards loyalty Stars dashboard tracker */}
        <RewardsDashboard
          stars={stars}
          onUpdateStars={handleUpdateStars}
          onNotify={addNotification}
        />

        {/* Sustainability goals Section */}
        <Sustainability />

        {/* Farm to Cup Coffee Journey Timeline */}
        <CoffeeJourney />

        {/* Store search locator widget */}
        <StoreLocator />

        {/* Mobile Download spotlight */}
        <MobileApp />

        {/* Slide reviews testimonial slideshow carousels */}
        <Testimonials />

        {/* Partner Careers portal & Contact fields form */}
        <CareersAndContact />
      </main>

      {/* Corporate footer maps policy details */}
      <Footer />

      {/* Modular shopping cart sidebar drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onAddStars={(amt) => handleUpdateStars(stars + amt)}
        onNotify={addNotification}
      />
    </div>
  );
}
