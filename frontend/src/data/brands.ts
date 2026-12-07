export interface BrandInfo {
  slug: string;
  name: string;
  origin: string;
  bestKnownFor: string;
  tagline: string;
  description: string;
  features: string[];
}

export const BRANDS: BrandInfo[] = [
  {
    slug: "elf-bar",
    name: "Elf Bar / EBCREATE",
    origin: "USA / Global",
    bestKnownFor: "BC5000, Raya D1, Raya D2, GH23000, Ice King 30K",
    tagline: "World's Most Recognized Disposable Vape Hardware",
    description: "Elf Bar (also branded as EBCREATE in the US) is renowned globally for velvety smooth MTL airflow, ergonomic palm-fit flagon designs, and high-purity nicotine salt flavor profiles.",
    features: ["Dual Mesh Coil Technology", "Anticounterfeit Holographic QR System", "Type-C Fast Rechargeability", "Rich Fruit & Ice Formulations"],
  },
  {
    slug: "lost-mary",
    name: "Lost Mary",
    origin: "UK / Global",
    bestKnownFor: "MT15000 Turbo, Nera FullView 70000, OS5000",
    tagline: "Ultra-Premium Flavor Profiling & Dynamic HD Displays",
    description: "Lost Mary sets the standard for high-wattage disposable performance with Turbo Boost power switches, cosmic galaxy displays, and transparent visible juice chambers.",
    features: ["Turbo Dual-Wattage Switch (11W / 22W)", "Galaxy Smart Battery & Juice Display", "Transparent ViewPod Liquid Window", "Signature Intense Flavor Saturation"],
  },
  {
    slug: "yuoto",
    name: "Yuoto",
    origin: "Dubai / Middle East",
    bestKnownFor: "Yuoto Thanos 5000, Yuoto Digi 15000, Luscious",
    tagline: "Middle East's #1 Longest Lasting Disposable Brand",
    description: "Yuoto devices are engineered for daily durability, robust throat hit, and generous e-liquid reservoirs with digital battery indicators.",
    features: ["15,000 Puffs Massive Capacity", "Smart LED Numeric Display", "Food-Grade Ergonomic Mouthpiece", "Heavy-Duty Battery Cells"],
  },
  {
    slug: "geek-bar",
    name: "Geek Bar",
    origin: "By Geekvape",
    bestKnownFor: "Geek Bar Burj 80000 Puffs, Pulse 15000",
    tagline: "Engineering Excellence Powered by Geekvape",
    description: "From the world leaders in vaping hardware Geekvape, Geek Bar delivers industry-first features like adjustable Ice Airflow dials, monumental 80,000 puff capacities, and spacecraft-grade ergonomics.",
    features: ["Adjustable Ice Control Dial", "Monumental 80,000 Puffs Lifespan", "Dual Core Power Management", "VPU Pulse Heating Tech"],
  },
  {
    slug: "uwell",
    name: "Uwell Caliburn",
    origin: "Global",
    bestKnownFor: "Caliburn A2, Caliburn G3, Caliburn GK3, Caliburn A3S",
    tagline: "The Undisputed King of Refillable Pod Systems",
    description: "Uwell's patented Pro-FOCS flavor adjustment technology makes the Caliburn series the most respected refillable open pod system among connoisseurs and ex-smokers in Delhi.",
    features: ["Pro-FOCS Flavor Restoration Tech", "Top-Fill Leak-Proof Cartridges", "Ultra-Lightweight Aircraft Aluminum", "Cost-Effective Daily Running"],
  },
  {
    slug: "iget",
    name: "IGET",
    origin: "Australia / Global",
    bestKnownFor: "IGET Moon 5000, IGET Bar 3500, IGET Move B50000",
    tagline: "Robust Aluminum Shells & Punchy Throat Hit",
    description: "IGET is famous for solid build quality, tactile finishes, and crisp cooling mints and citrus profiles that resist leaking even in Delhi's high summer heat.",
    features: ["Sturdy Metal Body Shell", "Crisp Clean Airflow Draw", "Zero Leak Coil Chamber", "Long-Lasting High Purity Cells"],
  },
  {
    slug: "arabisk",
    name: "Arabisk",
    origin: "Dubai / Gulf",
    bestKnownFor: "Arabisk 40K Puffs, Shisha Series",
    tagline: "Authentic Middle Eastern Double Apple & Shisha Flavors",
    description: "Tailored for lovers of authentic Arabic shisha and exotic fruit blends, Arabisk offers massive 40,000 puff counts and rich cloud production.",
    features: ["Authentic Double Apple Profile", "Mesh Heating Element", "Type-C Fast Recharging", "Smooth Velvet Draw"],
  },
  {
    slug: "vgod",
    name: "VGod",
    origin: "California, USA",
    bestKnownFor: "Cubano Tobacco, Dry Tobacco, Luscious Salt, Iced Mango",
    tagline: "California's Premier Handcrafted Nicotine Salt E-Liquids",
    description: "VGod nicotine salts are globally recognized as the gold standard in premium tobacco, menthol, and fruit salt formulations, bottled in child-resistant 30ml bottles.",
    features: ["USP Grade Premium Ingredients", "Rich Authentic Cigar Tobacco Notes", "Ultra-Smooth Salt Nicotine Hit", "Available in 25mg & 50mg"],
  },
  {
    slug: "nasty-juice",
    name: "Nasty Juice",
    origin: "Malaysia",
    bestKnownFor: "Cush Man Mango, Bad Blood, Slow Blow, Trap Queen",
    tagline: "Award-Winning Low-Mint Exotic Fruit E-Liquids",
    description: "Nasty Juice is legendary for its Cush Man mango series and signature low-mint cooling effect that delivers unmatched fruity refreshment.",
    features: ["Award-Winning Fruit Blends", "Signature Low-Mint Throat Coolness", "Consistent Flavor Profile", "Ideal for Refillable Pods"],
  },
  {
    slug: "dinner-lady",
    name: "Dinner Lady",
    origin: "United Kingdom",
    bestKnownFor: "Lemon Tart, Strawberry Macaroon, Blackberry Crumble",
    tagline: "World's Most Celebrated UK Dessert Nic Salts",
    description: "Dinner Lady's iconic Lemon Tart has won over 50 international vaping awards for its rich lemon curd, meringue, and pastry crust flavor balance.",
    features: ["Authentic UK Manufacturing", "Over 50 International Awards", "Rich Dessert & Bakery Aromas", "Smooth Salt Formulation"],
  },
  {
    slug: "smok",
    name: "SMOK",
    origin: "Global",
    bestKnownFor: "SMOK Nord series, Novo series, RPM Coils",
    tagline: "High-Performance Pod Mods & Replacement Coils",
    description: "SMOK offers versatility across tight MTL and direct-to-lung cloud production, supported by a massive ecosystem of interchangeable mesh coils.",
    features: ["Interchangeable RPM Mesh Coils", "Adjustable Airflow & Wattage", "Durable Zinc-Alloy Frames", "Versatile Daily Vaping"],
  },
  {
    slug: "vaporesso",
    name: "Vaporesso",
    origin: "Global",
    bestKnownFor: "XROS 3, XROS 4, Gen PT60, Luxe Series",
    tagline: "Precision Corex Heating Tech & Sleek Aesthetics",
    description: "Vaporesso's Corex mesh tech and SSS leak-resistant pods have made the XROS series one of the top-rated open pod systems worldwide.",
    features: ["Corex Heating Tech for 50% Longer Coil Life", "SSS Leak-Resistant Architecture", "Precision Airflow Slider", "Pulse Mode Power Boost"],
  },
  {
    slug: "iqos",
    name: "IQOS ILUMA",
    origin: "Switzerland / Global",
    bestKnownFor: "IQOS ILUMA i Prime, ILUMA i One Slate Blue, Moss Green, Neon Edition",
    tagline: "Next-Generation Bladeless Smartcore Induction Heated Tobacco",
    description: "IQOS ILUMA uses revolutionary bladeless Smartcore Induction technology to heat TEREA tobacco sticks cleanly without burning, ash, or blade cleaning.",
    features: ["Bladeless Smartcore Induction", "AutoStart & FlexPuff Tech", "Zero Ash & Zero Blade Cleaning", "100% Sealed Imported Kits"],
  },
  {
    slug: "al-fakher",
    name: "Al Fakher",
    origin: "UAE / Global",
    bestKnownFor: "Crown Bar 40K MegaMax, Double Apple Shisha Disposable",
    tagline: "World-Famous Shisha Heritage in High-Puff Disposables",
    description: "Al Fakher brings decades of authentic Middle Eastern shisha craftsmanship into sleek, rechargeable 40,000 puff DTL/MTL disposable vapes.",
    features: ["Authentic Shisha Double Apple", "40,000 Puffs MegaMax", "Direct-to-Lung Smooth Draw", "Type-C Fast Charging"],
  },
];

export function getBrandBySlug(slug: string): BrandInfo | undefined {
  return BRANDS.find((b) => b.slug === slug);
}
