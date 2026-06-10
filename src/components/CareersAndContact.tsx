import { useState, FormEvent } from 'react';
import { Briefcase, MessageSquare, Send, Heart, BookOpen, Coffee, HelpCircle, Instagram, Facebook, Share2, Youtube, Linkedin, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CareersAndContact() {
  // Contact Form states
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [subject, setSubject] = useState('Feedback');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Careers alert sim
  const handleExploreCareers = () => {
    alert('Welcome! Accessing Starbucks Career Portal. Initializing search parameters for retail and corporate positions...');
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!userName || !userEmail || !message) {
      alert('Kindly fill in all required fields before sending.');
      return;
    }
    
    // Simulate real database submittal successfully
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setUserName('');
      setUserEmail('');
      setMessage('');
    }, 4500);
  };

  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-[#1E3932]/40 text-[#1E3932] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Careers Section (Grow With Us) */}
        <div id="careers" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 pb-12 border-b border-gray-150 dark:border-white/5">
          {/* visual image left (lg:col-span-5) */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-[#006241]/10 rounded-3xl transform rotate-2"></div>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=500"
              alt="Starbucks partners at counter"
              referrerPolicy="no-referrer"
              className="rounded-3xl shadow-xl object-cover aspect-video sm:aspect-[4/3] relative z-10 w-full"
            />
            {/* Float badge */}
            <div className="absolute -bottom-4 -left-4 bg-amber-400 text-black px-4 py-2.5 rounded-2xl z-20 shadow-md font-sans font-black text-xs uppercase tracking-wide flex items-center gap-1">
              <Sparkles className="w-4 h-4 fill-black text-black" /> Be a Partner
            </div>
          </div>

          {/* info text right (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1 text-xs font-black uppercase text-[#006241] dark:text-amber-400 bg-emerald-50 dark:bg-black/20 p-2 rounded-xl">
              <Briefcase className="w-4 h-4" /> Careers Portal
            </div>

            <h3 className="font-serif font-black text-3xl text-[#1E3932] dark:text-[#EDE6DB]">
              Grow With Us & Shape Coffee Culture
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-sans mt-2">
              Our employees are not just workers – we call them **Partners**. We support partners with health coverage, complete tuition coverage programs (co-funded with Arizona State University), and inclusive, diverse, and inspiring stores.
            </p>

            {/* highlights grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-[#F7F3E9] dark:bg-black/20 border rounded-2xl">
                <Heart className="w-5 h-5 text-red-500 fill-red-500/20" />
                <h5 className="font-bold text-xs mt-2 dark:text-[#EDE6DB]">Comprehensive Care</h5>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">Health benefits, mental health resources, and store discounts.</p>
              </div>

              <div className="p-4 bg-[#F7F3E9] dark:bg-black/20 border rounded-2xl">
                <BookOpen className="w-5 h-5 text-blue-500 fill-blue-500/15" />
                <h5 className="font-bold text-xs mt-2 dark:text-[#EDE6DB]">College Tuition</h5>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">100% tuition coverage for first-time eligible bachelor degrees.</p>
              </div>

              <div className="p-4 bg-[#F7F3E9] dark:bg-black/20 border rounded-2xl">
                <Coffee className="w-5 h-5 text-emerald-600 fill-emerald-600/10" />
                <h5 className="font-bold text-xs mt-2 dark:text-[#EDE6DB]">Free Coffee Pound</h5>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">Free coffee bags or box of tea box to enjoy at home every week.</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleExploreCareers}
                className="bg-[#006241] hover:bg-[#1E3932] text-white font-bold text-xs uppercase tracking-wider py-3 px-8 rounded-full shadow-lg transition-transform hover:scale-102 cursor-pointer"
              >
                Explore Open Careers
              </button>
            </div>
          </div>
        </div>

        {/* Contact Us Section */}
        <div id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          {/* Info Left (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-[#006241] dark:text-amber-400 bg-emerald-50 dark:bg-black/20 p-2 rounded-xl">
                <MessageSquare className="w-4 h-4" /> Support & Contact
              </div>

              <h3 className="font-serif font-black text-3xl text-[#1E3932] dark:text-[#EDE6DB] leading-tight">
                We would Love to <br />
                Hear From You
              </h3>

              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Have questions about our single-origin ethically sourced whole beans, support programs, rewards dashboard, card balances, or local store hours? Write us directly down below!
              </p>
            </div>

            {/* Additional Contact points */}
            <div className="space-y-4 py-4 border-t border-b border-gray-100 dark:border-white/5 my-4">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-emerald-600" />
                <div className="text-left">
                  <span className="block text-[10px] font-black uppercase tracking-wider text-gray-400">Customer Support Hotline</span>
                  <span className="text-xs font-bold text-[#1E3932] dark:text-[#EDE6DB]">1-800-STARBUCKS (782-7282)</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-emerald-600" />
                <div className="text-left">
                  <span className="block text-[10px] font-black uppercase tracking-wider text-gray-400">Business & Media Inquiries</span>
                  <span className="text-xs font-bold text-[#1E3932] dark:text-[#EDE6DB]">press@starbucks.com</span>
                </div>
              </div>
            </div>

            {/* Social Media links */}
            <div>
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-wider mb-2">Connect via Social Channels</p>
              <div className="flex items-center gap-2">
                <a href="#ig" className="p-2 border border-gray-150 hover:bg-[#F7F3E9] dark:hover:bg-white/5 rounded-lg text-emerald-600 transition-colors" title="Instagram"><Instagram className="w-4 h-4" /></a>
                <a href="#fb" className="p-2 border border-gray-150 hover:bg-[#F7F3E9] dark:hover:bg-white/5 rounded-lg text-emerald-600 transition-colors" title="Facebook"><Facebook className="w-4 h-4" /></a>
                <a href="#tw" className="p-2 border border-gray-150 hover:bg-[#F7F3E9] dark:hover:bg-white/5 rounded-lg text-emerald-600 transition-colors" title="YouTube"><Youtube className="w-4 h-4" /></a>
                <a href="#li" className="p-2 border border-gray-150 hover:bg-[#F7F3E9] dark:hover:bg-white/5 rounded-lg text-emerald-600 transition-colors" title="LinkedIn"><Linkedin className="w-4 h-4" /></a>
              </div>
            </div>
          </div>

          {/* Form Card Right (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-[#F7F3E9]/50 dark:bg-black/10 rounded-3xl p-6 sm:p-8 border border-gray-100 dark:border-white/5 shadow-xl">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col justify-center items-center py-12 text-center"
                >
                  <span className="text-4xl">📬</span>
                  <h4 className="font-serif font-black text-xl text-[#006241] dark:text-amber-400 mt-4">Thank You, Coffee Partner!</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-300 max-w-sm mt-2 leading-relaxed">
                    Your response has been signed, encrypted, and routed to our support team. We will reach back using <span className="font-bold">{userEmail}</span> in 24 hours. Enjoy your brew!
                  </p>
                </motion.div>
              ) : (
                <motion.form key="form-active" onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-gray-500 dark:text-gray-300">Name *</label>
                      <input
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="e.g. Rachel Green"
                        className="w-full text-xs bg-white dark:bg-[#1E3932]/70 dark:text-white p-3 border border-transparent rounded-xl focus:outline-none focus:border-[#006241] focus:ring-1 focus:ring-[#006241]"
                        required
                      />
                    </div>
                    {/* Email */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-gray-500 dark:text-gray-300">Email *</label>
                      <input
                        type="email"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        placeholder="e.g. rachel@centralperk.com"
                        className="w-full text-xs bg-white dark:bg-[#1E3932]/70 dark:text-white p-3 border border-transparent rounded-xl focus:outline-none focus:border-[#006241]"
                        required
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-gray-500 dark:text-gray-300">Subject Topic</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full text-xs bg-white dark:bg-[#1E3932]/70 dark:text-white p-3 border border-transparent rounded-xl focus:outline-none text-[#1E3932] dark:text-gray-200"
                    >
                      <option value="Feedback">Menu Feedback</option>
                      <option value="Rewards">My Starbucks Rewards Card</option>
                      <option value="Sourcing">Single-Origin Sourcing Inquiries</option>
                      <option value="Careers">Employment Opportunities</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-gray-500 dark:text-gray-300">Message Comments *</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your suggestions, review comments, or questions here..."
                      className="w-full text-xs bg-white dark:bg-[#1E3932]/70 dark:text-white p-3 border border-transparent rounded-xl focus:outline-none focus:border-[#006241] h-32 resize-none"
                      required
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#006241] hover:bg-[#1E3932] text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-md hover:scale-[1.01] flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" /> Send Message
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
