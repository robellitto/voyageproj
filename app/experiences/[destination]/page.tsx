import FeaturesAutoSlider from "@/components/Experiences/Destinations/FeaturesAutoSlider";
import ImageCarousel from "@/components/Experiences/Destinations/ImageCarousel";
import { Destination } from "@/components/Experiences/SearchContext";
import NumberOfGuestAndRoomPicker from "@/components/GuestAndRoom";
import { DateRangeDrawer } from "@/components/MobileDatePicker";
import { ArrowRight, BedDouble, Check, MapPin, MoveRight, ShieldCheck, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import fallbackDestinations from "@/components/Experiences/mockup.json";

type DestinationPageProps = {
  params: Promise<{ destination: string }>;
};

export async function generateStaticParams() {
  return (fallbackDestinations as Destination[]).map((item) => ({
    destination: encodeURIComponent(item.name),
  }));
}

export default async function DestinationPage({ params }: DestinationPageProps) {
  const { destination } = await params;
  const destinationName = destination ? decodeURIComponent(destination) : "";

  const allDestinations = fallbackDestinations as Destination[];
  const destinationObj = allDestinations.find(
    (item) => item.name.toLowerCase() === destinationName.toLowerCase()
  ) || allDestinations[0];

  const citySlug = destinationObj?.name.toLowerCase().replace(/\s+/g, "-");

  return (
    <main className="pb-24">
      {/** image gallery slider for the destination which lists its images */}
      <div className="w-full h-75 min-[800px]:h-100 flex justify-center bg-gray-100">
        <ImageCarousel
          urls={(destinationObj?.gallery as string[]) || [destinationObj?.imageUrl || "/lalibela.jpg"]}
          alt={`${destinationName} slider image`}
        />
      </div>

      {/** features auto slider */}
      <FeaturesAutoSlider />

      {/** Overview of the place and booking section */}
      <div className="px-5 min-[800px]:px-15 flex gap-15 items-start max-[1300px]:flex-col-reverse mt-6">
        <div className="flex flex-1 flex-col gap-8 lg:flex-2">
          <div className="flex gap-6 justify-between items-start">
            <div className="flex flex-col gap-2 flex-12">
              <span className="text-orange-600 font-bold uppercase tracking-wider text-xs">
                {destinationObj?.region || "Ethiopia"} &middot; {destinationObj?.categories?.join(" &middot; ") || "Heritage Experience"}
              </span>
              <h1 className="text-emerald-950 text-4xl sm:text-5xl font-extrabold tracking-tight">
                {destinationObj?.name}
              </h1>
              <p className="opacity-85 tracking-wide text-gray-700 leading-relaxed mt-2 text-base">
                {destinationObj?.description}
              </p>
            </div>

            <div className="relative p-2 max-[1000px]:hidden flex-1 aspect-4/3 max-[1300px]:min-w-100 min-w-90">
              <Image
                fill
                src={destinationObj?.imageUrl || "/lalibela.jpg"}
                alt={destinationObj?.name || "Destination Image"}
                className="block object-cover rounded-3xl shadow-md"
              />
            </div>
          </div>

          {/* Highlights & Experience inclusions */}
          <div className="bg-emerald-50/60 border border-emerald-100 rounded-3xl p-6 sm:p-8">
            <h3 className="text-emerald-950 font-bold text-xl mb-4">Why Visit {destinationObj?.name}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-emerald-900">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-emerald-200 text-emerald-800 flex items-center justify-center font-bold text-xs">✓</span>
                <span>Certified local Ethiopian tour guides</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-emerald-200 text-emerald-800 flex items-center justify-center font-bold text-xs">✓</span>
                <span>Authentic traditional coffee ceremony</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-emerald-200 text-emerald-800 flex items-center justify-center font-bold text-xs">✓</span>
                <span>Secure payment via Chapa (Telebirr, CBE)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-emerald-200 text-emerald-800 flex items-center justify-center font-bold text-xs">✓</span>
                <span>Verified heritage hotel stays available</span>
              </div>
            </div>
          </div>

          {/* Stays in this destination banner */}
          <div className="border border-sand bg-white rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center gap-2 text-orange-600 font-bold text-xs uppercase tracking-wider mb-1">
                <BedDouble size={16} /> Heritage Accommodation
              </div>
              <h4 className="text-xl font-bold text-gray-900">Need a hotel in {destinationObj?.name}?</h4>
              <p className="text-sm text-gray-500 mt-1">Browse verified lodges and book rooms instantly with Chapa.</p>
            </div>
            <Link
              href={`/hotels?search=${encodeURIComponent(destinationObj?.name || "")}`}
              className="bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm px-6 py-3 rounded-full transition inline-flex items-center gap-2 whitespace-nowrap shadow-sm"
            >
              <span>Explore Stays</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Booking Card Sidebar */}
        <div className="p-6 flex flex-col gap-6 rounded-3xl w-full border border-gray-200 bg-white shadow-xl min-[1300px]:w-115">
          <div className="flex flex-col gap-1 border-b border-gray-100 pb-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Starting price</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-emerald-900">
                ETB {destinationObj?.price ? destinationObj.price.toLocaleString() : "3,500"}
              </span>
              <span className="text-sm text-gray-500">/ per person</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center text-amber-500">
                <Star size={18} fill="currentColor" />
                <span className="font-bold text-sm ml-1 text-gray-900">{destinationObj?.rating || 4.8}</span>
              </div>
              <span className="text-xs text-gray-500">
                ({destinationObj?.reviewCount ? (destinationObj.reviewCount / 1000).toFixed(1) + "k" : "1.2k"} verified reviews)
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-800">Travel Dates</label>
              <DateRangeDrawer className="flex-1 rounded-2xl text-gray-800 border border-gray-200 p-3.5 shadow-sm" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-800">Guests</label>
              <NumberOfGuestAndRoomPicker className="flex-1 border border-gray-200 rounded-2xl p-3.5 shadow-sm" onlyInclude="guest" />
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <Link
              href={`/hotels?search=${encodeURIComponent(destinationObj?.name || "")}`}
              className="bg-orange-500 hover:bg-orange-600 text-white p-4 font-bold rounded-2xl flex gap-2 justify-center items-center shadow-lg shadow-orange-500/25 transition active:scale-[0.99]"
            >
              <span>Book Stay & Experience</span>
              <MoveRight size={18} />
            </Link>
            <span className="flex gap-2 self-center text-xs text-gray-500 items-center">
              <ShieldCheck size={16} className="text-emerald-600" /> Secured booking via Chapa & instant lock
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
