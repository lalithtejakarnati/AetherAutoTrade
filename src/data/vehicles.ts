/**
 * Aether Auto Trade — Demonstration Vehicle Collection
 *
 * Every entry is a SAMPLE demonstration listing (`isDemo: true`), not
 * confirmed inventory. No prices, mileage, locations, availability or
 * vehicle-specific history are shown anywhere: the UI renders only the
 * model example, its category, and the demonstration notes below.
 * Photographs are licence-clear Wikimedia Commons images of the actual
 * model (see public/images/vehicles/CREDITS.json + ATTRIBUTION.md).
 */

import type { Vehicle, VehicleCategory } from "@/types";
import { publicAsset } from "@/lib/public-asset";

export type { Vehicle };

export const DEMONSTRATION_BADGE_LABEL = "Demonstration vehicle";

export const DEMONSTRATION_LISTING_NOTE =
  "Demonstration vehicle — shown to illustrate how Aether Auto Trade presents vehicles. This is a sample entry, not a vehicle offered for sale.";

export const DEMONSTRATION_IMAGE_NOTE =
  "Photograph of an illustrative example of this model; not a specific vehicle offered for sale.";

export const vehicleCategories: VehicleCategory[] = [
  {
    slug: "luxury",
    label: "Luxury",
    description:
      "Flagship saloons and executive SUVs — the refined end of international motoring, shown through demonstration examples.",
    image: publicAsset("/images/vehicles/mercedes-s-class-w223.jpg"),
    imageAlt: "Photograph of a black Mercedes-Benz S-Class saloon, front three-quarter view",
    tagline: "Uncompromising refinement",
  },
  {
    slug: "performance",
    label: "Performance",
    description:
      "High-output coupés and fastbacks from the great performance marques — demonstration examples of the models clients most often enquire about.",
    image: publicAsset("/images/vehicles/bmw-m4-competition-2024.jpg"),
    imageAlt: "Photograph of a BMW M4 Competition coupé, front three-quarter view",
    tagline: "Purposeful crescendo",
  },
  {
    slug: "suv",
    label: "SUVs",
    description:
      "From full-size luxury SUVs to rugged off-roaders — elevated, versatile vehicles that cross borders in every sense.",
    image: publicAsset("/images/vehicles/range-rover-autobiography-l460.jpg"),
    imageAlt: "Photograph of a white Range Rover Autobiography luxury SUV in profile",
    tagline: "Elevated perspective",
  },
  {
    slug: "sedan",
    label: "Sedans",
    description:
      "Executive saloons with presence on any road — demonstration examples spanning luxury and sporting intent.",
    image: publicAsset("/images/vehicles/audi-rs7-c8.jpg"),
    imageAlt: "Photograph of a black Audi RS7 Sportback, front three-quarter view",
    tagline: "Everyday distinction",
  },
  {
    slug: "sports",
    label: "Sports Cars",
    description:
      "Purist machines built around the driver — demonstration examples of the sports and supercars that headline every serious collection.",
    image: publicAsset("/images/vehicles/porsche-911-gt3-rs-2023.jpg"),
    imageAlt: "Photograph of a Porsche 911 GT3 RS sports coupé",
    tagline: "Driver first",
  },
  {
    slug: "everyday",
    label: "Everyday Vehicles",
    description:
      "The dependable cars that move daily life — economical, comfortable and ready for any journey, at home on any continent.",
    image: publicAsset("/images/vehicles/toyota-camry-2024.jpg"),
    imageAlt: "Photograph of a Toyota Camry saloon",
    tagline: "Ready for anywhere",
  },
];

export const allVehicles: Vehicle[] = [
  {
    id: "porsche-911-gt3-rs",
    manufacturer: "Porsche",
    model: "911 GT3 RS",
    year: 2023,
    category: "sports",
    fuelType: "Petrol",
    transmission: "PDK automatic",
    drivetrain: "Rear-Wheel Drive",
    power: "Naturally-aspirated flat-six",
    origin: "Germany",
    image: publicAsset("/images/vehicles/porsche-911-gt3-rs-2023.jpg"),
    imageAlt: "Photograph of a Porsche 911 GT3 RS sports coupé",
    images: [publicAsset("/images/vehicles/porsche-911-gt3-rs-2023.jpg")],
    highlights: ["Track-focused aerodynamic package", "Naturally-aspirated engine", "Rear-wheel drive", "Double-wishbone front suspension"],
    description:
      "Demonstration example of the 992-generation GT3 RS — Porsche's most circuit-focused road car, with its swan-neck rear wing and race-derived chassis. Shown to illustrate the calibre of sports cars clients ask us to source.",
    isDemo: true,
  },
  {
    id: "mercedes-benz-s-class",
    manufacturer: "Mercedes-Benz",
    model: "S-Class",
    year: 2021,
    category: "sedan",
    fuelType: "Petrol",
    transmission: "Automatic",
    drivetrain: "Rear-Wheel Drive",
    power: "V6 / V8 petrol generations",
    origin: "Germany",
    image: publicAsset("/images/vehicles/mercedes-s-class-w223.jpg"),
    imageAlt: "Photograph of a black Mercedes-Benz S-Class (W223) saloon, front three-quarter view",
    images: [publicAsset("/images/vehicles/mercedes-s-class-w223.jpg")],
    highlights: ["Flagship executive saloon", "Waistline-to-roofline elegance", "Advanced driver assistance", "Four-zone climate control"],
    description:
      "Demonstration example of the current S-Class generation — the long-standing benchmark for executive travel. Shown to illustrate the luxury saloons we connect buyers with across international markets.",
    isDemo: true,
  },
  {
    id: "bmw-m4-competition",
    manufacturer: "BMW",
    model: "M4 Competition",
    year: 2021,
    category: "performance",
    fuelType: "Petrol",
    transmission: "M Steptronic automatic",
    drivetrain: "Rear-Wheel Drive",
    power: "Twin-turbo straight-six",
    origin: "Germany",
    image: publicAsset("/images/vehicles/bmw-m4-competition-2024.jpg"),
    imageAlt: "Photograph of a BMW M4 Competition coupé, front three-quarter view",
    images: [publicAsset("/images/vehicles/bmw-m4-competition-2024.jpg")],
    highlights: ["M chassis tuning", "Twin-turbocharged six-cylinder", "Carbon roof", "M Drive modes"],
    description:
      "Demonstration example of the G82-generation M4 Competition — a high-output coupé that doubles as a daily driver. Shown to illustrate the performance models available through our sourcing network.",
    isDemo: true,
  },
  {
    id: "range-rover-autobiography",
    manufacturer: "Land Rover",
    model: "Range Rover Autobiography",
    year: 2022,
    category: "luxury",
    fuelType: "Petrol",
    transmission: "Automatic",
    drivetrain: "All-Wheel Drive",
    power: "V8 petrol generation",
    origin: "United Kingdom",
    image: publicAsset("/images/vehicles/range-rover-autobiography-l460.jpg"),
    imageAlt: "Photograph of a white Range Rover Autobiography (L460) luxury SUV in profile",
    images: [publicAsset("/images/vehicles/range-rover-autobiography-l460.jpg")],
    highlights: ["Full-size luxury SUV", "Air suspension", "Executive rear seating options", "All-terrain capability"],
    description:
      "Demonstration example of the current-generation Range Rover in Autobiography specification — the definitive luxury SUV. Shown to illustrate the premium SUVs we help clients import and export.",
    isDemo: true,
  },
  {
    id: "toyota-land-cruiser",
    manufacturer: "Toyota",
    model: "Land Cruiser",
    year: 2021,
    category: "suv",
    fuelType: "Diesel",
    transmission: "Automatic",
    drivetrain: "All-Wheel Drive",
    power: "V6 diesel generation",
    origin: "Japan",
    image: publicAsset("/images/vehicles/toyota-land-cruiser-2024.jpg"),
    imageAlt: "Photograph of a Toyota Land Cruiser 300 SUV",
    images: [publicAsset("/images/vehicles/toyota-land-cruiser-2024.jpg")],
    highlights: ["Full-size off-road SUV", "Low-range four-wheel drive", "Proven global durability", "Seven-seat layouts"],
    description:
      "Demonstration example of the 300-series Land Cruiser — the SUV trusted on every continent. Shown to illustrate the capable, long-distance vehicles at the heart of our everyday range.",
    isDemo: true,
  },
  {
    id: "lamborghini-huracan-performante-spyder",
    manufacturer: "Lamborghini",
    model: "Huracán Performante Spyder",
    year: 2018,
    category: "sports",
    fuelType: "Petrol",
    transmission: "Dual-clutch automatic",
    drivetrain: "All-Wheel Drive",
    power: "Naturally-aspirated V10",
    origin: "Italy",
    image: publicAsset("/images/vehicles/lamborghini-huracan-2024.jpg"),
    imageAlt: "Photograph of a Lamborghini Huracán Performante Spyder convertible at a motor show",
    images: [publicAsset("/images/vehicles/lamborghini-huracan-2024.jpg")],
    highlights: ["Open-top V10 supercar", "Carbon-fibre aerodynamics", "All-wheel drive", "Performante chassis tuning"],
    description:
      "Demonstration example of the Huracán Performante Spyder — Lamborghini's open-top expression of its V10 supercar. Shown to illustrate the extraordinary automobiles we connect buyers and sellers with.",
    isDemo: true,
  },
  {
    id: "audi-rs7",
    manufacturer: "Audi",
    model: "RS 7 Sportback",
    year: 2020,
    category: "sedan",
    fuelType: "Petrol",
    transmission: "Tiptronic automatic",
    drivetrain: "All-Wheel Drive",
    power: "Twin-turbo V8",
    origin: "Germany",
    image: publicAsset("/images/vehicles/audi-rs7-c8.jpg"),
    imageAlt: "Photograph of a black Audi RS 7 Sportback (C8), front three-quarter view",
    images: [publicAsset("/images/vehicles/audi-rs7-c8.jpg")],
    highlights: ["Five-door coupé silhouette", "Quattro all-wheel drive", "Twin-turbo V8", "Adaptive air suspension"],
    description:
      "Demonstration example of the current Audi RS 7 Sportback — a five-door fastback with supercar pace and grand-touring manners. Shown to illustrate the sporting saloons in our demonstration collection.",
    isDemo: true,
  },
  {
    id: "mercedes-benz-g-class",
    manufacturer: "Mercedes-Benz",
    model: "G-Class",
    year: 2019,
    category: "suv",
    fuelType: "Petrol",
    transmission: "Automatic",
    drivetrain: "All-Wheel Drive",
    power: "V8 AMG generation",
    origin: "Austria",
    image: publicAsset("/images/vehicles/mercedes-g-class-2024.jpg"),
    imageAlt: "Photograph of a Mercedes-AMG G 63 SUV",
    images: [publicAsset("/images/vehicles/mercedes-g-class-2024.jpg")],
    highlights: ["Iconic boxy silhouette", "AMG performance variant shown", "Permanent all-wheel drive", "Ladder-frame construction"],
    description:
      "Demonstration example of the G-Class (AMG G 63 shown) — an icon that has carried passengers across every terrain for over four decades. Shown to illustrate the distinctive SUVs clients seek internationally.",
    isDemo: true,
  },
  {
    id: "toyota-camry",
    manufacturer: "Toyota",
    model: "Camry",
    year: 2024,
    category: "everyday",
    fuelType: "Hybrid",
    transmission: "e-CVT automatic",
    drivetrain: "Front-Wheel Drive",
    power: "Hybrid electric",
    origin: "Japan",
    image: publicAsset("/images/vehicles/toyota-camry-2024.jpg"),
    imageAlt: "Photograph of a Toyota Camry (XV80) saloon",
    images: [publicAsset("/images/vehicles/toyota-camry-2024.jpg")],
    highlights: ["Hybrid efficiency", "Mid-size saloon practicality", "Toyota Safety Sense", "Globally supported model"],
    description:
      "Demonstration example of the current Camry — the dependable hybrid saloon bought by the million. Shown to illustrate the everyday essentials at the other end of our range, from the extraordinary to the essential.",
    isDemo: true,
  },
  {
    id: "porsche-cayenne",
    manufacturer: "Porsche",
    model: "Cayenne",
    year: 2018,
    category: "suv",
    fuelType: "Petrol",
    transmission: "Tiptronic automatic",
    drivetrain: "All-Wheel Drive",
    power: "V6 / V8 generations",
    origin: "Germany",
    image: publicAsset("/images/vehicles/porsche-cayenne-2024.jpg"),
    imageAlt: "Photograph of a Porsche Cayenne SUV",
    images: [publicAsset("/images/vehicles/porsche-cayenne-2024.jpg")],
    highlights: ["Sports car maker's SUV", "All-wheel drive", "Five-seat versatility", "Porsche chassis tuning"],
    description:
      "Demonstration example of the Cayenne generation shown — Porsche's take on the premium SUV. Shown to illustrate the versatile vehicles we source for clients worldwide.",
    isDemo: true,
  },
  {
    id: "bmw-x7",
    manufacturer: "BMW",
    model: "X7",
    year: 2019,
    category: "suv",
    fuelType: "Petrol",
    transmission: "Steptronic automatic",
    drivetrain: "All-Wheel Drive",
    power: "Straight-six / V8 generations",
    origin: "USA",
    image: publicAsset("/images/vehicles/bmw-x7-2024.jpg"),
    imageAlt: "Photograph of a BMW X7 luxury SUV, front three-quarter view",
    images: [publicAsset("/images/vehicles/bmw-x7-2024.jpg")],
    highlights: ["Full-size luxury SUV", "xDrive all-wheel drive", "Optional third row", "Panoramic sky lounge roof"],
    description:
      "Demonstration example of the G07-generation X7 — BMW's flagship SUV for seven occupants. Shown to illustrate the large, family-ready SUVs in our demonstration collection.",
    isDemo: true,
  },
  {
    id: "ford-mustang-gt",
    manufacturer: "Ford",
    model: "Mustang GT (S550)",
    year: 2018,
    category: "sports",
    fuelType: "Petrol",
    transmission: "Automatic",
    drivetrain: "Rear-Wheel Drive",
    power: "5.0L V8 GT generation",
    origin: "USA",
    image: publicAsset("/images/vehicles/ford-mustang-gt-2024.jpg"),
    imageAlt: "Photograph of the rear of a Ford Mustang GT (S550 generation)",
    images: [publicAsset("/images/vehicles/ford-mustang-gt-2024.jpg")],
    highlights: ["American V8 muscle car", "Rear-wheel drive", "Fastback silhouette", "S550 generation shown"],
    description:
      "Demonstration example of the S550-generation Mustang GT — the V8 American icon in its modern form. Shown to illustrate the characterful sports cars we connect across borders.",
    isDemo: true,
  },
];

export const featuredVehicles: Vehicle[] = [
  allVehicles[0],
  allVehicles[1],
  allVehicles[3],
  allVehicles[5],
];

export function getVehiclesByCategory(category: string): Vehicle[] {
  if (category === "all") return [...allVehicles];
  return allVehicles.filter((vehicle) => vehicle.category === category);
}

export function getVehicleById(id: string): Vehicle | undefined {
  return allVehicles.find((vehicle) => vehicle.id === id);
}
