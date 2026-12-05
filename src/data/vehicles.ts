/**
 * Aether Auto Trade — Vehicle Data
 *
 * Owned by Workstream C (Homepage & Vehicle Experience).
 *
 * IMPORTANT: Every vehicle carries `isDemo: true`.
 * The UI must render a clear "Demonstration Vehicle" badge when `isDemo === true`.
 * Real company inventory will replace this file entirely — do not build logic
 * that depends on specific demo entries existing.
 */

import type { Vehicle, VehicleCategory } from "@/types";

export type { Vehicle };

export const vehicleCategories: VehicleCategory[] = [
  {
    slug: "luxury",
    label: "Luxury Cars",
    description:
      "Hand-selected premium automobiles from the world's most prestigious marques. Executive saloons, grand tourers and flagship SUVs with impeccable provenance.",
    image: "/images/categories/luxury.jpg",
    imageAlt: "Mercedes-Maybach S-Class in obsidian black, studio lighting",
    tagline: "Uncompromising refinement",
  },
  {
    slug: "sports",
    label: "Sports Cars",
    description:
      "Performance-focused machines — from track-ready supercars to engaging driver's cars. Verified specifications and documented service histories.",
    image: "/images/categories/sports.jpg",
    imageAlt: "Porsche 911 GT3 in GT Silver Metallic on a circuit",
    tagline: "Purposeful performance",
  },
  {
    slug: "suv",
    label: "SUVs & Crossovers",
    description:
      "Versatile luxury and family SUVs across every size class. Urban crossovers, full-size off-roaders, and electric SUVs with global compliance.",
    image: "/images/categories/suv.jpg",
    imageAlt: "Range Rover Sport in Carpathian Grey on a mountain road",
    tagline: "Elevated perspective",
  },
  {
    slug: "sedan",
    label: "Sedans & Hatchbacks",
    description:
      "Everyday excellence. Executive sedans, compact premium hatchbacks, and efficient family cars — all sourced with transparent condition reports.",
    image: "/images/categories/sedan.jpg",
    imageAlt: "BMW 5 Series in Carbon Black Metallic on a city street",
    tagline: "Everyday distinction",
  },
  {
    slug: "electric",
    label: "Electric & Hybrid",
    description:
      "Zero-emission and electrified vehicles from established and emerging manufacturers. Battery health verified, charging compatibility confirmed.",
    image: "/images/categories/electric.jpg",
    imageAlt: "Tesla Model S Plaid in Pearl White at a supercharger",
    tagline: "Forward momentum",
  },
  {
    slug: "commercial",
    label: "Commercial Vehicles",
    description:
      "Light commercial vehicles, premium vans, and specialist conversions. Payload-optimised, business-ready, with international certification support.",
    image: "/images/categories/commercial.jpg",
    imageAlt: "Mercedes-Benz Sprinter in Arctic White, panel van configuration",
    tagline: "Business mobility",
  },
];

export const featuredVehicles: Vehicle[] = [
  {
    id: "mercedes-maybach-s680-2024",
    manufacturer: "Mercedes-Maybach",
    model: "S 680 4MATIC",
    year: 2024,
    category: "luxury",
    fuelType: "Petrol",
    transmission: "9G-TRONIC Automatic",
    drivetrain: "All-Wheel Drive",
    power: "612 hp / 900 Nm — 6.0L V12 Biturbo",
    origin: "Germany",
    status: "Available",
    image: "/images/vehicles/maybach-s680.jpg",
    imageAlt: "Mercedes-Maybach S 680 in Obsidian Black with two-tone paint",
    images: ["/images/vehicles/maybach-s680.jpg"],
    highlights: [
      "Executive rear seating with calf rests",
      "Burmester 4D surround sound",
      "Maybach Manufaktur interior options",
      "E-ACTIVE BODY CONTROL suspension",
      "Digital Light with projection",
    ],
    description:
      "The pinnacle of Mercedes-Benz luxury. This S 680 4MATIC represents the absolute flagship — a 6.0-litre V12 biturbo delivering imperious power, paired with the most sophisticated rear-seat experience in production. Two-tone obsidian/silver finish, designo manufaktur leather, and every available option ticked. A genuine head-of-state motor car.",
    price: "£185,000",
    location: "London, United Kingdom",
    mileage: 4200,
    isDemo: true,
  },
  {
    id: "porsche-911-gt3-rs-2023",
    manufacturer: "Porsche",
    model: "911 GT3 RS (992)",
    year: 2023,
    category: "sports",
    fuelType: "Petrol",
    transmission: "7-speed PDK",
    drivetrain: "Rear-Wheel Drive",
    power: "525 hp / 465 Nm — 4.0L Flat-6 Naturally Aspirated",
    origin: "Germany",
    status: "Available",
    image: "/images/vehicles/911-gt3-rs.jpg",
    imageAlt: "Porsche 911 GT3 RS in GT Silver Metallic with exposed carbon aero",
    images: ["/images/vehicles/911-gt3-rs.jpg"],
    highlights: [
      "Swansong naturally-aspirated flat-6 to 9,000 rpm",
      "Active aero: DRS + massive rear wing",
      "Weissach Package: carbon roof, magnesium wheels",
      "Porsche Active Suspension Management (PASM)",
      "Ceramic composite brakes (PCCB)",
    ],
    description:
      "The most track-focused 911 ever homologated for the road. A 4.0-litre naturally-aspirated flat-six screaming to 9,000 rpm, active DRS on the rear wing, and a swansong for analogue supercar engineering. This example in GT Silver with the Weissach Package — carbon roof, magnesium wheels, titanium roll cage. Documented Nürburgring lap time on file. Not for the faint of heart.",
    price: "£225,000",
    location: "Stuttgart, Germany",
    mileage: 8500,
    isDemo: true,
  },
  {
    id: "range-rover-sport-svr-2024",
    manufacturer: "Land Rover",
    model: "Range Rover Sport SVR",
    year: 2024,
    category: "suv",
    fuelType: "Petrol",
    transmission: "8-speed Automatic",
    drivetrain: "All-Wheel Drive",
    power: "575 hp / 700 Nm — 4.4L V8 Twin-Turbo",
    origin: "United Kingdom",
    status: "Available",
    image: "/images/vehicles/range-rover-svr.jpg",
    imageAlt: "Range Rover Sport SVR in Carpathian Grey with carbon ceramic brakes",
    images: ["/images/vehicles/range-rover-svr.jpg"],
    highlights: [
      "BMW-sourced 4.4L V8 with 575 hp",
      "Adaptive off-road crawl + track mode",
      "Carbon ceramic brakes (optional)",
      "Meridian Signature 3D surround sound",
      "SV Bespoke personalisation available",
    ],
    description:
      "The definitive performance SUV — a 575 hp V8, carbon ceramic brakes, and the breadth of capability only Range Rover delivers. From the Nürburgring to the Rubicon Trail without changing tyres. Carpathian Grey with 23\" forged wheels, Windsor leather, and the full SVR dynamic package. A vehicle that genuinely does everything, exceptionally.",
    price: "£145,000",
    location: "London, United Kingdom",
    mileage: 3100,
    isDemo: true,
  },
  {
    id: "tesla-model-s-plaid-2024",
    manufacturer: "Tesla",
    model: "Model S Plaid",
    year: 2024,
    category: "electric",
    fuelType: "Electric",
    transmission: "Single-Speed Fixed Ratio",
    drivetrain: "All-Wheel Drive (Tri Motor)",
    power: "1,020 hp / 1,420 Nm — Tri Motor AWD",
    origin: "USA",
    status: "Available",
    image: "/images/vehicles/model-s-plaid.jpg",
    imageAlt: "Tesla Model S Plaid in Pearl White with carbon ceramic brakes",
    images: ["/images/vehicles/model-s-plaid.jpg"],
    highlights: [
      "0–100 km/h in 2.1 seconds",
      "396 miles EPA range (est.)",
      "Track Mode with brake temp monitoring",
      "Yoke steering + gaming-grade compute",
      "Supercharger V3: 250 kW peak",
    ],
    description:
      "The quickest production sedan on earth. Three motors, 1,020 hp, and a sub-2-second 0–100 km/h — yet it remains a practical five-seater with supercharger network access worldwide. Pearl White with the carbon ceramic brake package, 21\" Arachnid wheels, and Full Self-Driving computer. Battery health at 98% verified by Tesla. The electric benchmark.",
    price: "£115,000",
    location: "Los Angeles, USA",
    mileage: 2100,
    isDemo: true,
  },
];

/**
 * Full demonstration inventory — used by the Vehicles page (Workstream D).
 * Each entry is clearly marked `isDemo: true`.
 */
export const allVehicles: Vehicle[] = [
  ...featuredVehicles,
  {
    id: "bmw-m5-2024",
    manufacturer: "BMW",
    model: "M5 Competition",
    year: 2024,
    category: "sedan",
    fuelType: "Petrol",
    transmission: "8-speed M Steptronic",
    drivetrain: "All-Wheel Drive (M xDrive)",
    power: "625 hp / 750 Nm — 4.4L V8 Twin-Turbo",
    origin: "Germany",
    status: "Available",
    image: "/images/vehicles/bmw-m5.jpg",
    imageAlt: "BMW M5 Competition in Isle of Man Green",
    images: ["/images/vehicles/bmw-m5.jpg"],
    highlights: [
      "M xDrive with 2WD mode",
      "M Carbon ceramic brakes",
      "M Sport exhaust system",
      "Merino leather extended",
      "M Drive Professional",
    ],
    description:
      "The ultimate M5 — 625 hp, M xDrive with a pure rear-wheel-drive mode, and a chassis that disguises its mass with supernatural agility. Isle of Man Green, individual extended Merino leather, and the full Competition package. A daily driver that dismantles supercars on track days.",
    price: "£135,000",
    location: "Munich, Germany",
    mileage: 1800,
    isDemo: true,
  },
  {
    id: "audi-e-tron-gt-rs-2024",
    manufacturer: "Audi",
    model: "e-tron GT RS",
    year: 2024,
    category: "electric",
    fuelType: "Electric",
    transmission: "Two-Speed Automatic (Rear)",
    drivetrain: "All-Wheel Drive (Dual Motor)",
    power: "646 hp / 830 Nm — Dual Motor AWD",
    origin: "Germany",
    status: "Available",
    image: "/images/vehicles/audi-etron-gt.jpg",
    imageAlt: "Audi e-tron GT RS in Daytona Grey pearl effect",
    images: ["/images/vehicles/audi-etron-gt.jpg"],
    highlights: [
      "800V architecture: 270 kW DC charging",
      "Air suspension with adaptive damping",
      "Matrix LED headlights with laser high beam",
      "Bang & Olufsen 3D premium sound",
      "Recycled interior materials option",
    ],
    description:
      "Audi's electric gran turismo — 800-volt architecture, two-speed rear transmission, and a silhouette that rivals any combustion GT. Daytona Grey, RS sport suspension plus, and the full carbon ceramic brake package. 238 miles WLTP real-world range verified. The electric car for people who love driving.",
    price: "£125,000",
    location: "Ingolstadt, Germany",
    mileage: 2500,
    isDemo: true,
  },
  {
    id: "mercedes-sprinter-2024",
    manufacturer: "Mercedes-Benz",
    model: "Sprinter 319 CDI Panel Van",
    year: 2024,
    category: "commercial",
    fuelType: "Diesel",
    transmission: "9G-TRONIC Automatic",
    drivetrain: "Rear-Wheel Drive",
    power: "190 hp / 440 Nm — 2.0L Inline-4 Turbo Diesel",
    origin: "Germany",
    status: "Available",
    image: "/images/vehicles/sprinter.jpg",
    imageAlt: "Mercedes-Benz Sprinter 319 CDI in Arctic White",
    images: ["/images/vehicles/sprinter.jpg"],
    highlights: [
      "3.5t GVW, 11m³ cargo volume",
      "Active Brake Assist + Attention Assist",
      "MBUX multimedia with navigation",
      "Keyless start + rain/light sensor",
      "Euro 6e compliant",
    ],
    description:
      "The benchmark large van — refined, safe, and globally supported. 190 hp diesel with 9-speed auto, comprehensive driver assistance, and a cabin that feels like a passenger car. Arctic White, comfort suspension, and the full connectivity package. Ready for conversion or immediate fleet deployment worldwide.",
    price: "£45,000",
    location: "Düsseldorf, Germany",
    mileage: 12000,
    isDemo: true,
  },
];

/**
 * Helper used by the Vehicles page for category filtering.
 * Returns a new array — never mutates the source.
 */
export function getVehiclesByCategory(
  category: Vehicle["category"] | "all"
): Vehicle[] {
  if (category === "all") return [...allVehicles];
  return allVehicles.filter((v) => v.category === category);
}

/**
 * Helper for finding a single vehicle by stable ID.
 * Returns `undefined` if not found — callers must handle.
 */
export function getVehicleById(id: string): Vehicle | undefined {
  return allVehicles.find((v) => v.id === id);
}