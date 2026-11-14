import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Heart, Landmark, ShieldCheck, Sparkles, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#fffffe] pb-24 text-gray-900">
      {/* Hero */}
      <section className="bg-emerald-950 text-white py-20 px-6 sm:px-12 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-orange-400 font-bold uppercase tracking-widest text-xs">
            VOYAGE ETHIOPIA &middot; HERITAGE TRAVEL
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mt-4 text-white leading-tight">
            Connecting Travelers with Ethiopia’s Ancient Soul
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mt-6 leading-relaxed">
            We are dedicated to sustainable cultural tourism across Ethiopia &mdash; unlocking UNESCO world heritage sites, supporting local guides, and providing seamless heritage accommodations with instant local Chapa checkout.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mb-6">
              <Landmark size={26} />
            </div>
            <h3 className="font-bold text-xl text-emerald-950 mb-2">Authentic Heritage</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              From the 12th-century rock churches of Lalibela to the walled alleys of Harar Jugol, we celebrate Ethiopia's living history and authentic traditions.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6">
              <ShieldCheck size={26} />
            </div>
            <h3 className="font-bold text-xl text-emerald-950 mb-2">Chapa Local Payments</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Book hotel rooms and expeditions instantly using Telebirr, CBE Birr, Awash, or international cards through Chapa's secured payment gateway.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-6">
              <Users size={26} />
            </div>
            <h3 className="font-bold text-xl text-emerald-950 mb-2">Local Community Impact</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              We collaborate with licensed local guides, community guesthouses, and regional artisans to ensure tourism directly benefits local livelihoods.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="relative w-full md:w-1/2 h-80 sm:h-96 rounded-3xl overflow-hidden shadow-lg">
            <Image
              src="/HeroBg.png"
              alt="Ethiopian Landscape"
              fill
              className="object-cover"
            />
          </div>
          <div className="w-full md:w-1/2 space-y-4">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">OUR MISSION</span>
            <h2 className="text-3xl font-extrabold text-emerald-950">
              The Modern Gateway to Ethiopian Hospitality
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              Ethiopia is a land of unmatched wonder &mdash; ancient empires, endemic wildlife roaming dramatic highland plateaus, and over 80 vibrant ethnic cultures.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              Our unified platform allows travelers worldwide and locally to discover curated expeditions, compare verified heritage hotels, view room availability in real-time, and complete bookings securely.
            </p>
            <div className="pt-4 flex gap-4">
              <Link
                href="/hotels"
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm px-6 py-3 rounded-full transition shadow-sm inline-flex items-center gap-2"
              >
                <span>Find Hotels</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/experiences"
                className="bg-white border border-gray-300 hover:border-gray-400 text-gray-800 font-semibold text-sm px-6 py-3 rounded-full transition"
              >
                Explore Experiences
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}