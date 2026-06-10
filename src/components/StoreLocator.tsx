import { useState } from 'react';
import { MapPin, Search, Clock, Phone, Navigation, Check, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { STORES } from '../data/menu';
import { Store } from '../types';

export default function StoreLocator() {
  const [searchCity, setSearchCity] = useState('');
  const [driveThruOnly, setDriveThruOnly] = useState(false);
  const [selectedStore, setSelectedStore] = useState<Store>(STORES[0]);

  const handleSelectStore = (store: Store) => {
    setSelectedStore(store);
  };

  const handleGetDirections = (store: Store) => {
    alert(`Directions route generated to: ${store.name}, ${store.address}! Opening routing layout...`);
  };

  // Filter stores
  const filteredStores = STORES.filter((store) => {
    const matchesCity = searchCity === '' || store.city.toLowerCase().includes(searchCity.toLowerCase());
    const matchesDriveThru = !driveThruOnly || store.driveThru;
    return matchesCity && matchesDriveThru;
  });

  return (
    <section id="locations" className="py-16 sm:py-24 bg-[#F7F3E9] dark:bg-[#1E3932]/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div id="locator-intro" className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-[#006241] dark:text-amber-400 bg-emerald-50 dark:bg-black/20 px-3 py-1.5 rounded-full mb-3">
            <MapPin className="w-4 h-4" /> Store Locator
          </div>
          <h2 className="font-serif font-black text-3xl sm:text-4xl text-[#1E3932] dark:text-[#EDE6DB]">
            Find a Store Near You
          </h2>
          <div className="w-16 h-1 bg-[#006241] mx-auto my-4 rounded-full"></div>
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Locate a neighborhood outlet, discover nitro cold brew availability, check drive-thru hours, and order ahead with ease.
          </p>
        </div>

        {/* Search controls row */}
        <div id="locator-controls" className="bg-white dark:bg-[#1E3932] border border-gray-100 dark:border-white/5 p-4 sm:p-5 rounded-3xl shadow-md max-w-4xl mx-auto mb-10 flex flex-col sm:flex-row items-center gap-4 justify-between">
          {/* Input criteria */}
          <div className="relative w-full sm:max-w-md">
            <input
              type="text"
              placeholder="Search by city (e.g. Seattle, San Francisco, New York)..."
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="w-full text-xs bg-[#F7F3E9] dark:bg-[#1E3932]/50 px-10 py-3 rounded-2xl border border-transparent focus:outline-none focus:border-[#006241] dark:text-white dark:focus:border-[#CBA258]"
            />
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
          </div>

          {/* Drive Thru filters checkbox */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-extrabold text-[#1E3932] dark:text-[#EDE6DB]">
              <input
                type="checkbox"
                checked={driveThruOnly}
                onChange={(e) => setDriveThruOnly(e.target.checked)}
                className="w-4 h-4 text-[#006241] rounded focus:ring--[#006241]"
              />
              <span>Drive-Thru Available</span>
            </label>
            <button
              onClick={() => { setSearchCity(''); setDriveThruOnly(false); }}
              className="text-xs text-[#006241] dark:text-[#CBA258] font-bold hover:underline ml-2"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Master Details layout with mock map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* Left panel: List of stores matcher (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {filteredStores.map((store) => (
              <div
                key={store.id}
                onClick={() => handleSelectStore(store)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  selectedStore?.id === store.id
                    ? 'bg-white dark:bg-[#1E3932] border-[#006241] shadow-md dark:text-white'
                    : 'bg-white/60 dark:bg-black/15 border-transparent hover:bg-white dark:hover:bg-white/5'
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h4 className="font-serif font-black text-sm text-[#1E3932] dark:text-[#EDE6DB]">
                      {store.name}
                    </h4>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">{store.address}</p>
                  </div>
                  {store.driveThru && (
                    <span className="text-[9px] bg-amber-400 text-black font-black uppercase tracking-wider px-2 py-0.5 rounded">
                      Drive-Thru
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-[10px] text-gray-400 mt-3 border-t border-gray-100 dark:border-white/5 pt-2.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Open today: {store.hours}</span>
                </div>
              </div>
            ))}

            {filteredStores.length === 0 && (
              <div className="bg-white dark:bg-[#1E3932]/35 p-8 text-center rounded-2xl border">
                <p className="text-xs text-gray-500 font-bold">No retail outlets matching your search criteria.</p>
              </div>
            )}
          </div>

          {/* Right panel: Elegant mock map visualization (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#1E3932] border border-gray-150 dark:border-white/5 rounded-3xl p-6 shadow-lg flex flex-col justify-between">
            
            {/* Visual Vector Grid map mock */}
            <div className="bg-[#EDE6DB] dark:bg-black/40 h-64 rounded-2xl relative overflow-hidden border border-gray-200/50 dark:border-white/15 flex items-center justify-center shadow-inner">
              
              {/* grid background lines */}
              <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 opacity-10 pointer-events-none">
                {Array.from({ length: 48 }).map((_, i_idx) => (
                  <div key={i_idx} className="border border-gray-900 dark:border-white"></div>
                ))}
              </div>

              {/* Central decorative green lake / park */}
              <div className="absolute w-36 h-28 bg-[#006241]/10 dark:bg-emerald-800/10 rounded-full filter blur-xl left-1/3 top-1/4"></div>

              {/* Pins representation */}
              {filteredStores.map((st) => {
                // Generate simple deterministic positioning based on coords
                const leftPercent = 20 + ((st.longitude + 122) * 200) % 60;
                const topPercent = 20 + ((st.latitude - 37) * 20) % 50;

                const isSelected = selectedStore?.id === st.id;

                return (
                  <button
                    key={st.id}
                    onClick={() => handleSelectStore(st)}
                    className="absolute transition-transform duration-300 hover:scale-130 focus:outline-none"
                    style={{ left: `${leftPercent}%`, top: `${topPercent}%` }}
                    title={st.name}
                  >
                    <div className="relative">
                      <MapPin
                        className={`w-8 h-8 ${
                          isSelected ? 'text-[#006241] dark:text-amber-400 drop-shadow-xl animate-bounce' : 'text-gray-400 opacity-60'
                        }`}
                      />
                      <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black text-white pb-1.5 leading-none">
                        ☕
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Map floating controls details label */}
              <div className="absolute bottom-3 left-3 bg-white/95 dark:bg-[#1E3932]/95 backdrop-blur-xs py-1.5 px-3 rounded-full text-[10px] font-black border border-gray-200/50 flex items-center gap-1 shadow-xs text-[#006241] dark:text-amber-400">
                <Sparkles className="w-3.5 h-3.5" /> Interactive Coffee Map API
              </div>
            </div>

            {/* Active Store Stats section */}
            {selectedStore && (
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="font-serif font-black text-xl text-[#1E3932] dark:text-amber-400">
                    {selectedStore.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">{selectedStore.address}</p>
                </div>

                {/* Amenities List */}
                <div>
                  <p className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Features & Amenities</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedStore.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="text-[10px] bg-[#F7F3E9] dark:bg-black/20 text-[#1E3932] dark:text-[#EDE6DB] px-3 py-1 rounded-lg border border-transparent dark:border-white/5 flex items-center gap-1 font-bold"
                      >
                        <Check className="w-3 h-3 text-emerald-600" /> {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Final action directions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-150 dark:border-white/5">
                  <div className="text-left text-xs text-gray-500">
                    <p className="font-bold">Contact Store</p>
                    <p className="text-[11px] opacity-80">(800) STAR-COFFEE</p>
                  </div>
                  <button
                    onClick={() => handleGetDirections(selectedStore)}
                    className="bg-[#006241] hover:bg-[#1C3A27] text-white text-xs font-black py-2.5 px-6 rounded-full shadow transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Navigation className="w-4 h-4" /> Get Directions
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
