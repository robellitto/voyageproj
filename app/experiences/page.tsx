import ExperienceListing from "@/components/Experiences/ExperienceListing";
import ExperienceTopSection from "@/components/Experiences/ExperienceTopSection";
import { Suspense } from "react";

export default function Experiences() {
  return (
    <main className="relative flex flex-col gap-5 px-5 pt-5 sm:px-7 sm:pt-7 pb-20">
      <Suspense fallback={<div className="h-20 animate-pulse bg-gray-100 rounded-xl" />}>
        <ExperienceTopSection />
      </Suspense>
      <Suspense fallback={<div className="h-96 animate-pulse bg-gray-100 rounded-xl" />}>
        <ExperienceListing />
      </Suspense>
    </main>
  );
}