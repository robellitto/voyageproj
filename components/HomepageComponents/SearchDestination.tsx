'use client';

import {
  MapPin,
  CalendarDays,
  UserRound,
  ChevronDown,
  Search,
} from "lucide-react";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type DateRange } from "react-day-picker";
import { DatePickerWithRange } from "../CalendarPicker";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function SearchDestination() {
  const router = useRouter();
  const [hotelDate, setHotelDate] = useState<DateRange | null>();
  const [experienceDate, setExperienceDate] = useState<DateRange | null>();
  const [hotelQuery, setHotelQuery] = useState("");
  const [experienceQuery, setExperienceQuery] = useState("");
  const [isSearchingHotel, setIsSearchingHotel] = useState(false);
  const [isSearchingExp, setIsSearchingExp] = useState(false);

  const handleHotelSearch = () => {
    setIsSearchingHotel(true);
    const params = new URLSearchParams();
    if (hotelQuery.trim()) params.set("search", hotelQuery.trim());
    if (hotelDate?.from) params.set("checkin", hotelDate.from.toISOString().split("T")[0]);
    if (hotelDate?.to) params.set("checkout", hotelDate.to.toISOString().split("T")[0]);
    router.push(`/hotels?${params.toString()}`);
  };

  const handleExperienceSearch = () => {
    setIsSearchingExp(true);
    const params = new URLSearchParams();
    if (experienceQuery.trim()) params.set("place", experienceQuery.trim());
    router.push(`/experiences?${params.toString()}`);
  };

  return (
    <Tabs
      defaultValue="experiences"
      className="lg:w-220 md:w-180 sm:w-150 w-full max-w-full p-4 shadow-black/10 shadow-2xl rounded-2xl bg-white border border-gray-100"
    >
      <TabsList className="w-full sm:rounded-xl bg-gray-100 sm:p-2 mb-4 rounded-lg sm:gap-1 gap-1">
        <TabsTrigger
          value="experiences"
          className="flex-1 rounded-lg data-[state=active]:bg-emerald-800 data-[state=active]:text-white py-2.5 sm:px-6 font-semibold text-sm transition"
        >
          <Icon icon="solar:hiking-bold" className="size-4 mr-2" /> Experiences
        </TabsTrigger>

        <TabsTrigger
          value="hotels"
          className="flex-1 rounded-lg data-[state=active]:bg-emerald-800 data-[state=active]:text-white py-2.5 px-6 font-semibold text-sm transition"
        >
          <Icon icon="solar:bed-bold" className="size-4 mr-2" /> Hotels
        </TabsTrigger>

        <TabsTrigger
          value="events"
          onClick={() => router.push("/experiences?category=cultural-heritage")}
          className="flex-1 rounded-lg data-[state=active]:bg-emerald-800 data-[state=active]:text-white py-2.5 px-6 font-semibold text-sm transition"
        >
          <Icon icon="solar:ticket-bold" className="size-4 mr-2" /> Events
        </TabsTrigger>
      </TabsList>

      <TabsContent value="hotels" className="mt-0">
        <div className="flex flex-col lg:flex-row items-stretch gap-3">
          <div className="flex-2 w-full relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <Icon icon="solar:map-point-bold" className="size-5" />
            </div>
            <Input
              value={hotelQuery}
              onChange={(e) => setHotelQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleHotelSearch()}
              placeholder="Where are you going? (e.g., Lalibela, Addis Ababa, Hawassa)"
              className="w-full pl-12 h-14 rounded-xl border-gray-200 bg-background text-base text-gray-900"
            />
          </div>

          <DatePickerWithRange className="flex-2" dateChanger={setHotelDate} />

          <div className="flex-1 w-full relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <Icon icon="solar:users-group-rounded-bold" className="size-5" />
            </div>
            <Input
              placeholder="2 Guests, 1 Room"
              className="w-full pl-12 h-14 rounded-xl border-gray-200 bg-background text-base text-gray-700"
              readOnly
            />
          </div>

          <Button
            type="button"
            onClick={handleHotelSearch}
            disabled={isSearchingHotel}
            className="w-full md:w-auto h-14 px-8 rounded-xl bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/20 text-base font-bold transition active:scale-[0.99] disabled:opacity-70"
          >
            {isSearchingHotel ? (
              <>
                <Loader2 className="size-5 mr-2 animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Icon icon="solar:magnifier-bold" className="size-5 mr-2" />
                Search
              </>
            )}
          </Button>
        </div>
      </TabsContent>

      <TabsContent value="experiences" className="mt-0">
        <div className="flex flex-col lg:flex-row items-stretch gap-3">
          <div className="flex-2 w-full relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <Icon icon="solar:map-point-bold" className="size-5" />
            </div>
            <Input
              value={experienceQuery}
              onChange={(e) => setExperienceQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleExperienceSearch()}
              placeholder="Destination or activity (e.g., Lalibela, Coffee Ceremony, Simien)"
              className="w-full pl-12 h-14 rounded-xl border-gray-200 bg-background text-base text-gray-900"
            />
          </div>

          <DatePickerWithRange dateChanger={setExperienceDate} />

          <Button
            type="button"
            onClick={handleExperienceSearch}
            disabled={isSearchingExp}
            className="w-full md:w-auto h-14 px-8 rounded-xl bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/20 text-base font-bold transition active:scale-[0.99] disabled:opacity-70"
          >
            {isSearchingExp ? (
              <>
                <Loader2 className="size-5 mr-2 animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Icon icon="solar:magnifier-bold" className="size-5 mr-2" />
                Search
              </>
            )}
          </Button>
        </div>
      </TabsContent>
    </Tabs>
  );
}