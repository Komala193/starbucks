import { Leaf, Award, Recycle, CloudSun, Users, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Sustainability() {
  const statCards = [
    {
      id: 'stat-1',
      number: '99%',
      label: 'Ethically Sourced Coffee',
      subtext: 'Verified using C.A.F.E. Practices developed with Conservation International.',
      icon: Award,
    },
    {
      id: 'stat-2',
      number: '12M+',
      label: 'Climate-Resilient Trees',
      subtext: 'Donated directly to farmers to replace old shrubs and fight crop rust fungus.',
      icon: Users,
    },
    {
      id: 'stat-3',
      number: '-50%',
      label: 'Waste & Water Footprint',
      subtext: 'Target reduction in carbon, water, and waste outputs globally by fiscal 2030.',
      icon: Recycle,
    }
  ];

  return (
    <section id="sustainability" className="py-16 sm:py-24 bg-[#F7F3E9] dark:bg-[#1E3932]/70 text-[#1E3932] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Row 1: Header + Concept info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16 sm:mb-20">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-starbucks-green dark:text-gold bg-white dark:bg-black/20 px-3.5 py-1.5 rounded-full border border-pine/10">
              <Leaf className="w-3.5 h-3.5 text-emerald-600" /> Brewing a Better Future
            </div>
            <h2 className="font-serif italic font-normal text-3xl sm:text-4xl text-pine dark:text-sand leading-tight">
              Our Commitment to <br />
              <span className="text-starbucks-green dark:text-gold block mt-1">Planet & Coffee Communities</span>
            </h2>
            <div className="w-12 h-0.5 bg-gold my-3"></div>
          </div>
          
          <div className="space-y-4 text-xs sm:text-sm text-gray-605 dark:text-gray-300">
            <p className="leading-relaxed">
              We look forward to a world where we give back more than we take from the environment. From committing to carbon neutral operations to supporting independent farmers with farming resources and seedlings, our goal is high quality sustainability.
            </p>
            <p className="leading-relaxed font-bold flex items-center gap-1.5 text-starbucks-green dark:text-gold cursor-pointer hover:underline">
              Explore our current 2030 climate and farmer roadmap <ArrowUpRight className="w-3.5 h-3.5" />
            </p>
          </div>
        </div>

        {/* Row 2: Impact infographics statistics list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {statCards.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.id}
                className="bg-white dark:bg-pine p-6 sm:p-8 rounded-3xl shadow-none border border-pine/10 dark:border-white/5 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="p-3 w-12 h-12 rounded-full bg-sand dark:bg-black/20 text-starbucks-green dark:text-gold flex items-center justify-center">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif italic font-normal text-4xl text-pine dark:text-gold">{stat.number}</h3>
                  <h4 className="font-sans font-bold text-[10px] uppercase tracking-wider text-gray-400 dark:text-gray-300">
                    {stat.label}
                  </h4>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mt-4">
                  {stat.subtext}
                </p>
              </div>
            );
          })}
        </div>

        {/* Row 3: Reusable cup program spotlight banner */}
        <div className="bg-gradient-to-r from-[#1D3D33] to-[#0D1E19] text-white rounded-3xl p-6 sm:p-10 shadow-none border border-white/5 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1 bg-[#1E3932] border border-emerald-500/10 px-3 py-1 rounded-full text-[10px] text-gold font-bold uppercase tracking-wider">
              <Recycle className="w-3.5 h-3.5" /> Reusable Cup Incentive
            </div>
            <h3 className="font-serif italic font-normal text-2xl sm:text-3xl">
              Bring Your Cup, Save 10¢ & Earn 25 Stars★
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed max-w-2xl">
              Help us eliminate plastic cup waste! Bring any clean personal reusable tumbler or travel mug to our stores. Our baristas will craft your handcrafted drink inside, slash 10¢ off your order total, and load 25 clean Stars immediately to your program dashboard.
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-end">
            <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest py-3 px-8 rounded-full shadow-none w-full lg:w-auto cursor-pointer">
              Find Out Rules
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
