import { Product } from '../types';

export const SEEDED_PRODUCTS: Product[] = [
  // ================= PURIFIERS (11 Products) =================
  {
    id: 'fn-pur-01',
    sku: 'FN-RO-ULTRA12',
    name: 'Fine Nova Ultra RO+UV+UF+Alkaline 12L Purifier',
    category: 'purifiers',
    description: 'Next-generation 8-stage domestic water purifier with Active Copper, Alkaline remineralizer, and high-recovery RO membrane. Designed for municipal and high-TDS borehole water up to 2500 ppm.',
    features: [
      '8-Stage Purification with Mineralizer',
      'High-grade 100 GPD TFC Membrane',
      'Food-grade 12L UV-sterilized Storage Tank',
      'Real-time Digital TDS & Filter Life Display',
      'Zero-Splash Smart Dispensing Tap'
    ],
    images: [
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 15499,
    wholesalePrice: 10200,
    dealerMoq: 5,
    stock: 45,
    rating: 4.8,
    reviewCount: 142,
    specifications: {
      'Purification Technology': 'RO + UV + UF + Alkaline Mineralizer',
      'Storage Capacity': '12 Liters',
      'Purification Rate': 'Up to 20 Liters/Hour',
      'Max TDS Tolerance': '2500 ppm',
      'Power Consumption': '60 Watts (24V DC)',
      'Dimensions (W x D x H)': '390 x 275 x 520 mm',
      'Weight': '9.5 kg',
      'Tank Material': 'ABS Food-Grade Plastic'
    },
    warranty: '1 Year Comprehensive + 2 Years Free Service Support',
    serviceInfo: 'Free professional installation within 48 hours across metro and tier-1 cities.',
    isFeatured: true,
    bestSeller: true
  },
  {
    id: 'fn-pur-02',
    sku: 'FN-RO-UNDERSINK',
    name: 'Fine Nova Under-Sink Compact RO with Stainless Steel Faucet',
    category: 'purifiers',
    description: 'Sleek under-counter direct-flow reverse osmosis purifier that preserves kitchen counter space. Features a high-flow 400 GPD tankless design with gooseneck brushed SUS304 faucet.',
    features: [
      'Space-saving Under-counter Cabinet Design',
      '400 GPD Tankless Instant Fresh Flow',
      '1.2 L/min rapid flow rate',
      'Lead-free Solid Stainless Steel 304 Faucet',
      'Auto-flush mechanism for extended membrane longevity'
    ],
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 19999,
    wholesalePrice: 13800,
    dealerMoq: 4,
    stock: 28,
    rating: 4.9,
    reviewCount: 96,
    specifications: {
      'Purification Technology': 'Tankless RO + Carbon Polisher',
      'Flow Rate': '1.2 L/min direct flow',
      'Max TDS Input': '2000 ppm',
      'Faucet Material': 'Brushed SUS304 Stainless Steel',
      'Power Consumption': '75W',
      'Dimensions': '420 x 140 x 390 mm',
      'Weight': '8.2 kg'
    },
    warranty: '2 Years Manufacturer Warranty',
    serviceInfo: 'Under-sink mounting and plumbing kit included with free engineer visit.',
    isFeatured: true
  },
  {
    id: 'fn-pur-03',
    sku: 'FN-COMM-50LPH',
    name: 'Fine Nova Commercial 50 LPH Stainless Steel RO Plant',
    category: 'purifiers',
    description: 'Heavy-duty 50 Liters-Per-Hour commercial reverse osmosis unit built on a skid-mounted 304 stainless steel frame. Ideal for corporate offices, clinics, schools, and boutique cafes.',
    features: [
      'Twin 300 GPD Commercial Membranes',
      'Dual High-Torque 36V Commercial Booster Pumps',
      'Industrial SS304 Skid with Anti-Vibration Pads',
      'Digital Flow & Dual Pressure Gauges',
      'Heavy 20-inch Jumbo Pre-filter Housings'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 38500,
    wholesalePrice: 27900,
    dealerMoq: 2,
    stock: 14,
    rating: 4.7,
    reviewCount: 38,
    specifications: {
      'Capacity': '50 Liters per Hour',
      'Membrane': '2 x 300 GPD Commercial Dow Filmtec',
      'Pump': 'Dual 36V DC Booster Pumps',
      'Structure': 'SS304 Industrial Grade Skid',
      'Pre-filters': '20" Spun + 20" Carbon Block',
      'Power Input': '220V AC, 50Hz, 180W',
      'Weight': '24.5 kg'
    },
    warranty: '1 Year On-site Industrial Warranty',
    serviceInfo: 'Dedicated industrial service engineer support with priority 24h SLA.',
    bestSeller: true
  },
  {
    id: 'fn-pur-04',
    sku: 'FN-COMM-100LPH',
    name: 'Fine Nova Commercial 100 LPH Dual-Membrane Industrial RO System',
    category: 'purifiers',
    description: 'High-throughput 100 LPH RO water plant engineered for factories, hospitals, and restaurants. Features automatic backwash, raw water solenoid, and continuous duty pump.',
    features: [
      '100 L/Hour continuous industrial output',
      'Dual 4040 Commercial RO Membrane Vessels',
      'Rotary Vane High-Pressure Pump',
      'Integrated High/Low Pressure Cut-off and TDS Monitor',
      'Corrosion-resistant powder-coated structural frame'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 59900,
    wholesalePrice: 44500,
    dealerMoq: 1,
    stock: 8,
    rating: 4.9,
    reviewCount: 22,
    specifications: {
      'Output Capacity': '100 Liters / Hour',
      'Membrane Configuration': '4040 High-Rejection TFC',
      'Operating Pressure': '150 - 200 PSI',
      'Feed Water TDS': 'Up to 3000 ppm',
      'Power Rating': '0.75 HP Single Phase Motor',
      'Dimensions': '650 x 480 x 1400 mm',
      'Weight': '48 kg'
    },
    warranty: '1 Year Industrial Warranty with Quarterly Service Visits',
    serviceInfo: 'Full site audit and commissioning included.',
    isFeatured: true
  },
  {
    id: 'fn-pur-05',
    sku: 'FN-HOTCOLD-01',
    name: 'Fine Nova Hot & Cold Alkaline RO Multi-Dispense Purifier',
    category: 'purifiers',
    description: 'All-in-one residential countertop RO system delivering instant 90°C boiling water for teas, chilled 8°C water for summer, and ambient mineral-rich water on demand.',
    features: [
      'Instant 3-Temperature Dispensing (Hot, Ambient, Cold)',
      'Compressor-based active chilling system',
      'Child Lock on 90°C Hot Water tap',
      'Touch LED control panel with temperature preset',
      'Integrated 8L Multi-Chamber Storage'
    ],
    images: [
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 24999,
    wholesalePrice: 17800,
    dealerMoq: 3,
    stock: 22,
    rating: 4.6,
    reviewCount: 65,
    specifications: {
      'Hot Water Capacity': '1.5 Liters (90°C)',
      'Cold Water Capacity': '2.0 Liters (8°C)',
      'Ambient Capacity': '4.5 Liters',
      'Heating Power': '500 Watts',
      'Cooling Power': '85 Watts (R134a Eco Refrigerant)',
      'Dimensions': '310 x 380 x 510 mm',
      'Weight': '13.8 kg'
    },
    warranty: '1 Year Comprehensive + 3 Years Compressor Warranty',
    serviceInfo: 'Complimentary demo, wall/countertop setup, and 1-year filter kit.'
  },
  {
    id: 'fn-pur-06',
    sku: 'FN-GRAV-20L',
    name: 'Fine Nova Gravity Stainless Steel Non-Electric Water Filter 20L',
    category: 'purifiers',
    description: 'Eco-friendly, zero-electricity gravity water filter crafted from food-grade 304 stainless steel. Fitted with dual micro-porous ceramic candle filters with activated silver carbon.',
    features: [
      'Zero Electricity & Zero Water Wastage',
      'Durable Heavy-Gauge Food Grade 304 Stainless Steel',
      'Dual Ceramic Candle Micro-Filtration (0.2 Micron)',
      'Removes 99.99% Bacteria, Cysts, and Suspended Turbidity',
      'Emergency Preparedness & Rural Friendly'
    ],
    images: [
      'https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 4299,
    wholesalePrice: 2850,
    dealerMoq: 8,
    stock: 65,
    rating: 4.5,
    reviewCount: 110,
    specifications: {
      'Capacity': '20 Liters (10L Upper + 10L Lower)',
      'Filter Element': '2 x Micro-porous Ceramic Candles',
      'Material': 'AISI 304 High-Polished Stainless Steel',
      'Filtration Rate': '1.5 - 2.5 Liters / Hour',
      'Dimensions': '240 mm diameter x 540 mm height',
      'Weight': '3.9 kg'
    },
    warranty: '5 Years Steel Body Guarantee, 6 Months on Spigot Tap',
    serviceInfo: 'Self-assembly in 5 minutes. Replacement candles widely available.'
  },
  {
    id: 'fn-pur-07',
    sku: 'FN-RO-ECO8L',
    name: 'Fine Nova Eco Smart 8L Wall-Mounted Domestic RO',
    category: 'purifiers',
    description: 'Affordable, energy-efficient RO water purifier engineered for municipal water supplies up to 1000 ppm TDS. Compact transparent tank design with clear water level indicator.',
    features: [
      '6-Stage Filtration (Sediment, Pre-Carbon, RO, Post-Carbon, Micro-Filter)',
      'Transparent Food Grade 8L Tank',
      'Low Power 30W High-Efficiency Pump',
      'Automatic Cut-off on Tank Full & Dry Run Protection',
      'Easy wall-mount bracket kit included'
    ],
    images: [
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 8999,
    wholesalePrice: 5950,
    dealerMoq: 6,
    stock: 55,
    rating: 4.4,
    reviewCount: 88,
    specifications: {
      'Purification Technology': 'RO + Taste Enhancer',
      'Capacity': '8 Liters',
      'Flow Rate': '12 LPH',
      'Dimensions': '320 x 250 x 460 mm',
      'Weight': '6.8 kg',
      'Voltage': '220V AC, 50Hz'
    },
    warranty: '1 Year Electrical Parts Warranty',
    serviceInfo: 'Installation assistance provided by certified Fine Nova technicians.'
  },
  {
    id: 'fn-pur-08',
    sku: 'FN-UV-DIRECT',
    name: 'Fine Nova Crystal Inline UV+UF Non-RO Water Purifier',
    category: 'purifiers',
    description: 'Ideal for municipal water with low TDS (under 250 ppm) where vital natural minerals should be preserved. Uses an 11W Philips UV chamber and 0.01 micron Ultrafiltration membrane.',
    features: [
      'Retains 100% of Natural Minerals & Electrolytes',
      'Zero Wastewater discharge',
      'High Intensity 11W Phillips UV Chamber',
      'Hollow Fiber 0.01 Micron UF Membrane',
      'Instant direct flow without storage tank stagnation'
    ],
    images: [
      'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 7499,
    wholesalePrice: 4890,
    dealerMoq: 5,
    stock: 35,
    rating: 4.7,
    reviewCount: 54,
    specifications: {
      'Purification Technology': 'UV + UF Micro-Filtration',
      'Flow Rate': '60 Liters / Hour (1 L/min direct)',
      'UV Lamp Wattage': '11 Watts (Philips Glass)',
      'Max Input TDS': '300 ppm',
      'Body Material': 'ABS Engineered Thermoplastic',
      'Dimensions': '360 x 180 x 380 mm',
      'Weight': '5.2 kg'
    },
    warranty: '1 Year Warranty on Electricals & UV Ballast',
    serviceInfo: 'Standard 48-hour technician doorstep installation.'
  },
  {
    id: 'fn-pur-09',
    sku: 'FN-RO-COPPER10',
    name: 'Fine Nova Copper Infusion RO+UV+Zinc Alkaline 10L',
    category: 'purifiers',
    description: 'Infuses pure purified water with ayurvedic copper and zinc micronutrients automatically. Advanced carbon post-filter ensures sweet, crisp drinking water.',
    features: [
      'Active Copper + Zinc Micro-Dosing Technology',
      'Alkaline pH stabilizer (pH 8.0 - 8.5)',
      '10L Antibacterial Coated Storage Tank',
      'Smart LED filter replacement indicator',
      'High-grade 80 GPD Filmtec RO membrane'
    ],
    images: [
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 16999,
    wholesalePrice: 11400,
    dealerMoq: 4,
    stock: 32,
    rating: 4.8,
    reviewCount: 76,
    specifications: {
      'Capacity': '10 Liters',
      'Stages': '7-Stage Purification',
      'Copper Content': '0.05 mg/L optimum infusion',
      'Max TDS': '2000 ppm',
      'Dimensions': '380 x 260 x 500 mm',
      'Weight': '8.9 kg'
    },
    warranty: '1 Year Comprehensive + 1 Year Extended Service',
    serviceInfo: 'Doorstep service with verified genuine copper cartridge replacement.'
  },
  {
    id: 'fn-pur-10',
    sku: 'FN-RO-DIALYSIS25',
    name: 'Fine Nova Medical-Grade 25 LPH High-Purity RO System',
    category: 'purifiers',
    description: 'Precision RO system for dental clinics, pathology laboratories, and pharmaceutical compounding. Features double-pass purification and conductivity/TDS sensor monitors.',
    features: [
      'Sub-10 ppm High Purity Conductivity Output',
      'Dual 150 GPD Medical-Grade Membranes',
      'Food-grade 316L Stainless Steel Internal Tubing',
      'Calibrated Digital Conductivity Readout',
      'Built-in Recirculation Loop to prevent biofilm'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 32000,
    wholesalePrice: 22800,
    dealerMoq: 2,
    stock: 12,
    rating: 4.9,
    reviewCount: 19,
    specifications: {
      'Purification Rate': '25 Liters / Hour',
      'TDS Rejection Rate': '98.5% - 99.2%',
      'Sensors': 'Inline TDS & Conductivity Probe',
      'Power': '24V DC / 100W',
      'Weight': '16.5 kg'
    },
    warranty: '2 Years Comprehensive Laboratory Warranty',
    serviceInfo: 'Includes calibration certificate and validation documents.'
  },
  {
    id: 'fn-pur-11',
    sku: 'FN-RO-IOTSMART',
    name: 'Fine Nova IoT Smart Connected RO Purifier with Mobile Telemetry',
    category: 'purifiers',
    description: 'WiFi-enabled water purifier with smartphone app synchronization. Monitor daily water consumption, real-time input/output TDS, and automated filter reorder diagnostics.',
    features: [
      'WiFi 2.4GHz Smart Telemetry Module',
      'Real-time Flow Rate & Daily Liters Tracked',
      'Automatic Leakage Auto-Shutoff Valve',
      'Filter Life Countdown in Days & Liters',
      'Premium Metallic Navy Blue Front Facade'
    ],
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 18499,
    wholesalePrice: 12600,
    dealerMoq: 4,
    stock: 24,
    rating: 4.7,
    reviewCount: 43,
    specifications: {
      'Connectivity': 'WiFi 802.11 b/g/n + Bluetooth 5.0',
      'Tank Volume': '10 Liters',
      'Stages': 'RO + UV + Mineral Cartridge',
      'Dimensions': '370 x 270 x 510 mm',
      'Weight': '9.1 kg'
    },
    warranty: '1 Year Full Warranty with OTA Firmware Updates',
    serviceInfo: 'Includes fine nova cloud telemetry support.'
  },

  // ================= DISPENSERS (10 Products) =================
  {
    id: 'fn-dis-01',
    sku: 'FN-DIS-BOTTLE-BOT',
    name: 'Fine Nova Bottom-Loading 3-Tap Water Dispenser (Hot, Normal, Cold)',
    category: 'dispensers',
    description: 'Ergonomic bottom-loading dispenser eliminating heavy 20-liter bottle lifting. Heavy-duty stainless steel cold water reservoir and silent compressor cooling.',
    features: [
      'Bottom Loading - No Heavy Lifting Required',
      '3 Dedicated Taps: Hot (85-95°C), Ambient, Cold (4-10°C)',
      'High Efficiency Compressor with Eco R134a Gas',
      'Child Safety Lock on Hot Faucet',
      'Removable Spill Tray & Hidden Storage Compartment'
    ],
    images: [
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 14999,
    wholesalePrice: 10500,
    dealerMoq: 4,
    stock: 36,
    rating: 4.8,
    reviewCount: 89,
    specifications: {
      'Cold Water Capacity': '3.2 Liters / Hour',
      'Hot Water Capacity': '5.0 Liters / Hour',
      'Cooling Power': '90 Watts',
      'Heating Power': '500 Watts',
      'Tank Material': 'Food Grade SUS304',
      'Dimensions': '310 x 360 x 1040 mm',
      'Weight': '16.2 kg'
    },
    warranty: '1 Year Warranty + 3 Years Compressor Guarantee',
    serviceInfo: 'Free on-site servicing and annual compressor maintenance check.',
    isFeatured: true,
    bestSeller: true
  },
  {
    id: 'fn-dis-02',
    sku: 'FN-DIS-TOPLOAD-COMPACT',
    name: 'Fine Nova Top-Loading Freestanding Hot & Cold Dispenser with Cooling Cabinet',
    category: 'dispensers',
    description: 'Durable freestanding dispenser with an integrated 14-liter lower mini-refrigerator cabinet. Perfect for conference rooms, offices, and waiting lounges.',
    features: [
      'Top-load mechanism compatible with 10L to 20L jars',
      'Lower 14L Mini Cooling Cabinet for beverages and snacks',
      'High-recovery heating element for rapid tea/coffee brewing',
      'Quiet tropicalized reciprocating compressor'
    ],
    images: [
      'https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 11999,
    wholesalePrice: 8300,
    dealerMoq: 5,
    stock: 42,
    rating: 4.6,
    reviewCount: 67,
    specifications: {
      'Cooling Method': 'Compressor Refrigeration',
      'Cold Water Temp': '≤ 10°C',
      'Hot Water Temp': '≥ 90°C',
      'Cabinet Volume': '14 Liters',
      'Dimensions': '320 x 330 x 980 mm',
      'Weight': '14.5 kg'
    },
    warranty: '1 Year Comprehensive Warranty',
    serviceInfo: 'Doorstep technician visit for any cooling or valve maintenance.'
  },
  {
    id: 'fn-dis-03',
    sku: 'FN-COOLER-SS40L',
    name: 'Fine Nova Heavy-Duty Stainless Steel 40L Commercial Water Cooler',
    category: 'dispensers',
    description: 'Full food-grade stainless steel water cooler engineered for educational institutions, temples, and factories. Delivers 40 liters of chilled drinking water per hour.',
    features: [
      'All SS304 Body and Seamless Internal Water Tank',
      'Twin Brass Chrome-Plated Push Faucets',
      'Heavy-duty Kirloskar / Tecumseh Compressor',
      'Thermostat Temperature Control (10°C - 25°C)',
      'Rear Inlet connection for direct RO purifier feed'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 28500,
    wholesalePrice: 20500,
    dealerMoq: 2,
    stock: 18,
    rating: 4.9,
    reviewCount: 31,
    specifications: {
      'Cooling Capacity': '40 Liters / Hour',
      'Storage Tank': '40 Liters Stainless Steel SUS304',
      'Faucets': '2 x Push-lever chrome taps',
      'Compressor': 'Heavy Tropical Hermetic Compressor',
      'Current Rating': '2.5 Amps (230V AC)',
      'Dimensions': '440 x 440 x 1150 mm',
      'Weight': '35 kg'
    },
    warranty: '1 Year Industrial Warranty on Body and Compressor',
    serviceInfo: 'Direct plumbing assistance and annual descaling service available.'
  },
  {
    id: 'fn-dis-04',
    sku: 'FN-COOLER-SS80L',
    name: 'Fine Nova High-Capacity 80L Stainless Steel Water Cooler (3-Tap)',
    category: 'dispensers',
    description: 'High-throughput 80-liter industrial water chiller with three heavy-duty taps. Built to handle heavy crowd usage in transport hubs, industrial dining halls, and schools.',
    features: [
      '80 Liters/Hour chilled output capacity',
      '3 Heavy-duty brass nickel-plated spring faucets',
      'Reinforced 0.8mm gauge SS304 exterior casing',
      'High-speed copper cooling coil with thermal insulation',
      'Overload protector and internal fuse cutoff'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 42000,
    wholesalePrice: 30800,
    dealerMoq: 2,
    stock: 10,
    rating: 4.8,
    reviewCount: 24,
    specifications: {
      'Storage': '80 Liters',
      'Cooling Rate': '80 Liters / Hour',
      'Faucets': '3 Taps (2 Cold, 1 Normal)',
      'Refrigerant': 'R134a CFC Free',
      'Dimensions': '560 x 520 x 1280 mm',
      'Weight': '52 kg'
    },
    warranty: '1 Year Heavy-Duty Commercial Warranty',
    serviceInfo: 'Site delivery with installation support nationwide.'
  },
  {
    id: 'fn-dis-05',
    sku: 'FN-DIS-TOUCHLESS',
    name: 'Fine Nova Touchless Infrared Sensor Water Dispenser',
    category: 'dispensers',
    description: 'Hygienic touchless water dispenser activated by proximity sensors. Eliminates bacterial cross-contamination in medical clinics, sterile labs, and tech offices.',
    features: [
      'Dual Infrared Proximity Sensors (0.1s response)',
      'Dual Outlets for Ambient and Chilled Water',
      'Integrated UV-C LED sterilizing nozzle',
      'Digital dispense timer with auto-shutoff safety',
      'Brushed titanium anti-fingerprint finish'
    ],
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 17500,
    wholesalePrice: 12200,
    dealerMoq: 3,
    stock: 25,
    rating: 4.7,
    reviewCount: 39,
    specifications: {
      'Sensor Range': '5 - 10 cm',
      'Dispense Volume Preset': '250ml, 500ml, Continuous',
      'Tank Volume': '5 Liters Cold, 5 Liters Ambient',
      'Cooling Tech': 'Semiconductor Silent Thermo-Electric',
      'Dimensions': '330 x 340 x 1020 mm',
      'Weight': '13.5 kg'
    },
    warranty: '1 Year Warranty on Electronic Sensor Board & Cooler',
    serviceInfo: 'Sensor calibration check included at 6 months.'
  },
  {
    id: 'fn-dis-06',
    sku: 'FN-DIS-TABLETOP',
    name: 'Fine Nova Compact Tabletop Countertop Dispenser (Hot & Normal)',
    category: 'dispensers',
    description: 'Space-saving countertop dispenser designed for kitchenettes, bedrooms, and small office cabins. Features instant boiling hot water and ambient drinking water.',
    features: [
      'Ultra-compact footprint fits any small counter',
      'Rapid 3-minute 95°C water heating',
      'Easy carry handles and lightweight body',
      'Over-temperature and dry-boil safety protection'
    ],
    images: [
      'https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 5499,
    wholesalePrice: 3750,
    dealerMoq: 6,
    stock: 48,
    rating: 4.4,
    reviewCount: 52,
    specifications: {
      'Type': 'Countertop Hot & Ambient',
      'Hot Tank Volume': '1.0 Liter',
      'Heating Speed': '5 Liters / Hour at 90°C',
      'Power': '420 Watts',
      'Dimensions': '280 x 290 x 410 mm',
      'Weight': '4.5 kg'
    },
    warranty: '1 Year Replacement Warranty',
    serviceInfo: 'Pan-India courier spare service.'
  },
  {
    id: 'fn-dis-07',
    sku: 'FN-DIS-POU-INLINE',
    name: 'Fine Nova Point-of-Use Direct RO Chiller Bar with Touch Display',
    category: 'dispensers',
    description: 'Bottleless direct-plumbed point-of-use water dispenser connected directly to municipal water. Features onboard 4-stage ultra-filtration and continuous ice bank cooling.',
    features: [
      'Bottleless Direct Plumbing Connection',
      'Integrated Internal 4-Stage Micro-Filters',
      'Ice Bank Rapid Cooling Core',
      'Color Touch Screen with Liters Counter',
      'Commercial Grade Italian Design'
    ],
    images: [
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 22999,
    wholesalePrice: 16200,
    dealerMoq: 3,
    stock: 19,
    rating: 4.8,
    reviewCount: 33,
    specifications: {
      'Water Source': 'Direct Tap Connection (1/4" Tube)',
      'Filtration': 'Sediment + Pre-Carbon + Ultrafiltration + Post-Carbon',
      'Cooling Rate': '15 L/h at 6°C',
      'Heating Rate': '10 L/h at 92°C',
      'Dimensions': '320 x 400 x 1060 mm',
      'Weight': '21.0 kg'
    },
    warranty: '2 Years Comprehensive Commercial Warranty',
    serviceInfo: 'Free filter cartridge pack and semi-annual sanitation visit.'
  },
  {
    id: 'fn-dis-08',
    sku: 'FN-DIS-WALL-CHILL',
    name: 'Fine Nova Wall-Mounted Drinking Water Fountain (SS304)',
    category: 'dispensers',
    description: 'Vandal-resistant wall-mounted drinking water fountain equipped with a bubbling bubbler valve and cup filler. Engineered for schools, parks, and corporate gyms.',
    features: [
      'Wall Hung Design saves valuable floor space',
      'Self-closing sanitary bubbler stream with anti-squirt hood',
      'Deep basin design reduces splashing',
      'Integrated water pressure regulator (20 - 100 PSI)'
    ],
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 18999,
    wholesalePrice: 13500,
    dealerMoq: 3,
    stock: 14,
    rating: 4.5,
    reviewCount: 17,
    specifications: {
      'Material': '18-Gauge SUS304 Brushed Steel',
      'Fittings': 'Solid Chrome Bubbler + Gooseneck filler',
      'Waste Drain': '1-1/4" Trap connection',
      'Mounting': 'Heavy Steel Wall Bracket',
      'Dimensions': '460 x 380 x 480 mm',
      'Weight': '11.8 kg'
    },
    warranty: '3 Years Structural Body Warranty',
    serviceInfo: 'Plumbing hardware installation kit included.'
  },
  {
    id: 'fn-dis-09',
    sku: 'FN-DIS-PUMP-USB',
    name: 'Fine Nova Rechargeable Electric Automatic Water Bottle Pump (USB-C)',
    category: 'dispensers',
    description: 'Portable USB-C rechargeable automatic pump that clips on top of standard 20L water cans. Features food-grade silicone tubing and LED touch button.',
    features: [
      'One-touch automatic water dispensing',
      'Long-lasting 1800mAh Battery (dispenses 6-8 full 20L jars per charge)',
      'Modern USB Type-C Fast Charging',
      'Food Grade BPA-Free Silicone Hose',
      'Compact and ideal for outdoor camping, offices, and homes'
    ],
    images: [
      'https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 999,
    wholesalePrice: 480,
    dealerMoq: 20,
    stock: 150,
    rating: 4.6,
    reviewCount: 280,
    specifications: {
      'Battery Capacity': '1800 mAh Li-ion',
      'Charging Port': 'USB Type-C (5V/1A)',
      'Pipe Length': '50 cm Silicone Tube',
      'Output Rate': '1.6 L/min',
      'Weight': '350 grams'
    },
    warranty: '6 Months Replacement Guarantee',
    serviceInfo: 'Direct OTC replacement at dealer centers.'
  },
  {
    id: 'fn-dis-10',
    sku: 'FN-DIS-HOT-INSTANT',
    name: 'Fine Nova Commercial Rapid Boiler 20L Water Urn',
    category: 'dispensers',
    description: 'Heavy gauge double-wall insulated water boiler urn for catering, hotels, and canteens. Rapidly boils 20 liters of water with keep-warm thermostatic regulation.',
    features: [
      '20 Liters Boiling Capacity with Water Level Gauge',
      'Double-wall insulated stainless steel body prevents burns',
      'Heavy-duty brass dispensing faucet with lock-open position',
      'Adjustable thermostat (30°C to 110°C)'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 6899,
    wholesalePrice: 4750,
    dealerMoq: 5,
    stock: 35,
    rating: 4.5,
    reviewCount: 41,
    specifications: {
      'Capacity': '20 Liters',
      'Power': '1800 Watts (220V AC)',
      'Body Material': 'SUS304 Double Wall',
      'Boiling Time': '35 minutes full capacity',
      'Dimensions': '310 x 310 x 560 mm',
      'Weight': '5.8 kg'
    },
    warranty: '1 Year Heating Element Warranty',
    serviceInfo: 'Spare heating elements and thermostat available on demand.'
  },

  // ================= PUMPS (10 Products) =================
  {
    id: 'fn-pmp-01',
    sku: 'FN-PMP-100GPD',
    name: 'Fine Nova 100 GPD Heavy-Duty RO Booster Pump (24V DC)',
    category: 'pumps',
    description: '100% pure copper-wound 100 GPD reverse osmosis booster pump. Produces consistent 125 PSI working pressure for high-rejection RO membranes with whisper-quiet operation.',
    features: [
      '100% Electrolytic Pure Copper Coil Winding',
      'High-grade diaphragm with corrosion-resistant valves',
      'Delivers sustained 125 - 135 PSI membrane pressure',
      'Low vibration rubber damper mounting feet',
      'Compatible with all domestic RO systems up to 100 GPD'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 1899,
    wholesalePrice: 1150,
    dealerMoq: 10,
    stock: 120,
    rating: 4.8,
    reviewCount: 215,
    specifications: {
      'Flow Rate': '1.6 Liters / Minute at 80 PSI',
      'Max Pressure': '135 PSI (9.3 Bar)',
      'Operating Voltage': '24V DC, 1.2 Amps',
      'Coil Material': 'Grade-A Electrolytic Copper',
      'Suction Height': '2 Meters self-priming',
      'Port Size': '3/8" Female NPT',
      'Weight': '1.85 kg'
    },
    warranty: '1 Year Full Replacement Guarantee',
    serviceInfo: 'Over-the-counter warranty swap across all authorized Fine Nova service hubs.',
    isFeatured: true,
    bestSeller: true
  },
  {
    id: 'fn-pmp-02',
    sku: 'FN-PMP-75GPD',
    name: 'Fine Nova 75 GPD Domestic RO Diaphragm Pump (24V DC)',
    category: 'pumps',
    description: 'Standard 75 GPD replacement booster pump for household water purifiers. Engineered for reliable daily operation with low power draw and quiet vibration dampers.',
    features: [
      'Standard replacement for all 75 GPD RO purifiers',
      'Sustained 110 PSI working pressure',
      'Current draw under 1.0 Amp (low power consumption)',
      'Heavy rubber mounting base dampens acoustics'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 1599,
    wholesalePrice: 940,
    dealerMoq: 12,
    stock: 160,
    rating: 4.7,
    reviewCount: 180,
    specifications: {
      'Capacity': '75 GPD (Gallons Per Day)',
      'Operating Pressure': '110 PSI',
      'Voltage': '24V DC / 0.95A',
      'Coil': 'Copper Wire Winding',
      'Ports': '3/8" Female Thread',
      'Weight': '1.7 kg'
    },
    warranty: '1 Year Replacement Warranty',
    serviceInfo: 'Direct technician replacement support.'
  },
  {
    id: 'fn-pmp-03',
    sku: 'FN-PMP-150GPD',
    name: 'Fine Nova 150 GPD High-Flow Booster Pump (36V DC)',
    category: 'pumps',
    description: 'High-volume booster pump designed for 150 GPD commercial systems or dual-membrane residential configurations. Delivers up to 2.2 L/min open flow.',
    features: [
      '36V DC High-Torque Motor',
      'Open flow rate up to 2.2 Liters / Min',
      'Heavy-duty cast alloy head and reinforced Viton valves',
      'Over-temperature thermal cut-off sensor'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 2499,
    wholesalePrice: 1580,
    dealerMoq: 8,
    stock: 75,
    rating: 4.8,
    reviewCount: 92,
    specifications: {
      'Capacity': '150 GPD',
      'Operating Voltage': '36V DC, 1.8 Amps',
      'Max Pressure': '150 PSI',
      'Open Flow': '2.2 LPM',
      'Weight': '2.15 kg'
    },
    warranty: '1 Year Comprehensive Warranty',
    serviceInfo: 'Tested for continuous 4000 hours runtime.'
  },
  {
    id: 'fn-pmp-04',
    sku: 'FN-PMP-COMM300',
    name: 'Fine Nova 300 GPD Commercial Diaphragm Booster Pump (36V DC Heavy Duty)',
    category: 'pumps',
    description: 'Industrial-grade diaphragm pump for 50 LPH and 100 LPH commercial water plants. Features forced air cooling fins and high-strength Santoprene diaphragms.',
    features: [
      'Powers 300 GPD commercial membranes with ease',
      'Continuous duty rating with aluminum cooling jacket',
      '3.5 Liters/min flow capacity at 90 PSI',
      'Resistant to high salinity and particulate wear'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 3899,
    wholesalePrice: 2650,
    dealerMoq: 6,
    stock: 45,
    rating: 4.9,
    reviewCount: 56,
    specifications: {
      'Capacity': '300 GPD',
      'Voltage': '36V DC, 2.5 Amps',
      'Max Pressure': '160 PSI',
      'Flow at 90 PSI': '3.2 LPM',
      'Port Size': '1/2" Quick Connect / Threaded',
      'Weight': '3.2 kg'
    },
    warranty: '1 Year Industrial Warranty',
    serviceInfo: 'Service kit with replacement diaphragm heads available.',
    bestSeller: true
  },
  {
    id: 'fn-pmp-05',
    sku: 'FN-PMP-SILENT24',
    name: 'Fine Nova Whisper-Silent 24V RO Booster Pump with Brushless Motor',
    category: 'pumps',
    description: 'Next-generation brushless DC motor booster pump operating under 42 decibels. Offers zero carbon brush wear, double lifetime, and smooth pressure delivery.',
    features: [
      'Brushless DC (BLDC) Motor - zero brush wear',
      'Ultra-silent under 42 dB operation',
      '2x Lifespan compared to conventional brushed pumps',
      'Smart micro-controller pressure self-regulation'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 2799,
    wholesalePrice: 1850,
    dealerMoq: 6,
    stock: 50,
    rating: 4.9,
    reviewCount: 68,
    specifications: {
      'Motor Type': 'Brushless DC (BLDC)',
      'Noise Level': 'Under 42 dB (A)',
      'Voltage': '24V DC, 1.1A',
      'Pressure': '130 PSI',
      'Lifespan': '> 10,000 Operating Hours',
      'Weight': '1.6 kg'
    },
    warranty: '2 Years Manufacturer Replacement Warranty',
    serviceInfo: 'Maintenance-free design with no carbon brush servicing needed.'
  },
  {
    id: 'fn-pmp-06',
    sku: 'FN-PMP-SELFPRIM-12V',
    name: 'Fine Nova 12V DC Self-Priming Water Transfer Pump (Solar & RV Ready)',
    category: 'pumps',
    description: 'Versatile 12V DC diaphragm transfer pump with automatic pressure switch cutoff. Ideal for solar-powered setups, RVs, farm water delivery, and overhead tanks.',
    features: [
      'Runs on 12V DC Battery or Solar PV array',
      'Built-in automatic pressure switch (turns on/off with tap)',
      'Self-priming vertical lift up to 3 meters',
      'Can run dry without motor damage'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 1850,
    wholesalePrice: 1200,
    dealerMoq: 8,
    stock: 60,
    rating: 4.6,
    reviewCount: 47,
    specifications: {
      'Voltage': '12V DC, 3.5 Amps',
      'Flow Rate': '4.5 Liters / Min (1.2 GPM)',
      'Cutoff Pressure': '60 PSI Auto Stop',
      'Suction Lift': '3.0 Meters',
      'Weight': '1.2 kg'
    },
    warranty: '1 Year Warranty',
    serviceInfo: 'Includes two 1/2" barbed hose fittings.'
  },
  {
    id: 'fn-pmp-07',
    sku: 'FN-PMP-PERISTALTIC',
    name: 'Fine Nova Precision Chemical Dosing Peristaltic Pump (24V DC)',
    category: 'pumps',
    description: 'Accurate peristaltic pump for anti-scalant dosing, chlorine disinfection, and mineral remineralization in industrial water treatment setups.',
    features: [
      'Precision chemical metering without contamination',
      'Adjustable speed knob (5 to 100 ml/min)',
      'Chemical-resistant PharMed BPT tubing',
      'Positive displacement zero-backflow operation'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 3499,
    wholesalePrice: 2400,
    dealerMoq: 4,
    stock: 28,
    rating: 4.7,
    reviewCount: 29,
    specifications: {
      'Flow Range': '5 - 100 ml / minute',
      'Tube Size': '3 x 5 mm Silicone / PharMed',
      'Voltage': '24V DC / 15W',
      'Accuracy': '±2% repeatability',
      'Weight': '850 grams'
    },
    warranty: '1 Year Warranty',
    serviceInfo: 'Spare tubing reels and roller assemblies in stock.'
  },
  {
    id: 'fn-pmp-08',
    sku: 'FN-PMP-HIGHPRESS-SS',
    name: 'Fine Nova Rotary Vane High-Pressure Pump Head (SS304 for 250 LPH Plants)',
    category: 'pumps',
    description: 'Solid stainless steel rotary vane pump head compatible with 0.5HP / 1HP flange motors. Engineered for high-pressure industrial RO plants running continuously.',
    features: [
      'Corrosion resistant SS304 body and graphite vanes',
      'Continuous pressure output up to 200 PSI',
      'High thermal endurance and smooth steady stream',
      'Clamp-on mount for standard NEMA / IEC motor flanges'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 7999,
    wholesalePrice: 5600,
    dealerMoq: 2,
    stock: 16,
    rating: 4.8,
    reviewCount: 18,
    specifications: {
      'Flow Capacity': '300 LPH at 1400 RPM',
      'Max Working Pressure': '200 PSI (14 Bar)',
      'Material': 'AISI 304 Stainless Steel',
      'Inlet / Outlet': '3/8" NPT Female',
      'Weight': '1.9 kg'
    },
    warranty: '1 Year Heavy Duty Warranty',
    serviceInfo: 'Compatible with standard industrial clamp motor adapters.'
  },
  {
    id: 'fn-pmp-09',
    sku: 'FN-PMP-HEAD-REPAIR',
    name: 'Fine Nova Universal RO Booster Pump Head Replacement Kit (100 GPD)',
    category: 'pumps',
    description: 'Complete replacement pump head assembly compatible with 90% of 24V RO pumps in India. Includes diaphragm, valve plates, pressure chambers, and screws.',
    features: [
      'Fixes leaking or pressure-lost pumps in 10 minutes',
      'High-grade Santoprene diaphragm',
      'Precision molded valve seats',
      'Includes 3 heavy zinc-coated fixation screws'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 599,
    wholesalePrice: 290,
    dealerMoq: 25,
    stock: 220,
    rating: 4.7,
    reviewCount: 310,
    specifications: {
      'Compatibility': 'Universal 75 GPD, 100 GPD & 125 GPD pumps',
      'Material': 'POM Plastic + Santoprene Diaphragm',
      'Thread Size': '3/8" Quick Elbow standard',
      'Weight': '280 grams'
    },
    warranty: '6 Months Performance Guarantee',
    serviceInfo: 'Bulk packaged for repair technicians and dealers.'
  },
  {
    id: 'fn-pmp-10',
    sku: 'FN-PMP-BOOST-HOUSE',
    name: 'Fine Nova Automatic Home Water Pressure Booster Pump 120W (Brass Impeller)',
    category: 'pumps',
    description: 'Compact automatic water pressure booster pump for domestic bathroom fixtures, geysers, and low-pressure overhead tanks. Starts automatically when tap is turned on.',
    features: [
      'Automatic water flow switch sensor',
      'Pure brass impeller resists scaling and corrosion',
      'Boosts pressure up to 1.5 Bar (sufficient for 2 bathrooms)',
      'Manual, Auto, and Off operational modes'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 3299,
    wholesalePrice: 2250,
    dealerMoq: 4,
    stock: 40,
    rating: 4.6,
    reviewCount: 84,
    specifications: {
      'Power Rating': '120 Watts (220V AC)',
      'Max Head': '15 Meters',
      'Max Flow': '25 Liters / Minute',
      'Impeller Material': 'Forged Brass',
      'Pipe Size': '3/4" Inlet / Outlet',
      'Weight': '3.4 kg'
    },
    warranty: '1 Year Warranty',
    serviceInfo: 'Includes flow sensor union and sealing washers.'
  },

  // ================= FILTERS (11 Products) =================
  {
    id: 'fn-flt-01',
    sku: 'FN-FLT-RO-MEM80',
    name: 'Fine Nova 80 GPD Thin Film Composite (TFC) RO Membrane Element',
    category: 'filters',
    description: 'High-rejection 80 GPD reverse osmosis membrane sheet manufactured from premium polyamide material. Removes 97-99% of dissolved salts, heavy metals, fluoride, and pesticides.',
    features: [
      'High Salt Rejection Rate of 97.5% - 99.0%',
      'TDS Reduction up to 2500 ppm feed water',
      'Standard 1812 size fits all residential membrane housings',
      'Dry-tested membrane with tamper-evident vacuum seal',
      'Long operational life of up to 24-36 months'
    ],
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 1499,
    wholesalePrice: 790,
    dealerMoq: 15,
    stock: 180,
    rating: 4.9,
    reviewCount: 420,
    specifications: {
      'Model Size': '1812-80 GPD',
      'Permeate Flow Rate': '80 Gallons / Day (~12.6 LPH)',
      'Stabilized Salt Rejection': '98.0%',
      'Active Area': '4.2 sq ft',
      'Operating Pressure': '60 - 100 PSI',
      'Weight': '240 grams'
    },
    warranty: '1 Year Anti-Choke Performance Warranty',
    serviceInfo: 'Verified authentic anti-counterfeit QR code on every packaging box.',
    isFeatured: true,
    bestSeller: true
  },
  {
    id: 'fn-flt-02',
    sku: 'FN-FLT-RO-MEM100',
    name: 'Fine Nova 100 GPD High-TDS RO Membrane (Up to 3500 ppm TDS)',
    category: 'filters',
    description: 'Extreme heavy-duty 100 GPD membrane designed specifically for harsh groundwater with hardness up to 3500 ppm TDS. Features enhanced anti-fouling spacer mesh.',
    features: [
      'Tackles heavy borehole TDS up to 3500 ppm',
      'Advanced Anti-Fouling spacer prevents scaling',
      'Produces up to 15-16 liters of clean water per hour',
      'NSF/ANSI 58 certified filtration sheet'
    ],
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 1799,
    wholesalePrice: 980,
    dealerMoq: 12,
    stock: 140,
    rating: 4.8,
    reviewCount: 230,
    specifications: {
      'Model Size': '1812-100 GPD',
      'TDS Tolerance': 'Up to 3500 ppm',
      'Salt Rejection': '97.8%',
      'Max Feed Temperature': '45°C',
      'Weight': '260 grams'
    },
    warranty: '1 Year Warranty',
    serviceInfo: 'Recommended for rural and deep borewell water sources.'
  },
  {
    id: 'fn-flt-03',
    sku: 'FN-FLT-SED-5PACK',
    name: 'Fine Nova 10-Inch Spun Polypropylene 5-Micron Sediment Cartridge (Pack of 5)',
    category: 'filters',
    description: 'Pack of 5 high-density spun PP sediment cartridges for 10-inch pre-filter bowls. Captures mud, rust particles, silt, sand, and colloidal suspended impurities.',
    features: [
      'Pure 100% Virgin Melt-blown Polypropylene',
      'Graded 5 Micron pore density for maximum dirt capacity',
      'Standard 10-inch length fits all transparent pre-filter housings',
      'Chemical and thermal degradation resistant'
    ],
    images: [
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 599,
    wholesalePrice: 280,
    dealerMoq: 20,
    stock: 250,
    rating: 4.7,
    reviewCount: 380,
    specifications: {
      'Length': '10 Inches (254 mm)',
      'Outside Diameter': '63 mm',
      'Micron Rating': '5 Micron',
      'Material': 'Melt-Blown Virgin Polypropylene (130g)',
      'Service Life': '3 to 6 Months per filter'
    },
    warranty: '100% Quality & Density Guarantee',
    serviceInfo: 'Easy screw-open pre-filter replacement.',
    bestSeller: true
  },
  {
    id: 'fn-flt-04',
    sku: 'FN-FLT-CARBON-BLOCK',
    name: 'Fine Nova 10-Inch CTO Activated Carbon Block Filter Cartridge (1000 IV)',
    category: 'filters',
    description: 'High Iodine Value (1000 IV) compressed coconut shell carbon block. Adsorbs free chlorine, organic contaminants, herbicides, bad taste, and discoloration.',
    features: [
      '1000 IV Coconut Shell Activated Carbon Block',
      'Zero Carbon Fines release due to dual non-woven wrap',
      'Removes 99% Free Available Chlorine and VOCs',
      'Standard 10" bowl compatibility'
    ],
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 449,
    wholesalePrice: 240,
    dealerMoq: 20,
    stock: 190,
    rating: 4.8,
    reviewCount: 165,
    specifications: {
      'Iodine Value': '1000 mg/g',
      'Length': '10 Inches',
      'Pressure Drop': 'Under 4 PSI at 2 LPM',
      'Core': 'Extruded Coconut Shell Block with End Caps',
      'Weight': '390 grams'
    },
    warranty: '6 Months Performance Guarantee',
    serviceInfo: 'Essential second stage in all reverse osmosis systems.'
  },
  {
    id: 'fn-flt-05',
    sku: 'FN-FLT-ALKALINE-MIN',
    name: 'Fine Nova Bio-Alkaline Mineralizer & Antioxidant Post-Cartridge (1/4" Push-Fit)',
    category: 'filters',
    description: 'Post-RO remineralization inline cartridge containing mineral bio-balls, coral calcium, and magnesium. Elevates pH to healthy 8.0 - 8.5 and lowers ORP for antioxidant benefits.',
    features: [
      'Increases water pH to optimal alkaline level (8.0 - 8.5)',
      'Adds essential Calcium, Magnesium, Sodium, and Potassium ions',
      'Reduces Negative ORP (Oxidation Reduction Potential)',
      'Enhances natural spring-like water taste',
      'Tool-free 1/4" push-fit quick connections'
    ],
    images: [
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 799,
    wholesalePrice: 420,
    dealerMoq: 15,
    stock: 130,
    rating: 4.9,
    reviewCount: 195,
    specifications: {
      'Media Composition': 'Alkaline Ceramic Balls, Maifan Stone, Far-Infrared Balls, Coconut Carbon',
      'Service Life': 'Up to 2500 Liters (12 Months)',
      'Port Size': '1/4" Female Quick Connector',
      'Length': '11 Inches Inline Capsule',
      'Weight': '420 grams'
    },
    warranty: '1 Year Mineral Release Guarantee',
    serviceInfo: 'Simply push the 1/4" tube into both ends to replace.'
  },
  {
    id: 'fn-flt-06',
    sku: 'FN-FLT-UV-LAMP11W',
    name: 'Fine Nova 11W Phillips UV Lamp Tube & Quartz Glass Sleeve Kit',
    category: 'filters',
    description: 'Complete UV disinfection kit featuring a genuine 11W Philips 4-pin germicidal lamp, high-transmission quartz glass sleeve, and silicone waterproof O-rings.',
    features: [
      'Original 11W Philips T5 4-Pin Germicidal UV-C Tube',
      'Peak germicidal emission at 253.7 nm wavelength',
      'High purity quartz sleeve ensures 92% UV transmission',
      'Destroys 99.99% Viruses, Bacteria, and Microbial spores'
    ],
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 899,
    wholesalePrice: 480,
    dealerMoq: 15,
    stock: 110,
    rating: 4.8,
    reviewCount: 140,
    specifications: {
      'Wattage': '11 Watts (4-Pin Single Ended)',
      'Wavelength': '254 nm (UV-C)',
      'Sleeve Length': '245 mm Quartz Tube',
      'Lamp Lifespan': '9000 Operating Hours',
      'Weight': '180 grams'
    },
    warranty: '6 Months Electrical Warranty',
    serviceInfo: 'Shock-proof protective foam shipping container.'
  },
  {
    id: 'fn-flt-07',
    sku: 'FN-FLT-UF-MEM',
    name: 'Fine Nova 0.01 Micron Ultrafiltration (UF) Hollow Fiber Membrane Capsule',
    category: 'filters',
    description: 'Inline hollow fiber UF filter cartridge that blocks colloidal silica, bacteria, and macro-particles down to 0.01 micron while allowing healthy minerals to pass freely.',
    features: [
      '0.01 Micron PAN Hollow Fiber membrane capillaries',
      'Zero electricity requirement and zero water reject',
      'Removes cysts, bacteria, and micro-plastics',
      'Sealed push-fit housing for sanitary hygiene'
    ],
    images: [
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 649,
    wholesalePrice: 340,
    dealerMoq: 15,
    stock: 95,
    rating: 4.6,
    reviewCount: 88,
    specifications: {
      'Filtration Threshold': '0.01 Micron',
      'Fiber Material': 'Polyacrylonitrile (PAN)',
      'Flow Rate': 'Up to 2.5 L/min',
      'Connectors': '1/4" Push In',
      'Weight': '290 grams'
    },
    warranty: '1 Year Integrity Guarantee',
    serviceInfo: 'Backwashable flush valve recommended.'
  },
  {
    id: 'fn-flt-08',
    sku: 'FN-FLT-JUMBO20-SED',
    name: 'Fine Nova 20-Inch Commercial Big Blue Jumbo Sediment Filter (5 Micron)',
    category: 'filters',
    description: 'Heavy 20-inch x 4.5-inch commercial jumbo spun polypropylene filter cartridge. Designed for whole-house filtration, hotels, and 50/100 LPH RO pre-treatment.',
    features: [
      'Massive surface area for high-volume sediment trapping',
      '4.5-inch diameter Big Blue housing compatibility',
      'Flow rate up to 50 Liters per minute with low pressure loss',
      'Pure virgin spun polypropylene fiber'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 1199,
    wholesalePrice: 720,
    dealerMoq: 8,
    stock: 65,
    rating: 4.8,
    reviewCount: 72,
    specifications: {
      'Size': '20" Length x 4.5" Outer Diameter',
      'Weight': '800 grams high-density',
      'Micron': '5 Micron',
      'Max Flow': '50 LPM',
      'Service Life': '6 to 12 Months'
    },
    warranty: '1 Year Quality Guarantee',
    serviceInfo: 'Commercial grade pre-filtration.'
  },
  {
    id: 'fn-flt-09',
    sku: 'FN-FLT-JUMBO20-CARB',
    name: 'Fine Nova 20-Inch Commercial Big Blue Carbon Block Cartridge (10 Micron)',
    category: 'filters',
    description: '20" x 4.5" commercial extruded coconut carbon block for heavy commercial RO systems. Prevents chlorine oxidation of expensive industrial 4040 RO membranes.',
    features: [
      'Protects commercial RO membranes from chemical degradation',
      'High-grade acid-washed coconut shell carbon',
      'Handles up to 80,000 liters of chlorine removal',
      'Heavy dual rubber gasket end seals'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 1899,
    wholesalePrice: 1180,
    dealerMoq: 6,
    stock: 45,
    rating: 4.7,
    reviewCount: 44,
    specifications: {
      'Size': '20" x 4.5" Jumbo Block',
      'Carbon Type': 'Coconut Shell Acid Washed',
      'Weight': '2.1 kg',
      'Max Temp': '52°C'
    },
    warranty: '1 Year Commercial Life Guarantee',
    serviceInfo: 'Essential for municipal chlorinated water feeds.'
  },
  {
    id: 'fn-flt-10',
    sku: 'FN-FLT-ANTISCALE-BALLS',
    name: 'Fine Nova Polyphosphate Anti-Scalant Siliphos Balls (1 kg Pack)',
    category: 'filters',
    description: 'Food-grade sodium polyphosphate anti-scale transparent spheres. Placed in pre-filter housings to sequester calcium and magnesium, extending membrane life by 200%.',
    features: [
      '100% Food-Grade Slow Dissolving Glassy Spheres',
      'Prevents scale encrustation on heating coils & RO membranes',
      'Forms microscopic protective coating on plumbing pipes',
      'Safe for human consumption and cooking'
    ],
    images: [
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 850,
    wholesalePrice: 460,
    dealerMoq: 10,
    stock: 80,
    rating: 4.7,
    reviewCount: 65,
    specifications: {
      'Weight': '1.0 kg (Approx 70-80 Balls)',
      'Dissolution Rate': '3 - 5 ppm continuous leaching',
      'Active Agent': 'Sodium Hexametaphosphate + Silicate',
      'Service Life': '6 to 12 Months per 250g charge'
    },
    warranty: '100% Food Safety Certified',
    serviceInfo: 'Includes free refillable 10" transparent container.'
  },
  {
    id: 'fn-flt-11',
    sku: 'FN-FLT-MEM4040',
    name: 'Fine Nova Industrial 4040 High-Rejection Polyamide RO Membrane',
    category: 'filters',
    description: 'Industrial 4-inch x 40-inch thin film composite RO membrane element producing up to 2400 Gallons per Day (~380 LPH). The gold standard for commercial RO plants.',
    features: [
      '2400 GPD high-volume industrial permeate flow',
      '99.5% Nominal Salt Rejection rate',
      'FRP outer fiberglass winding withstands 300 PSI',
      'Fits standard 4040 stainless steel and FRP membrane vessels'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 8499,
    wholesalePrice: 5850,
    dealerMoq: 2,
    stock: 22,
    rating: 4.9,
    reviewCount: 35,
    specifications: {
      'Size': '4.0" Outer Diameter x 40.0" Length',
      'Flow Rate': '2400 GPD (Gallons / Day)',
      'Salt Rejection': '99.5%',
      'Max Operating Pressure': '300 PSI (21 Bar)',
      'Weight': '3.8 kg'
    },
    warranty: '1 Year Industrial Salt Rejection Warranty',
    serviceInfo: 'Tested with standard NaCl 2000 ppm solution.'
  },

  // ================= SPARES & FITTINGS (11 Products) =================
  {
    id: 'fn-spr-01',
    sku: 'FN-SPR-SMPS24V',
    name: 'Fine Nova 24V DC 2.5A Heavy-Duty RO SMPS Power Supply Adapter',
    category: 'spares',
    description: 'Surge-protected industrial grade SMPS power adapter with pure copper transformer and auto-recovery short-circuit protection. Powers RO booster pumps and solenoids reliably.',
    features: [
      'Wide Input Voltage Tolerance: 140V - 300V AC',
      'Continuous 24V DC / 2.5A clean stabilized output',
      'Over-voltage, Over-current & Short-circuit Auto Cutoff',
      'Fire-retardant ABS enclosure with LED power indicator'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 699,
    wholesalePrice: 380,
    dealerMoq: 20,
    stock: 220,
    rating: 4.8,
    reviewCount: 290,
    specifications: {
      'Input Voltage': '140 - 300V AC, 50/60 Hz',
      'Output Voltage': '24V DC ± 2%',
      'Max Current': '2.5 Amperes',
      'Efficiency': '> 85%',
      'Weight': '320 grams'
    },
    warranty: '1 Year Replacement Warranty',
    serviceInfo: 'Tested against Indian grid electrical spikes.',
    isFeatured: true,
    bestSeller: true
  },
  {
    id: 'fn-spr-02',
    sku: 'FN-SPR-SOLENOID24V',
    name: 'Fine Nova 24V DC 1/4" Solenoid Valve (SV) Auto-Cutoff',
    category: 'spares',
    description: 'Normally-closed 24V DC solenoid valve. Shuts off raw water intake instantly when the storage tank is full, preventing water wastage and membrane backflow.',
    features: [
      '100% Pure Copper Solenoid Coil',
      'Food Grade EPDM Sealing Diaphragm',
      'Rapid 20ms response time',
      'Push-in 1/4" quick connect fittings'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 349,
    wholesalePrice: 175,
    dealerMoq: 30,
    stock: 350,
    rating: 4.8,
    reviewCount: 310,
    specifications: {
      'Voltage': '24V DC / 4.8 Watts',
      'Pressure Range': '0.02 - 0.8 MPa (3 - 116 PSI)',
      'Port Size': '1/4" Quick Push-In',
      'Duty Cycle': '100% Continuous Duty',
      'Weight': '110 grams'
    },
    warranty: '1 Year Performance Warranty',
    serviceInfo: 'Zero leakage guaranteed.'
  },
  {
    id: 'fn-spr-03',
    sku: 'FN-SPR-TDS-METER',
    name: 'Fine Nova Digital TDS & Temperature Tester Meter (0-9990 PPM, Auto-Calibrated)',
    category: 'spares',
    description: 'Precision digital TDS (Total Dissolved Solids) and water temperature handheld tester. Features titanium alloy probe, backlit LCD screen, and hold function.',
    features: [
      'Titanium Alloy Sensor Probe for extreme precision',
      'Measurement Range: 0 - 9990 ppm with ±2% accuracy',
      'Backlit 2-Color Screen (Green <40ppm, Red >40ppm)',
      'Data-Hold Button & Auto-Off after 5 minutes'
    ],
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 499,
    wholesalePrice: 220,
    dealerMoq: 20,
    stock: 280,
    rating: 4.9,
    reviewCount: 520,
    specifications: {
      'Range': '0 - 9990 ppm',
      'Resolution': '1 ppm (0-999 ppm), 10 ppm (1000-9990 ppm)',
      'Battery': '2 x 1.5V LR44 Button Cells (Included)',
      'Probe': 'Solid Titanium Alloy',
      'Weight': '65 grams'
    },
    warranty: '1 Year Warranty',
    serviceInfo: 'Pre-calibrated with 342 ppm NaCl standard solution.',
    bestSeller: true
  },
  {
    id: 'fn-spr-04',
    sku: 'FN-SPR-TUBE-BLUE10M',
    name: 'Fine Nova Food-Grade 1/4" LLDPE RO Tubing (10-Meter Roll, High Pressure)',
    category: 'spares',
    description: '100% virgin Linear Low-Density Polyethylene (LLDPE) 1/4-inch tubing. Certified non-toxic, odor-free, burst-resistant up to 230 PSI for all drinking water connections.',
    features: [
      'Food Grade FDA-compliant Virgin LLDPE',
      'Burst Pressure rated up to 230 PSI at 20°C',
      'UV resistant and crack proof',
      'Compatible with all 1/4" push-fit fittings'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 299,
    wholesalePrice: 140,
    dealerMoq: 25,
    stock: 300,
    rating: 4.7,
    reviewCount: 210,
    specifications: {
      'Outer Diameter': '6.35 mm (1/4 Inch)',
      'Inner Diameter': '4.0 mm',
      'Length': '10 Meters Continuous Roll',
      'Color': 'Industrial Deep Ocean Blue',
      'Weight': '250 grams'
    },
    warranty: '5 Years Material Guarantee',
    serviceInfo: 'Precision graduated markings every meter.'
  },
  {
    id: 'fn-spr-05',
    sku: 'FN-SPR-DIVERTER-VALVE',
    name: 'Fine Nova Heavy Solid Brass Tap Diverter Valve with 1/4" Outlet',
    category: 'spares',
    description: 'Machined forged brass kitchen tap diverter valve with mirror chrome finish. Allows seamless switching between regular kitchen faucet spray and water purifier feed.',
    features: [
      'Solid Forged Brass Body with Multilayer Chrome Plating',
      'Smooth ceramic quarter-turn diverter handle',
      'Standard 1/2" Female Faucet thread with male adapter',
      '1/4" Tube compression nut attachment'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 399,
    wholesalePrice: 195,
    dealerMoq: 20,
    stock: 190,
    rating: 4.8,
    reviewCount: 175,
    specifications: {
      'Material': 'Grade-A Forged Brass',
      'Finish': 'Polished Chrome (SUS Standard)',
      'Inlet Thread': '1/2" Female BSP',
      'Outflow Port': '1/4" Tube Connector',
      'Weight': '160 grams'
    },
    warranty: '3 Years Leak-Proof Warranty',
    serviceInfo: 'Includes rubber sealing gasket and thread adapters.'
  },
  {
    id: 'fn-spr-06',
    sku: 'FN-SPR-FITTINGS-KIT',
    name: 'Fine Nova Master Quick-Connect RO Push-Fit Fittings Assortment (Pack of 24)',
    category: 'spares',
    description: 'Comprehensive 24-piece assortment of essential 1/4" push-fit plumbing fittings. Includes 6 Elbows, 6 Equal Tees, 4 Inline Check Valves, 4 Bulkheads, and 4 Stem Elbows.',
    features: [
      'POM Food Grade Engineering Plastic',
      'Stainless Steel locking teeth ensure zero tube slippage',
      'Double EPDM O-ring sealing eliminates drips',
      'Includes 24 locking collet clips'
    ],
    images: [
      'https://images.pexels.com/photos/28178448/pexels-photo-28178448.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 699,
    wholesalePrice: 340,
    dealerMoq: 15,
    stock: 160,
    rating: 4.9,
    reviewCount: 145,
    specifications: {
      'Package Count': '24 Assorted Fittings + 24 Locking Clips',
      'Tube Size': '1/4" Standard RO Tubing',
      'Pressure Rating': '150 PSI',
      'Material': 'POM Polyoxymethylene + SUS316 teeth',
      'Weight': '310 grams'
    },
    warranty: '2 Years Crack & Leak Warranty',
    serviceInfo: 'Must-have technician field kit.',
    bestSeller: true
  },
  {
    id: 'fn-spr-07',
    sku: 'FN-SPR-FLOAT-VALVE',
    name: 'Fine Nova Automatic Storage Tank Float Valve Micro-Switch Assembly',
    category: 'spares',
    description: 'Mechanical micro-switch float valve assembly that cuts off power to the RO booster pump when the purifier storage reservoir reaches capacity.',
    features: [
      'Silver Contact Micro-Switch rated for 250V 5A',
      'Smooth buoyant plastic float ball',
      'Prevents tank overflow and pump motor dry running',
      'Adjustable float arm height'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 249,
    wholesalePrice: 110,
    dealerMoq: 30,
    stock: 310,
    rating: 4.7,
    reviewCount: 185,
    specifications: {
      'Switch Rating': '250V AC / 5A',
      'Material': 'Virgin ABS Float + Stainless Pivot Pin',
      'Arm Length': '120 mm',
      'Weight': '75 grams'
    },
    warranty: '1 Year Warranty',
    serviceInfo: 'Universal mounting hole fits all purifiers.'
  },
  {
    id: 'fn-spr-08',
    sku: 'FN-SPR-MEM-HOUSING',
    name: 'Fine Nova High-Burst 1812 Reverse Osmosis Membrane Housing with Spanner',
    category: 'spares',
    description: 'Thick-walled molded membrane vessel for 75 GPD, 80 GPD, and 100 GPD residential RO membranes. Includes dual silicone O-rings and dedicated spanner wrench.',
    features: [
      'Reinforced Polypropylene vessel tested to 400 PSI burst',
      'Double O-Ring cap seal prevents high-pressure leaks',
      'Includes membrane extraction spanner wrench',
      'Standard 1/8" Female NPT threaded ports'
    ],
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 499,
    wholesalePrice: 260,
    dealerMoq: 20,
    stock: 140,
    rating: 4.8,
    reviewCount: 95,
    specifications: {
      'Compatible Membrane': '1812 & 2012 Form Factor (50-150 GPD)',
      'Ports': '1 Inlet, 1 Permeate Outlet, 1 Brine Reject Outlet',
      'Operating Pressure': 'Up to 150 PSI',
      'Length': '320 mm',
      'Weight': '390 grams'
    },
    warranty: '3 Years Structural Warranty',
    serviceInfo: 'Comes with 3 elbow fittings.'
  },
  {
    id: 'fn-spr-09',
    sku: 'FN-SPR-HPS-LPS-COMBO',
    name: 'Fine Nova High & Low Pressure Switch (HPS + LPS) Protection Combo',
    category: 'spares',
    description: 'Pair of factory-calibrated pressure switches: Low Pressure Switch (cuts pump when inlet water pressure fails) and High Pressure Switch (cuts pump when tank is full).',
    features: [
      'Protects pump against dry-run overheating',
      'HPS calibrated to 38 PSI cutoff',
      'LPS cuts out below 4 PSI feed pressure',
      'Quick spade wiring terminals and 1/4" push ports'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 380,
    wholesalePrice: 180,
    dealerMoq: 25,
    stock: 200,
    rating: 4.7,
    reviewCount: 130,
    specifications: {
      'HPS Rating': '35 - 40 PSI',
      'LPS Rating': '3 - 5 PSI',
      'Contact Voltage': '24V DC / 120V AC',
      'Connector': '1/4" Quick Push-Fit',
      'Weight': '110 grams pair'
    },
    warranty: '1 Year Electrical Warranty',
    serviceInfo: 'Factory pre-set calibration.'
  },
  {
    id: 'fn-spr-10',
    sku: 'FN-SPR-FAUCET-SUS',
    name: 'Fine Nova Deluxe 360° Swivel Stainless Steel RO Faucet (Lead-Free SUS304)',
    category: 'spares',
    description: 'Commercial-grade lead-free 304 stainless steel gooseneck faucet. Features smooth ceramic disc cartridge, 360-degree spout rotation, and brushed satin finish.',
    features: [
      'Certified 100% Lead-Free SUS304 Stainless Steel',
      'Precision ceramic disc valve tested for 500,000 cycles',
      'Graceful high-arch 360-degree gooseneck spout',
      'Resists water spot stains and lime scale'
    ],
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 1299,
    wholesalePrice: 750,
    dealerMoq: 10,
    stock: 90,
    rating: 4.9,
    reviewCount: 160,
    specifications: {
      'Material': 'AISI 304 Stainless Steel',
      'Height': '280 mm Arch',
      'Connection': '1/4" Tube Quick Fitting',
      'Mounting Hole': '12 mm - 25 mm diameter',
      'Weight': '420 grams'
    },
    warranty: '5 Years Faucet Body Guarantee',
    serviceInfo: 'Includes heavy brass mounting flange and rubber seals.',
    isFeatured: true
  },
  {
    id: 'fn-spr-11',
    sku: 'FN-SPR-FLOW-RESTRICT',
    name: 'Fine Nova FR-450 / FR-550 Pure Flow Restrictor Valve with Flush Bypass',
    category: 'spares',
    description: 'Precision waste water flow restrictor with integrated manual bypass lever for rapid membrane flush. Flushes away accumulated scaling in 15 seconds.',
    features: [
      'Integrated Flush Valve clears scale build-up',
      'Maintains exact 450 cc/min or 550 cc/min back-pressure',
      'Triples RO membrane lifespan with weekly 15-second flush',
      'Heavy 1/4" push-fit connections'
    ],
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    retailPrice: 299,
    wholesalePrice: 140,
    dealerMoq: 25,
    stock: 180,
    rating: 4.8,
    reviewCount: 110,
    specifications: {
      'Restrictor Rating': 'FR-450 / 550 ml/min at 60 PSI',
      'Flush Function': 'Manual Quarter Turn Bypass',
      'Fitting': '1/4" Quick Connect',
      'Weight': '60 grams'
    },
    warranty: '2 Years Warranty',
    serviceInfo: 'Recommended for all hard water borewell installations.'
  }
];
