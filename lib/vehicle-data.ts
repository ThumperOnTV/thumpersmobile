// Comprehensive vehicle database for Year/Make/Model selector
// Includes domestic, foreign, luxury, diesel, fleet, work trucks, vans, SUVs, hybrids, etc.

export const vehicleYears = Array.from({ length: 35 }, (_, i) => (new Date().getFullYear() + 1) - i)

export interface VehicleMake {
  name: string
  models: string[]
}

export const vehicleMakes: VehicleMake[] = [
  // Domestic - American
  {
    name: "Chevrolet",
    models: [
      "Silverado 1500", "Silverado 2500HD", "Silverado 3500HD", "Colorado", "S-10",
      "Camaro", "Corvette", "Malibu", "Impala", "Cruze", "Sonic", "Spark",
      "Equinox", "Traverse", "Tahoe", "Suburban", "Blazer", "Trailblazer", "Trax",
      "Express Van", "Express Cargo", "City Express", "Bolt EV", "Bolt EUV",
      "Avalanche", "SSR", "HHR", "Cobalt", "Aveo", "Caprice", "Monte Carlo"
    ]
  },
  {
    name: "Ford",
    models: [
      "F-150", "F-250 Super Duty", "F-350 Super Duty", "F-450 Super Duty", "F-550 Super Duty",
      "Ranger", "Maverick", "Mustang", "Mustang Mach-E", "Focus", "Fusion", "Taurus",
      "Fiesta", "Escort", "Crown Victoria", "Thunderbird",
      "Explorer", "Expedition", "Edge", "Escape", "Bronco", "Bronco Sport",
      "EcoSport", "Flex", "Excursion", "Explorer Sport Trac",
      "Transit", "Transit Connect", "E-Series Van", "E-150", "E-250", "E-350",
      "F-150 Lightning", "F-150 Raptor", "Super Duty Diesel"
    ]
  },
  {
    name: "Dodge",
    models: [
      "Ram 1500", "Ram 2500", "Ram 3500", "Dakota",
      "Charger", "Challenger", "Dart", "Avenger", "Neon", "Stratus",
      "Durango", "Journey", "Nitro", "Caliber",
      "Grand Caravan", "Caravan", "ProMaster", "ProMaster City", "Sprinter",
      "Viper", "Magnum", "Intrepid"
    ]
  },
  {
    name: "RAM",
    models: [
      "1500", "1500 Classic", "2500", "3500", "ProMaster 1500", "ProMaster 2500",
      "ProMaster 3500", "ProMaster City", "Dakota"
    ]
  },
  {
    name: "GMC",
    models: [
      "Sierra 1500", "Sierra 2500HD", "Sierra 3500HD", "Canyon",
      "Yukon", "Yukon XL", "Yukon Denali", "Terrain", "Acadia", "Envoy",
      "Savana Van", "Savana Cargo", "Jimmy", "Sonoma", "Safari",
      "Hummer EV"
    ]
  },
  {
    name: "Jeep",
    models: [
      "Wrangler", "Wrangler Unlimited", "Gladiator", "Cherokee", "Grand Cherokee",
      "Grand Cherokee L", "Compass", "Renegade", "Patriot", "Liberty",
      "Commander", "Wagoneer", "Grand Wagoneer", "CJ-5", "CJ-7"
    ]
  },
  {
    name: "Chrysler",
    models: [
      "300", "300C", "Pacifica", "Voyager", "Town & Country", "Aspen",
      "Sebring", "200", "Crossfire", "PT Cruiser", "Concorde", "LHS"
    ]
  },
  {
    name: "Buick",
    models: [
      "Enclave", "Encore", "Encore GX", "Envision", "LaCrosse", "Regal",
      "Verano", "Cascada", "Lucerne", "Rendezvous", "Rainier", "LeSabre", "Century"
    ]
  },
  {
    name: "Cadillac",
    models: [
      "Escalade", "Escalade ESV", "XT4", "XT5", "XT6", "CT4", "CT5",
      "CT6", "CTS", "ATS", "XTS", "SRX", "DTS", "STS", "DeVille",
      "Lyriq", "Celestiq"
    ]
  },
  {
    name: "Lincoln",
    models: [
      "Navigator", "Navigator L", "Aviator", "Corsair", "Nautilus",
      "Continental", "MKZ", "MKC", "MKX", "MKT", "MKS", "Town Car", "LS"
    ]
  },
  {
    name: "Tesla",
    models: [
      "Model 3", "Model S", "Model X", "Model Y", "Cybertruck", "Roadster"
    ]
  },

  // Japanese
  {
    name: "Toyota",
    models: [
      "Camry", "Corolla", "Avalon", "Prius", "Prius Prime", "Yaris",
      "RAV4", "Highlander", "4Runner", "Land Cruiser", "Sequoia", "Venza", "C-HR",
      "Tacoma", "Tundra", "Sienna",
      "Supra", "86", "GR86", "Celica", "MR2",
      "bZ4X", "Mirai", "Crown"
    ]
  },
  {
    name: "Honda",
    models: [
      "Civic", "Accord", "Fit", "Insight", "Clarity",
      "CR-V", "HR-V", "Pilot", "Passport", "Element", "Crosstour",
      "Odyssey", "Ridgeline",
      "Civic Type R", "S2000", "Prelude", "Del Sol"
    ]
  },
  {
    name: "Nissan",
    models: [
      "Altima", "Maxima", "Sentra", "Versa", "Leaf",
      "Rogue", "Rogue Sport", "Murano", "Pathfinder", "Armada", "Kicks", "Juke",
      "Frontier", "Titan", "Titan XD",
      "370Z", "Z", "GT-R", "Quest", "NV200", "NV Cargo", "NV Passenger"
    ]
  },
  {
    name: "Mazda",
    models: [
      "Mazda3", "Mazda6", "CX-3", "CX-30", "CX-5", "CX-9", "CX-50", "CX-90",
      "MX-5 Miata", "RX-7", "RX-8", "Tribute", "MPV"
    ]
  },
  {
    name: "Subaru",
    models: [
      "Outback", "Forester", "Crosstrek", "Ascent", "Impreza", "Legacy",
      "WRX", "BRZ", "Solterra", "Baja", "Tribeca", "SVX"
    ]
  },
  {
    name: "Mitsubishi",
    models: [
      "Outlander", "Outlander Sport", "Eclipse Cross", "Mirage", "Mirage G4",
      "Lancer", "Eclipse", "Galant", "Montero", "Endeavor", "Raider"
    ]
  },
  {
    name: "Suzuki",
    models: [
      "Grand Vitara", "Vitara", "SX4", "Kizashi", "Equator", "XL7", "Samurai", "Sidekick"
    ]
  },
  {
    name: "Isuzu",
    models: [
      "Rodeo", "Trooper", "Axiom", "Ascender", "VehiCross", "i-Series",
      "NPR", "NRR", "NQR", "FTR"
    ]
  },

  // Korean
  {
    name: "Hyundai",
    models: [
      "Elantra", "Sonata", "Accent", "Veloster", "Ioniq", "Ioniq 5", "Ioniq 6",
      "Tucson", "Santa Fe", "Palisade", "Kona", "Venue",
      "Santa Cruz", "Genesis Coupe"
    ]
  },
  {
    name: "Kia",
    models: [
      "Forte", "K5", "Optima", "Rio", "Stinger", "Cadenza",
      "Sportage", "Sorento", "Telluride", "Seltos", "Soul", "Niro", "EV6",
      "Carnival", "Sedona"
    ]
  },
  {
    name: "Genesis",
    models: [
      "G70", "G80", "G90", "GV60", "GV70", "GV80"
    ]
  },

  // German
  {
    name: "Volkswagen",
    models: [
      "Jetta", "Passat", "Golf", "GTI", "Golf R", "Arteon", "Beetle",
      "Tiguan", "Atlas", "Atlas Cross Sport", "Taos", "ID.4",
      "Touareg", "Routan", "CC", "Eos"
    ]
  },
  {
    name: "BMW",
    models: [
      "3 Series", "5 Series", "7 Series", "2 Series", "4 Series", "8 Series",
      "X1", "X2", "X3", "X4", "X5", "X6", "X7",
      "M3", "M4", "M5", "M8", "Z4",
      "i3", "i4", "iX", "i7", "i8"
    ]
  },
  {
    name: "Mercedes-Benz",
    models: [
      "C-Class", "E-Class", "S-Class", "A-Class", "CLA", "CLS",
      "GLA", "GLB", "GLC", "GLE", "GLS", "G-Class",
      "AMG GT", "SL", "SLC",
      "EQC", "EQE", "EQS", "EQB",
      "Sprinter", "Metris"
    ]
  },
  {
    name: "Audi",
    models: [
      "A3", "A4", "A5", "A6", "A7", "A8",
      "Q3", "Q4 e-tron", "Q5", "Q7", "Q8",
      "S3", "S4", "S5", "S6", "S7", "S8",
      "RS3", "RS5", "RS6", "RS7",
      "e-tron", "e-tron GT", "TT", "R8"
    ]
  },
  {
    name: "Porsche",
    models: [
      "911", "718 Cayman", "718 Boxster", "Panamera",
      "Cayenne", "Macan", "Taycan"
    ]
  },
  {
    name: "MINI",
    models: [
      "Cooper", "Cooper S", "Clubman", "Countryman", "Paceman", "Convertible",
      "John Cooper Works"
    ]
  },

  // British
  {
    name: "Land Rover",
    models: [
      "Range Rover", "Range Rover Sport", "Range Rover Velar", "Range Rover Evoque",
      "Discovery", "Discovery Sport", "Defender", "LR2", "LR3", "LR4", "Freelander"
    ]
  },
  {
    name: "Jaguar",
    models: [
      "XE", "XF", "XJ", "F-Type", "E-Pace", "F-Pace", "I-Pace",
      "S-Type", "X-Type"
    ]
  },

  // Italian
  {
    name: "Fiat",
    models: [
      "500", "500X", "500L", "500e", "124 Spider"
    ]
  },
  {
    name: "Alfa Romeo",
    models: [
      "Giulia", "Stelvio", "Tonale", "4C", "Giulietta"
    ]
  },
  {
    name: "Maserati",
    models: [
      "Ghibli", "Quattroporte", "Levante", "GranTurismo", "MC20", "Grecale"
    ]
  },

  // Swedish
  {
    name: "Volvo",
    models: [
      "S60", "S90", "V60", "V90", "XC40", "XC60", "XC90",
      "C30", "C40 Recharge", "C70"
    ]
  },
  {
    name: "Saab",
    models: [
      "9-3", "9-5", "9-7X", "9-2X"
    ]
  },

  // Luxury
  {
    name: "Lexus",
    models: [
      "IS", "ES", "GS", "LS", "RC", "LC",
      "UX", "NX", "RX", "GX", "LX",
      "IS F", "RC F", "LC 500",
      "RZ"
    ]
  },
  {
    name: "Infiniti",
    models: [
      "Q50", "Q60", "Q70", "QX50", "QX55", "QX60", "QX80",
      "G35", "G37", "M35", "M45", "FX35", "FX45", "JX35"
    ]
  },
  {
    name: "Acura",
    models: [
      "TLX", "ILX", "RLX", "MDX", "RDX", "ZDX",
      "TSX", "TL", "RL", "RSX", "Integra", "NSX"
    ]
  },

  // Electric/Alternative
  {
    name: "Rivian",
    models: [
      "R1T", "R1S"
    ]
  },
  {
    name: "Lucid",
    models: [
      "Air", "Air Pure", "Air Touring", "Air Grand Touring", "Gravity"
    ]
  },
  {
    name: "Polestar",
    models: [
      "Polestar 1", "Polestar 2", "Polestar 3"
    ]
  },

  // Work Trucks & Commercial
  {
    name: "Freightliner",
    models: [
      "Sprinter", "M2 106", "Cascadia", "Business Class M2"
    ]
  },
  {
    name: "International",
    models: [
      "CV", "MV", "HV", "LT", "RH", "HX", "Terra Star"
    ]
  },
  {
    name: "Hino",
    models: [
      "155", "195", "238", "258LP", "268", "338", "L6", "L7", "XL7", "XL8"
    ]
  },

  // Other
  {
    name: "Saturn",
    models: [
      "Vue", "Outlook", "Aura", "Sky", "Ion", "S-Series", "L-Series", "Relay"
    ]
  },
  {
    name: "Pontiac",
    models: [
      "G6", "G8", "Grand Prix", "Grand Am", "Bonneville", "Firebird",
      "GTO", "Solstice", "Vibe", "Torrent", "Montana", "Aztek"
    ]
  },
  {
    name: "Oldsmobile",
    models: [
      "Alero", "Aurora", "Intrigue", "Silhouette", "Bravada", "Cutlass"
    ]
  },
  {
    name: "Mercury",
    models: [
      "Grand Marquis", "Milan", "Mariner", "Mountaineer", "Sable", "Cougar", "Villager"
    ]
  },
  {
    name: "Plymouth",
    models: [
      "Voyager", "Grand Voyager", "Neon", "Breeze", "Prowler"
    ]
  },
  {
    name: "Hummer",
    models: [
      "H1", "H2", "H3", "H3T"
    ]
  },
  {
    name: "Smart",
    models: [
      "Fortwo", "EQ Fortwo"
    ]
  },
  {
    name: "Scion",
    models: [
      "xA", "xB", "xD", "tC", "iM", "iA", "FR-S"
    ]
  }
].sort((a, b) => a.name.localeCompare(b.name))
