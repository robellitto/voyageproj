"use client";

import { Suspense, useEffect, useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BedDouble,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  CreditCard,
  Filter,
  Heart,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  Wifi,
} from "lucide-react";
import { getHotels, getCities, HotelSummary, CitySummary } from "@/lib/api";
import { useToast } from "@/contexts/ToastContext";
import InstantBookingModal from "@/components/InstantBookingModal";

function HotelListContent() {
  const { toggleFavorite, isFavorite } = useToast();
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const initialCity = searchParams.get("city") || "";

  const [hotels, setHotels] = useState<HotelSummary[]>([]);
  const [cities, setCities] = useState<CitySummary[]>([]);
  const [selectedHotelForBooking, setSelectedHotelForBooking] = useState<HotelSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  // Filters state
  const [search, setSearch] = useState(initialSearch);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [minRating, setMinRating] = useState<string>("");
  const [selectedAmenity, setSelectedAmenity] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("recommended");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Load cities once
  useEffect(() => {
    getCities().then((data) => setCities(data));
  }, []);

  // Fetch hotels whenever filters change
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    const timer = setTimeout(() => {
      getHotels({
        search: search.trim() || undefined,
        city: selectedCity || undefined,
        max_price: maxPrice ? parseFloat(maxPrice) : undefined,
        min_rating: minRating ? parseFloat(minRating) : undefined,
        amenity: selectedAmenity || undefined,
        sort: sortBy,
      }).then((result) => {
        if (isMounted) {
          setHotels(result.data);
          setLoading(false);
        }
      });
    }, 200);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [search, selectedCity, maxPrice, minRating, selectedAmenity, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setSelectedCity("");
    setMaxPrice("");
    setMinRating("");
    setSelectedAmenity("");
    setSortBy("recommended");
  };

  const hasActiveFilters = Boolean(
    search || selectedCity || maxPrice || minRating || selectedAmenity || sortBy !== "recommended"
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
            ETHIOPIAN DIRECTORY &middot; VERIFIED STAYS
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-emerald-950 mt-1">
            Discover & Book Heritage Hotels
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Real-time room availability, verified guest reviews, and local Chapa checkout (Telebirr & cards).
          </p>
        </div>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="self-start md:self-auto inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-orange-50 text-orange-700 hover:bg-orange-100 transition border border-orange-200"
          >
            <RotateCcw size={14} /> Clear all filters
          </button>
        )}
      </div>

      {/* Primary Search Bar */}
      <div className="bg-white rounded-2xl md:rounded-full p-2.5 shadow-md border border-gray-200 mb-8 flex flex-col md:flex-row items-center gap-3">
        <div className="flex-1 w-full flex items-center gap-3 px-4">
          <Search size={20} className="text-gray-400 shrink-0" />
          <input
            id="hotels-search-input"
            name="search"
            aria-label="Search hotel name, location, or landmarks"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search hotel name, location, or landmarks (e.g. Lalibela, Bole, Mountain Lodge)..."
            className="w-full border-none p-0 text-sm font-medium text-gray-900 focus:ring-0 placeholder:text-gray-400 outline-none"
          />
        </div>

        <div className="hidden md:block w-px h-8 bg-gray-200" />

        <div className="w-full md:w-64 px-4 flex items-center gap-2">
          <MapPin size={18} className="text-emerald-700 shrink-0" />
          <select
            id="hotels-destination-select"
            name="destination"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            aria-label="Filter by destination or city"
            className="w-full border-none p-0 text-sm font-semibold text-gray-800 focus:ring-0 cursor-pointer bg-transparent outline-none"
          >
            <option value="">All Regions & Cities</option>
            {cities.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name} ({c.hotels_count} hotels)
              </option>
            ))}
          </select>
        </div>

        <div className="w-full md:w-auto flex items-center gap-2">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="md:hidden flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 font-semibold px-4 py-3 rounded-xl text-sm"
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>
      </div>

      {/* Main Layout: Filters Sidebar + Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Left Sidebar Filters (Desktop) */}
        <aside className="hidden lg:block space-y-6">
          <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <span className="font-bold text-gray-900 flex items-center gap-2">
                <SlidersHorizontal size={18} className="text-emerald-800" /> Filters
              </span>
              {hasActiveFilters && (
                <button onClick={clearFilters} className="text-xs text-orange-600 hover:underline">
                  Reset
                </button>
              )}
            </div>

            {/* Sorting */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Sort Hotels
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-xl border border-gray-200 text-sm p-2.5 text-gray-800 bg-gray-50 focus:bg-white focus:border-orange-500 outline-none"
              >
                <option value="recommended">Recommended & Best Match</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="rating">Highest Rated (Guest Reviews)</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>

            {/* Price Budget Filter */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">
                Max Nightly Budget
              </label>
              <div className="space-y-2 text-sm text-gray-700">
                {[
                  { label: "All Prices", val: "" },
                  { label: "Under 2,000 ETB", val: "2000" },
                  { label: "Under 4,000 ETB", val: "4000" },
                  { label: "Under 6,000 ETB", val: "6000" },
                  { label: "Under 10,000 ETB", val: "10000" },
                ].map((item) => (
                  <label
                    key={item.val}
                    htmlFor={`max_price_${item.val || 'all'}`}
                    className="flex items-center gap-2.5 cursor-pointer hover:text-emerald-800 transition"
                  >
                    <input
                      id={`max_price_${item.val || 'all'}`}
                      type="radio"
                      name="max_price"
                      value={item.val}
                      checked={maxPrice === item.val}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="text-orange-500 focus:ring-orange-500"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Star Rating Filter */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">
                Minimum Rating
              </label>
              <div className="space-y-2 text-sm text-gray-700">
                {[
                  { label: "Any Rating", val: "" },
                  { label: "4.5+ Stars (Exceptional)", val: "4.5" },
                  { label: "4.0+ Stars (Very Good)", val: "4.0" },
                  { label: "3.5+ Stars (Good)", val: "3.5" },
                ].map((item) => (
                  <label
                    key={item.val}
                    htmlFor={`min_rating_${item.val || 'all'}`}
                    className="flex items-center gap-2.5 cursor-pointer hover:text-emerald-800 transition"
                  >
                    <input
                      id={`min_rating_${item.val || 'all'}`}
                      type="radio"
                      name="min_rating"
                      value={item.val}
                      checked={minRating === item.val}
                      onChange={(e) => setMinRating(e.target.value)}
                      className="text-orange-500 focus:ring-orange-500"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Popular Amenities */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">
                Key Amenities
              </label>
              <div className="flex flex-wrap gap-2">
                {["Wi-Fi", "Coffee Ceremony", "Breakfast", "Pool", "Spa", "Airport Shuttle"].map(
                  (amenity) => {
                    const isSelected = selectedAmenity === amenity;
                    return (
                      <button
                        key={amenity}
                        type="button"
                        onClick={() => setSelectedAmenity(isSelected ? "" : amenity)}
                        className={`text-xs font-medium px-3 py-1.5 rounded-full border transition ${
                          isSelected
                            ? "bg-emerald-800 text-white border-emerald-800"
                            : "bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-400"
                        }`}
                      >
                        {amenity}
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </aside>

        {/* Results Column */}
        <section className="lg:col-span-3">
          {/* Results Bar */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold text-gray-700">
              {loading ? (
                "Searching verified Ethiopian hotels..."
              ) : (
                <>
                  Showing <strong className="text-gray-900">{hotels.length}</strong> stays
                  {selectedCity && (
                    <>
                      {" "}
                      in <strong className="text-emerald-800">{selectedCity}</strong>
                    </>
                  )}
                </>
              )}
            </span>
          </div>

          {/* Hotel Cards List */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-80 rounded-3xl bg-gray-100 animate-pulse border border-gray-200" />
              ))}
            </div>
          ) : hotels.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hotels.map((hotel) => (
                <article
                  key={hotel.id}
                  className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition duration-200 flex flex-col justify-between group"
                >
                  <div>
                    {/* Hotel Card Image */}
                    <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
                      <Image
                        src={hotel.image_url || "/lalibela.jpg"}
                        alt={hotel.name}
                        fill
                        className="object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute top-3 left-3 bg-emerald-900/85 backdrop-blur-sm text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                        <MapPin size={12} /> {hotel.city.name}
                      </div>
                      <div className="absolute top-3 right-3 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleFavorite(hotel.id.toString(), hotel.name);
                          }}
                          aria-label="Save to favorites"
                          className={`p-2 rounded-full backdrop-blur-md shadow-sm transition transform active:scale-90 ${
                            isFavorite(hotel.id.toString())
                              ? "bg-rose-500 text-white shadow-rose-500/30"
                              : "bg-white/90 text-gray-700 hover:text-rose-500 hover:bg-white"
                          }`}
                        >
                          <Heart
                            size={14}
                            className={isFavorite(hotel.id.toString()) ? "fill-white" : ""}
                          />
                        </button>
                        <div className="bg-white/95 text-amber-500 text-xs font-bold px-2.5 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                          <Star size={13} fill="currentColor" />
                          <span className="text-gray-900">{hotel.rating}</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5">
                      <h3 className="font-bold text-lg text-gray-900 group-hover:text-emerald-800 transition line-clamp-1">
                        {hotel.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1 flex items-center gap-1 truncate">
                        <MapPin size={13} className="text-gray-400 shrink-0" />
                        {hotel.address || `${hotel.city.name}, Ethiopia`}
                      </p>

                      <p className="text-xs text-gray-600 mt-3 line-clamp-2 leading-relaxed">
                        {hotel.description || "Authentic hospitality and comfortable rooms nestled in historic surroundings."}
                      </p>

                      {/* Amenities Pills */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {(hotel.amenities || []).slice(0, 3).map((a) => (
                          <span
                            key={a}
                            className="bg-gray-100 text-gray-700 text-[10px] font-medium px-2 py-0.5 rounded-md"
                          >
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom: Price & Action */}
                  <div className="p-5 pt-0 border-t border-gray-100 flex items-center justify-between gap-2 mt-4">
                    <div>
                      <span className="text-[11px] text-gray-500 block">From</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-extrabold text-emerald-950">
                          ETB {hotel.min_price ? hotel.min_price.toLocaleString() : "2,500"}
                        </span>
                        <span className="text-[10px] text-gray-500">/ night</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedHotelForBooking(hotel)}
                        className="inline-flex items-center gap-1.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-3.5 py-2.5 rounded-full transition shadow-sm active:scale-95"
                        title="Instant booking with Chapa"
                      >
                        <CreditCard size={13} />
                        <span>Reserve</span>
                      </button>
                      <a
                        href={hotel.booking_url}
                        className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2.5 rounded-full transition shadow-md shadow-orange-500/20 active:scale-95"
                      >
                        Details
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center space-y-4">
              <div className="text-4xl">🏨</div>
              <h3 className="text-lg font-bold text-gray-900">No hotels match your filters</h3>
              <p className="text-sm text-gray-500 max-w-md mx-auto">
                Try widening your price range, clearing specific amenities, or selecting another destination city.
              </p>
              <button
                onClick={clearFilters}
                className="bg-emerald-800 text-white text-xs font-bold px-6 py-2.5 rounded-full hover:bg-emerald-900 transition"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>
      </div>

      {/* Instant Chapa Booking Modal */}
      <InstantBookingModal
        hotel={selectedHotelForBooking}
        isOpen={Boolean(selectedHotelForBooking)}
        onClose={() => setSelectedHotelForBooking(null)}
      />
    </div>
  );
}

export default function HotelsPage() {
  return (
    <main className="min-h-screen bg-[#fcfcfd] pb-24">
      <Suspense fallback={<div className="max-w-7xl mx-auto p-12 text-center text-gray-500">Loading hotels...</div>}>
        <HotelListContent />
      </Suspense>
    </main>
  );
}