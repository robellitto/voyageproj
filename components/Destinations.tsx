"use client";

import { useEffect, useState } from "react";
import InfiniteCardSlider from "./Slider3";

const defaultDestinations = [
  {
    id: 1,
    title: "Lalibela",
    location: "Lalibela",
    description: "Explore the legendary rock-hewn churches.",
    image: "/lalibela.jpg",
  },
  {
    id: 2,
    title: "Simien Mountains",
    location: "Simien Mountains",
    description: "Discover dramatic mountains and incredible landscapes.",
    image: "/simen.jpg",
  },
  {
    id: 3,
    title: "Danakil Depression",
    location: "Danakil",
    description: "Experience one of the most otherworldly places on Earth.",
    image: "/danakil.jpg",
  },
  {
    id: 4,
    title: "Axum",
    location: "Axum",
    description: "Explore Ethiopia's ancient history.",
    image: "/axum.jpg",
  },
  {
    id: 5,
    title: "Gondar",
    location: "Gondar",
    description: "Discover castles and historic architecture.",
    image: "/gondar.jpg",
  },
  {
    id: 6,
    title: "Harar",
    location: "Harar",
    description: "Explore the colorful historic city of Harar.",
    image: "/harar.jpg",
  },
];

export default function DestinationsSlider() {
  const [sliderCards, setSliderCards] = useState(defaultDestinations);

  useEffect(() => {
    fetch("/api/destinations/featured")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((item: any, idx: number) => ({
            id: item.id || idx + 1,
            title: item.name,
            location: item.region || item.name,
            description: item.description?.slice(0, 75) + "..." || "Explore Ethiopian living heritage.",
            image: item.imageUrl || defaultDestinations[idx % defaultDestinations.length].image,
          }));
          setSliderCards(mapped);
        }
      })
      .catch(() => {
        // Graceful fallback to default destinations
      });
  }, []);

  return (
    <div className="w-full bg-white px-6 py-12">
      <InfiniteCardSlider
        cards={sliderCards}
        cardWidth={400}
        aspectRatio={6 / 4}
        className="slider-shrink"
        gap={30}
        autoSlideInterval={5000}
        manualPauseDuration={10000}
        transitionDuration={700}
        showArrows
        showProgress
      />
    </div>
  );
}