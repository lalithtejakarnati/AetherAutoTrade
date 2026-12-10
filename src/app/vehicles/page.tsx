"use client";

import { useState, useEffect, Suspense } from "react";
import { motion } from "motion/react";
import { Search, Filter, ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { vehicleCategories, featuredVehicles } from "@/data/vehicles";
import type { VehicleStatus } from "@/types";
import { VehicleCard } from "@/components/vehicle/VehicleCard";
import { staggerFadeUpVariants, fadeUpVariants } from "@/lib/motion";

type Category = (typeof vehicleCategories)[number]["slug"];
type Status = VehicleStatus | "demo";

const ALL_STATUSES: Status[] = ["Available", "In Transit", "Reserved", "demo"];

function VehiclesPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [selectedCategory, setSelectedCategory] = useState<Category | "all">(
    (searchParams.get("category") as Category) || "all"
  );
  const [selectedStatus, setSelectedStatus] = useState<Status | "all">(
    (searchParams.get("status") as Status) || "all"
  );
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Sync URL with filters
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedCategory !== "all") params.set("category", selectedCategory);
    if (selectedStatus !== "all") params.set("status", selectedStatus);
    if (searchQuery) params.set("q", searchQuery);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [selectedCategory, selectedStatus, searchQuery, router, pathname]);

  // Filter vehicles
  const filteredVehicles = featuredVehicles.filter((vehicle) => {
    const categoryMatch = selectedCategory === "all" || vehicle.category === selectedCategory;
    const statusMatch = selectedStatus === "all" || vehicle.status === selectedStatus;
    const searchMatch =
      searchQuery === "" ||
      vehicle.manufacturer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.year.toString().includes(searchQuery);
    return categoryMatch && statusMatch && searchMatch;
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <>
      <section className="section section-ivory pt-32 pb-16" aria-labelledby="vehicles-heading">
        <div className="container-aether">
          <motion.div
            className="max-w-3xl mx-auto text-center mb-16"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="font-body text-sm text-champagne uppercase tracking-wider">
              Featured Vehicles
            </span>
            <h1
              id="vehicles-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-obsidian mt-4 mb-6"
            >
              A Selection of
              <br />
              <span className="text-champagne">Available Vehicles</span>
            </h1>
            <p className="font-body text-lg text-muted-grey leading-relaxed">
              Browse a sample of vehicles we&apos;ve sourced. Each listing undergoes inspection and
              compliance review. Filter or search to explore, or start a custom search for your
              specific requirements.
            </p>
          </motion.div>

          {/* Search & Filters */}
          <motion.div
            className="mb-12"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            style={{ transitionDelay: "100ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <form onSubmit={handleSearchSubmit} className="mb-6">
              <div className="relative max-w-xl mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-grey/50" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search make, model, year..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white border border-champagne/20 text-obsidian placeholder:text-muted-grey/50 focus:outline-none focus:ring-2 focus:ring-champagne focus:border-transparent text-base"
                  aria-label="Search vehicles"
                />
              </div>
            </form>

            <div className="flex flex-wrap items-center justify-center gap-4">
              {/* Category Filter */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className="btn btn-secondary flex items-center gap-2 px-4 py-2"
                  aria-expanded={isFilterOpen}
                  aria-haspopup="listbox"
                  aria-label={`Filter by category: ${selectedCategory === "all" ? "All Categories" : vehicleCategories.find((c) => c.slug === selectedCategory)?.label}`}
                >
                  <Filter className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {selectedCategory === "all"
                      ? "All Categories"
                      : vehicleCategories.find((c) => c.slug === selectedCategory)?.label}
                  </span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${isFilterOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>

                {isFilterOpen && (
                  <motion.ul
                    role="listbox"
                    aria-label="Vehicle categories"
                    className="absolute top-full left-0 mt-2 w-56 rounded-xl bg-white border border-champagne/20 shadow-lg overflow-hidden z-50"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <li role="option" aria-selected={selectedCategory === "all"}>
                      <button
                        onClick={() => setSelectedCategory("all")}
                        className={`w-full px-4 py-3 text-left font-body text-sm ${selectedCategory === "all" ? "bg-champagne/10 text-champagne" : "text-obsidian hover:bg-champagne/5"}`}
                      >
                        All Categories
                      </button>
                    </li>
                    {vehicleCategories.map((category) => (
                      <li key={category.slug} role="option" aria-selected={selectedCategory === category.slug}>
                        <button
                          onClick={() => {
                            setSelectedCategory(category.slug);
                            setIsFilterOpen(false);
                          }}
                          className={`w-full px-4 py-3 text-left font-body text-sm ${selectedCategory === category.slug ? "bg-champagne/10 text-champagne" : "text-obsidian hover:bg-champagne/5"}`}
                        >
                          {category.label}
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </div>

              {/* Status Filter */}
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as Status | "all")}
                className="btn btn-secondary px-4 py-2 appearance-none bg-white border-champagne/20 text-obsidian focus:ring-champagne focus:border-champagne pr-10"
                aria-label="Filter by status"
              >
                <option value="all">All Statuses</option>
                {ALL_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}
                  </option>
                ))}
              </select>
            </div>
          </motion.div>

          {/* Results count */}
          <motion.p
            className="text-center font-body text-sm text-muted-grey mb-8"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            style={{ transitionDelay: "200ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Showing <span className="font-medium text-obsidian">{filteredVehicles.length}</span> of{" "}
            <span className="font-medium text-obsidian">{featuredVehicles.length}</span> vehicles
          </motion.p>

          <h2 className="sr-only">Vehicle listings</h2>

          {/* Vehicle Grid */}
          <motion.div
            className="grid-auto-fit md:grid-cols-2 lg:grid-cols-3"
            role="list"
            aria-label="Vehicle listings"
            initial="hidden"
            whileInView="visible"
            variants={staggerFadeUpVariants.container}
            viewport={{ once: true, margin: "-100px" }}
          >
            {filteredVehicles.length > 0 ? (
              filteredVehicles.map((vehicle, index) => (
                <motion.div
                  key={vehicle.id}
                  role="listitem"
                  initial="hidden"
                  whileInView="visible"
                  variants={staggerFadeUpVariants.item}
                  style={{ transitionDelay: `${index * 80}ms` }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <VehicleCard vehicle={vehicle} variant="grid" />
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-16">
                <p className="font-body text-muted-grey">No vehicles match your filters.</p>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedStatus("all");
                    setSearchQuery("");
                  }}
                  className="btn btn-secondary mt-4 inline-flex items-center gap-2"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  Clear All Filters
                </button>
              </div>
            )}
          </motion.div>

          {/* CTA */}
          <motion.div
            className="text-center mt-16"
            initial="hidden"
            whileInView="visible"
            variants={fadeUpVariants}
            style={{ transitionDelay: "300ms" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <Link href="/contact#enquiry" className="btn btn-primary inline-flex items-center gap-2">
              Can&apos;t Find What You&apos;re Looking For? Start a Custom Search
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default function VehiclesPage() {
  return (
    <Suspense fallback={null}>
      <VehiclesPageContent />
    </Suspense>
  );
}