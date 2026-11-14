"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  History,
  Loader2,
  MapPin,
  RefreshCw,
  Search,
  ShieldCheck,
  User,
} from "lucide-react";
import { getBooking, verifyBookingPayment, BookingDetail } from "@/lib/api";
import { useToast } from "@/contexts/ToastContext";

function TrackerContent() {
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const initialRef = searchParams.get("ref") || "";

  const [reference, setReference] = useState(initialRef);
  const [booking, setBooking] = useState<BookingDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Load recent searches from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tourist_et_recent_refs");
      if (saved) setRecentSearches(JSON.parse(saved));
    } catch {}
  }, []);

  const saveRecentRef = (ref: string) => {
    try {
      const cleanRef = ref.trim().toUpperCase();
      const updated = Array.from(new Set([cleanRef, ...recentSearches])).slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem("tourist_et_recent_refs", JSON.stringify(updated));
    } catch {}
  };

  const handleSearch = async (targetRef?: string) => {
    const queryRef = (targetRef || reference).trim();
    if (!queryRef) {
      setError("Please enter a booking reference (e.g. BK-...)");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await getBooking(queryRef);
      if (res && res.reference) {
        setBooking(res);
        saveRecentRef(queryRef);
        toast("Booking details loaded successfully", "success");
      } else {
        setBooking(null);
        setError("No booking found with this reference. Please verify your reference code.");
        toast("Booking reference not found", "error");
      }
    } catch (err: any) {
      setBooking(null);
      setError(err?.message || "Failed to locate booking. Check your connection.");
      toast("Error searching booking", "error");
    } finally {
      setLoading(false);
    }
  };

  // If query ref is present on load, trigger search
  useEffect(() => {
    if (initialRef) {
      handleSearch(initialRef);
    }
  }, [initialRef]);

  const handleVerify = async () => {
    if (!booking) return;
    setVerifying(true);
    try {
      const res = await verifyBookingPayment(booking.reference);
      if (res) {
        if (res.status === "confirmed") {
          setBooking((prev) => (prev ? { ...prev, status: "confirmed" } : prev));
          toast("Payment confirmed by Chapa! Your stay is locked in.", "success");
        } else {
          toast(`Chapa status: ${res.status || "Pending"}`, "info");
        }
      }
    } catch (err: any) {
      toast(err?.message || "Verification request failed", "error");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          Chapa &middot; Telebirr &middot; CBE &middot; Cards
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mt-3 tracking-tight">
          Track Your Booking & Payment
        </h1>
        <p className="text-sm text-gray-600 mt-2">
          Verify your Ethiopian hotel reservation, check real-time Chapa transaction status, or complete your pending payment.
        </p>
      </div>

      {/* Reference Input Card */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-xl border border-gray-200 mb-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              id="booking-tracker-ref-input"
              name="reference"
              type="text"
              autoComplete="off"
              aria-label="Booking Reference Number"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="Enter booking reference (e.g. BK-20261114-A1B2)"
              className="w-full pl-11 pr-4 py-3.5 bg-gray-50 rounded-2xl text-sm font-semibold text-gray-900 border border-gray-200 focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none uppercase placeholder:normal-case placeholder:font-normal"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm px-7 py-3.5 rounded-2xl transition shadow-md shadow-emerald-900/10 active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Checking...</span>
              </>
            ) : (
              <>
                <Search size={16} />
                <span>Search Stay</span>
              </>
            )}
          </button>
        </form>

        {/* Recent Searches */}
        {recentSearches.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap items-center gap-2">
            <span className="text-xs text-gray-400 flex items-center gap-1">
              <History size={12} /> Recent:
            </span>
            {recentSearches.map((ref) => (
              <button
                key={ref}
                type="button"
                onClick={() => {
                  setReference(ref);
                  handleSearch(ref);
                }}
                className="text-xs font-mono bg-gray-100 hover:bg-emerald-50 text-gray-700 hover:text-emerald-800 px-2.5 py-1 rounded-lg transition border border-gray-200"
              >
                {ref}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Error state */}
      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-3 mb-8 animate-in fade-in">
          <AlertCircle className="shrink-0 text-red-600 mt-0.5" size={18} />
          <div>
            <p className="font-semibold">Booking Not Found</p>
            <p className="text-xs text-red-700 mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Booking Result Card */}
      {booking && (
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-300">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-emerald-300 font-mono text-xs uppercase tracking-wider block">
                Booking Reference
              </span>
              <h2 className="text-2xl sm:text-3xl font-mono font-bold mt-1 text-white">
                {booking.reference}
              </h2>
              {booking.paid_at && (
                <span className="text-xs text-emerald-200/80 mt-1 block">
                  Paid on {new Date(booking.paid_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
              )}
            </div>

            {/* Status Pill */}
            <div className="flex items-center gap-2">
              {booking.status === "confirmed" ? (
                <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400 text-emerald-200 font-bold px-4 py-2 rounded-full text-xs uppercase tracking-wider shadow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                  </span>
                  <CheckCircle2 size={15} /> Confirmed
                </div>
              ) : booking.status === "pending" ? (
                <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400 text-amber-200 font-bold px-4 py-2 rounded-full text-xs uppercase tracking-wider shadow-sm">
                  <Clock size={15} className="animate-spin" /> Payment Pending
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 bg-gray-500/20 border border-gray-400 text-gray-200 font-bold px-4 py-2 rounded-full text-xs uppercase tracking-wider">
                  {booking.status}
                </div>
              )}
            </div>
          </div>

          {/* Details Body */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Hotel & Room Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-100 gap-4">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Property & Accommodation</span>
                <h3 className="text-xl font-extrabold text-gray-900 mt-1 flex items-center gap-2">
                  <Building2 className="text-emerald-800" size={20} />
                  {booking.hotel.name}
                </h3>
                <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-1">
                  <MapPin size={13} className="text-gray-400" />
                  {booking.hotel.city || "Ethiopia"}
                </p>
              </div>

              <div className="sm:text-right bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-100">
                <span className="text-xs text-gray-500 block">Room Category</span>
                <span className="text-sm font-bold text-emerald-950">
                  {booking.room_category}
                </span>
              </div>
            </div>

            {/* Dates & Guest Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar size={14} /> Stay Schedule
                </span>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <div>
                    <span className="text-xs text-gray-500 block">Check-In</span>
                    <strong className="text-gray-900 font-bold">{booking.check_in}</strong>
                  </div>
                  <span className="text-xs bg-white px-2 py-1 rounded-md text-emerald-800 font-bold border border-gray-200">
                    {booking.nights} {booking.nights === 1 ? "Night" : "Nights"}
                  </span>
                  <div className="text-right">
                    <span className="text-xs text-gray-500 block">Check-Out</span>
                    <strong className="text-gray-900 font-bold">{booking.check_out}</strong>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                  <User size={14} /> Guest Information
                </span>
                <div className="mt-2 space-y-1 text-sm">
                  <p className="font-bold text-gray-900">{booking.guest_name}</p>
                  <p className="text-xs text-gray-600">{booking.guest_email}</p>
                </div>
              </div>
            </div>

            {/* Total Price & Payment Method */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200/70 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange-800 block">
                  Total Amount Paid / Due
                </span>
                <span className="text-2xl font-extrabold text-orange-950 font-mono">
                  ETB {booking.total_amount.toLocaleString()}
                </span>
                <span className="text-xs text-gray-500 block mt-0.5">
                  Includes VAT, city taxes, and hotel service fees.
                </span>
              </div>

              {booking.status === "pending" && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleVerify}
                    disabled={verifying}
                    className="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-5 py-3 rounded-full transition shadow-md shadow-emerald-900/10 active:scale-95 disabled:opacity-50"
                  >
                    {verifying ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Verifying with Chapa...</span>
                      </>
                    ) : (
                      <>
                        <RefreshCw size={14} />
                        <span>Sync with Chapa</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`/reception/bookings/${booking.reference}`}
                    className="inline-flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-5 py-3 rounded-full transition shadow-md shadow-orange-500/20 active:scale-95"
                  >
                    <CreditCard size={14} />
                    <span>Pay with Chapa</span>
                  </a>
                </div>
              )}
            </div>

            {/* Trust Footer */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-emerald-700" />
                Verified via National Bank of Ethiopia & Chapa Financial Services
              </span>
              <Link
                href={`/hotels`}
                className="text-emerald-800 font-semibold hover:underline flex items-center gap-1"
              >
                Browse more stays <ExternalLink size={12} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackerPage() {
  return (
    <main className="min-h-screen bg-[#fcfcfd] pb-24">
      <Suspense fallback={<div className="max-w-4xl mx-auto p-12 text-center text-gray-500">Loading tracker...</div>}>
        <TrackerContent />
      </Suspense>
    </main>
  );
}
