'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  CreditCard,
  Heart,
  Landmark,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const pathName = usePathname();

  return pathName.includes("hotello") ? null : (
    <footer className="border-t border-gray-200 bg-[#0c2425] text-white">
      {/* Newsletter & Local Impact Banner */}
      <div className="border-b border-white/10 bg-gradient-to-r from-[#0d2a2b] via-[#12393a] to-[#0d2a2b] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
          <div className="max-w-xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-400 border border-orange-500/20">
              <Sparkles size={13} />
              Heritage Dispatch
            </span>
            <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Discover Ethiopia’s Hidden Wonders
            </h3>
            <p className="mt-2 text-sm text-gray-300 leading-relaxed">
              Curated seasonal itineraries, cultural festival alerts (Timkat, Meskel), and exclusive heritage stay offers delivered to your inbox.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
          >
            <input
              id="footer-newsletter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              aria-label="Email address for heritage newsletter"
              placeholder="Enter your email address..."
              className="h-12 w-full rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white placeholder:text-gray-400 outline-none backdrop-blur-sm focus:border-orange-400 focus:bg-white/15 z-0"
            />
            <button
              type="submit"
              className="h-12 shrink-0 rounded-full bg-orange-500 px-6 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 active:scale-[0.98]"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Navigation Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Info & Mission (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/logo-light.png"
                alt="Voyage Ethiopia Logo"
                width={52}
                height={52}
                className="rounded-xl object-contain bg-white/10 p-1 border border-white/10"
              />
              <div>
                <span className="text-2xl font-bold tracking-tight text-white block">
                  Voyage <span className="text-orange-400">Ethiopia</span>
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  Tourist.et &middot; Heritage Stays & Expeditions
                </span>
              </div>
            </Link>

            <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
              Empowering sustainable Ethiopian travel &mdash; connecting travelers with living ancient history, verified heritage hotels, licensed local guides, and seamless digital payments through Chapa.
            </p>

            {/* Payment & Security Badges */}
            <div className="space-y-2 pt-2">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Official Local Payment Gateway
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-200 border border-white/10">
                  <CreditCard size={14} className="text-orange-400" /> Chapa Payments
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs font-semibold text-emerald-400 border border-white/10">
                  Telebirr
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs font-semibold text-amber-300 border border-white/10">
                  CBE Birr
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-200 border border-white/10">
                  Visa &middot; Mastercard
                </span>
              </div>
            </div>
          </div>

          {/* Col 1: Destinations */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-orange-400">
              Top Destinations
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-gray-300">
              <li>
                <Link href="/experiences/Lalibela" className="hover:text-white transition">
                  Lalibela Rock Churches
                </Link>
              </li>
              <li>
                <Link href="/experiences/Simien%20Mountains" className="hover:text-white transition">
                  Simien Mountains Trek
                </Link>
              </li>
              <li>
                <Link href="/experiences/Danakil%20Depression" className="hover:text-white transition">
                  Danakil & Erta Ale
                </Link>
              </li>
              <li>
                <Link href="/experiences/Gondar" className="hover:text-white transition">
                  Gondar Castles
                </Link>
              </li>
              <li>
                <Link href="/experiences/Axum" className="hover:text-white transition">
                  Axum Monoliths
                </Link>
              </li>
              <li>
                <Link href="/experiences/Harar" className="hover:text-white transition">
                  Harar Walled City
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Stays & Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-orange-400">
              Hotels & Stays
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-gray-300">
              <li>
                <Link href="/hotels" className="hover:text-white transition">
                  All Heritage Hotels
                </Link>
              </li>
              <li>
                <Link href="/hotels?city=addis-ababa" className="hover:text-white transition">
                  Addis Ababa Stays
                </Link>
              </li>
              <li>
                <Link href="/hotels?city=lalibela" className="hover:text-white transition">
                  Lalibela Eco-Lodges
                </Link>
              </li>
              <li>
                <Link href="/hotels?city=hawassa" className="hover:text-white transition">
                  Hawassa Lake Resorts
                </Link>
              </li>
              <li>
                <Link href="/hotels?city=bahir-dar" className="hover:text-white transition">
                  Bahir Dar Waterfront
                </Link>
              </li>
              <li>
                <a href="/login" className="text-gray-400 hover:text-white transition">
                  Hotel Staff Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Experiences & Support */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-orange-400">
              Platform & Trust
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-gray-300">
              <li>
                <Link href="/experiences" className="hover:text-white transition">
                  Browse Experiences
                </Link>
              </li>
              <li>
                <Link href="/tours" className="hover:text-white transition">
                  Curated Expeditions
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About Our Mission
                </Link>
              </li>
              <li>
                <Link href="/tracker" className="hover:text-white transition font-semibold text-orange-300">
                  Track Booking & Payment
                </Link>
              </li>
              <li>
                <a href="/my-bookings" className="hover:text-white transition">
                  My Trips & Bookings
                </a>
              </li>
              <li>
                <span className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold pt-1">
                  <ShieldCheck size={16} /> Instant Booking Lock
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Rights Strip */}
      <div className="border-t border-white/10 bg-[#091b1c] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-gray-400 sm:flex-row">
          <p>
            &copy; {currentYear} Tourist.et &amp; Voyage Ethiopia. All rights reserved. Empowering Ethiopian hospitality.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-1 font-semibold text-gray-300">
              🇪🇹 Ethiopian Birr (ETB)
            </span>
            <Link href="/about" className="hover:text-white transition">
              Heritage Guidelines
            </Link>
            <a href="/login" className="hover:text-white transition">
              Partner Login
            </a>
          </div>
        </div>
      </div>
    </footer>)

}