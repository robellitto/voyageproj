"use client";

import React, { useState, useEffect } from "react";
import {
  BedDouble,
  Calendar,
  Check,
  CreditCard,
  Loader2,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { HotelSummary, HotelDetail, getHotel, createBookingOrder } from "@/lib/api";
import { useToast } from "@/contexts/ToastContext";

interface InstantBookingModalProps {
  hotel: HotelSummary | HotelDetail | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function InstantBookingModal({
  hotel,
  isOpen,
  onClose,
}: InstantBookingModalProps) {
  const { toast } = useToast();
  const [fullHotel, setFullHotel] = useState<HotelDetail | null>(null);
  const [fetchingHotel, setFetchingHotel] = useState(false);

  // Form State
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const dayAfterTomorrow = new Date(Date.now() + 172800000).toISOString().split("T")[0];

  const [checkIn, setCheckIn] = useState(tomorrow);
  const [checkOut, setCheckOut] = useState(dayAfterTomorrow);
  const [selectedRoomId, setSelectedRoomId] = useState<number | null>(null);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");

  // Submission & Loading state
  const [submitting, setSubmitting] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Fetch full details (room categories) when hotel opens
  useEffect(() => {
    if (hotel && isOpen) {
      setFetchingHotel(true);
      setErrorMessage(null);
      getHotel(hotel.slug)
        .then((data) => {
          if (data) {
            setFullHotel(data);
            if (data.room_categories?.length > 0) {
              setSelectedRoomId(data.room_categories[0].id);
            }
          }
        })
        .finally(() => setFetchingHotel(false));
    }
  }, [hotel, isOpen]);

  if (!isOpen || !hotel) return null;

  // Calculate nights & total
  const startDate = new Date(checkIn);
  const endDate = new Date(checkOut);
  const diffTime = endDate.getTime() - startDate.getTime();
  const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const activeRoom = fullHotel?.room_categories?.find((rc) => rc.id === selectedRoomId);
  const pricePerNight = activeRoom ? activeRoom.price_per_night : hotel.min_price || 2500;
  const totalAmount = nights * pricePerNight;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoomId) {
      setErrorMessage("Please select a room category.");
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);
    setLoadingStep("Locking room inventory...");

    try {
      await new Promise((r) => setTimeout(r, 600)); // Smooth UX transition
      setLoadingStep("Connecting to Chapa Payment Gateway...");

      const res = await createBookingOrder({
        room_category_id: selectedRoomId,
        check_in: checkIn,
        check_out: checkOut,
        guest_name: guestName,
        guest_email: guestEmail,
        guest_phone: guestPhone || undefined,
      });

      if (res.status === "success" && res.checkout_url) {
        toast("Reservation created! Redirecting to Chapa checkout...", "success");
        setLoadingStep("Redirecting to Telebirr & CBE checkout...");
        window.location.href = res.checkout_url;
      } else {
        throw new Error(res.message || "Failed to initialize payment gateway.");
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Could not complete booking order. Please try again.");
      setSubmitting(false);
      setLoadingStep("");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 my-8 overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-900 transition"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="flex items-start gap-4 mb-6 border-b border-gray-100 pb-5">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
            <BedDouble size={24} />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              INSTANT HERITAGE RESERVATION
            </span>
            <h2 className="text-2xl font-extrabold text-emerald-950 mt-0.5">{hotel.name}</h2>
            <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
              <MapPin size={13} className="text-gray-400" />
              {hotel.address || `${hotel.city?.name}, Ethiopia`}
            </p>
          </div>
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2 animate-in shake">
            <span>⚠️</span>
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Room Category Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
              Select Room Suite
            </label>
            {fetchingHotel ? (
              <div className="h-16 rounded-xl bg-gray-100 animate-pulse" />
            ) : (fullHotel?.room_categories?.length || 0) > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {fullHotel!.room_categories.map((room) => {
                  const isSelected = selectedRoomId === room.id;
                  return (
                    <div
                      key={room.id}
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`cursor-pointer rounded-2xl p-3.5 border transition-all duration-200 ${
                        isSelected
                          ? "border-orange-500 bg-orange-50/50 shadow-sm ring-2 ring-orange-500/20"
                          : "border-gray-200 hover:border-gray-300 bg-gray-50/50"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-sm text-gray-900">{room.name}</span>
                        {isSelected && <Check size={16} className="text-orange-600" />}
                      </div>
                      <div className="mt-2 text-xs font-semibold text-emerald-900">
                        ETB {room.price_per_night.toLocaleString()} <span className="text-gray-500 font-normal">/ night</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-3 bg-gray-50 rounded-xl text-xs text-gray-600 border border-gray-200">
                Standard Heritage Suite &middot; ETB {hotel.min_price?.toLocaleString() || "2,500"} / night
              </div>
            )}
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="booking-modal-check-in" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Check-in Date
              </label>
              <input
                id="booking-modal-check-in"
                name="check_in"
                type="date"
                required
                value={checkIn}
                min={today}
                autoComplete="off"
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm font-semibold text-gray-900 focus:bg-white focus:border-orange-500 outline-none"
              />
            </div>
            <div>
              <label htmlFor="booking-modal-check-out" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Check-out Date
              </label>
              <input
                id="booking-modal-check-out"
                name="check_out"
                type="date"
                required
                value={checkOut}
                min={checkIn}
                autoComplete="off"
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm font-semibold text-gray-900 focus:bg-white focus:border-orange-500 outline-none"
              />
            </div>
          </div>

          {/* Guest Information */}
          <div className="space-y-4">
            <div>
              <label htmlFor="booking-modal-guest-name" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                Full Guest Name *
              </label>
              <input
                id="booking-modal-guest-name"
                name="guest_name"
                type="text"
                required
                autoComplete="name"
                placeholder="e.g. Abebe Bekele"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm text-gray-900 focus:bg-white focus:border-orange-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="booking-modal-guest-email" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Email Address *
                </label>
                <input
                  id="booking-modal-guest-email"
                  name="guest_email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm text-gray-900 focus:bg-white focus:border-orange-500 outline-none"
                />
              </div>
              <div>
                <label htmlFor="booking-modal-guest-phone" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Phone (Telebirr / CBE)
                </label>
                <input
                  id="booking-modal-guest-phone"
                  name="guest_phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="0911223344"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm text-gray-900 focus:bg-white focus:border-orange-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Pricing Summary */}
          <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-4 space-y-2">
            <div className="flex justify-between text-xs text-gray-600">
              <span>Duration</span>
              <span className="font-semibold text-gray-900">
                {nights} {nights === 1 ? "night" : "nights"}
              </span>
            </div>
            <div className="flex justify-between text-xs text-gray-600">
              <span>Rate per night</span>
              <span className="font-semibold text-gray-900">
                ETB {pricePerNight.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-emerald-950 border-t border-emerald-200/60 pt-2">
              <span>Estimated Total</span>
              <span className="text-orange-600">ETB {totalAmount.toLocaleString()}</span>
            </div>
          </div>

          {/* Submit CTA with Animated Loading State */}
          <button
            type="submit"
            disabled={submitting}
            className={`w-full py-4 rounded-full font-bold text-sm text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
              submitting
                ? "bg-orange-400 cursor-not-allowed opacity-90"
                : "bg-orange-500 hover:bg-orange-600 shadow-orange-500/25 active:scale-[0.98]"
            }`}
          >
            {submitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>{loadingStep || "Processing..."}</span>
              </>
            ) : (
              <>
                <CreditCard size={18} />
                <span>Proceed to Chapa Payment (ETB {totalAmount.toLocaleString()})</span>
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-2 text-xs text-gray-500 text-center">
            <ShieldCheck size={14} className="text-emerald-600" />
            <span>Instant booking lock &bull; Secured with Chapa &bull; Telebirr, CBE & Cards</span>
          </div>
        </form>
      </div>
    </div>
  );
}
