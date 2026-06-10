import { FormEvent } from 'react';
import { MapPin, Globe, Award, Leaf } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'About Us',
      links: [
        { name: 'Our Company', href: '#company' },
        { name: 'Our Coffee Cultivation', href: '#coffee' },
        { name: 'Stories and News', href: '#stories' },
        { name: 'Starbucks Archive', href: '#archive' },
        { name: 'Investor Relations', href: '#investor' },
      ],
    },
    {
      title: 'Careers',
      links: [
        { name: 'Culture & Partners', href: '#culture' },
        { name: 'Alumni Community', href: '#alumni' },
        { name: 'College Grants', href: '#college' },
        { name: 'Retail Careers', href: '#retail' },
        { name: 'Corporate Careers', href: '#corp' },
      ],
    },
    {
      title: 'Social Impact',
      links: [
        { name: 'Ethical Sourcing', href: '#sourcing' },
        { name: 'Farmer Welfare', href: '#farmer' },
        { name: 'Sustainability Goals', href: '#sustain' },
        { name: 'People, Planet, Brew', href: '#planet' },
        { name: 'Diversity, Equity & inclusion', href: '#equality' },
      ],
    },
  ];

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    alert('Thank you! You are subscribed to the Starbucks Newsletter. Exclusive member seasonal coffee drops will arrive soon.');
  };

  return (
    <footer id="footer" className="bg-[#1E3932] text-white pt-16 pb-12 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Footers grid lists section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Main info Column (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif font-black text-xl tracking-wide text-amber-400">STARBUCKS</h4>
            <p className="text-xs text-gray-300 max-w-sm leading-relaxed">
              Serving exceptional coffee house experiences, creating warmth and belonging, and fostering ethical sourcing and planet-saving initiatives globally since 1971.
            </p>
            {/* Newsletter element */}
            <form onSubmit={handleSubscribe} className="pt-2">
              <label className="block text-[10px] uppercase font-black text-gray-400 tracking-wider mb-2">Subscribe to Coffee Letters</label>
              <div className="flex bg-white/10 p-1.5 rounded-full border border-white/15 max-w-sm">
                <input
                  type="email"
                  placeholder="e.g. coffee@taste.com"
                  className="bg-transparent text-xs text-white focus:outline-none flex-1 pl-3"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#006241] hover:bg-emerald-600 text-white text-[10px] font-black uppercase px-4 py-1.5 rounded-full cursor-pointer transition-colors"
                >
                  Join
                </button>
              </div>
            </form>
          </div>

          {/* Links Columns */}
          {footerLinks.map((group) => (
            <div key={group.title} className="space-y-4">
              <h5 className="font-serif font-black text-xs uppercase tracking-wider text-amber-400">{group.title}</h5>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); alert(`Redirecting demo workspace safely to: ${link.name}...`); }}
                      className="text-xs text-gray-300 hover:text-white hover:underline transition-colors block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom copyright details row */}
        <div className="border-t border-emerald-900 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a href="#privacy" className="hover:underline">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:underline">Terms of Service</a>
            <span>•</span>
            <a href="#choices" className="hover:underline">Ad Choices</a>
            <span>•</span>
            <a href="#map" className="hover:underline">Site Map</a>
          </div>

          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-emerald-500 animate-pulse" />
            <span>English (United States) | © {currentYear} Starbucks Coffee Company. All rights reserved.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
