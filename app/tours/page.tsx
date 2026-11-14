import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Check, Compass, MapPin, Shield, Star, Users } from "lucide-react";

const tours = [
  {
    id: "historic-route",
    title: "Historic Northern Circuit",
    region: "Amhara & Tigray",
    duration: "8 Days / 7 Nights",
    groupSize: "Small Group (Max 10)",
    price: 18500,
    rating: 4.9,
    reviews: 320,
    image: "/lalibela.jpg",
    highlights: ["Rock-hewn churches of Lalibela", "Castles of Fasil Ghebbi in Gondar", "Ancient stelae of Axum", "Dramatic Simien Mountains viewpoints"],
    destinationUrl: "/experiences/Lalibela",
  },
  {
    id: "danakil-expedition",
    title: "Danakil Depression & Erta Ale Volcano",
    region: "Afar Triangle",
    duration: "4 Days / 3 Nights",
    groupSize: "4x4 Expedition Group",
    price: 24000,
    rating: 4.8,
    reviews: 185,
    image: "/danakil.jpg",
    highlights: ["Active lava lake of Erta Ale", "Multicolor sulfur springs of Dallol", "Lake Assal salt extraction", "Nomadic Afar caravan encounter"],
    destinationUrl: "/experiences/Danakil%20Depression",
  },
  {
    id: "simien-trekking",
    title: "Simien Mountains Roof of Africa Trek",
    region: "Simien National Park",
    duration: "5 Days / 4 Nights",
    groupSize: "Guided Trekking",
    price: 15200,
    rating: 4.9,
    reviews: 210,
    image: "/simen.jpg",
    highlights: ["Encounter endemic Gelada baboons", "Breathtaking escarpment vistas", "Camp under clear African highland skies", "Jinbar Waterfall descent"],
    destinationUrl: "/experiences/Simien%20Mountains",
  },
  {
    id: "harar-walled-city",
    title: "Harar Jugol Spiritual & Cultural Journey",
    region: "Eastern Ethiopia",
    duration: "3 Days / 2 Nights",
    groupSize: "Private / Custom",
    price: 9800,
    rating: 4.7,
    reviews: 140,
    image: "/harar.jpg",
    highlights: ["Ancient walled city of 82 mosques", "Nightly wild hyena feeding ritual", "Arthur Rimbaud museum & coffee houses", "Vibrant spice markets & craft stalls"],
    destinationUrl: "/experiences/Harar",
  },
  {
    id: "gondar-castles",
    title: "Camelot of Africa: Gondar & Lake Tana",
    region: "Gondar & Bahir Dar",
    duration: "4 Days / 3 Nights",
    groupSize: "Small Group",
    price: 12500,
    rating: 4.8,
    reviews: 260,
    image: "/gondar.jpg",
    highlights: ["17th-century Royal Enclosure castles", "Debre Berhan Selassie ceiling frescoes", "Boat trip to Lake Tana island monasteries", "Fasilides' historic royal bath"],
    destinationUrl: "/experiences/Gondar",
  },
  {
    id: "axum-ancient-civilization",
    title: "Axum: Kingdom of the Queen of Sheba",
    region: "Tigray",
    duration: "3 Days / 2 Nights",
    groupSize: "Small Group",
    price: 11000,
    rating: 4.7,
    reviews: 115,
    image: "/axum.jpg",
    highlights: ["Monolithic granite obelisks & stelae", "Church of Our Lady Mary of Zion", "Archaeological museum & royal tombs", "Palace ruins of the Queen of Sheba"],
    destinationUrl: "/experiences/Axum",
  },
];

export default function ToursPage() {
  return (
    <main className="min-h-screen bg-[#fcfcfd] pb-24">
      {/* Hero Banner */}
      <section className="bg-emerald-950 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <span className="text-orange-400 font-bold uppercase tracking-wider text-xs">
            AUTHENTIC ETHIOPIAN ITINERARIES
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mt-2 text-white">
            Curated Tours & Expeditions
          </h1>
          <p className="text-gray-300 max-w-2xl mt-3 text-base sm:text-lg leading-relaxed">
            Handcrafted travel itineraries connecting ancient civilizations, geological wonders, and rich living traditions across Ethiopia.
          </p>
        </div>
      </section>

      {/* Tours Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <article
              key={tour.id}
              className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image */}
                <div className="relative h-56 w-full bg-gray-100 overflow-hidden">
                  <Image
                    src={tour.image}
                    alt={tour.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-emerald-950/80 backdrop-blur-sm text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                    <MapPin size={12} /> {tour.region}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/95 text-amber-500 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Star size={14} fill="currentColor" />
                    <span className="text-gray-900">{tour.rating}</span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
                    <span className="flex items-center gap-1 font-medium">
                      <Calendar size={14} className="text-emerald-700" /> {tour.duration}
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <Users size={14} className="text-emerald-700" /> {tour.groupSize}
                    </span>
                  </div>

                  <h3 className="font-bold text-xl text-gray-950 group-hover:text-emerald-800 transition line-clamp-1">
                    {tour.title}
                  </h3>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-1.5 text-xs text-gray-600">
                    {tour.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check size={14} className="text-orange-500 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 pt-0 border-t border-gray-100 flex items-center justify-between mt-4">
                <div>
                  <span className="text-[11px] text-gray-500 block">From</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-extrabold text-emerald-950">
                      ETB {tour.price.toLocaleString()}
                    </span>
                    <span className="text-[11px] text-gray-500">/ person</span>
                  </div>
                </div>

                <Link
                  href={tour.destinationUrl}
                  className="bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-5 py-2.5 rounded-full transition shadow-sm inline-flex items-center gap-1.5 active:scale-[0.98]"
                >
                  <span>Explore Tour</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}