const cars = [

  // ── TOYOTA ───────────────────────────────────────────────────────────────
  {
    id: 1, brand: "Toyota", model: "Camry", year: 2023, category: "Sedan",
    price: "$26,320", engine: "2.5L 4-Cylinder", horsepower: "203 hp",
    transmission: "8-Speed Automatic", mpg: "28 city / 39 hwy",
    color: ["Midnight Black", "Celestial Silver", "Wind Chill Pearl"],
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&q=80",
    description: "The Toyota Camry remains America's best-selling sedan, blending reliability, comfort, and fuel efficiency into a refined everyday package."
  },
  {
    id: 2, brand: "Toyota", model: "RAV4", year: 2024, category: "SUV",
    price: "$29,975", engine: "2.5L 4-Cylinder", horsepower: "203 hp",
    transmission: "8-Speed Automatic", mpg: "27 city / 35 hwy",
    color: ["Blueprint", "Midnight Black", "Super White"],
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&q=80",
    description: "The RAV4 is Toyota's most popular vehicle worldwide — a compact SUV with class-leading cargo space, advanced safety features, and available AWD."
  },
  {
    id: 3, brand: "Toyota", model: "GR Supra", year: 2024, category: "Sports",
    price: "$56,870", engine: "3.0L Turbocharged 6-Cylinder", horsepower: "382 hp",
    transmission: "8-Speed Automatic", mpg: "22 city / 30 hwy",
    color: ["Matte Stealth", "Nitro Yellow", "Renaissance Red"],
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&q=80",
    description: "The iconic Supra returns as a pure sports car co-developed with BMW, delivering thrilling performance and razor-sharp handling on every road."
  },
  {
    id: 4, brand: "Toyota", model: "Land Cruiser", year: 2024, category: "SUV",
    price: "$55,750", engine: "2.4L Twin-Turbo Hybrid", horsepower: "326 hp",
    transmission: "8-Speed Automatic", mpg: "22 city / 25 hwy",
    color: ["Bronze Oxide", "Cavalry Blue", "Platinum White Pearl"],
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80",
    description: "A true off-road legend reborn — the new Land Cruiser combines legendary 4x4 capability with a modern twin-turbo hybrid powertrain and premium comfort."
  },
  {
    id: 5, brand: "Toyota", model: "Tundra TRD Pro", year: 2024, category: "Truck",
    price: "$60,065", engine: "3.5L Twin-Turbo V6", horsepower: "389 hp",
    transmission: "10-Speed Automatic", mpg: "17 city / 21 hwy",
    color: ["Solar Octane", "Ice Cap White", "Midnight Black"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    description: "The Tundra TRD Pro is Toyota's most capable off-road truck — featuring Fox shocks, a heritage-inspired grille, and a mighty twin-turbo V6."
  },

  // ── BMW ───────────────────────────────────────────────────────────────────
  {
    id: 6, brand: "BMW", model: "3 Series", year: 2024, category: "Sedan",
    price: "$44,300", engine: "2.0L TwinPower Turbo", horsepower: "255 hp",
    transmission: "8-Speed Automatic", mpg: "26 city / 36 hwy",
    color: ["Alpine White", "Black Sapphire", "Portimao Blue"],
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
    description: "The BMW 3 Series defines the sport sedan segment — offering the perfect balance of performance, luxury, and everyday usability."
  },
  {
    id: 7, brand: "BMW", model: "X5", year: 2023, category: "SUV",
    price: "$61,700", engine: "3.0L TwinPower Turbo", horsepower: "335 hp",
    transmission: "8-Speed Automatic", mpg: "21 city / 26 hwy",
    color: ["Mineral White", "Carbon Black", "Phytonic Blue"],
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600&q=80",
    description: "The X5 is BMW's flagship SUV — combining sports car agility with genuine luxury and the practicality of a large family vehicle."
  },
  {
    id: 8, brand: "BMW", model: "M4 Competition", year: 2024, category: "Sports",
    price: "$74,700", engine: "3.0L Biturbo 6-Cylinder", horsepower: "503 hp",
    transmission: "8-Speed M Steptronic", mpg: "16 city / 23 hwy",
    color: ["Isle of Man Green", "Sao Paulo Yellow", "Toronto Red"],
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80",
    description: "The M4 Competition is the pinnacle of BMW performance — a track-capable machine with an aggressive silhouette and a screaming inline-six."
  },
  {
    id: 9, brand: "BMW", model: "iX xDrive50", year: 2024, category: "Electric",
    price: "$87,100", engine: "Dual Motor Electric", horsepower: "516 hp",
    transmission: "Single-Speed Direct Drive", mpg: "86 MPGe",
    color: ["Sophisto Grey", "Mineral White", "Phytonic Blue"],
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&q=80",
    description: "BMW's flagship electric SAV — the iX combines a futuristic interior, up to 324 miles of range, and the brand's signature driving dynamics in a bold new form."
  },

  // ── FORD ──────────────────────────────────────────────────────────────────
  {
    id: 10, brand: "Ford", model: "F-150", year: 2024, category: "Truck",
    price: "$36,085", engine: "2.7L EcoBoost V6", horsepower: "325 hp",
    transmission: "10-Speed Automatic", mpg: "20 city / 26 hwy",
    color: ["Antimatter Blue", "Velocity Blue", "Oxford White"],
    image: "https://images.unsplash.com/photo-1566007847-28bcf4555980?w=600&q=80",
    description: "America's best-selling truck for over 40 years. The F-150 offers best-in-class towing, innovative tech, and a range of powerful engines."
  },
  {
    id: 11, brand: "Ford", model: "Mustang GT", year: 2024, category: "Sports",
    price: "$42,515", engine: "5.0L Ti-VCT V8", horsepower: "480 hp",
    transmission: "6-Speed Manual", mpg: "15 city / 24 hwy",
    color: ["Dark Horse Blue", "Race Red", "Vapor Blue"],
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80",
    description: "An American icon reborn — the 2024 Mustang GT packs a roaring 5.0L V8, modern driver tech, and unmistakable muscle car styling."
  },
  {
    id: 12, brand: "Ford", model: "Explorer", year: 2023, category: "SUV",
    price: "$36,760", engine: "2.3L EcoBoost", horsepower: "300 hp",
    transmission: "10-Speed Automatic", mpg: "21 city / 28 hwy",
    color: ["Forged Green", "Star White", "Carbonized Gray"],
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&q=80",
    description: "The Ford Explorer is a three-row family SUV with strong towing capability, advanced safety tech, and a spacious, flexible interior."
  },
  {
    id: 13, brand: "Ford", model: "Bronco Raptor", year: 2024, category: "SUV",
    price: "$69,995", engine: "3.0L EcoBoost V6", horsepower: "418 hp",
    transmission: "10-Speed Automatic", mpg: "15 city / 16 hwy",
    color: ["Code Orange", "Eruption Green", "Cactus Gray"],
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80",
    description: "Built for extreme off-road performance, the Bronco Raptor features massive Beadlock-Capable wheels, long-travel suspension, and a twin-turbo V6."
  },
  {
    id: 14, brand: "Ford", model: "F-150 Lightning", year: 2024, category: "Electric",
    price: "$49,995", engine: "Dual Motor Electric", horsepower: "580 hp",
    transmission: "Single-Speed Direct Drive", mpg: "78 MPGe",
    color: ["Atlas Blue", "Iconic Silver", "Carbonized Gray"],
    image: "https://images.unsplash.com/photo-1635773054018-3efac62e2282?w=600&q=80",
    description: "The electric revolution of America's favourite truck — the F-150 Lightning offers 580 hp, Pro Power Onboard generator capability, and up to 320 miles of range."
  },

  // ── TESLA ─────────────────────────────────────────────────────────────────
  {
    id: 15, brand: "Tesla", model: "Model 3", year: 2024, category: "Electric",
    price: "$40,240", engine: "Dual Motor Electric", horsepower: "358 hp",
    transmission: "Single-Speed Direct Drive", mpg: "141 MPGe",
    color: ["Pearl White", "Midnight Silver", "Deep Blue Metallic"],
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80",
    description: "The world's best-selling electric car — the Model 3 offers incredible range, over-the-air updates, and the acclaimed Tesla Autopilot system."
  },
  {
    id: 16, brand: "Tesla", model: "Model Y", year: 2024, category: "Electric",
    price: "$44,990", engine: "Dual Motor Electric", horsepower: "384 hp",
    transmission: "Single-Speed Direct Drive", mpg: "129 MPGe",
    color: ["Pearl White", "Quicksilver", "Ultra Red"],
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&q=80",
    description: "The Model Y is Tesla's most popular vehicle — a compact electric SUV with up to 330 miles of range and a spacious, minimalist interior."
  },
  {
    id: 17, brand: "Tesla", model: "Model S Plaid", year: 2023, category: "Electric",
    price: "$89,990", engine: "Tri Motor Electric", horsepower: "1,020 hp",
    transmission: "Single-Speed Direct Drive", mpg: "105 MPGe",
    color: ["Solid Black", "Midnight Silver", "Ultra Red"],
    image: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=600&q=80",
    description: "The quickest production car ever made — 0–60 mph in under 2 seconds. The Model S Plaid combines hypercar performance with luxury sedan comfort."
  },
  {
    id: 18, brand: "Tesla", model: "Cybertruck", year: 2024, category: "Truck",
    price: "$60,990", engine: "Dual Motor Electric", horsepower: "600 hp",
    transmission: "Single-Speed Direct Drive", mpg: "64 MPGe",
    color: ["Stainless Steel", "Satin Black Wrap", "Satin White Wrap"],
    image: "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=600&q=80",
    description: "Unlike anything else on the road — the Cybertruck's ultra-hard stainless steel body, adaptive air suspension, and 800+ hp tri-motor option redefine the pickup."
  },

  // ── MERCEDES-BENZ ────────────────────────────────────────────────────────
  {
    id: 19, brand: "Mercedes-Benz", model: "C-Class", year: 2024, category: "Sedan",
    price: "$47,200", engine: "2.0L Turbocharged 4-Cylinder", horsepower: "255 hp",
    transmission: "9-Speed Automatic", mpg: "24 city / 35 hwy",
    color: ["Polar White", "Obsidian Black", "Mojave Silver"],
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80",
    description: "The C-Class brings S-Class luxury to a compact package — featuring a stunning interior, MBUX infotainment, and a refined driving experience."
  },
  {
    id: 20, brand: "Mercedes-Benz", model: "GLE 450", year: 2024, category: "Luxury",
    price: "$64,050", engine: "3.0L Inline-6 Turbo", horsepower: "362 hp",
    transmission: "9-Speed Automatic", mpg: "20 city / 26 hwy",
    color: ["Selenite Grey", "Obsidian Black", "Iridium Silver"],
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&q=80",
    description: "The GLE 450 is a premium midsize SUV offering a sumptuous interior, class-leading air suspension, and available plug-in hybrid powertrain."
  },
  {
    id: 21, brand: "Mercedes-Benz", model: "AMG GT 63", year: 2023, category: "Sports",
    price: "$162,900", engine: "4.0L V8 Biturbo", horsepower: "630 hp",
    transmission: "9-Speed AMG Speedshift", mpg: "15 city / 21 hwy",
    color: ["Designo Graphite", "Manufaktur Diamond White", "Patagonia Red"],
    image: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=600&q=80",
    description: "Where luxury meets raw performance — the AMG GT 63 is a four-door sports car that combines handcrafted AMG power with a touring-ready grand tourer."
  },
  {
    id: 22, brand: "Mercedes-Benz", model: "EQS 580", year: 2024, category: "Electric",
    price: "$111,900", engine: "Dual Motor Electric", horsepower: "516 hp",
    transmission: "Single-Speed Direct Drive", mpg: "95 MPGe",
    color: ["Obsidian Black", "High-Tech Silver", "Sodalite Blue"],
    image: "https://images.unsplash.com/photo-1644954164258-87b9c9dbf6db?w=600&q=80",
    description: "The EQS is the S-Class of electric vehicles — a near-silent, zero-emission luxury flagship with a 56-inch Hyperscreen and up to 350 miles of range."
  },

  // ── HONDA ─────────────────────────────────────────────────────────────────
  {
    id: 23, brand: "Honda", model: "Civic", year: 2024, category: "Sedan",
    price: "$23,950", engine: "2.0L 4-Cylinder", horsepower: "158 hp",
    transmission: "CVT", mpg: "31 city / 40 hwy",
    color: ["Sonic Gray Pearl", "Rallye Red", "Aegean Blue"],
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80",
    description: "The Honda Civic is the benchmark compact car — an agile, fuel-efficient sedan packed with tech, safety features, and personality."
  },
  {
    id: 24, brand: "Honda", model: "CR-V", year: 2024, category: "SUV",
    price: "$31,895", engine: "1.5L Turbocharged", horsepower: "190 hp",
    transmission: "CVT", mpg: "28 city / 34 hwy",
    color: ["Radiant Red", "Sonic Gray", "Meteoroid Gray"],
    image: "https://images.unsplash.com/photo-1612825173281-9a193378527e?w=600&q=80",
    description: "One of the best-selling SUVs in the world, the CR-V delivers excellent fuel economy, smart storage solutions, and Honda Sensing safety suite."
  },
  {
    id: 25, brand: "Honda", model: "Accord", year: 2024, category: "Sedan",
    price: "$28,700", engine: "1.5L Turbocharged", horsepower: "192 hp",
    transmission: "CVT", mpg: "29 city / 37 hwy",
    color: ["Lunar Silver", "Meteoroid Gray", "Platinum White Pearl"],
    image: "https://images.unsplash.com/photo-1596768025869-db8e5db9af48?w=600&q=80",
    description: "The Accord has earned its legendary status through decades of refinement. The 2024 model raises the bar with a sportier design, turbo engine, and Google built-in."
  },
  {
    id: 26, brand: "Honda", model: "Prologue", year: 2024, category: "Electric",
    price: "$47,400", engine: "Dual Motor Electric", horsepower: "288 hp",
    transmission: "Single-Speed Direct Drive", mpg: "96 MPGe",
    color: ["Sonic Gray Pearl", "Lunar Silver Metallic", "Glacier White"],
    image: "https://images.unsplash.com/photo-1589781063282-6b7cb78b50c4?w=600&q=80",
    description: "Honda's first all-electric SUV, built on GM's Ultium platform — the Prologue delivers up to 296 miles of range with a spacious, tech-forward interior."
  },

  // ── AUDI ──────────────────────────────────────────────────────────────────
  {
    id: 27, brand: "Audi", model: "A4", year: 2024, category: "Sedan",
    price: "$41,500", engine: "2.0L TFSI Turbocharged", horsepower: "201 hp",
    transmission: "7-Speed S tronic", mpg: "27 city / 34 hwy",
    color: ["Glacier White", "Mythos Black", "Navarra Blue"],
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&q=80",
    description: "The Audi A4 is the definitive premium compact sedan — with quattro AWD, a refined cabin, and sharp, understated German styling."
  },
  {
    id: 28, brand: "Audi", model: "Q7", year: 2023, category: "Luxury",
    price: "$57,800", engine: "3.0L TFSI V6", horsepower: "335 hp",
    transmission: "8-Speed Tiptronic", mpg: "18 city / 24 hwy",
    color: ["Florett Silver", "Daytona Gray", "Navarra Blue"],
    image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&q=80",
    description: "The Q7 is Audi's flagship three-row SUV — combining air suspension, a stunning interior, and Audi's proven quattro all-wheel-drive system."
  },
  {
    id: 29, brand: "Audi", model: "RS e-tron GT", year: 2024, category: "Electric",
    price: "$142,400", engine: "Dual Electric Motor", horsepower: "637 hp",
    transmission: "2-Speed Automatic", mpg: "76 MPGe",
    color: ["Tactical Green", "Kemora Gray", "Daytona Gray"],
    image: "https://images.unsplash.com/photo-1610768764270-790fbec18178?w=600&q=80",
    description: "Audi's flagship electric gran turismo — the RS e-tron GT is a stunning four-door coupe that reaches 60 mph in 3.1 seconds with near-silent elegance."
  },
  {
    id: 30, brand: "Audi", model: "R8 V10", year: 2023, category: "Sports",
    price: "$158,600", engine: "5.2L FSI V10", horsepower: "562 hp",
    transmission: "7-Speed S tronic", mpg: "14 city / 21 hwy",
    color: ["Ara Blue Crystal", "Suzuka Grey", "Vegas Yellow"],
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80",
    description: "The last naturally aspirated supercar from Audi — the R8 V10's screaming 562 hp engine, mid-mounted layout, and all-wheel drive create a visceral driving experience."
  },

  // ── PORSCHE ────────────────────────────────────────────────────────────────
  {
    id: 31, brand: "Porsche", model: "911 Carrera", year: 2024, category: "Sports",
    price: "$114,050", engine: "3.0L Twin-Turbo Flat-6", horsepower: "379 hp",
    transmission: "8-Speed PDK", mpg: "18 city / 26 hwy",
    color: ["GT Silver Metallic", "Guards Red", "Python Green"],
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
    description: "The Porsche 911 — sports car perfection honed over 60 years. The iconic rear-engine layout, precision chassis, and twin-turbo flat-six deliver an unmatched driving experience."
  },
  {
    id: 32, brand: "Porsche", model: "Cayenne Turbo", year: 2024, category: "Luxury",
    price: "$130,050", engine: "4.0L Twin-Turbo V8", horsepower: "468 hp",
    transmission: "8-Speed Tiptronic S", mpg: "16 city / 21 hwy",
    color: ["Mahogany Metallic", "Jet Black", "Arctic Grey"],
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80",
    description: "A sports car that happens to have five seats — the Cayenne Turbo combines supercar performance with genuine SUV practicality and Porsche's legendary build quality."
  },
  {
    id: 33, brand: "Porsche", model: "Taycan Turbo S", year: 2024, category: "Electric",
    price: "$187,400", engine: "Dual Motor Electric", horsepower: "750 hp",
    transmission: "2-Speed Automatic", mpg: "68 MPGe",
    color: ["Frozen Berry Metallic", "Deep Black", "Gentian Blue"],
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80",
    description: "The world's most thrilling electric sports car — the Taycan Turbo S hits 0–60 mph in 2.4 seconds while offering near-unlimited performance lap after lap."
  },

  // ── CHEVROLET ─────────────────────────────────────────────────────────────
  {
    id: 34, brand: "Chevrolet", model: "Corvette Z06", year: 2024, category: "Sports",
    price: "$109,295", engine: "5.5L Flat-Plane V8", horsepower: "670 hp",
    transmission: "8-Speed DCT", mpg: "13 city / 19 hwy",
    color: ["Amplify Orange", "Riptide Blue", "Hypersonic Gray"],
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80",
    description: "The mid-engine American dream — the Corvette Z06's naturally aspirated flat-plane V8 revs to 8,600 rpm and produces a soundtrack that rivals European supercars costing twice as much."
  },
  {
    id: 35, brand: "Chevrolet", model: "Silverado 1500", year: 2024, category: "Truck",
    price: "$37,495", engine: "2.7L Turbocharged 4-Cylinder", horsepower: "310 hp",
    transmission: "8-Speed Automatic", mpg: "19 city / 22 hwy",
    color: ["Radiant Red", "Summit White", "Midnight Blue"],
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&q=80",
    description: "A truck built for every job — the Silverado 1500 pairs class-leading towing, a variety of capable engines, and a comfortable, tech-laden cabin."
  },
  {
    id: 36, brand: "Chevrolet", model: "Tahoe", year: 2024, category: "SUV",
    price: "$54,200", engine: "5.3L V8", horsepower: "355 hp",
    transmission: "10-Speed Automatic", mpg: "15 city / 20 hwy",
    color: ["Black", "Summit White", "Radiant Red"],
    image: "https://images.unsplash.com/photo-1566677914817-56426959ae9c?w=600&q=80",
    description: "The full-size Chevrolet Tahoe is the quintessential American SUV — massive interior, class-leading towing, and the timeless confidence of a body-on-frame design."
  },
  {
    id: 37, brand: "Chevrolet", model: "Equinox EV", year: 2024, category: "Electric",
    price: "$34,995", engine: "Single Motor Electric", horsepower: "210 hp",
    transmission: "Single-Speed Direct Drive", mpg: "121 MPGe",
    color: ["Summit White", "Meteor Gray", "Riptide Blue"],
    image: "https://images.unsplash.com/photo-1589781063282-6b7cb78b50c4?w=600&q=80",
    description: "The most affordable electric SUV in its class — the Equinox EV offers up to 319 miles of range, a stylish interior, and GM's Super Cruise hands-free driver assistance."
  },

  // ── DODGE ─────────────────────────────────────────────────────────────────
  {
    id: 38, brand: "Dodge", model: "Challenger SRT Hellcat", year: 2023, category: "Sports",
    price: "$59,595", engine: "6.2L Supercharged HEMI V8", horsepower: "717 hp",
    transmission: "8-Speed Automatic", mpg: "13 city / 21 hwy",
    color: ["TorRed", "Pitch Black", "Hellraisin Purple"],
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80",
    description: "The last great muscle car — with 717 supercharged horsepower and an unmistakable HEMI roar, the Hellcat Challenger is unapologetically old-school American muscle."
  },
  {
    id: 39, brand: "Dodge", model: "Charger Daytona", year: 2024, category: "Electric",
    price: "$59,595", engine: "Dual Motor Electric", horsepower: "670 hp",
    transmission: "Single-Speed Direct Drive", mpg: "N/A (EV)",
    color: ["Midnight Smoke", "Destroyer Gray", "Sting Yellow"],
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
    description: "The muscle car enters a new era — the Dodge Charger Daytona is an all-electric muscle car with an exhaust-like rumble system and the performance to match its predecessor."
  },
  {
    id: 40, brand: "Dodge", model: "Durango SRT 392", year: 2023, category: "SUV",
    price: "$66,995", engine: "6.4L HEMI V8", horsepower: "475 hp",
    transmission: "8-Speed Automatic", mpg: "13 city / 19 hwy",
    color: ["Triple Nickel", "TorRed", "Pitch Black"],
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80",
    description: "The fastest three-row SUV you can buy — the Durango SRT 392 uses a 475 hp V8 to deliver supercar-style thrills with room for the whole family."
  },

  // ── FERRARI ───────────────────────────────────────────────────────────────
  {
    id: 41, brand: "Ferrari", model: "F8 Tributo", year: 2023, category: "Sports",
    price: "$276,700", engine: "3.9L Twin-Turbo V8", horsepower: "710 hp",
    transmission: "7-Speed Dual Clutch", mpg: "15 city / 21 hwy",
    color: ["Rosso Corsa", "Giallo Modena", "Blu Pozzi"],
    image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&q=80",
    description: "A tribute to the greatest Ferrari V8 ever — the F8 Tributo distills decades of racing DNA into a mid-engine masterpiece capable of 211 mph."
  },
  {
    id: 42, brand: "Ferrari", model: "SF90 Stradale", year: 2024, category: "Sports",
    price: "$507,000", engine: "4.0L Twin-Turbo V8 + 3 Electric Motors", horsepower: "986 hp",
    transmission: "8-Speed Dual Clutch", mpg: "16 city / 22 hwy",
    color: ["Rosso Corsa", "Nero Daytona", "Bianco Italia"],
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&q=80",
    description: "Ferrari's most powerful road car — the SF90 Stradale is a plug-in hybrid hypercar that blends a 769 hp V8 with three electric motors for a combined 986 hp."
  },
  {
    id: 43, brand: "Ferrari", model: "Purosangue", year: 2024, category: "Luxury",
    price: "$398,350", engine: "6.5L Naturally Aspirated V12", horsepower: "715 hp",
    transmission: "8-Speed Dual Clutch", mpg: "10 city / 16 hwy",
    color: ["Rosso Fiorano", "Grigio Titanio", "Blu Tour de France"],
    image: "https://images.unsplash.com/photo-1597007066704-67bf2068d5b2?w=600&q=80",
    description: "Ferrari's first-ever SUV — the Purosangue refuses all compromises. A naturally aspirated V12, suicide rear doors, and four individual seats define this unprecedented Ferrari."
  },

  // ── LAMBORGHINI ───────────────────────────────────────────────────────────
  {
    id: 44, brand: "Lamborghini", model: "Huracán EVO", year: 2023, category: "Sports",
    price: "$261,274", engine: "5.2L Naturally Aspirated V10", horsepower: "631 hp",
    transmission: "7-Speed LDF Dual Clutch", mpg: "13 city / 19 hwy",
    color: ["Giallo Inti", "Arancio Borealis", "Blu Nethuns"],
    image: "https://images.unsplash.com/photo-1558981285-6f0c8e3b3e25?w=600&q=80",
    description: "Pure Italian supercar perfection — the Huracán EVO's naturally aspirated V10 screams to 8,500 rpm and propels this all-wheel-drive masterpiece to 202 mph."
  },
  {
    id: 45, brand: "Lamborghini", model: "Urus SE", year: 2024, category: "Luxury",
    price: "$262,000", engine: "4.0L Twin-Turbo V8 + Electric Motor", horsepower: "789 hp",
    transmission: "8-Speed Automatic", mpg: "17 city / 21 hwy",
    color: ["Bianco Monocerus", "Nero Noctis", "Verde Scandal"],
    image: "https://images.unsplash.com/photo-1613214149922-a71374595e3a?w=600&q=80",
    description: "The world's most powerful production SUV — the Urus SE is a plug-in hybrid with 789 hp, a 0–60 time of 3.4 seconds, and unmistakable Lamborghini drama."
  },
  {
    id: 46, brand: "Lamborghini", model: "Revuelto", year: 2024, category: "Sports",
    price: "$517,000", engine: "6.5L V12 + 3 Electric Motors", horsepower: "1,001 hp",
    transmission: "8-Speed Single-Clutch", mpg: "12 city / 18 hwy",
    color: ["Arancio Xanto", "Bianco Sideris", "Nero Cosmus"],
    image: "https://images.unsplash.com/photo-1612294037637-ec328d0e075e?w=600&q=80",
    description: "The successor to the legendary Aventador — the Revuelto combines a 6.5L V12 with three electric motors for 1,001 hp and a new chapter in Lamborghini hypercar history."
  },

  // ── JEEP ──────────────────────────────────────────────────────────────────
  {
    id: 47, brand: "Jeep", model: "Wrangler Rubicon", year: 2024, category: "SUV",
    price: "$47,820", engine: "3.6L Pentastar V6", horsepower: "285 hp",
    transmission: "8-Speed Automatic", mpg: "17 city / 22 hwy",
    color: ["Bright White", "Sarge Green", "Hydro Blue"],
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80",
    description: "The benchmark of off-road freedom — the Wrangler Rubicon features solid axles, disconnecting sway bars, locking differentials, and removable doors and roof for open-air adventure."
  },
  {
    id: 48, brand: "Jeep", model: "Grand Cherokee 4xe", year: 2024, category: "SUV",
    price: "$57,500", engine: "2.0L Turbocharged + Electric Motor", horsepower: "375 hp",
    transmission: "8-Speed Automatic", mpg: "56 MPGe",
    color: ["Diamond Black", "Silver Zynith", "Bright White"],
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80",
    description: "The Grand Cherokee 4xe is Jeep's best-selling SUV gone hybrid — 375 hp, 25 miles of all-electric range, and legendary Jeep off-road capability in one premium package."
  },
  {
    id: 49, brand: "Jeep", model: "Gladiator Mojave", year: 2023, category: "Truck",
    price: "$50,045", engine: "3.6L Pentastar V6", horsepower: "285 hp",
    transmission: "8-Speed Automatic", mpg: "16 city / 23 hwy",
    color: ["Nacho", "Bright White", "Granite Crystal"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    description: "The only open-air pickup truck — the Gladiator Mojave is tuned for high-speed desert performance with Fox shocks, a stiffer frame, and unique front suspension."
  },

  // ── HYUNDAI ───────────────────────────────────────────────────────────────
  {
    id: 50, brand: "Hyundai", model: "Sonata", year: 2024, category: "Sedan",
    price: "$27,350", engine: "2.5L 4-Cylinder", horsepower: "191 hp",
    transmission: "8-Speed Automatic", mpg: "28 city / 38 hwy",
    color: ["Fluid Metal", "Phantom Black", "Calypso Red"],
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80",
    description: "The Sonata redefines value in the midsize sedan segment — offering sharp styling, a feature-rich cabin, and a smooth, efficient powertrain at a compelling price."
  },
  {
    id: 51, brand: "Hyundai", model: "Tucson", year: 2024, category: "SUV",
    price: "$29,150", engine: "2.5L 4-Cylinder", horsepower: "187 hp",
    transmission: "8-Speed Automatic", mpg: "26 city / 33 hwy",
    color: ["Shimmering Silver", "Amazon Gray", "Twilight Black"],
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&q=80",
    description: "The Tucson wears bold, parametric design and packs a feature list that rivals luxury competitors — a standout in the competitive compact SUV segment."
  },
  {
    id: 52, brand: "Hyundai", model: "IONIQ 6", year: 2024, category: "Electric",
    price: "$38,615", engine: "Dual Motor Electric", horsepower: "320 hp",
    transmission: "Single-Speed Direct Drive", mpg: "140 MPGe",
    color: ["Gravity Gold Matte", "Shooting Star Gray", "Digital Teal"],
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&q=80",
    description: "The IONIQ 6 is an award-winning electric streamliner — its aerodynamic body delivers class-leading 338-mile range, and 800V ultra-fast charging adds 68 miles in just 5 minutes."
  },

  // ── KIA ───────────────────────────────────────────────────────────────────
  {
    id: 53, brand: "Kia", model: "K5 GT", year: 2024, category: "Sedan",
    price: "$33,015", engine: "2.5L Turbocharged", horsepower: "290 hp",
    transmission: "8-Speed Wet DCT", mpg: "22 city / 32 hwy",
    color: ["Runway Red", "Steel Gray", "Snow White Pearl"],
    image: "https://images.unsplash.com/photo-1596768025869-db8e5db9af48?w=600&q=80",
    description: "The K5 GT is a performance sleeper — 290 turbocharged horsepower, a sport-tuned chassis, and striking design make it the most exciting sedan in its price range."
  },
  {
    id: 54, brand: "Kia", model: "Telluride", year: 2024, category: "SUV",
    price: "$35,990", engine: "3.8L V6", horsepower: "291 hp",
    transmission: "8-Speed Automatic", mpg: "20 city / 26 hwy",
    color: ["Everlasting Silver", "Glacial White Pearl", "Moss Green"],
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&q=80",
    description: "Multiple years as the best three-row SUV you can buy — the Telluride combines a premium interior, powerful V6, and rugged good looks at a surprisingly accessible price."
  },
  {
    id: 55, brand: "Kia", model: "EV6 GT", year: 2024, category: "Electric",
    price: "$61,600", engine: "Dual Motor Electric", horsepower: "576 hp",
    transmission: "Single-Speed Direct Drive", mpg: "102 MPGe",
    color: ["Yacht Blue", "Runway Red", "Moonscape Gray"],
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&q=80",
    description: "The fastest Kia ever made — the EV6 GT hits 0–60 mph in 3.4 seconds, features a drift mode, and charges from 10–80% in just 18 minutes on a 350 kW charger."
  },

  // ── NISSAN ────────────────────────────────────────────────────────────────
  {
    id: 56, brand: "Nissan", model: "GT-R Nismo", year: 2024, category: "Sports",
    price: "$215,585", engine: "3.8L Twin-Turbo V6", horsepower: "600 hp",
    transmission: "6-Speed Dual Clutch", mpg: "14 city / 20 hwy",
    color: ["Nismo Red", "Pearl White", "Super Silver"],
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80",
    description: "Godzilla — the legendary Nissan GT-R NISMO is a hand-built motorsport icon. Each engine is assembled by a single technician and puts out 600 hp through its famed ATTESA AWD system."
  },
  {
    id: 57, brand: "Nissan", model: "Ariya", year: 2024, category: "Electric",
    price: "$43,190", engine: "Dual Motor Electric", horsepower: "389 hp",
    transmission: "Single-Speed Direct Drive", mpg: "95 MPGe",
    color: ["Akatsuki Copper", "Karakusa Green", "Pearl White"],
    image: "https://images.unsplash.com/photo-1589781063282-6b7cb78b50c4?w=600&q=80",
    description: "Nissan's bold electric future — the Ariya is a beautifully styled crossover EV with a Japanese-inspired interior, up to 304 miles of range, and e-4ORCE all-wheel control."
  },
  {
    id: 58, brand: "Nissan", model: "Frontier Pro-4X", year: 2024, category: "Truck",
    price: "$40,085", engine: "3.8L V6", horsepower: "310 hp",
    transmission: "9-Speed Automatic", mpg: "18 city / 24 hwy",
    color: ["Brilliant Silver", "Gun Metallic", "Super Black"],
    image: "https://images.unsplash.com/photo-1566007847-28bcf4555980?w=600&q=80",
    description: "The Frontier Pro-4X is a midsize truck built for serious off-roading — Bilstein shocks, locking rear diff, and skid plates come standard for trail-rated confidence."
  },

  // ── SUBARU ────────────────────────────────────────────────────────────────
  {
    id: 59, brand: "Subaru", model: "WRX", year: 2024, category: "Sports",
    price: "$30,605", engine: "2.4L Turbocharged Boxer", horsepower: "271 hp",
    transmission: "6-Speed Manual", mpg: "19 city / 26 hwy",
    color: ["WR Blue Pearl", "Ceramic White", "Sapphire Blue Pearl"],
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&q=80",
    description: "Born from rally racing — the Subaru WRX offers symmetrical all-wheel drive, a turbocharged boxer engine, and driver-focused dynamics at an everyday price point."
  },
  {
    id: 60, brand: "Subaru", model: "Outback Wilderness", year: 2024, category: "SUV",
    price: "$40,270", engine: "2.4L Turbocharged Boxer", horsepower: "260 hp",
    transmission: "CVT", mpg: "22 city / 26 hwy",
    color: ["Geyser Blue", "Autumn Green Metallic", "Crystal White Pearl"],
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&q=80",
    description: "The ultimate adventure wagon — the Outback Wilderness raises the bar with 9.5 inches of ground clearance, a turbocharged engine, and exclusive Yokohama Geolandar all-terrain tires."
  },

  // ── LEXUS ─────────────────────────────────────────────────────────────────
  {
    id: 61, brand: "Lexus", model: "LC 500", year: 2024, category: "Sports",
    price: "$97,500", engine: "5.0L Naturally Aspirated V8", horsepower: "471 hp",
    transmission: "10-Speed Automatic", mpg: "16 city / 25 hwy",
    color: ["Blazing Carnelian", "Structural Blue", "Patina Green"],
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80",
    description: "One of the most beautiful cars ever designed — the Lexus LC 500 is a luxury grand tourer with a naturally aspirated V8, exquisite craftsmanship, and an interior that rivals Swiss watchmaking."
  },
  {
    id: 62, brand: "Lexus", model: "LX 600", year: 2024, category: "Luxury",
    price: "$91,590", engine: "3.5L Twin-Turbo V6", horsepower: "409 hp",
    transmission: "10-Speed Automatic", mpg: "17 city / 22 hwy",
    color: ["Sonic Titanium", "Caviar", "Cloudburst Gray"],
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80",
    description: "The pinnacle of Lexus luxury and off-road capability — the LX 600 combines military-grade durability, a sumptuous four-seat VIP interior option, and a multi-terrain off-road system."
  },
  {
    id: 63, brand: "Lexus", model: "RZ 450e", year: 2024, category: "Electric",
    price: "$55,150", engine: "Dual Motor Electric", horsepower: "308 hp",
    transmission: "Single-Speed Direct Drive", mpg: "97 MPGe",
    color: ["Manganese Luster", "Sonic Quartz", "Caviar"],
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80",
    description: "Lexus's first dedicated electric vehicle — the RZ 450e brings refined Lexus luxury to the EV space, with available steer-by-wire technology and a tranquil, hand-crafted interior."
  },

  // ── LAND ROVER ────────────────────────────────────────────────────────────
  {
    id: 64, brand: "Land Rover", model: "Defender 110", year: 2024, category: "SUV",
    price: "$56,600", engine: "2.0L Turbocharged Inline-4", horsepower: "296 hp",
    transmission: "8-Speed Automatic", mpg: "18 city / 22 hwy",
    color: ["Pangea Green", "Sedona Red", "Fuji White"],
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80",
    description: "The legend reimagined — the new Defender blends iconic boxy styling with modern capability, featuring configurable terrain response, optional air suspension, and remarkable off-road geometry."
  },
  {
    id: 65, brand: "Land Rover", model: "Range Rover Sport", year: 2024, category: "Luxury",
    price: "$83,500", engine: "3.0L Inline-6 Mild Hybrid", horsepower: "355 hp",
    transmission: "8-Speed Automatic", mpg: "19 city / 26 hwy",
    color: ["Carpathian Gray", "Portofino Blue", "Santorini Black"],
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&q=80",
    description: "The Range Rover Sport is the dynamic choice in the Range Rover family — sporty, sophisticated, and seriously capable off-road, with a stunning interior that sets the benchmark."
  },

  // ── VOLVO ─────────────────────────────────────────────────────────────────
  {
    id: 66, brand: "Volvo", model: "XC90 Recharge", year: 2024, category: "Luxury",
    price: "$72,990", engine: "2.0L Turbo + Electric Motor", horsepower: "455 hp",
    transmission: "8-Speed Automatic", mpg: "35 MPGe",
    color: ["Onyx Black", "Crystal White Pearl", "Denim Blue"],
    image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&q=80",
    description: "The Volvo XC90 Recharge is the definitive Scandinavian luxury SUV — a plug-in hybrid combining 455 hp with serene comfort, cutting-edge safety, and a gorgeous sustainable interior."
  },
  {
    id: 67, brand: "Volvo", model: "EX90", year: 2024, category: "Electric",
    price: "$79,990", engine: "Dual Motor Electric", horsepower: "402 hp",
    transmission: "Single-Speed Direct Drive", mpg: "90 MPGe",
    color: ["Vapour Gray", "Obsidian Black", "Crystal White"],
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&q=80",
    description: "Volvo's all-electric flagship — the EX90 features a Lidar sensor suite for genuine autonomous capability, seating for seven, and the safest Volvo ever made."
  },
  {
    id: 68, brand: "Volvo", model: "S60 Polestar Engineered", year: 2023, category: "Sports",
    price: "$64,800", engine: "2.0L Turbo + Electric Motor", horsepower: "455 hp",
    transmission: "8-Speed Automatic", mpg: "29 MPGe",
    color: ["Thunder Grey", "Crystal White", "Onyx Black"],
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
    description: "The most powerful Volvo sedan ever — the S60 Polestar Engineered combines 455 hp plug-in hybrid performance with Öhlins suspension and Brembo brakes for genuine sports car credentials."
  },

  // ── CADILLAC ──────────────────────────────────────────────────────────────
  {
    id: 69, brand: "Cadillac", model: "Escalade", year: 2024, category: "Luxury",
    price: "$80,195", engine: "6.2L V8", horsepower: "420 hp",
    transmission: "10-Speed Automatic", mpg: "14 city / 19 hwy",
    color: ["Black Raven", "Argent Silver", "Red Horizon"],
    image: "https://images.unsplash.com/photo-1566677914817-56426959ae9c?w=600&q=80",
    description: "The ultimate American status symbol — the Cadillac Escalade commands every road with its bold presence, a spectacular 38-inch curved OLED display, and opulent six-passenger interior."
  },
  {
    id: 70, brand: "Cadillac", model: "CT5-V Blackwing", year: 2024, category: "Sports",
    price: "$91,390", engine: "6.2L Supercharged V8", horsepower: "668 hp",
    transmission: "6-Speed Manual", mpg: "14 city / 21 hwy",
    color: ["Infrared Tintcoat", "Silk Metallic", "Dark Moon Blue"],
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80",
    description: "The most powerful Cadillac ever built — the CT5-V Blackwing is a hand-built 668 hp super sedan that trades blows with European performance cars at a fraction of the cost."
  },
  {
    id: 71, brand: "Cadillac", model: "LYRIQ", year: 2024, category: "Electric",
    price: "$58,590", engine: "Single Motor Electric", horsepower: "340 hp",
    transmission: "Single-Speed Direct Drive", mpg: "100 MPGe",
    color: ["Opulent Blue", "Stellar Black", "Satin Steel"],
    image: "https://images.unsplash.com/photo-1610768764270-790fbec18178?w=600&q=80",
    description: "Cadillac's electric renaissance — the LYRIQ is a strikingly designed luxury EV with a massive 33-inch diagonal display, Super Cruise hands-free driving, and 314 miles of range."
  },

  // ── VOLKSWAGEN ────────────────────────────────────────────────────────────
  {
    id: 72, brand: "Volkswagen", model: "Golf GTI", year: 2024, category: "Sports",
    price: "$31,545", engine: "2.0L Turbocharged", horsepower: "241 hp",
    transmission: "7-Speed DSG", mpg: "24 city / 32 hwy",
    color: ["Tornado Red", "Deep Black", "Rabbit Gray"],
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600&q=80",
    description: "The original hot hatch — the GTI remains the gold standard of affordable performance, combining a punchy turbo engine, precise steering, and everyday practicality in an iconic package."
  },
  {
    id: 73, brand: "Volkswagen", model: "ID.4", year: 2024, category: "Electric",
    price: "$38,995", engine: "Dual Motor Electric", horsepower: "295 hp",
    transmission: "Single-Speed Direct Drive", mpg: "105 MPGe",
    color: ["Dusk Blue Metallic", "Moonstone Grey", "Scale Silver"],
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&q=80",
    description: "VW's best-selling electric crossover — the ID.4 offers practical all-wheel drive, 255 miles of range, and a spacious family-friendly interior with fast-charging capability."
  },
  {
    id: 74, brand: "Volkswagen", model: "Tiguan", year: 2024, category: "SUV",
    price: "$31,995", engine: "2.0L Turbocharged", horsepower: "184 hp",
    transmission: "8-Speed Automatic", mpg: "23 city / 30 hwy",
    color: ["Reflex Silver", "Deep Black Pearl", "Dolphin Gray"],
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&q=80",
    description: "Refined, practical, and typically German — the Tiguan is a compact SUV with available third-row seating, 4MOTION AWD, and a premium interior that punches above its class."
  },

  // ── MAZDA ─────────────────────────────────────────────────────────────────
  {
    id: 75, brand: "Mazda", model: "MX-5 Miata", year: 2024, category: "Sports",
    price: "$28,050", engine: "2.0L Naturally Aspirated", horsepower: "181 hp",
    transmission: "6-Speed Manual", mpg: "26 city / 35 hwy",
    color: ["Soul Red Crystal", "Zircon Sand", "Jet Black"],
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80",
    description: "The world's best-selling sports car — the MX-5 Miata proves that lightness and balance beat raw power. Its 50/50 weight distribution and precise steering deliver pure driving joy."
  },
  {
    id: 76, brand: "Mazda", model: "CX-90 PHEV", year: 2024, category: "SUV",
    price: "$47,450", engine: "2.5L Turbo + Electric Motor", horsepower: "323 hp",
    transmission: "8-Speed Automatic", mpg: "26 city / 28 hwy",
    color: ["Artisan Red Premium", "Rhodium White Premium", "Polymetal Gray"],
    image: "https://images.unsplash.com/photo-1612825173281-9a193378527e?w=600&q=80",
    description: "Mazda's flagship three-row SUV — the CX-90 PHEV blends near-luxury interior craftsmanship, plug-in hybrid efficiency, and Mazda's trademark driving dynamics in an elegant package."
  },

  // ── GENESIS ───────────────────────────────────────────────────────────────
  {
    id: 77, brand: "Genesis", model: "G80", year: 2024, category: "Luxury",
    price: "$49,850", engine: "2.5L Turbocharged", horsepower: "300 hp",
    transmission: "8-Speed Automatic", mpg: "22 city / 32 hwy",
    color: ["Himalayan Gray", "Savile Silver", "Vik Green"],
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80",
    description: "Genesis's flagship sedan redefines value in the luxury segment — matching or exceeding European rivals in quality, technology, and design at a significantly lower price."
  },
  {
    id: 78, brand: "Genesis", model: "GV80", year: 2024, category: "Luxury",
    price: "$56,950", engine: "2.5L Turbocharged", horsepower: "300 hp",
    transmission: "8-Speed Automatic", mpg: "19 city / 25 hwy",
    color: ["Majestic Blue", "Savile Silver", "Vik Green"],
    image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&q=80",
    description: "The GV80 is a landmark luxury SUV — with its striking waterfall grille, a world-class interior rivalling Bentley and BMW, and available 3.5L twin-turbo V6 power."
  },
  {
    id: 79, brand: "Genesis", model: "GV60", year: 2024, category: "Electric",
    price: "$41,450", engine: "Dual Motor Electric", horsepower: "429 hp",
    transmission: "Single-Speed Direct Drive", mpg: "103 MPGe",
    color: ["Icy Blue Matte", "Vik Green", "Inception Gray"],
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&q=80",
    description: "The GV60 is Genesis's boldest design yet — a sport crossover EV with a Crystal Sphere gear selector, 800V architecture for ultra-fast charging, and face ID authentication."
  },

  // ── RIVIAN ────────────────────────────────────────────────────────────────
  {
    id: 80, brand: "Rivian", model: "R1T", year: 2024, category: "Truck",
    price: "$69,900", engine: "Quad Motor Electric", horsepower: "835 hp",
    transmission: "Single-Speed Direct Drive", mpg: "70 MPGe",
    color: ["Limestone", "Forest Green", "El Cap Granite"],
    image: "https://images.unsplash.com/photo-1635773054018-3efac62e2282?w=600&q=80",
    description: "The electric adventure truck that started it all — the Rivian R1T features a pass-through gear tunnel, a built-in camp kitchen, and quad-motor performance that leaves sports cars standing."
  },
  {
    id: 81, brand: "Rivian", model: "R1S", year: 2024, category: "SUV",
    price: "$75,900", engine: "Quad Motor Electric", horsepower: "835 hp",
    transmission: "Single-Speed Direct Drive", mpg: "68 MPGe",
    color: ["Compass Yellow", "Midnight", "Blue Canyon"],
    image: "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=600&q=80",
    description: "America's most capable electric SUV — the R1S seats 7, wades through 3.5 feet of water, climbs 100% grades, and launches to 60 mph in 3 seconds. Adventure has no limits."
  },

  // ── McLAREN ───────────────────────────────────────────────────────────────
  {
    id: 82, brand: "McLaren", model: "720S", year: 2023, category: "Sports",
    price: "$299,000", engine: "4.0L Twin-Turbo V8", horsepower: "710 hp",
    transmission: "7-Speed SSG Dual Clutch", mpg: "15 city / 22 hwy",
    color: ["Papaya Spark", "Chicane Grey", "Lantana Purple"],
    image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&q=80",
    description: "McLaren's benchmark supercar — the 720S achieves 0–60 mph in 2.7 seconds and a 212 mph top speed through pure engineering brilliance, with ProActive Chassis Control II for daily driveability."
  },
  {
    id: 83, brand: "McLaren", model: "Artura", year: 2024, category: "Sports",
    price: "$237,500", engine: "3.0L Twin-Turbo V6 + Electric Motor", horsepower: "671 hp",
    transmission: "8-Speed SSG Dual Clutch", mpg: "30 MPGe",
    color: ["Flux Orange", "Silica White", "Volcano Red"],
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&q=80",
    description: "McLaren's first plug-in hybrid supercar — the Artura is built on an all-new carbon fibre architecture and pairs a new twin-turbo V6 with an electric motor for a lighter, faster future."
  },

  // ── ROLLS-ROYCE ───────────────────────────────────────────────────────────
  {
    id: 84, brand: "Rolls-Royce", model: "Ghost", year: 2024, category: "Luxury",
    price: "$332,500", engine: "6.75L Twin-Turbo V12", horsepower: "563 hp",
    transmission: "8-Speed Automatic", mpg: "12 city / 20 hwy",
    color: ["Black Diamond", "Arctic White", "Bohemian Red"],
    image: "https://images.unsplash.com/photo-1597007066704-67bf2068d5b2?w=600&q=80",
    description: "The post opulent means of transport — the Ghost's twin-turbo V12 whispers power while the Starlight Headliner, hand-stitched leather, and Gallery dashboard deliver art-in-motion luxury."
  },
  {
    id: 85, brand: "Rolls-Royce", model: "Cullinan", year: 2024, category: "Luxury",
    price: "$345,000", engine: "6.75L Twin-Turbo V12", horsepower: "563 hp",
    transmission: "8-Speed Automatic", mpg: "11 city / 17 hwy",
    color: ["Salamanca Blue", "Andalusian White", "Lyrical Copper"],
    image: "https://images.unsplash.com/photo-1613214149922-a71374595e3a?w=600&q=80",
    description: "The world's most luxurious SUV — the Cullinan brings the full Rolls-Royce experience to the SUV segment, with configurable Lounge Seating, an optional viewing suite, and effortless off-road ability."
  },

  // ── BENTLEY ───────────────────────────────────────────────────────────────
  {
    id: 86, brand: "Bentley", model: "Continental GT Speed", year: 2024, category: "Sports",
    price: "$274,900", engine: "6.0L W12 Biturbo", horsepower: "659 hp",
    transmission: "8-Speed Dual Clutch", mpg: "13 city / 20 hwy",
    color: ["Spectre Green", "Cricket Ball Red", "Glacier White"],
    image: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=600&q=80",
    description: "The ultimate grand tourer — the Continental GT Speed's handcrafted W12 engine, active AWD, and four-wheel steering make it the world's most capable luxury sports car."
  },
  {
    id: 87, brand: "Bentley", model: "Bentayga EWB", year: 2024, category: "Luxury",
    price: "$232,725", engine: "4.0L Twin-Turbo V8", horsepower: "542 hp",
    transmission: "8-Speed Automatic", mpg: "14 city / 21 hwy",
    color: ["Ice", "Onyx", "Moroccan Blue"],
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&q=80",
    description: "The Extended Wheelbase Bentayga is the private jet of SUVs — featuring Airline Seating, a 22-way adjustable rear chair, and optional Bentley's signature Mulliner Diamond quilting throughout."
  }

];
