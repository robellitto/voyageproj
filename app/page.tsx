import Hero from "@/components/HomepageComponents/Hero";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BedDouble, Compass, MapPin, ShieldCheck, Sparkles, Star } from "lucide-react";

const featuredHighlights = [
  {
    name: "Lalibela",
    tagline: "Rock-Hewn Monolithic Sanctuaries",
    description: "11 medieval churches carved out of solid volcanic rock in the 12th century.",
    image: "/lalibela.jpg",
    url: "/experiences/Lalibela",
    hotelsUrl: "/hotels?search=Lalibela",
    price: "From 4,200 ETB",
  },
  {
    name: "Simien Mountains",
    tagline: "Roof of Africa & Gelada Baboons",
    description: "Dramatic jagged peaks, deep gorges, and rare endemic wildlife.",
    image: "/simen.jpg",
    url: "/experiences/Simien%20Mountains",
    hotelsUrl: "/hotels?search=Simien",
    price: "From 5,800 ETB",
  },
  {
    name: "Danakil Depression",
    tagline: "Otherworldly Volcanic Landscape",
    description: "Multicolor hydrothermal sulfur pools, salt lakes, and active lava.",
    image: "/danakil.jpg",
    url: "/experiences/Danakil%20Depression",
    hotelsUrl: "/hotels?search=Danakil",
    price: "From 7,500 ETB",
  },
  {
    name: "Gondar",
    tagline: "Imperial Castles & Living History",
    description: "The 17th-century Camelot of Africa and vibrant royal enclosures.",
    image: "/gondar.jpg",
    url: "/experiences/Gondar",
    hotelsUrl: "/hotels?city=gondar",
    price: "From 3,200 ETB",
  },
  {
    name: "Axum",
    tagline: "Ancient Stelae & Biblical Legends",
    description: "Towering granite obelisks and the resting place of the Ark of the Covenant.",
    image: "/axum.jpg",
    url: "/experiences/Axum",
    hotelsUrl: "/hotels?search=Axum",
    price: "From 3,800 ETB",
  },
  {
    name: "Harar Jugol",
    tagline: "Historic 16th-Century Walled City",
    description: "Peaceful labyrinth of vibrant alleyways, 82 mosques, and nightly hyena feeding.",
    image: "/harar.jpg",
    url: "/experiences/Harar",
    hotelsUrl: "/hotels?search=Harar",
    price: "From 2,900 ETB",
  },
];

export default function Home() {
  return (
    <main className="bg-[#fffffe] pb-24">
      {/* Hero Section */}
      <Hero />

      {/* Trust & Local Payment Strip */}
      <section className="border-y border-gray-100 bg-gray-50/70 py-8 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-lg shrink-0">
              ⚡
            </div>
            <div>
              <div className="font-bold text-sm text-gray-900">Instant Booking Lock</div>
              <div className="text-xs text-gray-500">Live room inventory verification</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-lg shrink-0">
              💳
            </div>
            <div>
              <div className="font-bold text-sm text-gray-900">Chapa Local Checkout</div>
              <div className="text-xs text-gray-500">Telebirr, CBE Birr & Cards</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-lg shrink-0">
              🏨
            </div>
            <div>
              <div className="font-bold text-sm text-gray-900">Verified Heritage Stays</div>
              <div className="text-xs text-gray-500">Authentic Ethiopian architecture</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-lg shrink-0">
              🛡️
            </div>
            <div>
              <div className="font-bold text-sm text-gray-900">Certified Local Guides</div>
              <div className="text-xs text-gray-500">Community-led authentic tours</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations Showcase */}
      <section className="max-w-7xl mx-auto px-6 pt-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              CURATED HERITAGE CIRCUITS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mt-1">
              Popular Ethiopian Destinations
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Explore ancient landmarks and book accommodations right in the heart of each destination.
            </p>
          </div>
          <Link
            href="/experiences"
            className="text-xs font-bold text-emerald-800 hover:text-emerald-900 inline-flex items-center gap-1.5 whitespace-nowrap bg-emerald-50 px-4 py-2.5 rounded-full border border-emerald-200 transition"
          >
            <span>View All Experiences</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredHighlights.map((dest) => (
            <article
              key={dest.name}
              className="group bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-60 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-emerald-950/80 backdrop-blur-sm text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                    <MapPin size={12} /> {dest.name}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/95 text-emerald-950 text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {dest.price}
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider block">
                    {dest.tagline}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-1 group-hover:text-emerald-800 transition">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-gray-600 mt-2 line-clamp-2 leading-relaxed">
                    {dest.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-gray-100 flex items-center justify-between gap-3 mt-4">
                <Link
                  href={dest.hotelsUrl}
                  className="text-xs font-semibold text-gray-700 hover:text-emerald-800 flex items-center gap-1.5"
                >
                  <BedDouble size={14} /> Find Hotels
                </Link>

                <Link
                  href={dest.url}
                  className="bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-4 py-2 rounded-full transition shadow-sm inline-flex items-center gap-1 active:scale-[0.98]"
                >
                  <span>Explore</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-6 pt-20">
        <div className="relative rounded-3xl bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 p-8 sm:p-14 text-white overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="relative z-10 max-w-xl space-y-3 text-center md:text-left">
            <span className="text-orange-400 font-bold text-xs uppercase tracking-wider">
              READY FOR AN UNFORGETTABLE JOURNEY?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Plan Your Ethiopian Adventure Today
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Explore handcrafted tours, secure bookings with instant confirmation, and support sustainable local hospitality.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap gap-4 justify-center">
            <Link
              href="/hotels"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-7 py-3.5 rounded-full transition shadow-lg shadow-orange-500/25 active:scale-[0.98]"
            >
              Browse Hotels
            </Link>
            <Link
              href="/experiences"
              className="bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-7 py-3.5 rounded-full backdrop-blur-sm border border-white/20 transition"
            >
              View Experiences
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
