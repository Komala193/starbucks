import { Product, Store, RewardTier, Testimonial } from '../types';

export const PRODUCTS: Product[] = [
  // COFFEE
  {
    id: 'espresso-solo',
    name: 'Signature Espresso Solo',
    category: 'coffee',
    description: 'Our smooth signature espresso roast with rich sweet caramel notes and a dense crema.',
    price: 2.75,
    calories: 5,
    image: 'https://images.unsplash.com/photo-1510707577719-0d158359986b?auto=format&fit=crop&q=80&w=400',
    starsRequired: 50,
    customizable: true,
    tags: ['Rich', 'Strong', 'Warm']
  },
  {
    id: 'caffe-americano',
    name: 'Caffè Americano',
    category: 'coffee',
    description: 'Espresso shots topped with hot water to produce a light layer of crema, using our signature espresso roast.',
    price: 3.45,
    calories: 15,
    image: 'https://images.unsplash.com/photo-1551046713-b45fdb3799d5?auto=format&fit=crop&q=80&w=400',
    starsRequired: 50,
    customizable: true,
    tags: ['Classic', 'Light', 'Warm']
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'coffee',
    description: 'Dark, rich espresso lies in wait under a smoothed and stretched layer of thick milk foam.',
    price: 4.45,
    calories: 140,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=400',
    starsRequired: 150,
    customizable: true,
    tags: ['Foamy', 'Classic', 'Comforting']
  },
  {
    id: 'caffe-latte',
    name: 'Caffè Latte',
    category: 'coffee',
    description: 'Our dark, rich espresso balanced with steamed milk and a light layer of foam. A perfect daily comfort beverage.',
    price: 4.65,
    calories: 190,
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?auto=format&fit=crop&q=80&w=400',
    starsRequired: 150,
    customizable: true,
    tags: ['Creamy', 'Balanced', 'Warm']
  },
  {
    id: 'cold-brew',
    name: 'Vanilla Sweet Cream Cold Brew',
    category: 'coffee',
    description: 'Our slow-steeped custom cold brew blend, accented with sweet vanilla syrup and a delicate splash of house-made sweet cream.',
    price: 4.95,
    calories: 110,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400',
    starsRequired: 150,
    customizable: true,
    tags: ['Cold', 'Sweet', 'Smooth']
  },

  // FRAPPUCCINO
  {
    id: 'caramel-frappuccino',
    name: 'Caramel Frappuccino®',
    category: 'frappuccino',
    description: 'Buttery caramel syrup blended with coffee, milk, and ice, topped with a swirl of whipped cream and buttery caramel drizzle.',
    price: 5.45,
    calories: 380,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=400',
    starsRequired: 200,
    customizable: true,
    tags: ['Sweet', 'Blended', 'Indulgent']
  },
  {
    id: 'mocha-frappuccino',
    name: 'Mocha Frappuccino®',
    category: 'frappuccino',
    description: 'Rich bittersweet mocha sauce combined with coffee, milk, and ice, then finished with whipped cream for chocolate lovers.',
    price: 5.45,
    calories: 410,
    image: 'https://images.unsplash.com/photo-1579888944880-dc97ec6df168?auto=format&fit=crop&q=80&w=400',
    starsRequired: 200,
    customizable: true,
    tags: ['Chocolatey', 'Blended', 'Decadent']
  },
  {
    id: 'java-chip-frappuccino',
    name: 'Java Chip Frappuccino®',
    category: 'frappuccino',
    description: 'We blend mocha sauce and Frappuccino® chips with coffee, milk, and ice, then top it with whipped cream and mocha drizzle.',
    price: 5.75,
    calories: 440,
    image: 'https://images.unsplash.com/photo-1626264372973-2e06175bf432?auto=format&fit=crop&q=80&w=400',
    starsRequired: 200,
    customizable: true,
    tags: ['Crunchy', 'Chocolatey', 'Sweet']
  },

  // REFRESHERS
  {
    id: 'strawberry-acai-refresher',
    name: 'Strawberry Açaí Refresher',
    category: 'refreshers',
    description: 'Sweet strawberry flavors accented by passionfruit and açaí notes, caffeinated with green coffee extract, served over ice with strawberry pieces.',
    price: 4.75,
    calories: 90,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=400',
    starsRequired: 150,
    customizable: true,
    tags: ['Fruity', 'Caffeinated', 'Iced']
  },
  {
    id: 'mango-dragonfruit-refresher',
    name: 'Mango Dragonfruit Lemonade Refresher',
    category: 'refreshers',
    description: 'A vibrant combination of sweet mango and dragonfruit flavors, hand-shaken with lemonade, ice, and real diced dragonfruit.',
    price: 5.25,
    calories: 140,
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&q=80&w=400',
    starsRequired: 150,
    customizable: true,
    tags: ['Zesty', 'Tropical', 'Vibrant']
  },

  // FOOD
  {
    id: 'bacon-gouda-sandwich',
    name: 'Bacon, Gouda & Egg Sandwich',
    category: 'food',
    description: 'Sizzling applewood-smoked bacon, melted Gouda cheese, and a fluffy frittata-style egg on an artisan roll.',
    price: 5.25,
    calories: 360,
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=400',
    starsRequired: 200,
    customizable: false,
    tags: ['Warm', 'Savory', 'Breakfast']
  },
  {
    id: 'butter-croissant',
    name: 'All-Butter Croissant',
    category: 'food',
    description: 'Traditional butter croissant with a golden, flaky crust and a soft, soft laminated light interior. Perfectly warmed.',
    price: 3.45,
    calories: 260,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400',
    starsRequired: 100,
    customizable: false,
    tags: ['Flaky', 'Classic', 'Warmed']
  },
  {
    id: 'red-velvet-loaf',
    name: 'Red Velvet Loaf Cake',
    category: 'food',
    description: 'Moist red velvet cake swirled with vanilla and covered with cream cheese icing, perfect sweet bite with any coffee.',
    price: 3.95,
    calories: 340,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400',
    starsRequired: 100,
    customizable: false,
    tags: ['Sweet', 'Cake', 'Decadent']
  },
  {
    id: 'spinach-egg-wrap',
    name: 'Spinach, Feta & Egg White Wrap',
    category: 'food',
    description: 'A fluffy egg-white wrap cooked with spinach, sundried-tomato cream cheese, and salty feta, toasted in a whole-wheat wrap.',
    price: 5.45,
    calories: 290,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=400',
    starsRequired: 200,
    customizable: false,
    tags: ['Healthy', 'Savory', 'Warmed']
  },

  // MERCHANDISE & COFFEE BEANS
  {
    id: 'espresso-beans',
    name: 'Pike Place® Roast Whole Beans',
    category: 'merchandise',
    description: 'A smooth, well-rounded Latin American roast with subtly rich notes of cocoa and toasted nuts, perfect for home brewing.',
    price: 14.95,
    calories: 0,
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=400',
    starsRequired: 400,
    customizable: false,
    tags: ['Medium Roast', 'Latin America', 'Packaged']
  },
  {
    id: 'siren-tumbler',
    name: 'Matte Forest Green Tumbler (24oz)',
    category: 'merchandise',
    description: 'Cold tumbler featuring our iconic engraved siren logo and double-wall insulation to keep drinks ice cold for hours.',
    price: 24.95,
    calories: 0,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=400',
    starsRequired: 400,
    customizable: false,
    tags: ['Collectible', 'Reusable', 'Insulated']
  },
  {
    id: 'classic-white-mug',
    name: 'Ceramic Dual-Tone Mug (14oz)',
    category: 'merchandise',
    description: 'Heavyweight organic stoneware mug styled with a dark green dipped base and an embossed brand emblem.',
    price: 16.95,
    calories: 0,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400',
    starsRequired: 400,
    customizable: false,
    tags: ['Ceramic', 'Warm Cozy', 'Cup']
  },
  {
    id: 'french-press',
    name: 'Premium Glass French Press',
    category: 'merchandise',
    description: 'Stainless steel frame encasing a heat-resistant borosilicate glass carafe for the ultimate robust morning press.',
    price: 34.95,
    calories: 0,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400',
    starsRequired: 400,
    customizable: false,
    tags: ['Brewing', 'Home Brew', 'Equipment']
  },
  {
    id: 'egift-card',
    name: 'Limited Edition Holographic eGift Card',
    category: 'merchandise',
    description: 'Perfect coffee gift. Load with your desired balance to brighten up a friend\'s morning coffee run.',
    price: 25.00,
    calories: 0,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400',
    customizable: false,
    tags: ['Gift', 'Digital', 'Instant']
  }
];

export const REWARD_TIERS: RewardTier[] = [
  {
    stars: 25,
    title: 'Customize Your Sip',
    description: 'Add an extra shot of espresso, dairy alternative, or a pump of your favorite syrup.',
    icon: 'Sparkles'
  },
  {
    stars: 100,
    title: 'Brewed Hot Coffee or Bakery',
    description: 'Redeem for a fresh baked pastry, warmed cookie, or a tall brewed coffee of the day.',
    icon: 'Croissant'
  },
  {
    stars: 150,
    title: 'Handcrafted Drink or Breakfast',
    description: 'Have a Cappuccino, Latte, Cold Brew, or hot breakfast wrap on us!',
    icon: 'Coffee'
  },
  {
    stars: 200,
    title: 'Sandwich, Protein Box or Salad',
    description: 'Fuel your day with our signature hot breakfast sandwiches or full bistro lunch options.',
    icon: 'CupSoda'
  },
  {
    stars: 400,
    title: 'Signatures & Home Brewing',
    description: 'Take home merchandise like insulated classic tumblers, mugs, or a bag of roasting beans.',
    icon: 'Gift'
  }
];

export const STORES: Store[] = [
  {
    id: 'store-1',
    name: '1st & Pike (Heritage Site)',
    address: '102 Pike St, Seattle, WA 98101',
    city: 'Seattle',
    hours: '06:00 AM - 08:30 PM',
    latitude: 47.6088,
    longitude: -122.3406,
    driveThru: false,
    mobileOrder: true,
    amenities: ['Nitro Cold Brew', 'Mobile Order & Pay', 'La Marzocco Bar', 'Warmed Food']
  },
  {
    id: 'store-2',
    name: 'University District & 45th',
    address: '4500 University Way NE, Seattle, WA 98105',
    city: 'Seattle',
    hours: '05:30 AM - 10:00 PM',
    latitude: 47.6613,
    longitude: -122.3131,
    driveThru: true,
    mobileOrder: true,
    amenities: ['Drive-Thru', 'Outdoor Seating', 'Nitro Cold Brew', 'Warmed Food']
  },
  {
    id: 'store-3',
    name: 'Union Square Premium Roastery',
    address: '350 Powell St, San Francisco, CA 94102',
    city: 'San Francisco',
    hours: '06:30 AM - 09:00 PM',
    latitude: 37.7885,
    longitude: -122.4086,
    driveThru: false,
    mobileOrder: true,
    amenities: ['Nitro Cold Brew', 'Exclusive Reserve Roasts', 'Artisan Bakery', 'Free WiFi']
  },
  {
    id: 'store-4',
    name: 'Chestnut & Pierce Reserve Bar',
    address: '2201 Chestnut St, San Francisco, CA 94123',
    city: 'San Francisco',
    hours: '06:00 AM - 08:00 PM',
    latitude: 37.7998,
    longitude: -122.4396,
    driveThru: false,
    mobileOrder: true,
    amenities: ['Reserve Bar', 'Nitro Cold Brew', 'Clover Brewing System', 'Outdoor Seating']
  },
  {
    id: 'store-5',
    name: 'Times Square Central',
    address: '1500 Broadway, New York, NY 10036',
    city: 'New York',
    hours: '05:00 AM - Midnight',
    latitude: 40.7563,
    longitude: -73.9863,
    driveThru: false,
    mobileOrder: true,
    amenities: ['Nitro Cold Brew', 'Mobile Order Lane', '2 Levels', 'Warmed Food']
  },
  {
    id: 'store-6',
    name: 'Astor Place & Lafayette',
    address: '13 Astor Pl, New York, NY 10003',
    city: 'New York',
    hours: '06:00 AM - 10:00 PM',
    latitude: 40.7303,
    longitude: -73.9917,
    driveThru: false,
    mobileOrder: true,
    amenities: ['Nitro Cold Brew', 'Comfort Loungers', 'Free WiFi']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Eleanor Vance',
    comment: 'The Vanilla Sweet Cream Cold Brew is my daily absolute lifesaver. It is perfectly consistent, smooth, and not overly sugary. The staff at 1st & Pike are consistently amazing!',
    rating: 5,
    location: 'Seattle, WA',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'test-2',
    name: 'Marcus Brody',
    comment: 'I am a huge fan of the mobile order feature! I just walk out of the subway, pop open the app, and my hot Caffè Latte and warmed croissant are waiting at the counter like magic.',
    rating: 5,
    location: 'New York, NY',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'test-3',
    name: 'Sophie Dubois',
    comment: 'The Starbucks Rewards system has saved me so much money. I regularly unlock free handcrafted beverages or get standard whole coffee bags using my accumulated stars! Outstanding program.',
    rating: 5,
    location: 'Chicago, IL',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150'
  }
];
