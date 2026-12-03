/**
 * Products & Store Data for Frontend
 * 100% Unique, SEO-Engineered for "Vape Shop Delhi" & Hyperlocal Delhi NCR Delivery
 */

export const STORE_INFO = {
  name: "Vape Shop Delhi",
  brandName: "Vape Shop Delhi",
  cityTag: "IN DELHI",
  domain: "www.vapeshop-delhi.com",
  phone: "+91 77422 43176",
  whatsappNumber: "917742243176",
  whatsappUrl: "https://wa.me/917742243176",
  email: "orders@vapeshop-delhi.com",
  city: "Delhi",
  address: "Connaught Place / South Extension, New Delhi, Delhi 110001",
};

export const CATEGORIES = [
  { id: "disposables", name: "Disposable Vapes", slug: "disposable-vapes", count: 32 },
  { id: "pod-systems", name: "Pod Systems & Kits", slug: "pod-systems", count: 12 },
  { id: "e-liquids", name: "Nic Salts & E-Liquids", slug: "e-liquids", count: 2 },
  { id: "coils-pods", name: "Replacement Coils & Pods", slug: "coils-pods", count: 1 },
];

export const PRODUCTS = [
  {
    id: "p-ebcreate-bc5000-us-edition",
    slug: "ebcreate-bc5000-disposable-pod-device-us-edition",
    aliasSlugs: [
      "ebcreate-bc5000",
      "eb-create-bc5000",
      "ebdesign-bc5000",
      "elf-bar-bc5000-us-edition",
      "bc5000-disposable",
      "bc5000-us-edition",
    ],
    name: "EBCREATE BC5000 Disposable Pod Device (US Edition)",
    subtitle: "5,000 Puffs | Dual Mesh Coil | 650mAh Rechargeable | US Edition",
    storeLocation: "Vape Shop Delhi",
    brand: "EBCREATE",
    category: "disposable-vapes",
    price: 1350,
    originalPrice: 1800,
    rating: 4.8,
    reviewsCount: 340,
    soldCount: "2.3k+",
    badge: "US Edition Best Seller",
    puffs: 5000,
    features: [
      { text: "5,000 Pure Puffs", icon: "battery" },
      { text: "Dual Mesh Coil", icon: "diamond" },
      { text: "Ergonomic Flagon Shape", icon: "leaf" },
      { text: "Type-C Rechargeable", icon: "cloud" },
    ],
    description: "The genuine EBCREATE (formerly Elf Bar) BC5000 US Edition is celebrated for its dual mesh coil architecture that preserves rich flavor from the initial puff to the final drop. Its ergonomic flagon silhouette fits effortlessly into any pocket, making it the most trusted daily disposable device for Delhi vapers seeking authentic taste and reliable vapor production.",
    productDetails: [
      "100% Genuine factory-sealed unit with scratch-off anti-counterfeit QR code for official manufacturer verification",
      "Advanced dual mesh coil setup engineered to prevent dry hits and preserve pure flavor saturation",
      "Integrated 650mAh high-drain battery with Type-C rapid charging port for zero downtime",
      "Pocket-friendly matte finish with contrasting pastel colors and ergonomic draw mouthpiece",
      "Guaranteed 30 to 60-minute express courier delivery across South Delhi, Central Delhi, West Delhi, and NCR with Doorstep UPI",
    ],
    flavors: [
      "Blue Razz Ice",
      "Peach Mango Watermelon",
      "Tropical Rainbow Blast",
      "Watermelon Ice",
      "Strawberry Kiwi",
      "Miami Mint",
      "Cranberry Grape",
      "Sakura Grape",
      "Strawberry Banana",
      "Triple Berry Ice",
    ],
    specifications: {
      "Puff Count": "Up to 5,000 Puffs",
      "E-Liquid Capacity": "9.5ml Pre-Filled",
      "Battery Capacity": "650mAh Rechargeable",
      "Charging Port": "Type-C Fast Charging",
      "Coil Type": "Dual Mesh Coil System",
      "Nicotine Strength": "50mg (5%)",
      "Edition": "Official US Edition",
    },
    inStock: true,
    image: "/products/ebcreate-bc5000-disposable-pod-device.webp",
  },
  {
    id: "p-geek-bar-burj-80k",
    slug: "geek-bar-burj-80000-disposable-pod-device",
    aliasSlugs: [
      "geek-bar-burj",
      "geekbar-burj",
      "geek-bar-burj-80k",
      "geekbar-burj-80000",
      "geek-bar-80k",
      "burj-80k-vape",
    ],
    name: "Geek Bar Burj 80000 Disposable Vape",
    subtitle: "80,000 Puffs | Ice Airflow Control | Burj Tower Architecture | Type-C",
    storeLocation: "Vape Shop Delhi",
    brand: "GEEK BAR",
    category: "disposable-vapes",
    price: 4000,
    originalPrice: 5200,
    rating: 5.0,
    reviewsCount: 380,
    soldCount: "1.9k+",
    badge: "80K Puffs Monster",
    puffs: 80000,
    features: [
      { text: "Up to 80,000 Puffs", icon: "battery" },
      { text: "Ice Airflow Control", icon: "diamond" },
      { text: "Futuristic Burj Design", icon: "leaf" },
      { text: "Type-C Fast Charging", icon: "cloud" },
    ],
    description: "Setting a new milestone in disposable technology, the Geek Bar Burj 80000 delivers up to 80,000 long-lasting puffs inside a tower-inspired architectural body. Featuring an innovative Ice Airflow Control dial, you can customize the cooling intensity from subtle menthol to an arctic freeze, making it the ultimate device for discerning vapers across Delhi NCR.",
    productDetails: [
      "Official Geek Bar flagship device with verified holographic scratch security code",
      "Massive 80,000 puff reservoir delivering weeks of uninterrupted premium vaping enjoyment",
      "Patented Ice Airflow Control dial allowing real-time adjustment of cooling level and vapor density",
      "Illuminated futuristic body equipped with smart LED indicators for battery life and e-juice status",
      "Express 30–60 min courier dispatch across Connaught Place, Saket, Hauz Khas, Dwarka, and Rohini with UPI & Express Delivery",
    ],
    flavors: [
      "Strawberry Ice",
      "Blue Razz Ice",
      "Miami Mint",
      "Watermelon Ice",
      "Sour Apple Ice",
      "Triple Berry Ice",
      "Peach Mango Watermelon",
      "Cherry Bomb",
      "Grape Ice",
      "Dragon Melon",
    ],
    specifications: {
      "Puff Count": "Up to 80,000 Puffs",
      "Airflow": "Adjustable Ice Airflow Control System",
      "Battery": "High-Capacity Rechargeable Battery",
      "Charging Port": "Type-C Fast Charging",
      "Nicotine Strength": "50mg (5%)",
      "Design": "Architectural Burj Tower Profile with LED Display",
    },
    inStock: true,
    image: "/products/geek-bar-burj-80000-disposable-vape.webp",
  },
  {
    id: "p-yuoto-digi-15000",
    slug: "yuoto-digi-15000-disposable-pod-device",
    aliasSlugs: [
      "yuoto-digi-15000",
      "yuoto-digi-15k",
      "yuoto-15000",
      "yuoto-digi",
      "yuoto-15k",
      "yuoto-double-apple",
    ],
    name: "Yuoto Digi 15000 Disposable Vape",
    subtitle: "15,000 Puffs | Smart Digital Screen | Dual Mesh Coil | Type-C",
    storeLocation: "Vape Shop Delhi",
    brand: "Yuoto",
    category: "disposable-vapes",
    price: 1900,
    originalPrice: 2500,
    rating: 4.8,
    reviewsCount: 220,
    soldCount: "1.1k+",
    badge: "15K Puffs",
    puffs: 15000,
    features: [
      { text: "Up to 15,000 Puffs", icon: "battery" },
      { text: "Smart Digital Screen", icon: "diamond" },
      { text: "Dual Mesh Coil", icon: "leaf" },
      { text: "Type-C Rechargeable", icon: "cloud" },
    ],
    description: "The Yuoto Digi 15000 combines convenience and smart technology with a high-definition digital screen that monitors real-time battery and e-liquid levels. Engineered with dual mesh heating coils, it delivers ultra-consistent vapor output and authentic fruit profiles like Double Apple and Grape Ice, favored by adult smokers transitioning to vaping across Delhi.",
    productDetails: [
      "100% Genuine Yuoto product backed by anti-counterfeit holographic verification QR code",
      "Smart HD digital screen displaying precise battery percentage and real-time juice volume",
      "Dual mesh coil heating core ensuring intense flavor extraction with zero spitback or burnt taste",
      "Durable 650mAh rechargeable battery cell with fast Type-C charging support",
      "Doorstep 30–60 min delivery in South Delhi, Central Delhi, West Delhi & Gurgaon border with Doorstep UPI",
    ],
    flavors: [
      "Double Apple",
      "Grape Ice",
      "Blueberry Ice",
      "Watermelon Ice",
      "Strawberry Kiwi Ice",
      "Mango Ice",
      "Peach Ice",
      "Mint Ice",
      "Energy Drink",
      "Strawberry Watermelon",
    ],
    specifications: {
      "Puff Count": "Up to 15,000 Puffs",
      "Display": "Smart Digital Screen (Battery & Liquid Indicator)",
      "Battery Capacity": "650mAh Rechargeable",
      "Charging Port": "Type-C Fast Charging",
      "Coil Type": "Dual Mesh Coil",
      "Nicotine Strength": "50mg (5%)",
    },
    inStock: true,
    image: "/products/yuoto-digi-15000-disposable-vape.webp",
  },
  {
    id: "p-geekvape-q-cartridge-3pack",
    slug: "geekvape-q-replacement-pod-cartridge-pack-of-3",
    aliasSlugs: [
      "geekvape-q-pod",
      "geekvape-q-cartridge",
      "geekvape-q-pods",
      "sonder-q-pods",
      "wenax-q-pods",
      "aegis-q-pods",
    ],
    name: "Geekvape Q Replacement Pod Cartridges (Pack of 3)",
    subtitle: "2ml Capacity | Built-In Mesh Coil | Side-Fill | Pack of 3",
    storeLocation: "Vape Shop Delhi",
    brand: "GEEKVAPE",
    category: "coils-pods",
    price: 1550,
    originalPrice: 1999,
    rating: 4.9,
    reviewsCount: 240,
    soldCount: "1.2k+",
    badge: "Pack of 3",
    features: [
      { text: "3 Pods Per Pack", icon: "diamond" },
      { text: "Integrated Mesh Coil", icon: "leaf" },
      { text: "2ml E-Liquid Capacity", icon: "cloud" },
      { text: "Leak-Proof Side Fill", icon: "battery" },
    ],
    description: "Official Geekvape Q Pod Cartridges (3-Pack) engineered for Sonder Q, Wenax Q, and Aegis Q devices. Crafted with precision mesh heating wires and medical-grade PCTG material, these replacement pods deliver leak-resistant operation and long coil longevity for nicotine salt e-liquid lovers throughout Delhi.",
    productDetails: [
      "100% Original Geekvape replacement cartridges with scratch-off authenticity code",
      "Pack contains 3 individually sealed replacement pods in factory blister packaging",
      "Integrated micro-mesh coils providing crisp flavor reproduction and extended pod longevity",
      "Universal fit for Geekvape Sonder Q, Wenax Q, Aegis Q (AQ), and Digi-Q pod kits",
      "Express 30–60 minute courier delivery across South Delhi, Dwarka, CP, and Rohini with Doorstep UPI",
    ],
    flavors: [
      "0.6Ω Mesh Pod (18-25W - RDL)",
      "0.8Ω Mesh Pod (12-18W - MTL/RDL)",
      "1.2Ω Mesh Pod (8-12W - Tight MTL)",
    ],
    specifications: {
      "Capacity": "2.0ml",
      "Quantity": "3 Pods per Pack",
      "Filling Type": "Top Snap-Off / Side Fill with Silicone Seal",
      "Coil Resistance": "0.6Ω / 0.8Ω / 1.2Ω Mesh",
      "Device Compatibility": "Geekvape Sonder Q, Wenax Q, Aegis Q (AQ), Digi Q",
      "Origin": "Official Geekvape Import",
    },
    inStock: true,
    image: "/products/geekvape-q-replacement-pod-cartridge-3pcs.webp",
  },
  {
    id: "p-elfliq-ice-king-nic-salts",
    slug: "elfliq-ice-king-nic-salts-premium-e-liquid",
    aliasSlugs: [
      "elfliq-ice-king",
      "elfliq-nic-salts",
      "elfliq-iced-mint",
      "elfliq-e-liquid",
      "elf-bar-elfliq",
      "elfliq-salts",
    ],
    name: "Elfliq Ice King Nic Salts Premium E-Liquid",
    subtitle: "Official Elf Bar Nic Salts | Ultra-Cooling Ice King Series | 30ml",
    storeLocation: "Vape Shop Delhi",
    brand: "ELFLIQ",
    category: "e-liquids",
    price: 1550,
    originalPrice: 1999,
    rating: 4.9,
    reviewsCount: 195,
    soldCount: "980+",
    badge: "Ice King Series",
    features: [
      { text: "Official Elf Bar Nic Salts", icon: "diamond" },
      { text: "Ice King Sub-Zero Chill", icon: "leaf" },
      { text: "Ultra-Smooth Throat Hit", icon: "battery" },
      { text: "Ideal for Refillable Pods", icon: "cloud" },
    ],
    description: "The Ice King edition from Elfliq represents Elf Bar's signature flavor concentrates fortified with an extra-cooling sub-zero icy blast. Specifically balanced in a 50/50 VG/PG formulation, this premium nicotine salt delivers velvety throat hits and authentic disposable vape flavor in all refillable pod systems.",
    productDetails: [
      "100% Genuine Elfliq by Elf Bar with official holographic scratch security label",
      "Ice King sub-zero chilling profile bringing top-tier disposable taste to refillable pods",
      "Perfect 50VG / 50PG viscosity formulated for smooth wicking without coil flooding or leaks",
      "Safety-sealed 30ml Chubby Gorilla bottle with child-proof locking cap",
      "Same-day express delivery in Delhi NCR with Doorstep UPI & Express Delivery options",
    ],
    flavors: [
      "Iced Mint",
      "Blue Razz Ice",
      "Watermelon Ice",
      "Kiwi Passion Fruit Guava",
      "Triple Mango Ice",
      "Spearmint",
      "Blueberry Sour Raspberry",
      "Pink Lemonade",
      "Strawberry Kiwi Ice",
      "Cola Ice",
    ],
    specifications: {
      "Bottle Size": "30ml Chubby Gorilla Bottle",
      "Nicotine Type": "Premium Nicotine Salts",
      "Nicotine Strength": "30mg / 50mg",
      "VG/PG Ratio": "50VG / 50PG",
      "Device Compatibility": "All Refillable Pod Systems & MTL Kits",
      "Origin": "Official Elf Bar Import",
    },
    inStock: true,
    image: "/products/elfliq-ice-king-nic-salts.webp",
  },
  {
    id: "p-al-fakher-crown-bar-40k",
    slug: "al-fakher-crown-bar-40k-megamax-disposable-pod",
    aliasSlugs: [
      "al-fakher-crown-bar-40k",
      "crown-bar-40k",
      "crown-bar-megamax",
      "al-fakher-40k",
      "al-fakher-megamax-40000",
      "crown-bar-40000",
    ],
    name: "Al Fakher Crown Bar 40K MegaMax Disposable Vape",
    subtitle: "40,000 Puffs | Dual Mesh Coil | Digital Display | Shisha Experience",
    storeLocation: "Vape Shop Delhi",
    brand: "AL FAKHER",
    category: "disposable-vapes",
    price: 3150,
    originalPrice: 4200,
    rating: 4.9,
    reviewsCount: 290,
    soldCount: "1.5k+",
    badge: "40K MegaMax",
    puffs: 40000,
    features: [
      { text: "Up to 40,000 Puffs", icon: "battery" },
      { text: "Dual Mesh Coil", icon: "diamond" },
      { text: "Smart Digital Dual Display", icon: "leaf" },
      { text: "Authentic Shisha Taste", icon: "cloud" },
    ],
    description: "The Al Fakher Crown Bar 40K MegaMax captures the legendary tradition of Middle Eastern shisha in a high-capacity disposable vape. Offering up to 40,000 thick, flavorful puffs, a direct-to-lung (DTL) shisha draw, and a smart dual digital screen, it is the premier choice for hookah lovers in South Delhi, Central Delhi, and across Delhi NCR.",
    productDetails: [
      "100% Authentic Al Fakher device with anti-counterfeit QR security authentication",
      "Giant 40,000 puff capacity engineered for an authentic cloud-dense DTL shisha experience",
      "Specialized dual mesh coil providing voluminous vapor and world-famous Two Apple flavor",
      "Smart digital display screen indicating precise battery charge and remaining e-liquid %",
      "Express 30–60 min doorstep delivery with Doorstep UPI across all Delhi zones",
    ],
    flavors: [
      "Mango Pineapple",
      "Two Apple",
      "Lush Ice",
      "Grape Mint",
      "Berry Ice",
      "Peach Ice",
      "Gum Mint",
      "Blueberry Ice",
      "Magic Love",
      "Cherry Fiesta",
      "Lucid Dream",
      "Strawberry Punch",
    ],
    specifications: {
      "Puff Count": "Up to 40,000 Puffs",
      "Coil Type": "Advanced Dual Mesh Coil",
      "Display": "Digital Screen (Battery & E-Liquid %)",
      "Vaping Style": "DTL (Direct-to-Lung) Shisha Style",
      "Charging Port": "Type-C Rechargeable",
      "Nicotine Strength": "50mg (5%)",
    },
    inStock: true,
    image: "/products/al-fakher-crown-bar-40k-megamax-disposable.webp",
  },
  {
    id: "p-geekbar-clr-25k-50k",
    slug: "geek-bar-clr-25000-50000-disposable-pod-device",
    aliasSlugs: [
      "geek-bar-clr",
      "geekbar-clr",
      "geek-bar-clr-25k",
      "geek-bar-clr-50k",
      "geekbar-clr-50k",
      "geek-bar-clr-disposable",
    ],
    name: "Geek Bar CLR 25K / 50K Disposable Pod Device",
    subtitle: "25,000 to 50,000 Puffs | 800mAh Battery | Dual Modes | Type-C",
    storeLocation: "Vape Shop Delhi",
    brand: "GEEK BAR",
    category: "disposable-vapes",
    price: 3200,
    originalPrice: 4200,
    rating: 4.9,
    reviewsCount: 310,
    soldCount: "1.7k+",
    badge: "25K/50K Puffs",
    puffs: 50000,
    features: [
      { text: "Up to 50,000 Puffs", icon: "battery" },
      { text: "800mAh Rechargeable Battery", icon: "diamond" },
      { text: "Dual Power & Flavor Modes", icon: "leaf" },
      { text: "Type-C Fast Charging", icon: "cloud" },
    ],
    description: "The Geek Bar CLR introduces a crystal-clear aesthetic combined with dual-engine performance. Choose between 25,000 high-wattage Boost puffs or up to 50,000 ultra-smooth Regular puffs. Powered by an 800mAh battery and a high-definition LED interface, this cutting-edge device sets the standard for modern disposable vaping in Delhi.",
    productDetails: [
      "100% Genuine Geek Bar hardware with official scratch verification code",
      "Dual wattage performance toggle: 25K Boost Mode for thick clouds / 50K Regular Mode for longevity",
      "Heavy-duty 800mAh rechargeable lithium cell supporting rapid Type-C charging",
      "Transparent cybernetic shell design featuring real-time battery and juice percentage display",
      "Prompt 30–60 minute courier delivery in Delhi with doorstep Doorstep UPI and UPI",
    ],
    flavors: [
      "Blue Rancher",
      "Triple Berry Ice",
      "Miami Mint",
      "Sour Gush",
      "Pineapple Savers",
      "Amazon Lemonade",
      "Cool Mint",
      "Peach Berry",
      "Blue Razz Ice",
      "Watermelon Ice",
      "Sour Apple Ice",
      "White Gummy",
      "Banana Ice",
      "Sour Strawberry",
      "Strazz",
    ],
    specifications: {
      "Puff Count": "Up to 50,000 Puffs (25K Boost / 50K Regular)",
      "Battery Capacity": "800mAh Rechargeable",
      "Charging Port": "Type-C Fast Charging",
      "Modes": "Dual Power / Flavor Modes",
      "Nicotine Strength": "50mg (5%)",
      "Display": "Smart LED Status Indicator",
    },
    inStock: true,
    image: "/products/geek-bar-clr-25k-50k-disposable-pod-device.webp",
  },
  {
    id: "p-lost-mary-nera-fullview-70k",
    slug: "lost-mary-nera-fullview-70000-disposable-kit",
    aliasSlugs: [
      "lost-mary-nera-fullview",
      "lost-mary-nera-70k",
      "lost-mary-70k",
      "lost-mary-nera-fullview-kit",
      "lost-mary-70000",
      "nera-fullview-70k",
    ],
    name: "Lost Mary Nera FullView 70000 Disposable Kit",
    subtitle: "70,000 Puffs | Visible E-Liquid Level | Multi-Pod FullView Kit",
    storeLocation: "Vape Shop Delhi",
    brand: "LOST MARY",
    category: "disposable-vapes",
    price: 3300,
    originalPrice: 4600,
    rating: 4.9,
    reviewsCount: 275,
    soldCount: "1.4k+",
    badge: "70K Puffs",
    puffs: 70000,
    features: [
      { text: "Up to 70,000 Puffs", icon: "battery" },
      { text: "Visible E-Liquid Level", icon: "diamond" },
      { text: "FullView Clear Pods", icon: "leaf" },
      { text: "Type-C Fast Charging", icon: "cloud" },
    ],
    description: "The Lost Mary Nera FullView 70000 redefines user convenience with its crystal-clear transparent tank that reveals your exact e-liquid level at all times. Delivering an immense 70,000 puff capacity powered by a cosmic LED starry battery core, this device completely removes the guesswork from daily vaping.",
    productDetails: [
      "100% Authentic Lost Mary product featuring tamper-proof factory scratch QR code",
      "Record-setting 70,000 puff output equipped with modular transparent viewing cartridges",
      "FullView clear reservoir ensuring you never suffer a surprise dry hit",
      "Starry-sky illumination battery body with intelligent Type-C fast charging system",
      "Rapid 30 to 60-min express courier delivery across South Delhi, Central Delhi & NCR with Doorstep UPI",
    ],
    flavors: [
      "Miami Mint",
      "Pineapple Passion Orange",
      "Rocket Freeze",
      "Scary Berry",
      "Sour Apple Ice",
      "Blue Razz Ice",
      "Watermelon Ice",
      "Pomegranate Blast",
      "Pink Lemonade",
    ],
    specifications: {
      "Puff Count": "Up to 70,000 Puffs",
      "Tank Type": "FullView Transparent Visible Tank",
      "Battery Capacity": "Rechargeable Starry Core",
      "Charging Port": "Type-C Fast Charging",
      "Coil Type": "Multi-Mesh Flavor Coil",
      "Nicotine Strength": "50mg (5%)",
    },
    inStock: true,
    image: "/products/lost-mary-nera-fullview-70000-disposable-kit.webp",
    cardImage: "/products/lost-mary-nera-fullview-70000-disposable-kit.webp",
    themeGradient: "from-purple-300 via-pink-200 to-indigo-100",
  },
  {
    id: "p-voopoo-drag-h40-pro",
    slug: "voopoo-drag-h40-pro-pod-mod-kit",
    aliasSlugs: [
      "voopoo-drag-h40-pro",
      "drag-h40-pro",
      "voopoo-drag-h40",
      "drag-h40",
      "voopoo-h40-pro",
    ],
    name: "VOOPOO Drag H40 Pro Pod Mod Kit",
    subtitle: "40W Max Output | 1500mAh Battery | PnP Coil Platform | 360° Airflow",
    storeLocation: "Vape Shop Delhi",
    brand: "VOOPOO",
    category: "pod-systems",
    price: 4500,
    originalPrice: 6200,
    rating: 4.9,
    reviewsCount: 185,
    soldCount: "750+",
    badge: "Pro Edition",
    puffs: null,
    features: [
      { text: "40W Max Output", icon: "cloud" },
      { text: "1500mAh Battery", icon: "battery" },
      { text: "PnP Coil Platform", icon: "diamond" },
      { text: "360° Adjustable Airflow", icon: "leaf" },
    ],
    description: "The VOOPOO Drag H40 Pro is a powerhouse pod mod offering adjustable wattage up to 40W in a compact, leather-wrapped zinc alloy body. Equipped with a built-in 1500mAh battery and compatible with VOOPOO's renowned PnP coil series, it provides dense vapor clouds and crisp flavor for both DTL and MTL vaping enthusiasts in Delhi.",
    productDetails: [
      "100% Genuine VOOPOO kit with official anti-counterfeit scratch-off serial code",
      "Robust 40W adjustable power output with SMART and RBA firing modes",
      "Built-in 1500mAh rechargeable lithium battery with fast Type-C charging port",
      "Stepless 360° rotational airflow dial for seamless draw resistance customization",
      "Prompt 30 to 60-min delivery to Connaught Place, Saket, Hauz Khas, Dwarka & Rohini with Doorstep UPI",
    ],
    flavors: [
      "Modern Blue (Leather)",
      "Classic Black (Leather)",
      "Gunmetal (Leather)",
      "Carbon Fiber",
      "Snow Blue",
    ],
    specifications: {
      "Max Output": "5W – 40W Adjustable",
      "Battery Capacity": "1500mAh Built-in",
      "Pod Capacity": "5ml PnP II Pod",
      "Coil Compatibility": "VOOPOO PnP Coil Series",
      "Display": "0.54-inch OLED Screen",
      "Charging Port": "Type-C Fast Charging",
    },
    inStock: true,
    image: "/products/voopoo-drag-h40-pro-pod-mod-kit.webp",
    cardImage: "/products/voopoo-drag-h40-pro-pod-mod-kit.webp",
    themeGradient: "from-amber-200 via-yellow-100 to-sky-100",
  },
  {
    id: "p-nasty-juice-saltnic-30ml",
    slug: "nasty-juice-premium-saltnic-30ml",
    aliasSlugs: [
      "nasty-juice-saltnic",
      "nasty-juice-30ml",
      "nasty-salt-nic",
      "nasty-juice",
      "nasty-podmate",
      "nasty-cushman",
    ],
    name: "Nasty Juice Premium Salt Nic 30ML",
    subtitle: "30ML Imported Nic Salt E-Liquid | 35mg / 50mg Strength",
    storeLocation: "Vape Shop Delhi",
    brand: "NASTY JUICE",
    category: "e-liquids",
    price: 1550,
    originalPrice: 1999,
    rating: 4.9,
    reviewsCount: 240,
    soldCount: "1.5k+",
    badge: "Best Seller",
    puffs: null,
    features: [
      { text: "30ML Bottle Capacity", icon: "diamond" },
      { text: "50mg & 35mg Nic Salt", icon: "battery" },
      { text: "Award-Winning Flavors", icon: "leaf" },
      { text: "Smooth Throat Hit", icon: "cloud" },
    ],
    description: "Imported directly from Malaysia, Nasty Juice Salt Nic is world-famous for its exotic low-mint fruity flavor blends, led by the iconic Cush Man ripe mango. Formulated with premium USP-grade nicotine salts and a balanced 50/50 VG/PG ratio, it delivers rapid nicotine absorption with smooth throat comfort in all refillable pod devices across Delhi NCR.",
    productDetails: [
      "100% Genuine imported Nasty Juice with holographic scratch verification badge",
      "World-famous award-winning mango and citrus formulations with signature subtle mint cooling",
      "Optimized 50VG / 50PG ratio delivering quick coil wicking and leak-free performance",
      "Authentic 30ML chubby squeeze bottle with tamper-proof seal and narrow dropper tip",
      "Express 30–60 min doorstep courier dispatch in Delhi with Doorstep UPI & Express Delivery",
    ],
    flavors: [
      "Mango Cush Man",
      "Watermelon Ice (PodMate)",
      "Pineapple Lemonade (Slow Blow)",
      "Grape & Mixed Berries (PodMate)",
      "Peach Lemonade (PodMate)",
      "Red Rage (PodMate)",
      "Mango Ice (PodMate)",
      "Mango Grape (Cush Man)",
      "Vanilla Tobacco (Silver Blend)",
      "Fine Bronze Tobacco",
    ],
    specifications: {
      "Bottle Size": "30ml Squeeze Bottle",
      "Nicotine Strengths": "35mg / 50mg Nicotine Salts",
      "VG/PG Ratio": "50VG / 50PG",
      "Origin": "Kuala Lumpur, Malaysia (Factory Import)",
      "Device Compatibility": "All MTL Pod Systems (Caliburn, XROS, Sonder)",
    },
    inStock: true,
    image: "/products/nasty-juice-premium-saltnic-30ml.webp",
    cardImage: "/products/nasty-juice-premium-saltnic-30ml.webp",
    themeGradient: "from-amber-300 via-orange-200 to-yellow-100",
  },
  {
    id: "p-juul-starter-kit",
    slug: "juul-starter-kit-with-4-pods",
    aliasSlugs: [
      "juul-starter-kit",
      "juul-device-kit",
      "juul-kit",
      "juul-vape-kit",
      "juul-pod-kit",
      "juul-delhi",
    ],
    name: "JUUL Starter Kit (Device + 4 Pods)",
    subtitle: "JUUL Device | USB Charging Dock | 4 Pod Multipack 5% Strength",
    storeLocation: "Vape Shop Delhi",
    brand: "JUUL",
    category: "pod-systems",
    price: 2500,
    originalPrice: 3200,
    rating: 4.9,
    reviewsCount: 260,
    soldCount: "1.2k+",
    badge: "Best Seller",
    puffs: null,
    features: [
      { text: "Original JUUL Device", icon: "diamond" },
      { text: "Magnetic USB Charger", icon: "battery" },
      { text: "Includes 4 Pod Multipack (5%)", icon: "leaf" },
      { text: "Draw-Activated No Buttons", icon: "cloud" },
    ],
    description: "The classic JUUL Starter Kit represents the pinnacle of discreet, minimalist vaping. Featuring a featherweight pen form factor, buttonless draw-activated firing, and proprietary temperature regulation, this complete starter bundle includes the rechargeable device, magnetic USB charger, and an authentic 4-pod multipack (5% strength).",
    productDetails: [
      "100% Original factory-sealed JUUL kit with authentic serial number packaging",
      "Complete set: 1x JUUL Rechargeable Device, 1x Magnetic USB Charger, 4x Pre-filled Pods (50mg)",
      "Zero buttons, switches, or complicated settings; simply insert a pod and inhale",
      "Discreet pocket size ideal for working professionals and frequent commuters in Delhi",
      "Instant 30–60 minute courier delivery across South Delhi, Central Delhi, and NCR with Doorstep UPI",
    ],
    flavors: [
      "Slate Grey (Includes 4 Pods)",
      "Silver Edition (Includes 4 Pods)",
    ],
    specifications: {
      "Battery Type": "Rechargeable Lithium-Polymer",
      "Charging System": "Magnetic USB Charging Dock",
      "Activation": "Draw-Activated Automatic Switch",
      "Included Pods": "4 Pre-filled JUULpods (5.0% Nicotine)",
      "Temperature Control": "Smart Microcontroller Regulation",
    },
    inStock: true,
    image: "/products/juul-starter-kit-with-4-pods.webp",
    cardImage: "/products/juul-starter-kit-with-4-pods.webp",
    themeGradient: "from-stone-300 via-neutral-200 to-zinc-100",
  },
  {
    id: "p-uoto-50000-watermelon-bubblegum",
    slug: "uoto-50000-puffs-disposable-vape",
    aliasSlugs: [
      "yuoto-50000-puffs",
      "uoto-50000",
      "yuoto-50k",
      "uoto-50k",
      "uoto-50000-watermelon-bubblegum",
      "yuoto-50000-disposable",
      "uoto-disposable-50k",
    ],
    name: "Uoto 50000 Puffs Disposable Vape",
    subtitle: "50,000 Puffs | Smart Circular LED Display | Type-C Rechargeable",
    storeLocation: "Vape Shop Delhi",
    brand: "YOUTO",
    category: "disposable-vapes",
    price: 3300,
    originalPrice: 4200,
    rating: 4.9,
    reviewsCount: 205,
    soldCount: "1k+",
    badge: "50K Puffs",
    puffs: 50000,
    features: [
      { text: "Up to 50,000 Puffs", icon: "battery" },
      { text: "Circular Glowing Smart Screen", icon: "diamond" },
      { text: "Smooth Mesh Coil", icon: "cloud" },
      { text: "Type-C Fast Charging", icon: "leaf" },
    ],
    description: "The Uoto 50000 Puffs disposable vape delivers record-breaking longevity with a futuristic circular smart screen that radiates color as you vape. Built with a high-capacity rechargeable battery and a finely tuned mesh heating element, it guarantees dense vapor production and intensely sweet fruit candy flavor profiles for weeks on end.",
    productDetails: [
      "100% Genuine Uoto/Yuoto device backed by official scratch-off security QR label",
      "Massive 50,000 puff reservoir engineered for weeks of dependable daily usage",
      "Futuristic circular smart display monitoring live battery percentage and output",
      "High-efficiency mesh coil delivering rich, flavorful vapor without harshness",
      "Same-day express delivery across Delhi (Saket, Dwarka, CP, Rohini, Aerocity) with Doorstep UPI",
    ],
    flavors: [
      "Watermelon Bubblegum",
      "Blueberry Ice",
      "Strawberry Kiwi",
      "Mango Ice",
      "Grape Mint",
      "Peach Ice",
    ],
    specifications: {
      "Puff Count": "Up to 50,000 Puffs",
      "Display": "Circular Smart LED Digital Screen",
      "Battery Capacity": "High-Capacity Type-C Rechargeable",
      "Coil Type": "Advanced Sub-Ohm Mesh Coil",
      "Nicotine Strength": "50mg (5%)",
      "Charging Port": "Type-C Rapid Charging",
    },
    inStock: true,
    image: "/products/uoto-50000-puffs-disposable-vape.webp",
    cardImage: "/products/uoto-50000-puffs-disposable-vape.webp",
    themeGradient: "from-pink-300 via-rose-200 to-fuchsia-100",
  },
  {
    id: "p-vaporesso-xros-5",
    slug: "vaporesso-xros-5-pod-system-kit",
    aliasSlugs: [
      "vaporesso-xros-5",
      "xros-5",
      "xros-5-pod-kit",
      "vaporesso-xros5",
      "xros5",
      "vaporesso-xros-5-kit",
    ],
    name: "Vaporesso XROS 5 Pod System Kit",
    subtitle: "30W Max Output | COREX 3.0 Tech | 3ML 0.4Ω/0.6Ω Pods | OLED Screen",
    storeLocation: "Vape Shop Delhi",
    brand: "VAPORESSO",
    category: "pod-systems",
    price: 4500,
    originalPrice: 5400,
    rating: 4.9,
    reviewsCount: 230,
    soldCount: "980+",
    badge: "Flagship",
    puffs: null,
    features: [
      { text: "30W Max Output", icon: "cloud" },
      { text: "COREX 3.0 Flavor Tech", icon: "leaf" },
      { text: "Smart HD OLED Display", icon: "diamond" },
      { text: "3ML 0.4Ω & 0.6Ω Pods", icon: "battery" },
    ],
    description: "The Vaporesso XROS 5 is the flagship pod system powered by next-gen COREX 3.0 heating technology, extending pod coil lifespan by 50% while intensifying aroma accuracy. With up to 30W adjustable power, an ultra-crisp OLED display, and full compatibility across the entire XROS pod family, it is widely regarded as the best refillable pod device in Delhi.",
    productDetails: [
      "100% Original Vaporesso hardware with anti-counterfeit holographic verification QR code",
      "Up to 30W customizable power with smart coil resistance detection to prevent accidental burns",
      "Proprietary COREX 3.0 morph-mesh cotton structure delivering richer flavor reproduction",
      "Integrated 1300mAh high-density battery supporting 2A fast Type-C charging (full in 30 mins)",
      "Express 30–60 min courier delivery across South Delhi, Central Delhi & NCR with Doorstep UPI",
    ],
    flavors: [
      "Champagne Gold",
      "Ice Blue",
      "Space Grey",
      "Midnight Black",
      "Emerald Green",
    ],
    specifications: {
      "Max Power Output": "30W Adjustable",
      "Battery Capacity": "1300mAh Built-in",
      "Display": "0.42-inch Crisp OLED Screen",
      "Pod Capacity": "3ml Top-Fill Anti-Leak Pod",
      "Pod Compatibility": "Full XROS Pod Series (0.4Ω, 0.6Ω, 0.8Ω, 1.0Ω, 1.2Ω)",
      "Charging Port": "Type-C 2A Rapid Charging",
    },
    inStock: true,
    image: "/products/vaporesso-xros-5-pod-system-kit.webp",
    cardImage: "/products/vaporesso-xros-5-pod-system-kit.webp",
    themeGradient: "from-emerald-300 via-teal-200 to-green-100",
  },
  {
    id: "p-elfbar-nic-king-30k",
    slug: "elfbar-nic-king-30000-disposable-pod-device",
    aliasSlugs: [
      "elfbar-nic-king-30k",
      "elfbar-nic-king-30000",
      "elfbar-nic-king",
      "elf-bar-nic-king",
      "nic-king-30000",
      "nic-king-30k",
      "elfbar-nic-king-disposable",
    ],
    name: "Elfbar Nic King 30000 Disposable Pod Device",
    subtitle: "30,000 Puffs | 3-Level Nicotine & Airflow Control | Smart Screen",
    storeLocation: "Vape Shop Delhi",
    brand: "ELFBAR",
    category: "disposable-vapes",
    price: 2800,
    originalPrice: 3600,
    rating: 4.9,
    reviewsCount: 215,
    soldCount: "920+",
    badge: "30K Puffs",
    puffs: 30000,
    features: [
      { text: "Up to 30,000 Puffs", icon: "battery" },
      { text: "3-Level Nicotine & Airflow", icon: "diamond" },
      { text: "NORMAL / PLUS / MAX Modes", icon: "cloud" },
      { text: "Type-C Fast Charging", icon: "leaf" },
    ],
    description: "The Elfbar Nic King 30000 introduces a groundbreaking feature: 3-level nicotine delivery and airflow customization (Normal, Plus, and Max modes). Tailor your throat hit from light and breezy to intense and robust. Coupled with a vibrant digital dashboard and up to 30,000 puffs, this device adapts effortlessly to your daily lifestyle.",
    productDetails: [
      "100% Genuine Elfbar hardware with official scratch-off security QR verification",
      "Up to 30,000 puffs featuring three customizable output modes: Normal, Plus, and Max",
      "Adjustable nicotine throat-hit intensity switch for personalized satisfaction",
      "High-contrast smart screen showing live battery life and e-liquid percentage",
      "Doorstep 30–60 min delivery in South Delhi, Central Delhi, West Delhi & NCR with Doorstep UPI",
    ],
    flavors: [
      "Peach Ice",
      "Blackberry Cranberry",
      "Cherry Pomegranate Cranberry",
      "Miami Mint",
      "Mixed Berry",
      "Mango Peach Watermelon",
      "Blue Razz",
      "Strawberry Watermelon",
    ],
    specifications: {
      "Puff Count": "Up to 30,000 Puffs",
      "Modes": "3 Modes (Normal, Plus, Max)",
      "Airflow": "Adjustable Airflow Control",
      "Display": "Digital LED Smart Screen",
      "Battery Capacity": "Rechargeable 700mAh Unit",
      "Charging Port": "Type-C Fast Charging",
    },
    inStock: true,
    image: "/products/elfbar-nic-king-30000-disposable-pod-device.webp",
    cardImage: "/products/elfbar-nic-king-30000-disposable-pod-device.webp",
    themeGradient: "from-blue-300 via-rose-200 to-amber-100",
  },
  {
    id: "p-caliburn-a2",
    slug: "uwell-caliburn-a2-pod-system",
    aliasSlugs: [
      "uwell-caliburn-a2",
      "caliburn-a2",
      "caliburn-a2-pod-kit",
      "caliburn-a2-kit",
      "uwell-a2",
    ],
    name: "Uwell Caliburn A2 Pod System",
    subtitle: "520mAh Battery | Top-Fill 2ML Cartridge | Pro-FOCS Tech",
    storeLocation: "Vape Shop Delhi",
    brand: "CALIBURN",
    category: "pod-systems",
    price: 4000,
    originalPrice: 4800,
    rating: 4.9,
    reviewsCount: 194,
    soldCount: "850+",
    badge: "Top Rated",
    puffs: null,
    features: [
      { text: "520mAh Battery (Type-C)", icon: "battery" },
      { text: "Pro-FOCS Flavor Tech", icon: "leaf" },
      { text: "Dual Activation (Draw & Button)", icon: "cloud" },
      { text: "E-Liquid Viewing Window", icon: "diamond" },
    ],
    description: "The Uwell Caliburn A2 is the benchmark open pod system that converted millions from smoking to vaping. Featuring Uwell's patented Pro-FOCS flavor technology, a transparent e-liquid viewing window, and dual firing activation, it extracts every subtle flavor nuance from your favorite nicotine salts while remaining light and pocket-friendly.",
    productDetails: [
      "100% Authentic Uwell device with anti-counterfeit scratch-off security label",
      "Patented Pro-FOCS flavor testing technology restoring authentic e-liquid taste",
      "Clear e-juice check window allowing instant inspection of remaining liquid",
      "Dual firing options: Inhale draw-activated or intuitive ergonomic fire button",
      "Prompt 30 to 60-min express courier delivery across South Delhi, CP, Dwarka & Rohini with Doorstep UPI",
    ],
    flavors: [
      "Black",
      "Grey",
      "Blue",
      "Green",
      "Orange",
      "Iris Purple",
    ],
    specifications: {
      "Battery Capacity": "520mAh Fast-Charging Battery",
      "Pod Capacity": "2.0ml Top-Fill Pod",
      "Coil Resistance": "FeCrAI UN2 Meshed-H 0.9Ω",
      "Output Wattage": "Constant 15W Output",
      "Charging Port": "Type-C Fast Charging (90% in 35 mins)",
    },
    inStock: true,
    image: "/products/uwell-caliburn-a2-pod-system.webp",
    cardImage: "/products/uwell-caliburn-a2-pod-system.webp",
    themeGradient: "from-slate-300 via-gray-200 to-zinc-100",
  },
  {
    id: "p-iget-move-b50000",
    slug: "iget-move-b50000-disposable-pod-device",
    aliasSlugs: [
      "iget-move-b50000",
      "iget-move-50000",
      "iget-move-50k",
      "iget-50k-puffs",
      "iget-move-b50k",
      "move-b50000",
    ],
    name: "iGET Move B50000 Disposable Pod Device",
    subtitle: "50,000 Puffs | 2 Flavors In 1 Device (Rotate Switch) | Digital Screen",
    storeLocation: "Vape Shop Delhi",
    brand: "IGET",
    category: "disposable-vapes",
    price: 3300,
    originalPrice: 4400,
    rating: 4.9,
    reviewsCount: 245,
    soldCount: "1.1k+",
    badge: "50K Puffs",
    puffs: 50000,
    features: [
      { text: "Up to 50,000 Puffs", icon: "battery" },
      { text: "2 Flavors In 1 (Rotate Switch)", icon: "diamond" },
      { text: "100% Digital Screen Display", icon: "leaf" },
      { text: "Type-C Fast Charging", icon: "cloud" },
    ],
    description: "The iGET Move B50000 introduces 2 distinct flavor profiles inside a single 50,000-puff device. By rotating the ergonomic mouthpiece, you instantly swap between two mouthwatering flavors (such as Watermelon Ice and Strawberry Kiwi). Accompanied by a crystal-clear digital display, this dual-flavor device solves flavor fatigue completely.",
    productDetails: [
      "100% Authentic iGET product with scratch-off security QR authentication",
      "Dual Flavor Switch: Simply twist the mouthpiece to rotate between 2 complementary flavors",
      "Immense 50,000 puff capacity engineered for over a month of continuous vaping",
      "Smart digital screen presenting live power percentage and active flavor mode",
      "Fast 30–60 min doorstep courier delivery in Delhi NCR with Doorstep UPI",
    ],
    flavors: [
      "Mr Blue / Blueberry",
      "Watermelon Ice / Strawberry Kiwi",
      "Peach Ice / Mango Passion",
      "Grape Ice / Mixed Berry",
      "Cola Ice / Lemon Mint",
    ],
    specifications: {
      "Puff Count": "Up to 50,000 Puffs",
      "Flavor System": "Dual-Flavor Rotating Mouthpiece Switch",
      "Display": "Digital LED Display Screen",
      "Battery Capacity": "Rechargeable High-Drain Battery",
      "Charging Port": "Type-C Rapid Charging",
      "Nicotine Strength": "50mg (5%)",
    },
    inStock: true,
    image: "/products/iget-move-b50000-disposable-pod-device.webp",
    cardImage: "/products/iget-move-b50000-disposable-pod-device.webp",
    themeGradient: "from-blue-400 via-indigo-300 to-sky-100",
  },
  {
    id: "p-iget-astro-b18000",
    slug: "iget-astro-b18000-disposable-pod-device",
    aliasSlugs: [
      "iget-astro-b18000",
      "iget-astro-18000",
      "iget-b18000",
      "i-get-astro-b18000",
      "iget-astro",
      "astro-b18000",
      "iget-18000-puffs",
    ],
    name: "iGET Astro B18000 Disposable Pod Device",
    subtitle: "18,000 Puffs | Smart Display | 100% Pure Flavor Mesh Coil",
    storeLocation: "Vape Shop Delhi",
    brand: "IGET",
    category: "disposable-vapes",
    price: 2000,
    originalPrice: 2999,
    rating: 4.9,
    reviewsCount: 168,
    soldCount: "820+",
    badge: "18K Puffs",
    puffs: 18000,
    features: [
      { text: "Up to 18,000 Puffs", icon: "battery" },
      { text: "Smart HD Screen Display", icon: "diamond" },
      { text: "Mesh Coil & 100% Cotton", icon: "leaf" },
      { text: "Type-C Fast Charging", icon: "cloud" },
    ],
    description: "The iGET Astro B18000 delivers up to 18,000 dense, flavorful puffs with an organic cotton mesh heating element that extracts clean taste with zero synthetic aftertaste. An animated HD smart screen keeps you informed of your battery and e-liquid levels, offering the ideal balance of portability, style, and endurance in Delhi.",
    productDetails: [
      "100% Genuine iGET hardware with official manufacturer scratch verification QR code",
      "Generous 18,000 puff capacity with high-grade pre-filled nicotine salt e-liquid",
      "Vibrant HD smart screen displaying accurate battery and liquid gauges in real time",
      "Precision-engineered mesh heating coil with organic cotton wick for crisp flavor",
      "Express 30 to 60-min delivery across South Delhi, Central Delhi, West Delhi & NCR with Doorstep UPI",
    ],
    flavors: [
      "Strawberry Watermelon",
      "Watermelon Ice",
      "Blackberry Ice",
      "Strawberry Kiwi",
      "Peach Ice",
      "Pineapple Mango Ice",
      "Cola Ice",
      "Blueberry Watermelon",
      "Strawberry Peach",
      "Peach Mango Watermelon",
    ],
    specifications: {
      "Puff Count": "Up to 18,000 Puffs",
      "Display": "Smart HD Animated Screen",
      "Coil Type": "Mesh Coil with 100% Organic Cotton",
      "Battery Capacity": "Rechargeable 650mAh Unit",
      "Charging Port": "Type-C Fast Charging",
      "Nicotine Strength": "50mg (5%)",
    },
    inStock: true,
    image: "/products/iget-astro-b18000-disposable-pod-device.webp",
    cardImage: "/products/iget-astro-b18000-disposable-pod-device.webp",
    themeGradient: "from-blue-300 via-sky-200 to-indigo-100",
  },
  {
    id: "p-elfbar-raya-d3-pro-30k",
    slug: "elfbar-raya-d3-pro-30000-disposable-pod-device",
    aliasSlugs: [
      "elfbar-raya-d3-pro",
      "elfbar-raya-d3-pro-30k",
      "elfbar-raya-d3-pro-30000",
      "elf-bar-raya-d3-pro",
      "raya-d3-pro-30000",
      "raya-d3-pro-30k",
      "elfbar-raya-d3-pro-black-gold",
    ],
    name: "Elfbar Raya D3 Pro 30000 Disposable Pod Device",
    subtitle: "Black Gold Edition | 30,000 Puffs | Smart Curved Display",
    storeLocation: "Vape Shop Delhi",
    brand: "ELFBAR",
    category: "disposable-vapes",
    price: 2900,
    originalPrice: 3500,
    rating: 4.9,
    reviewsCount: 228,
    soldCount: "950+",
    badge: "30K Puffs",
    puffs: 30000,
    features: [
      { text: "Up to 30,000 Puffs", icon: "battery" },
      { text: "Black Gold Luxury Design", icon: "diamond" },
      { text: "Side Smart Curved Display", icon: "leaf" },
      { text: "Type-C Fast Charging", icon: "cloud" },
    ],
    description: "The Elfbar Raya D3 Pro (Black Gold Edition) combines haute horlogerie aesthetics with advanced vaping technology. Embodying an embossed black-gold chassis, side-mounted curved digital screen, and dual mesh coils, it delivers 30,000 luxurious puffs with velvet-smooth cloud density favored by discerning vapers in Delhi.",
    productDetails: [
      "100% Genuine Elfbar luxury edition with official scratch-off security QR label",
      "Premium Black Gold embossed metallic finish for a refined executive aesthetic",
      "Side-mounted smart curved LED display showcasing real-time battery and juice metrics",
      "Dual mesh coil platform producing instant vapor response with saturated taste",
      "Prompt 30 to 60-min delivery across Connaught Place, Saket, Hauz Khas & NCR with Doorstep UPI",
    ],
    flavors: [
      "Coffee",
      "Cola Ice",
      "Blueberry Ice",
      "Lychee Juicy Peach",
      "Sikanji (Spiced Lemonade)",
      "Miami Mint",
      "Peach Mango Watermelon",
      "Blackberry Ice",
    ],
    specifications: {
      "Puff Count": "Up to 30,000 Puffs",
      "Finish": "Black Gold Embossed Luxury Edition",
      "Display": "Side-Mounted Curved Smart LED Display",
      "Coil Type": "Dual Mesh Flavor Coil",
      "Battery Capacity": "Rechargeable 700mAh Unit",
      "Charging Port": "Type-C Fast Charging",
    },
    inStock: true,
    image: "/products/elfbar-raya-d3-pro-30000-disposable-pod-device.webp",
    cardImage: "/products/elfbar-raya-d3-pro-30000-disposable-pod-device.webp",
    themeGradient: "from-amber-300 via-yellow-200 to-amber-100",
  },
  {
    id: "p-elfbar-raya-d3-25k",
    slug: "elfbar-raya-d3-25000-disposable-pod-device",
    aliasSlugs: [
      "elfbar-raya-d3",
      "elfbar-raya-d3-25k",
      "elfbar-raya-d3-25000",
      "elf-bar-raya-d3",
      "raya-d3-disposable-pod-device",
      "raya-d3-25000",
      "elfbar-raya-d3-all-flavors",
    ],
    name: "Elfbar Raya D3 25000 Disposable Pod Device",
    subtitle: "25,000 Puffs | 1st Triple Mesh Coil | 3 Vaping Modes",
    storeLocation: "Vape Shop Delhi",
    brand: "ELFBAR",
    category: "disposable-vapes",
    price: 2300,
    originalPrice: 3200,
    rating: 4.9,
    reviewsCount: 210,
    soldCount: "850+",
    badge: "25K Puffs",
    puffs: 25000,
    features: [
      { text: "Up to 25,000 Puffs", icon: "battery" },
      { text: "1st Triple Mesh Coil", icon: "diamond" },
      { text: "3 Dynamic Output Modes", icon: "cloud" },
      { text: "Full Screen Digital Display", icon: "leaf" },
    ],
    description: "The Elfbar Raya D3 25000 is the world's first disposable device equipped with a Triple Mesh Coil system and 3 dynamic power modes (Eco, Normal, and Turbo). Customize your vapor warmth and cloud thickness with a single click, all while enjoying an expansive color screen that reports your battery life and e-liquid reserves.",
    productDetails: [
      "100% Authentic Elfbar product with scratch-off anti-counterfeit QR security label",
      "Revolutionary Triple Mesh Coil design providing unbeatable flavor depth and heat distribution",
      "3 User-selectable power modes: Eco (smooth), Normal (balanced), Turbo (intense clouds)",
      "High-resolution digital screen displaying live power, mode, and juice reserves",
      "Express 30–60 min courier delivery in Delhi with Doorstep UPI & Express Delivery",
    ],
    flavors: [
      "Strawberry Ice",
      "Watermelon Ice",
      "Pineapple Mango Ice",
      "Grape Ice",
      "Mango Peach",
      "Kiwi Passion Fruit Guava",
      "Double Mango",
      "Strawberry Watermelon",
      "Blueberry Ice",
      "Blue Razz Ice",
      "Blackberry Pomegranate Cherry",
      "Lemon Lime Ice",
      "Double Apple",
      "Strawberry Raspberry Cherry",
    ],
    specifications: {
      "Puff Count": "Up to 25,000 Puffs",
      "Coil System": "World's First Triple Mesh Coil",
      "Power Modes": "Eco, Normal, and Turbo",
      "Display": "Full-Color Smart Screen",
      "Battery Capacity": "Rechargeable 650mAh Cell",
      "Charging Port": "Type-C Fast Charging",
    },
    inStock: true,
    image: "/products/elfbar-raya-d3-25000-disposable-pod-device.webp",
    cardImage: "/products/elfbar-raya-d3-25000-disposable-pod-device.webp",
    themeGradient: "from-pink-300 via-rose-200 to-amber-100",
  },
  {
    id: "p-elfbar-raya-d2-20k",
    slug: "elfbar-raya-d2-20000-disposable-pod-device",
    aliasSlugs: [
      "elfbar-raya-d2",
      "elfbar-raya-d2-20k",
      "elfbar-raya-d2-20000",
      "elf-bar-raya-d2",
      "raya-d2-disposable-pod-device",
      "raya-d2-20000",
      "elfbar-raya-d2-disposable",
    ],
    name: "Elfbar Raya D2 20000 Disposable Pod Device",
    subtitle: "20,000 Smooth Puffs / 14,000 Turbo Puffs | Dual Mode Display",
    storeLocation: "Vape Shop Delhi",
    brand: "ELFBAR",
    category: "disposable-vapes",
    price: 1800,
    originalPrice: 2800,
    rating: 4.9,
    reviewsCount: 182,
    soldCount: "700+",
    badge: "20K Puffs",
    puffs: 20000,
    features: [
      { text: "Up to 20,000 Puffs", icon: "battery" },
      { text: "Dual Mode: Smooth & Turbo", icon: "cloud" },
      { text: "Smart HD Screen Display", icon: "diamond" },
      { text: "Type-C Fast Charging", icon: "leaf" },
    ],
    description: "The Elfbar Raya D2 20000 provides dual-mode flexibility: enjoy up to 20,000 mellow puffs in Smooth Mode or toggle to Turbo Mode for 14,000 vapor-rich hits. Enhanced by an interactive animated HD screen and dual mesh coils, it delivers exceptional flavor retention and all-day satisfaction throughout Delhi NCR.",
    productDetails: [
      "100% Genuine Elfbar product with official scratch-off QR verification badge",
      "Dual Performance Modes: 20,000 Smooth Puffs (flavor focus) / 14,000 Turbo Puffs (cloud focus)",
      "Animated digital HD display presenting real-time battery status and e-juice level",
      "Dual mesh coil heating core for rapid firing and zero spitback",
      "Doorstep 30–60 min delivery in South Delhi, Central Delhi, Dwarka & Rohini with Doorstep UPI",
    ],
    flavors: [
      "Blueberry Ice",
      "Peach Ice",
      "Grape Ice",
      "Blueberry Raspberry",
      "Peach Berry",
      "Watermelon Bubble Gum",
    ],
    specifications: {
      "Puff Count": "20,000 Smooth Puffs / 14,000 Turbo Puffs",
      "Modes": "Smooth Mode & Turbo Mode Toggle",
      "Display": "Animated Smart HD Display",
      "Battery Capacity": "Rechargeable 650mAh Unit",
      "Charging Port": "Type-C Fast Charging",
      "Nicotine Strength": "50mg (5%)",
    },
    inStock: true,
    image: "/products/elfbar-raya-d2-20000-disposable-pod-device.webp",
    cardImage: "/products/elfbar-raya-d2-20000-disposable-pod-device.webp",
    themeGradient: "from-blue-300 via-indigo-200 to-purple-100",
  },
  {
    id: "p-elfbar-moonnight-40k",
    slug: "elfbar-moonnight-40000-disposable-pod-device",
    aliasSlugs: [
      "elfbar-moonnight-40k",
      "elfbar-moonnight-40000",
      "elf-bar-moonnight-40k",
      "elfbar-moonnight",
      "moonnight-40k",
      "elfbar-moonnight-disposable",
    ],
    name: "Elfbar Moonnight 40000 Disposable Pod Device",
    subtitle: "40,000 Puffs | 3-Level Adjustable Power | Smart Display",
    storeLocation: "Vape Shop Delhi",
    brand: "ELFBAR",
    category: "disposable-vapes",
    price: 3200,
    originalPrice: 3999,
    rating: 4.9,
    reviewsCount: 195,
    soldCount: "900+",
    badge: "40K Puffs",
    puffs: 40000,
    features: [
      { text: "Up to 40,000 Puffs", icon: "battery" },
      { text: "3-Level Modes (Eco/Norm/Boost)", icon: "diamond" },
      { text: "Smart E-Liquid & Power Screen", icon: "leaf" },
      { text: "Type-C Fast Charging", icon: "cloud" },
    ],
    description: "The Elfbar Moonnight 40000 represents the pinnacle of long-lasting, smart vaping. Offering up to 40,000 puffs, a 3-stage power toggle (Eco, Normal, and Boost), and an illuminated smart screen, this futuristic device ensures your vaping preferences are perfectly matched from morning coffee to late night sessions.",
    productDetails: [
      "100% Authentic Elfbar device with verifiable manufacturer scratch QR code",
      "Ultra-large 40,000 puff capacity designed for weeks of uninterrupted satisfaction",
      "3 Adjustable output levels: Eco (battery saver), Normal (balanced), and Boost (max vapor)",
      "High-contrast smart screen indicating real-time juice volume, battery level, and active mode",
      "Prompt 30 to 60-min delivery across South Delhi, Central Delhi, West Delhi & NCR with Doorstep UPI",
    ],
    flavors: [
      "Strawberry Watermelon",
      "Lychee Juicy Peach",
      "Watermelon Ice",
      "Cola Ice",
      "Peach Mango Watermelon",
    ],
    specifications: {
      "Puff Count": "Up to 40,000 Puffs",
      "Power Modes": "Eco, Normal, and Boost Stages",
      "Display": "Digital Smart Status Screen",
      "Battery Capacity": "Rechargeable 750mAh Battery",
      "Charging Port": "Type-C Fast Charging",
      "Nicotine Strength": "50mg (5%)",
    },
    inStock: true,
    image: "/products/elfbar-moonnight-40000-disposable-pod-device.webp",
    cardImage: "/products/elfbar-moonnight-40000-disposable-pod-device.webp",
    themeGradient: "from-fuchsia-300 via-pink-200 to-purple-100",
  },
  {
    id: "p-smok-nord-kit",
    slug: "smok-nord-pod-kit-1100mah",
    aliasSlugs: [
      "smok-nord-kit",
      "smok-nord-pod-kit",
      "smok-nord",
      "nord-kit",
      "smok-nord-1100mah",
    ],
    name: "SMOK Nord Pod Kit 1100mAh",
    subtitle: "3ML Pod Capacity | 1100mAh Battery | Mesh Coil",
    storeLocation: "Vape Shop Delhi",
    brand: "SMOK",
    category: "pod-systems",
    price: 3500,
    originalPrice: 4200,
    rating: 4.9,
    reviewsCount: 186,
    soldCount: "800+",
    badge: "Best Seller",
    puffs: null,
    features: [
      { text: "1100mAh Built-in Battery", icon: "battery" },
      { text: "3ML E-Liquid Pod", icon: "leaf" },
      { text: "Nord Mesh 0.6Ω Coil", icon: "cloud" },
      { text: "Ergonomic Resin Finish", icon: "diamond" },
    ],
    description: "The SMOK Nord Pod Kit is an iconic open pod system powered by a heavy-duty 1100mAh internal battery and a generous 3ML e-liquid cartridge. Supporting both Nord 0.6Ω mesh coils (sub-ohm direct lung) and 1.4Ω regular coils (tight mouth-to-lung), its ergonomic resin panels and button-fire operation make it an enduring favorite in Delhi.",
    productDetails: [
      "100% Genuine SMOK hardware with official anti-counterfeit scratch-off security sticker",
      "Substantial 1100mAh battery providing all-day power with LED battery life indicator button",
      "Spacious 3ml refillable pod featuring duck-billed ergonomic mouthpiece",
      "Includes 2 coils: 0.6Ω Mesh (for thick vapor) and 1.4Ω Regular (for tight MTL nicotine draw)",
      "Express 30–60 min courier delivery across South Delhi, Connaught Place, Dwarka & Rohini with Doorstep UPI",
    ],
    flavors: [
      "Blue Green Resin",
      "Blue Black Resin",
      "Red Yellow Resin",
      "Black White Resin",
      "Yellow Purple Resin",
      "Green Red Resin",
    ],
    specifications: {
      "Battery Capacity": "1100mAh Built-in Battery",
      "Output Wattage": "10W – 15W Output Range",
      "Pod Capacity": "3.0ml E-Liquid Capacity",
      "Coils Included": "Nord 0.6Ω Mesh Coil & Nord 1.4Ω Regular Coil",
      "Charging Port": "Micro-USB Charging Port",
    },
    inStock: true,
    image: "/products/smok-nord-pod-kit-1100mah.webp",
    cardImage: "/products/smok-nord-pod-kit-1100mah.webp",
    themeGradient: "from-blue-200 via-indigo-100 to-purple-50",
  },
  {
    id: "p-elfbar-bc10000",
    slug: "elfbar-bc10000-disposable-pod-device",
    aliasSlugs: [
      "elfbar-bc10000",
      "elfbar-bc-10000",
      "elf-bar-bc10000",
      "elfbar-bc10000-disposable",
      "bc10000-disposable-pod-device",
      "elf-bar-bc-10000",
    ],
    name: "Elfbar BC10000 Disposable Pod Device",
    subtitle: "10,000 Puffs with Smart Screen Display",
    storeLocation: "Vape Shop Delhi",
    brand: "ELFBAR",
    category: "disposable-vapes",
    price: 1650,
    originalPrice: 2200,
    rating: 4.9,
    reviewsCount: 178,
    soldCount: "750+",
    badge: "Trending",
    puffs: 10000,
    features: [
      { text: "Up to 10,000 Puffs", icon: "battery" },
      { text: "Smart E-Liquid & Power Screen", icon: "diamond" },
      { text: "High-Performance Mesh Coil", icon: "leaf" },
      { text: "Type-C Fast Charging", icon: "cloud" },
    ],
    description: "The Elfbar BC10000 elevates the legendary BC flagon design with an integrated smart display screen and advanced anti-dry burn protection. Capable of delivering up to 10,000 satisfying puffs with Quaq mesh technology, it is the premier mid-size disposable vape for reliable daily vaping in Delhi.",
    productDetails: [
      "100% Genuine Elfbar device featuring official scratch-off security QR verification",
      "Up to 10,000 smooth puffs powered by revolutionary Quaq mesh heating technology",
      "Digital smart screen presenting real-time battery percentage and e-liquid level",
      "Intelligent dry-burn sensor preventing harsh hits when e-liquid runs low",
      "Guaranteed 30 to 60-min express courier delivery in Delhi NCR with Doorstep UPI",
    ],
    flavors: [
      "Strawberry Ice",
      "Strawberry Kiwi Ice",
      "Blueberry Mint",
      "Peach Ice",
      "Peach Mango",
      "Double Mango",
      "Blueberry Ice",
      "Tobacco",
      "Watermelon Ice",
    ],
    specifications: {
      "Puff Count": "Up to 10,000 Puffs",
      "Display": "Digital Screen (Battery % & Liquid Meter)",
      "Coil Type": "Quaq Mesh Coil Architecture",
      "Battery Capacity": "Rechargeable 620mAh Battery",
      "Charging Port": "Type-C Fast Charging",
      "Nicotine Strength": "50mg (5%)",
    },
    inStock: true,
    image: "/products/elfbar-bc10000-disposable-pod-device.webp",
    cardImage: "/products/elfbar-bc10000-disposable-pod-device.webp",
    themeGradient: "from-blue-200 via-sky-100 to-indigo-50",
  },
  {
    id: "p-elfbar-raya-d1",
    slug: "elfbar-raya-d1-disposable-pod-device",
    aliasSlugs: [
      "elfbar-yaya-d1-disposable-pod-device",
      "elfbar-yaya-d1",
      "elfbar-raya-d1",
      "elf-bar-raya-d1-disposable-pod-device",
      "elf-bar-raya-d1",
      "raya-d1-disposable-pod-device",
      "raya-d1",
      "elfbar-raya-d1-13000-puffs",
    ],
    name: "Elfbar Raya D1 Disposable Pod Device",
    subtitle: "13,000 Puffs with Smart Screen Display",
    storeLocation: "Vape Shop Delhi",
    brand: "ELFBAR",
    category: "disposable-vapes",
    price: 1650,
    originalPrice: 2400,
    rating: 4.9,
    reviewsCount: 164,
    soldCount: "650+",
    badge: "New Arrival",
    puffs: 13000,
    features: [
      { text: "Up to 13,000 Puffs", icon: "battery" },
      { text: "Smart E-Liquid & Power Screen", icon: "diamond" },
      { text: "Dual Mesh Coil", icon: "leaf" },
      { text: "Type-C Fast Charging", icon: "cloud" },
    ],
    description: "The Elfbar Raya D1 provides up to 13,000 smooth, dense puffs inside a compact, travel-friendly chassis. Featuring dual mesh coils and an intuitive digital display indicating both battery and e-juice status, it offers exceptional flavor clarity and reliable daily vaping performance across Delhi NCR.",
    productDetails: [
      "100% Genuine Elfbar hardware with official scratch QR verification badge",
      "Up to 13,000 flavorful puffs with pre-filled premium nicotine salt e-liquid",
      "Dual mesh coil technology providing consistent vapor density and zero leakage",
      "Smart digital indicator screen showing real-time battery and e-juice reserves",
      "Express 30 to 60-min delivery across South Delhi, Central Delhi & NCR with Doorstep UPI",
    ],
    flavors: [
      "Peach Lychee Blackcurrant",
      "Cola",
      "Ribena Lychee",
      "Mango Strawberry Ice Cream",
      "Strawberry Guava",
      "Lychee Juicy Peach",
      "Strawberry Melon",
      "Grape Slurpee",
    ],
    specifications: {
      "Puff Count": "Up to 13,000 Puffs",
      "Display": "Smart Digital Screen (Battery & Liquid Indicator)",
      "Coil Type": "Dual Mesh Flavor Coil",
      "Battery Capacity": "Rechargeable 650mAh Battery",
      "Charging Port": "Type-C Fast Charging",
      "Nicotine Strength": "50mg (5%)",
    },
    inStock: true,
    image: "/products/elfbar-raya-d1-13000-puffs.webp",
    cardImage: "/products/elfbar-raya-d1-13000-puffs.webp",
    themeGradient: "from-fuchsia-200 via-purple-100 to-indigo-50",
  },
  {
    id: "p-elfbar-raya-d1-black-gold",
    slug: "elfbar-raya-d1-black-gold-disposable-pod-device",
    aliasSlugs: [
      "elfbar-raya-d1-black-gold",
      "elfbar-yaya-d1-black-gold",
      "raya-d1-black-gold",
      "elf-bar-raya-d1-black-gold",
      "elfbar-raya-d1-black-gold-edition",
    ],
    name: "Elfbar Raya D1 Disposable Pod Device (Black Gold)",
    subtitle: "Black Gold Luxury Edition | 13,000 Puffs with Smart Display",
    storeLocation: "Vape Shop Delhi",
    brand: "ELFBAR",
    category: "disposable-vapes",
    price: 1650,
    originalPrice: 2400,
    rating: 4.9,
    reviewsCount: 152,
    soldCount: "580+",
    badge: "Black Gold",
    puffs: 13000,
    features: [
      { text: "Up to 13,000 Puffs", icon: "battery" },
      { text: "Smart E-Liquid & Power Screen", icon: "diamond" },
      { text: "Black Gold Luxury Edition", icon: "leaf" },
      { text: "Type-C Fast Charging", icon: "cloud" },
    ],
    description: "The Elfbar Raya D1 Black Gold Edition unites executive luxury with high-performance vaping. Featuring an eye-catching black-and-gold metallic finish, dual mesh coils, and an animated digital screen, it delivers up to 13,000 rich puffs with maximum elegance.",
    productDetails: [
      "100% Genuine Elfbar device with authentic scratch-off QR security verification",
      "Stunning Black Gold luxury metallic design crafted for executive appeal",
      "Dual mesh coil heating system producing smooth, saturated flavor notes",
      "Smart digital display screen indicating precise battery and liquid percentages",
      "Fast 30 to 60-min doorstep delivery across South Delhi, CP, Dwarka & Rohini with Doorstep UPI",
    ],
    flavors: [
      "Strawberry Cake",
      "Grape Slurpee",
      "Mango Guava",
      "Strawberry Melon",
      "Kopi O Kaw",
      "Mango King",
      "Funta Grape",
      "Watermelon Ice",
    ],
    specifications: {
      "Puff Count": "Up to 13,000 Puffs",
      "Finish": "Black Gold Luxury Metallic Edition",
      "Display": "Digital Screen (Battery & Liquid Gauge)",
      "Coil Type": "Dual Mesh Flavor Coil",
      "Battery Capacity": "Rechargeable 650mAh Battery",
      "Charging Port": "Type-C Fast Charging",
    },
    inStock: true,
    image: "/products/elfbar-raya-d1-black-gold.webp",
    cardImage: "/products/elfbar-raya-d1-black-gold.webp",
    themeGradient: "from-amber-200 via-yellow-100 to-amber-50",
  },
  {
    id: "p-elfworld-12000-mint",
    slug: "elfworld-12000-puffs-mint-menthol",
    name: "Elfworld 12000 Puffs Mint Menthol",
    storeLocation: "Vape Shop Delhi",
    brand: "ELFWORLD",
    category: "disposable-vapes",
    price: 1500,
    originalPrice: 2000,
    rating: 4.9,
    reviewsCount: 154,
    soldCount: "500+",
    badge: "Popular",
    puffs: 12000,
    features: [
      { text: "Digital Display", icon: "cloud" },
      { text: "Up to 12,000 Puffs", icon: "battery" },
      { text: "Mint Menthol Flavor", icon: "leaf" },
      { text: "Fast Type-C Charging", icon: "diamond" },
    ],
    description: "The Elfworld 12000 Puffs Mint Menthol disposable vape is crafted for menthol purists seeking crisp, sub-zero throat cooling with zero cloying sweetness. Featuring an intuitive digital display, reliable mesh coil heating, and a rechargeable 650mAh battery, it delivers up to 12,000 refreshing puffs tailored for Delhi's hot climate.",
    productDetails: [
      "100% Authentic factory-sealed Elfworld product with security scratch verification",
      "Clean, invigorating Mint Menthol formulation providing an icy, crisp throat hit",
      "Built-in digital display screen showing remaining battery and e-liquid levels",
      "650mAh rechargeable battery cell with fast Type-C charging port",
      "Instant 30 to 60-min courier delivery across South Delhi, Central Delhi & NCR with Doorstep UPI",
    ],
    flavors: ["Mint Menthol", "Cool Mint", "Spearmint Ice", "Watermelon Ice"],
    specifications: {
      "Puff Count": "Up to 12,000 Puffs",
      "Display": "Smart Digital Indicator Screen",
      "Coil Type": "Mesh Heating Element",
      "Battery Capacity": "650mAh Rechargeable",
      "Charging Port": "Type-C Rapid Charging",
      "Nicotine Strength": "50mg (5%)",
    },
    inStock: true,
    image: "/products/elfworld-12000-mint.webp",
    cardImage: "/products/elfworld-12000-mint.webp",
    themeGradient: "from-emerald-200 via-teal-100 to-cyan-50",
  },
  {
    id: "p-arabisk-40k-puffs",
    slug: "arabisk-premium-disposable-vape-40k-puffs",
    aliasSlugs: [
      "arabisk-40k-puffs",
      "arabisk-disposable-vape-40k",
      "arabisk-vape-delhi-40k",
    ],
    name: "Arabisk Premium Disposable Vape 40K Puffs",
    storeLocation: "Vape Shop Delhi",
    brand: "ARABISK",
    category: "disposable-vapes",
    price: 3200,
    originalPrice: 6200,
    rating: 4.9,
    reviewsCount: 175,
    soldCount: "500+",
    badge: "40K Puffs",
    puffs: 40000,
    features: [
      { text: "Up to 40,000 Puffs", icon: "battery" },
      { text: "Rich Long-Lasting Flavor", icon: "leaf" },
      { text: "Smooth Airflow Control", icon: "cloud" },
      { text: "High-Capacity Rechargeable", icon: "diamond" },
    ],
    description: "The Arabisk Premium 40K Puffs disposable vape delivers authentic Middle Eastern shisha-inspired cloud performance with massive 40,000 puff longevity. Featuring adjustable airflow control, deep flavor saturation, and a robust rechargeable battery, it brings the luxury of an authentic lounge session straight to your home in Delhi NCR.",
    productDetails: [
      "100% Genuine Arabisk device with manufacturer holographic verification QR code",
      "Massive 40,000 puffs ultra-capacity reservoir for weeks of smooth vaping",
      "Customizable airflow control switch for personalized draw tightness and cloud density",
      "Rechargeable battery core with fast Type-C charging port for uninterrupted sessions",
      "Discreet plain-box packaging with 30–60 min doorstep delivery and Doorstep UPI in Delhi",
    ],
    flavors: ["Mixed Berries", "Watermelon Ice", "Grape Mint", "Mango Peach"],
    specifications: {
      "Puff Count": "Up to 40,000 Puffs",
      "Airflow": "Adjustable Airflow Slider",
      "Coil Type": "Sub-Ohm Mesh Coil",
      "Battery Capacity": "Rechargeable High-Capacity Battery",
      "Charging Port": "Type-C Fast Charging",
      "Nicotine Strength": "50mg (5%)",
    },
    inStock: true,
    image: "/products/arabisk-premium-disposable-vape-40k-puffs.webp",
    cardImage: "/products/arabisk-premium-disposable-vape-40k-puffs.webp",
    themeGradient: "from-amber-200 via-yellow-100 to-amber-50",
  },
  {
    "id": "p-iget-move-b50k-blueberry-raspberry-ice",
    "slug": "iget-move-b50000-blueberry-raspberry-ice",
    "name": "IGET Move B50000 Blueberry Raspberry Ice",
    "subtitle": "50,000 Puffs | Dual Mesh Coil | Type-C Rechargeable | Delhi Express",
    "storeLocation": "Vape Shop Delhi",
    "brand": "IGET",
    "category": "disposable-vapes",
    "price": 2700,
    "originalPrice": 3200,
    "rating": 4.9,
    "reviewsCount": 142,
    "soldCount": "950+",
    "badge": "50K Ultra Puffs",
    "puffs": 50000,
    "features": [
      {
        "text": "50,000 Pure Puffs",
        "icon": "battery"
      },
      {
        "text": "Blueberry Raspberry Ice",
        "icon": "leaf"
      },
      {
        "text": "Dual Mesh Coil",
        "icon": "diamond"
      },
      {
        "text": "Type-C Fast Charge",
        "icon": "cloud"
      }
    ],
    "description": "Buy authentic IGET Move B50000 Blueberry Raspberry Ice in Delhi with 30–60 minute express doorstep delivery. Engineered with high-capacity dual mesh coils and a crisp berry-menthol finish for weeks of uninterrupted performance.",
    "productDetails": [
      "100% Genuine factory-sealed IGET Move B50000 with holographic scratch-off QR verification",
      "Massive 50,000 puffs lifespan with Type-C fast rechargeable battery",
      "Rich Blueberry Raspberry Ice flavor with smooth chilled exhale",
      "Discreet unbranded packaging with 30–60 min delivery across South, Central, West & North Delhi"
    ],
    "flavors": [
      "Blueberry Raspberry Ice"
    ],
    "specifications": {
      "Puff Count": "Up to 50,000 Puffs",
      "Brand": "IGET",
      "Charging": "Type-C Rechargeable",
      "Nicotine": "50mg (5%)"
    },
    "inStock": true,
    "image": "/products/1.png"
  },
  {
    "id": "p-elfbar-ice-king-40k-blue-razz-mint",
    "slug": "elfbar-ice-king-40k-puffs-blue-razz-miami-mint",
    "name": "ELFBAR Ice King 40K Puffs (Blue Razz / Miami Mint)",
    "subtitle": "40,000 Puffs | 5-Level Ice Control | Smart Display",
    "storeLocation": "Vape Shop Delhi",
    "brand": "ELFBAR",
    "category": "disposable-vapes",
    "price": 2500,
    "originalPrice": 3000,
    "rating": 4.9,
    "reviewsCount": 210,
    "soldCount": "1.4k+",
    "badge": "Ice Control 40K",
    "puffs": 40000,
    "features": [
      {
        "text": "40,000 Puffs",
        "icon": "battery"
      },
      {
        "text": "5-Level Ice Switch",
        "icon": "diamond"
      },
      {
        "text": "Blue Razz & Miami Mint",
        "icon": "leaf"
      },
      {
        "text": "Type-C Rechargeable",
        "icon": "cloud"
      }
    ],
    "description": "Order original ELFBAR Ice King 40K Puffs (Blue Razz / Miami Mint) in Delhi. Features customizable 5-level cooling control and smart battery/e-liquid screen with instant 30–60 min delivery across Delhi NCR.",
    "productDetails": [
      "100% Authentic ELFBAR Ice King with official scannable scratch QR code",
      "5-stage adjustable cooling intensity tailored for Delhi weather",
      "Dual mesh heating system for consistent Blue Razz & Miami Mint flavor",
      "30–60 min express courier delivery across all Delhi pin codes"
    ],
    "flavors": [
      "Blue Razz Ice",
      "Miami Mint"
    ],
    "specifications": {
      "Puff Count": "Up to 40,000 Puffs",
      "Brand": "ELFBAR",
      "Cooling": "5-Level Adjustable Ice",
      "Nicotine": "50mg (5%)"
    },
    "inStock": true,
    "image": "/products/2.png"
  },
  {
    "id": "p-iget-move-b50k-cherry-berry-ice",
    "slug": "iget-move-b50000-cherry-berry-ice",
    "name": "IGET Move B50000 Cherry Berry Ice",
    "subtitle": "50,000 Puffs | Sweet Cherry & Wild Berry Chill",
    "storeLocation": "Vape Shop Delhi",
    "brand": "IGET",
    "category": "disposable-vapes",
    "price": 2700,
    "originalPrice": 3200,
    "rating": 4.8,
    "reviewsCount": 118,
    "soldCount": "780+",
    "badge": "50K Best Seller",
    "puffs": 50000,
    "features": [
      {
        "text": "50,000 Puffs",
        "icon": "battery"
      },
      {
        "text": "Cherry Berry Ice",
        "icon": "leaf"
      },
      {
        "text": "Mesh Coil Tech",
        "icon": "diamond"
      },
      {
        "text": "Type-C Charging",
        "icon": "cloud"
      }
    ],
    "description": "Get the original IGET Move B50000 Cherry Berry Ice delivered in Delhi within 30–60 minutes. Bold sweet cherry layered with tart berries and an icy finish.",
    "productDetails": [
      "Factory sealed IGET Move B50000 with verifiable scratch security seal",
      "50,000 puffs high-endurance reservoir",
      "Fast same-day courier across South Delhi, CP, Dwarka, Rohini & NCR"
    ],
    "flavors": [
      "Cherry Berry Ice"
    ],
    "specifications": {
      "Puff Count": "Up to 50,000 Puffs",
      "Brand": "IGET",
      "Charging": "Type-C Fast Charge",
      "Nicotine": "50mg (5%)"
    },
    "inStock": true,
    "image": "/products/3.png"
  },
  {
    "id": "p-iget-b5000-blueberry-ice-40k",
    "slug": "iget-b5000-blueberry-ice-40k-digital-display",
    "name": "IGET B5000 Blueberry Ice (40K Digital Display)",
    "subtitle": "40,000 Puffs | Smart Digital Screen | Blueberry Ice",
    "storeLocation": "Vape Shop Delhi",
    "brand": "IGET",
    "category": "disposable-vapes",
    "price": 2500,
    "originalPrice": 2950,
    "rating": 4.8,
    "reviewsCount": 130,
    "soldCount": "820+",
    "badge": "Digital Display",
    "puffs": 40000,
    "features": [
      {
        "text": "40,000 Puffs",
        "icon": "battery"
      },
      {
        "text": "HD Digital Screen",
        "icon": "diamond"
      },
      {
        "text": "Blueberry Ice",
        "icon": "leaf"
      },
      {
        "text": "Type-C Rechargeable",
        "icon": "cloud"
      }
    ],
    "description": "Buy IGET B5000 Blueberry Ice (40K Digital Display) in Delhi. Features a crystal-clear LED battery and e-liquid display with crisp blueberry menthol flavor.",
    "productDetails": [
      "100% Authentic IGET device with holographic QR code",
      "Real-time battery & juice percentage digital display",
      "Express 30–60 min delivery in Delhi & NCR"
    ],
    "flavors": [
      "Blueberry Ice"
    ],
    "specifications": {
      "Puff Count": "Up to 40,000 Puffs",
      "Brand": "IGET",
      "Display": "Smart Digital LED",
      "Nicotine": "50mg (5%)"
    },
    "inStock": true,
    "image": "/products/4.png"
  },
  {
    "id": "p-iget-move-b50k-2in1-strawberry-kiwi-watermelon",
    "slug": "iget-move-b50000-2-in-1-strawberry-kiwi-watermelon",
    "name": "IGET Move B50000 2-in-1 (Strawberry Kiwi & Watermelon)",
    "subtitle": "50,000 Puffs | Dual Flavor Switch | 2-in-1 Tank",
    "storeLocation": "Vape Shop Delhi",
    "brand": "IGET",
    "category": "disposable-vapes",
    "price": 2700,
    "originalPrice": 3250,
    "rating": 4.9,
    "reviewsCount": 165,
    "soldCount": "1.1k+",
    "badge": "2-in-1 Flavor",
    "puffs": 50000,
    "features": [
      {
        "text": "50,000 Puffs",
        "icon": "battery"
      },
      {
        "text": "2-in-1 Dual Flavor",
        "icon": "diamond"
      },
      {
        "text": "Strawberry Kiwi + Watermelon",
        "icon": "leaf"
      },
      {
        "text": "Type-C Rechargeable",
        "icon": "cloud"
      }
    ],
    "description": "Switch effortlessly between Strawberry Kiwi and Lush Watermelon in one device with the IGET Move B50000 2-in-1. Available with 30–60 min delivery in Delhi.",
    "productDetails": [
      "Authentic dual-chamber 2-in-1 flavor switching system",
      "50,000 puffs massive capacity with scratch QR code",
      "Discreet doorstep delivery across Delhi NCR"
    ],
    "flavors": [
      "Strawberry Kiwi",
      "Watermelon Ice"
    ],
    "specifications": {
      "Puff Count": "Up to 50,000 Puffs",
      "Brand": "IGET",
      "Mode": "2-in-1 Flavor Switch",
      "Nicotine": "50mg (5%)"
    },
    "inStock": true,
    "image": "/products/5.png"
  },
  {
    "id": "p-elfbar-raya-d1-blue-razz-ice",
    "slug": "elfbar-raya-d1-blue-razz-ice-13000-puffs",
    "name": "ELFBAR Raya D1 Blue Razz Ice",
    "subtitle": "13,000 Puffs | Sunit Edition | Smart Side Screen",
    "storeLocation": "Vape Shop Delhi",
    "brand": "ELFBAR",
    "category": "disposable-vapes",
    "price": 2000,
    "originalPrice": 2450,
    "rating": 4.8,
    "reviewsCount": 190,
    "soldCount": "1.3k+",
    "badge": "Classic Raya D1",
    "puffs": 13000,
    "features": [
      {
        "text": "13,000 Puffs",
        "icon": "battery"
      },
      {
        "text": "Blue Razz Ice",
        "icon": "leaf"
      },
      {
        "text": "Smart LED Screen",
        "icon": "diamond"
      },
      {
        "text": "Type-C Fast Charge",
        "icon": "cloud"
      }
    ],
    "description": "Buy authentic ELFBAR Raya D1 Blue Razz Ice in Delhi. Sleek ergonomic grip, smart liquid & battery indicator, and signature tangy blue raspberry ice flavor.",
    "productDetails": [
      "100% Genuine ELFBAR Raya D1 with scratch QR verification",
      "Compact pocket-friendly design with anti-dry burn tech",
      "Same-hour express delivery across Delhi"
    ],
    "flavors": [
      "Blue Razz Ice"
    ],
    "specifications": {
      "Puff Count": "Up to 13,000 Puffs",
      "Brand": "ELFBAR",
      "Charging": "Type-C",
      "Nicotine": "50mg (5%)"
    },
    "inStock": true,
    "image": "/products/6.png"
  },
  {
    "id": "p-iget-move-b50k-2in1-original-blue-monster",
    "slug": "iget-move-b50000-2-in-1-original-blue-monster",
    "name": "IGET Move B50000 2-in-1 (Original & Blue Monster)",
    "subtitle": "50,000 Puffs | Dual Flavor Switch | Energy & Berry",
    "storeLocation": "Vape Shop Delhi",
    "brand": "IGET",
    "category": "disposable-vapes",
    "price": 2700,
    "originalPrice": 3250,
    "rating": 4.9,
    "reviewsCount": 128,
    "soldCount": "890+",
    "badge": "2-in-1 Dual",
    "puffs": 50000,
    "features": [
      {
        "text": "50,000 Puffs",
        "icon": "battery"
      },
      {
        "text": "Original + Blue Monster",
        "icon": "leaf"
      },
      {
        "text": "Dual Mesh System",
        "icon": "diamond"
      },
      {
        "text": "Type-C Rechargeable",
        "icon": "cloud"
      }
    ],
    "description": "Order IGET Move B50000 2-in-1 (Original & Blue Monster) in Delhi. Two bold flavors in one long-lasting 50K puff rechargeable disposable.",
    "productDetails": [
      "100% Genuine IGET Move with holographic verification sticker",
      "Instant flavor toggle between Original and Blue Monster",
      "Express 30–60 min delivery in Delhi & NCR"
    ],
    "flavors": [
      "Original",
      "Blue Monster"
    ],
    "specifications": {
      "Puff Count": "Up to 50,000 Puffs",
      "Brand": "IGET",
      "Mode": "2-in-1 Dual Tank",
      "Nicotine": "50mg (5%)"
    },
    "inStock": true,
    "image": "/products/7.png"
  },
  {
    "id": "p-iget-b5000-strawberry-raspberry",
    "slug": "iget-b5000-strawberry-raspberry-40k",
    "name": "IGET B5000 Strawberry Raspberry",
    "subtitle": "40,000 Puffs | Sweet Strawberry & Tangy Raspberry",
    "storeLocation": "Vape Shop Delhi",
    "brand": "IGET",
    "category": "disposable-vapes",
    "price": 2500,
    "originalPrice": 2950,
    "rating": 4.8,
    "reviewsCount": 112,
    "soldCount": "720+",
    "badge": "40K Berry Blend",
    "puffs": 40000,
    "features": [
      {
        "text": "40,000 Puffs",
        "icon": "battery"
      },
      {
        "text": "Strawberry Raspberry",
        "icon": "leaf"
      },
      {
        "text": "Digital Display",
        "icon": "diamond"
      },
      {
        "text": "Type-C Fast Charge",
        "icon": "cloud"
      }
    ],
    "description": "Buy authentic IGET B5000 Strawberry Raspberry in Delhi. Smooth berry fusion with crisp airflow and digital battery indicator.",
    "productDetails": [
      "Factory sealed IGET B5000 with scratch-off QR authentication",
      "Up to 40,000 puffs with rechargeable Type-C cell",
      "30–60 min courier across South, Central, West & North Delhi"
    ],
    "flavors": [
      "Strawberry Raspberry"
    ],
    "specifications": {
      "Puff Count": "Up to 40,000 Puffs",
      "Brand": "IGET",
      "Charging": "Type-C",
      "Nicotine": "50mg (5%)"
    },
    "inStock": true,
    "image": "/products/8.png"
  },
  {
    "id": "p-iqos-iluma-i-prime",
    "slug": "iqos-iluma-i-prime-heated-tobacco-kit-delhi",
    "name": "IQOS ILUMA i Prime Heated Tobacco Kit",
    "subtitle": "Flagship Smartcore Induction | Touch Screen | TEREA Compatible",
    "storeLocation": "Vape Shop Delhi",
    "brand": "IQOS",
    "category": "pod-systems",
    "price": 22500,
    "originalPrice": 25500,
    "rating": 5,
    "reviewsCount": 95,
    "soldCount": "410+",
    "badge": "Flagship IQOS",
    "features": [
      {
        "text": "Smartcore Induction",
        "icon": "diamond"
      },
      {
        "text": "Touch Screen Holder",
        "icon": "battery"
      },
      {
        "text": "Pause Mode & FlexPuff",
        "icon": "leaf"
      },
      {
        "text": "100% Sealed Import",
        "icon": "cloud"
      }
    ],
    "description": "Buy 100% authentic IQOS ILUMA i Prime Heated Tobacco Kit in Delhi. The flagship bladeless Smartcore Induction system featuring an interactive Touch Screen, Pause Mode, and FlexPuff technology.",
    "productDetails": [
      "100% Genuine imported IQOS ILUMA i Prime sealed retail box",
      "Interactive Touch Screen displays remaining puffs and preheat status",
      "Bladeless Smartcore Induction — zero cleaning required, compatible with TEREA sticks",
      "Priority same-hour express delivery across South Delhi, CP, Gurgaon & Noida"
    ],
    "flavors": [
      "Obsidian Black",
      "Breeze Blue",
      "Garnet Red"
    ],
    "specifications": {
      "Brand": "IQOS",
      "Model": "ILUMA i Prime",
      "Heating Tech": "Smartcore Induction (Bladeless)",
      "Compatibility": "TEREA Tobacco Sticks",
      "Charging": "USB Type-C"
    },
    "inStock": true,
    "image": "/products/9.png"
  },
  {
    "id": "p-iqos-iluma-i-one-slate-blue",
    "slug": "iqos-iluma-i-one-slate-blue-kit-delhi",
    "name": "IQOS ILUMA i One Slate Blue Kit",
    "subtitle": "All-in-One Pocket Design | 20 Consecutive Uses | Slate Blue",
    "storeLocation": "Vape Shop Delhi",
    "brand": "IQOS",
    "category": "pod-systems",
    "price": 12500,
    "originalPrice": 14500,
    "rating": 4.9,
    "reviewsCount": 84,
    "soldCount": "530+",
    "badge": "All-in-One IQOS",
    "features": [
      {
        "text": "20 Consecutive Uses",
        "icon": "battery"
      },
      {
        "text": "AutoStart & FlexPuff",
        "icon": "diamond"
      },
      {
        "text": "Slate Blue Finish",
        "icon": "leaf"
      },
      {
        "text": "Bladeless Induction",
        "icon": "cloud"
      }
    ],
    "description": "Order original IQOS ILUMA i One Slate Blue Kit in Delhi. Compact all-in-one heated tobacco device delivering up to 20 consecutive uses per full charge with AutoStart convenience.",
    "productDetails": [
      "100% Authentic factory-sealed IQOS ILUMA i One Slate Blue",
      "Up to 20 consecutive uses on a single charge with fast Type-C charging",
      "Bladeless induction heating compatible with TEREA sticks",
      "Express 30–60 min delivery across Delhi NCR"
    ],
    "flavors": [
      "Slate Blue"
    ],
    "specifications": {
      "Brand": "IQOS",
      "Model": "ILUMA i One",
      "Color": "Slate Blue",
      "Battery": "20 Consecutive Uses"
    },
    "inStock": true,
    "image": "/products/10.png"
  },
  {
    "id": "p-elfbar-raya-d3-pro-30k-black-gold",
    "slug": "elfbar-raya-d3-pro-30k-black-gold-edition",
    "name": "ELFBAR Raya D3 Pro 30K Black Gold Edition",
    "subtitle": "30,000 Puffs | Triple Output Mode | Luxury Black Gold",
    "storeLocation": "Vape Shop Delhi",
    "brand": "ELFBAR",
    "category": "disposable-vapes",
    "price": 2500,
    "originalPrice": 2999,
    "rating": 4.9,
    "reviewsCount": 175,
    "soldCount": "1.2k+",
    "badge": "Black Gold 30K",
    "puffs": 30000,
    "features": [
      {
        "text": "30,000 Puffs",
        "icon": "battery"
      },
      {
        "text": "Lite / Smooth / Turbo",
        "icon": "diamond"
      },
      {
        "text": "Black Gold Finish",
        "icon": "leaf"
      },
      {
        "text": "Smart Curved Screen",
        "icon": "cloud"
      }
    ],
    "description": "Buy ELFBAR Raya D3 Pro 30K Black Gold Edition in Delhi. Features a luxury black-and-gold chassis, curved digital screen, and 3-stage wattage modes (Lite, Smooth, Turbo).",
    "productDetails": [
      "100% Original ELFBAR Raya D3 Pro with official scratch QR code",
      "3 adjustable power modes for customized cloud and throat hit",
      "30–60 min doorstep delivery in Delhi"
    ],
    "flavors": [
      "Grape Ice",
      "Peach Ice",
      "Watermelon Ice",
      "Blueberry Mint"
    ],
    "specifications": {
      "Puff Count": "Up to 30,000 Puffs",
      "Brand": "ELFBAR",
      "Modes": "Lite / Smooth / Turbo",
      "Nicotine": "50mg (5%)"
    },
    "inStock": true,
    "image": "/products/11.png"
  },
  {
    "id": "p-elfbar-raya-d3-25k-flavor-showcase",
    "slug": "elfbar-raya-d3-25k-puffs-flavor-showcase",
    "name": "ELFBAR Raya D3 25K Puffs Flavor Showcase",
    "subtitle": "25,000 Puffs | Tri-Mode Power | Digital Side Display",
    "storeLocation": "Vape Shop Delhi",
    "brand": "ELFBAR",
    "category": "disposable-vapes",
    "price": 2000,
    "originalPrice": 2500,
    "rating": 4.8,
    "reviewsCount": 158,
    "soldCount": "1.1k+",
    "badge": "25K Popular",
    "puffs": 25000,
    "features": [
      {
        "text": "25,000 Puffs",
        "icon": "battery"
      },
      {
        "text": "3 Power Modes",
        "icon": "diamond"
      },
      {
        "text": "All Top Flavors",
        "icon": "leaf"
      },
      {
        "text": "Type-C Fast Charge",
        "icon": "cloud"
      }
    ],
    "description": "Order genuine ELFBAR Raya D3 25K Puffs in Delhi. Renowned for its crisp digital display, adjustable airflow, and huge lineup of authentic fruit & ice flavors.",
    "productDetails": [
      "100% Authentic ELFBAR Raya D3 with scannable QR verification",
      "25,000 puffs capacity with Lite, Smooth & Turbo output",
      "Same-hour express delivery across Delhi NCR"
    ],
    "flavors": [
      "Watermelon Ice",
      "Double Mango",
      "Kiwi Passion Fruit Guava",
      "Blue Razz Ice"
    ],
    "specifications": {
      "Puff Count": "Up to 25,000 Puffs",
      "Brand": "ELFBAR",
      "Charging": "Type-C",
      "Nicotine": "50mg (5%)"
    },
    "inStock": true,
    "image": "/products/12.png"
  },
  {
    "id": "p-elfbar-ice-king-40k-fruit-edition",
    "slug": "elfbar-ice-king-40k-fruit-edition",
    "name": "ELFBAR Ice King 40K Fruit Edition",
    "subtitle": "40,000 Puffs | 5-Level Coolness | Exotic Fruit Blends",
    "storeLocation": "Vape Shop Delhi",
    "brand": "ELFBAR",
    "category": "disposable-vapes",
    "price": 2500,
    "originalPrice": 3000,
    "rating": 4.9,
    "reviewsCount": 136,
    "soldCount": "910+",
    "badge": "Fruit Edition 40K",
    "puffs": 40000,
    "features": [
      {
        "text": "40,000 Puffs",
        "icon": "battery"
      },
      {
        "text": "5-Level Ice Control",
        "icon": "diamond"
      },
      {
        "text": "Tropical Fruit Blends",
        "icon": "leaf"
      },
      {
        "text": "Type-C Rechargeable",
        "icon": "cloud"
      }
    ],
    "description": "Buy ELFBAR Ice King 40K Fruit Edition in Delhi. Packed with juicy tropical fruit formulations and a 5-step ice level slider for personalized cooling.",
    "productDetails": [
      "100% Genuine ELFBAR Ice King Fruit Edition with factory QR code",
      "Massive 40,000 puff capacity with smart LED screen",
      "Express 30–60 min delivery across Delhi"
    ],
    "flavors": [
      "Mango Peach",
      "Watermelon Ice",
      "Strawberry Kiwi",
      "Mixed Berry"
    ],
    "specifications": {
      "Puff Count": "Up to 40,000 Puffs",
      "Brand": "ELFBAR",
      "Cooling": "5-Level Adjustable",
      "Nicotine": "50mg (5%)"
    },
    "inStock": true,
    "image": "/products/13.png"
  },
  {
    "id": "p-elfbar-raya-sobo-40k-gold-edition",
    "slug": "elfbar-raya-sobo-40k-puffs-gold-edition",
    "name": "ELFBAR Raya Sobo 40K Puffs Gold Edition",
    "subtitle": "40,000 Puffs | Premium Gold Finish | Dual Mesh",
    "storeLocation": "Vape Shop Delhi",
    "brand": "ELFBAR",
    "category": "disposable-vapes",
    "price": 2500,
    "originalPrice": 3000,
    "rating": 4.9,
    "reviewsCount": 114,
    "soldCount": "760+",
    "badge": "Gold Edition 40K",
    "puffs": 40000,
    "features": [
      {
        "text": "40,000 Puffs",
        "icon": "battery"
      },
      {
        "text": "Luxury Gold Finish",
        "icon": "diamond"
      },
      {
        "text": "Dual Mesh Coil",
        "icon": "leaf"
      },
      {
        "text": "Type-C Charging",
        "icon": "cloud"
      }
    ],
    "description": "Order ELFBAR Raya Sobo 40K Puffs Gold Edition in Delhi. Premium metallic gold finish paired with 40,000 puffs and ultra-smooth dual mesh vapor.",
    "productDetails": [
      "100% Original ELFBAR Raya Sobo Gold Edition with scratch QR seal",
      "40,000 puffs high-capacity rechargeable tank",
      "30–60 min doorstep delivery in Delhi NCR"
    ],
    "flavors": [
      "Blueberry Ice",
      "Grape Mint",
      "Lush Ice",
      "Miami Mint"
    ],
    "specifications": {
      "Puff Count": "Up to 40,000 Puffs",
      "Brand": "ELFBAR",
      "Finish": "Gold Edition",
      "Nicotine": "50mg (5%)"
    },
    "inStock": true,
    "image": "/products/14.png"
  },
  {
    "id": "p-elfbar-ice-king-40k-summer-edition",
    "slug": "elfbar-ice-king-40k-summer-edition",
    "name": "ELFBAR Ice King 40K Summer Edition",
    "subtitle": "40,000 Puffs | Summer Chill | 5-Level Ice Control",
    "storeLocation": "Vape Shop Delhi",
    "brand": "ELFBAR",
    "category": "disposable-vapes",
    "price": 2500,
    "originalPrice": 3000,
    "rating": 4.9,
    "reviewsCount": 148,
    "soldCount": "1.0k+",
    "badge": "Summer Chill 40K",
    "puffs": 40000,
    "features": [
      {
        "text": "40,000 Puffs",
        "icon": "battery"
      },
      {
        "text": "Summer Chill Blends",
        "icon": "leaf"
      },
      {
        "text": "5-Level Ice Switch",
        "icon": "diamond"
      },
      {
        "text": "Type-C Fast Charge",
        "icon": "cloud"
      }
    ],
    "description": "Buy authentic ELFBAR Ice King 40K Summer Edition in Delhi. Engineered for maximum refreshment with 5-level adjustable coolness and 40,000 puffs.",
    "productDetails": [
      "100% Authentic ELFBAR Ice King Summer Edition with scratch QR code",
      "Built-in smart display for battery & e-liquid monitoring",
      "Express delivery across Delhi NCR in 30–60 minutes"
    ],
    "flavors": [
      "Mango Ice",
      "Watermelon Ice",
      "Grape Ice",
      "Triple Mint"
    ],
    "specifications": {
      "Puff Count": "Up to 40,000 Puffs",
      "Brand": "ELFBAR",
      "Edition": "Summer Edition",
      "Nicotine": "50mg (5%)"
    },
    "inStock": true,
    "image": "/products/15.png"
  },
  {
    "id": "p-iqos-iluma-i-one-neon-multicolor",
    "slug": "iqos-iluma-i-one-neon-multi-color-edition",
    "name": "IQOS ILUMA i One Neon Multi-Color Edition",
    "subtitle": "Limited Neon Edition | 20 Consecutive Uses | Bladeless",
    "storeLocation": "Vape Shop Delhi",
    "brand": "IQOS",
    "category": "pod-systems",
    "price": 12500,
    "originalPrice": 14900,
    "rating": 4.9,
    "reviewsCount": 68,
    "soldCount": "340+",
    "badge": "Limited Edition",
    "features": [
      {
        "text": "Limited Neon Finish",
        "icon": "diamond"
      },
      {
        "text": "20 Consecutive Uses",
        "icon": "battery"
      },
      {
        "text": "TEREA Compatible",
        "icon": "leaf"
      },
      {
        "text": "100% Sealed Import",
        "icon": "cloud"
      }
    ],
    "description": "Buy limited-edition IQOS ILUMA i One Neon Multi-Color Edition in Delhi. Vibrant multi-color gradient body with bladeless Smartcore Induction heating.",
    "productDetails": [
      "100% Genuine imported IQOS ILUMA i One Neon Edition",
      "20 consecutive uses per charge with AutoStart & FlexPuff",
      "Fast 30–60 min delivery in South Delhi, CP, Gurgaon & Noida"
    ],
    "flavors": [
      "Neon Multi-Color"
    ],
    "specifications": {
      "Brand": "IQOS",
      "Model": "ILUMA i One",
      "Edition": "Neon Multi-Color",
      "Compatibility": "TEREA Sticks"
    },
    "inStock": true,
    "image": "/products/16.png"
  },
  {
    "id": "p-iqos-iluma-i-one-moss-green",
    "slug": "iqos-iluma-i-one-moss-green-edition",
    "name": "IQOS ILUMA i One Moss Green Edition",
    "subtitle": "All-in-One Induction | Moss Green | 20 Uses Per Charge",
    "storeLocation": "Vape Shop Delhi",
    "brand": "IQOS",
    "category": "pod-systems",
    "price": 12500,
    "originalPrice": 14500,
    "rating": 4.9,
    "reviewsCount": 72,
    "soldCount": "390+",
    "badge": "Moss Green IQOS",
    "features": [
      {
        "text": "Moss Green Body",
        "icon": "leaf"
      },
      {
        "text": "20 Consecutive Uses",
        "icon": "battery"
      },
      {
        "text": "Bladeless Induction",
        "icon": "diamond"
      },
      {
        "text": "Type-C Fast Charge",
        "icon": "cloud"
      }
    ],
    "description": "Order original IQOS ILUMA i One Moss Green Edition in Delhi. Sleek anodized moss green chassis with bladeless TEREA heating and zero ash or cleaning.",
    "productDetails": [
      "100% Authentic factory-sealed IQOS ILUMA i One Moss Green",
      "Compact pocket-friendly all-in-one device",
      "Same-hour courier across Delhi NCR"
    ],
    "flavors": [
      "Moss Green"
    ],
    "specifications": {
      "Brand": "IQOS",
      "Model": "ILUMA i One",
      "Color": "Moss Green",
      "Compatibility": "TEREA Sticks"
    },
    "inStock": true,
    "image": "/products/17.png"
  },
  {
    "id": "p-pro-tube-60w-refillable-vape-pen",
    "slug": "pro-tube-60w-refillable-vape-pen-kit",
    "name": "Pro Tube 60W Refillable Vape Pen Kit",
    "subtitle": "60W Output | Refillable Sub-Ohm Tank | High Vapor",
    "storeLocation": "Vape Shop Delhi",
    "brand": "PRO TUBE",
    "category": "pod-systems",
    "price": 4999,
    "originalPrice": 5999,
    "rating": 4.8,
    "reviewsCount": 88,
    "soldCount": "420+",
    "badge": "60W Power Kit",
    "features": [
      {
        "text": "60W High Output",
        "icon": "battery"
      },
      {
        "text": "Refillable Tank",
        "icon": "diamond"
      },
      {
        "text": "Rich Cloud Density",
        "icon": "cloud"
      },
      {
        "text": "Type-C Fast Charge",
        "icon": "leaf"
      }
    ],
    "description": "Buy Pro Tube 60W Refillable Vape Pen Kit in Delhi. Heavy-duty 60W cylindrical vape mod kit built for rich flavor and dense vapor clouds with refillable mesh coils.",
    "productDetails": [
      "100% Authentic Pro Tube 60W Refillable Kit in sealed retail box",
      "Compatible with both freebase e-liquids and nicotine salts",
      "30–60 min express doorstep delivery across Delhi"
    ],
    "flavors": [
      "Matte Black",
      "Gunmetal"
    ],
    "specifications": {
      "Output Power": "Up to 60W",
      "Type": "Refillable Vape Pen Kit",
      "Charging": "Type-C"
    },
    "inStock": true,
    "image": "/products/18.png"
  },
  {
    "id": "p-vgod-cubano-black-60w-kit-nic-salt",
    "slug": "vgod-cubano-black-tobacco-60w-kit-nic-salt-30ml",
    "name": "VGOD Cubano Black Tobacco 60W Kit + Nic Salt 30ml",
    "subtitle": "Complete Combo Kit | 60W Device + Authentic VGOD 30ml Bottle",
    "storeLocation": "Vape Shop Delhi",
    "brand": "VGOD",
    "category": "pod-systems",
    "price": 3000,
    "originalPrice": 3600,
    "rating": 4.9,
    "reviewsCount": 154,
    "soldCount": "980+",
    "badge": "Value Combo Kit",
    "features": [
      {
        "text": "60W Kit + 30ml Salt",
        "icon": "diamond"
      },
      {
        "text": "Cubano Black Tobacco",
        "icon": "leaf"
      },
      {
        "text": "Rechargeable Battery",
        "icon": "battery"
      },
      {
        "text": "Ready to Vape Combo",
        "icon": "cloud"
      }
    ],
    "description": "Order VGOD Cubano Black Tobacco 60W Kit + Nic Salt 30ml Combo in Delhi. Includes a 60W refillable pod/pen kit paired with a sealed 30ml bottle of California's famous VGOD Cubano Black.",
    "productDetails": [
      "Complete starter bundle: 60W device + 30ml VGOD Cubano Black Nic Salt",
      "Rich aged cigar tobacco blended with smooth creamy custard notes",
      "100% Authentic imported VGOD seal with express 30–60 min Delhi delivery"
    ],
    "flavors": [
      "Cubano Black Tobacco"
    ],
    "specifications": {
      "Brand": "VGOD",
      "Included": "60W Kit + 30ml Nic Salt",
      "Flavor": "Cubano Black Tobacco"
    },
    "inStock": true,
    "image": "/products/19.png"
  },
  {
    "id": "p-vgod-cubano-black-50w-ice-kit-nic-salt",
    "slug": "vgod-cubano-black-tobacco-50w-ice-kit-nic-salt-30ml",
    "name": "VGOD Cubano Black Tobacco 50W Ice Kit + Nic Salt 30ml",
    "subtitle": "Complete Ice Combo | 50W Device + VGOD 30ml Bottle",
    "storeLocation": "Vape Shop Delhi",
    "brand": "VGOD",
    "category": "pod-systems",
    "price": 3000,
    "originalPrice": 3600,
    "rating": 4.9,
    "reviewsCount": 132,
    "soldCount": "840+",
    "badge": "Ice Combo Kit",
    "features": [
      {
        "text": "50W Kit + 30ml Salt",
        "icon": "diamond"
      },
      {
        "text": "Cubano Black Ice",
        "icon": "leaf"
      },
      {
        "text": "Type-C Rechargeable",
        "icon": "battery"
      },
      {
        "text": "Complete Value Bundle",
        "icon": "cloud"
      }
    ],
    "description": "Buy VGOD Cubano Black Tobacco 50W Ice Kit + Nic Salt 30ml in Delhi. Smooth bold tobacco with a crisp menthol twist paired with a sleek 50W refillable device.",
    "productDetails": [
      "Complete combo: 50W device + original 30ml VGOD Nic Salt bottle",
      "Smooth throat hit ideal for ex-smokers in Delhi",
      "Discreet 30–60 min express delivery across Delhi NCR"
    ],
    "flavors": [
      "Cubano Black Ice"
    ],
    "specifications": {
      "Brand": "VGOD",
      "Included": "50W Kit + 30ml Nic Salt",
      "Flavor": "Cubano Black Ice"
    },
    "inStock": true,
    "image": "/products/20.png"
  },
];

export function getProductBySlug(slug) {
  if (!slug) return PRODUCTS[0];
  const normalized = String(slug).toLowerCase().trim();
  return (
    PRODUCTS.find(
      (p) =>
        p.slug.toLowerCase() === normalized ||
        p.id.toLowerCase() === normalized ||
        (p.aliasSlugs && p.aliasSlugs.some((s) => s.toLowerCase() === normalized))
    ) || PRODUCTS[0]
  );
}
