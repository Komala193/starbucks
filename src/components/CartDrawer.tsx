import { useState } from 'react';
import { ShoppingBag, X, Star, Trash2, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (cartId: string, quantity: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
  onAddStars: (starsAmount: number) => void;
  onNotify: (message: string) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onAddStars,
  onNotify,
}: CartDrawerProps) {
  // Order checkout states
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const tax = subtotal * 0.0875; // 8.75% local sales tax
  const subTotalLabel = subtotal.toFixed(2);
  const total = (subtotal + tax).toFixed(2);
  
  // Earning Stars rate calculation: 2★ per dollar!
  const starsEarned = Math.round(subtotal * 2);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    // Simulate interactive order brewing setup
    alert(`Success: Order placed! Payment of $${total} approved.\nBarista is beginning to craft your customized coffee cups immediately.\nEarned ${starsEarned} loyalty stars.`);
    
    // Credit Stars
    onAddStars(starsEarned);
    
    // Show Toast
    onNotify(`Barista: Order placed! +${starsEarned} Stars added to your loyalty dashboard.`);
    
    // Clear and close
    onClearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop screen */}
          <div
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 transition-opacity"
          ></div>

          {/* Drawer body */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-y-0 right-0 max-w-md w-full bg-white dark:bg-[#1E3932] shadow-2xl z-50 flex flex-col justify-between text-[#1E3932] dark:text-white"
          >
            {/* Header */}
            <div className="p-5 border-b border-gray-150 dark:border-white/5 flex items-center justify-between bg-[#F7F3E9] dark:bg-black/20">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#006241] dark:text-amber-400" />
                <h3 className="font-serif font-black text-lg">My Handcrafted Order</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-white/10"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart list (flex-1 overflow) */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.cartId}
                  className="p-3 bg-[#F7F3E9]/50 dark:bg-black/15 rounded-2xl border border-gray-100 dark:border-white/5 flex gap-3 relative items-start"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl object-cover border dark:border-white/5"
                  />

                  {/* Core details */}
                  <div className="flex-1 space-y-1 pr-6 text-left">
                    <h4 className="font-serif font-black text-xs sm:text-sm">{item.product.name}</h4>
                    
                    {/* Customizable details summary */}
                    <div className="flex flex-wrap gap-1">
                      <span className="text-[9px] bg-white/70 dark:bg-white/5 px-2 py-0.5 rounded text-gray-500 dark:text-gray-300">
                        {item.selectedSize}
                      </span>
                      {item.product.category !== 'refreshers' && (
                        <span className="text-[9px] bg-white/70 dark:bg-white/5 px-2 py-0.5 rounded text-gray-500 dark:text-gray-300">
                          {item.selectedMilk} Milk
                        </span>
                      )}
                      <span className="text-[9px] bg-white/70 dark:bg-white/5 px-2 py-0.5 rounded text-gray-500 dark:text-gray-300">
                        {item.selectedSweetness} Sweetness
                      </span>
                      {item.selectedIce !== 'None' && (
                        <span className="text-[9px] bg-white/70 dark:bg-white/5 px-2 py-0.5 rounded text-gray-500 dark:text-gray-300">
                          {item.selectedIce} Ice
                        </span>
                      )}
                    </div>

                    {item.specialInstructions && (
                      <p className="text-[10px] text-emerald-600 italic line-clamp-1">
                        * Note: "{item.specialInstructions}"
                      </p>
                    )}

                    {/* Price and Quantities controllers */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs font-serif font-extrabold text-[#006241] dark:text-amber-400">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>

                      <div className="flex items-center gap-2 bg-white dark:bg-[#1E3932] px-2 py-1 rounded-lg border dark:border-white/5">
                        <button
                          onClick={() => onUpdateQuantity(item.cartId, Math.max(1, item.quantity - 1))}
                          className="w-5 h-5 flex items-center justify-center font-bold text-gray-500 hover:text-gray-900"
                        >
                          -
                        </button>
                        <span className="text-[11px] font-black">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.cartId, item.quantity + 1)}
                          className="w-5 h-5 flex items-center justify-center font-bold text-gray-500 hover:text-gray-900"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button absolute corner */}
                  <button
                    onClick={() => onRemoveItem(item.cartId)}
                    className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {cart.length === 0 && (
                <div className="h-full flex flex-col justify-center items-center text-center py-24 space-y-4">
                  <span className="text-5xl">☕</span>
                  <div className="space-y-1">
                    <p className="font-serif font-black text-base dark:text-[#EDE6DB]">Your shopping bag is clean.</p>
                    <p className="text-xs text-gray-400 max-w-xs">Explore our customer favorites or use our smart AI barista to customize a tailored beverage!</p>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions Summary checkout */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-gray-150 dark:border-white/5 bg-[#F7F3E9] dark:bg-black/20 space-y-4">
                
                {/* Total breakdowns */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-gray-600 dark:text-gray-300">
                    <span>Subtotal</span>
                    <span>${subTotalLabel}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-300">
                    <span>VAT Sales Tax (8.75%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  
                  {/* Loyalty Stars bonus credit projection */}
                  <div className="flex justify-between text-[#006241] dark:text-amber-400 font-extrabold items-center bg-[#006241]/5 dark:bg-[#1E3932]/40 p-2 rounded-lg border border-dashed border-[#006241]/20">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> Loyalty Stars Earned
                    </span>
                    <span>+{starsEarned} ★</span>
                  </div>

                  <div className="h-px bg-gray-200 dark:bg-white/10 my-1"></div>

                  <div className="flex justify-between font-serif font-black text-base pt-1">
                    <span>Order Total</span>
                    <span className="text-emerald-700 dark:text-amber-400">${total}</span>
                  </div>
                </div>

                {/* Final Button */}
                <div className="space-y-2">
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-[#006241] hover:bg-[#1C3A27] text-white font-serif font-black py-3 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01]"
                  >
                    Place Pickup Order <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[9px] text-gray-400 text-center uppercase tracking-wide font-bold">
                    Pick up at nearest outlet in 5-10 minutes.
                  </p>
                </div>

              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
