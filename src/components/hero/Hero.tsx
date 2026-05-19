"use client";

import { useState, useEffect } from "react";
import Booking from "../booking/Booking";

const heroImages = [
  // Forest mountain cabin
  "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2070&auto=format&fit=crop",

  // Luxury cabin in forest
  "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2070&auto=format&fit=crop",

  // ATV / mountain adventure vibe
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2070&auto=format&fit=crop",

  // Forest relaxation / pool / nature
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop",

  // Cozy evening cabin atmosphere
  "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop",
];

export default function Hero() {
  const [showBooking, setShowBooking] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  // AUTO CHANGE HERO IMAGE
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1
      );
    }, 25000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="relative flex h-screen items-center overflow-hidden">
        {/* BACKGROUND IMAGES */}
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[2000ms] ${
              currentImage === index
                ? "opacity-100"
                : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${image})`,
            }}
          />
        ))}

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/45 z-[1]" />

        {/* CONTENT */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 text-white">
          <p className="mb-4 text-sm uppercase tracking-[6px] text-amber-300">
            Luxury Mountain Retreat
          </p>

          <h1 className="mb-6 max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
            Escape to the Mountains
          </h1>

          <p className="mb-8 max-w-2xl text-lg text-gray-200 md:text-2xl">
            Cozy wooden cabins with fireplaces, private terraces,
            ATV adventures, poolside relaxation and unforgettable
            mountain moments.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => setShowBooking(true)}
              className="rounded-full bg-amber-500 px-8 py-4 text-lg font-semibold text-black transition hover:scale-105 hover:bg-amber-400"
            >
              Book Your Stay
            </button>

     <button
  type="button"
  onClick={(e) => {
    e.stopPropagation();

    document
      .getElementById("cabins")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }}
  className="rounded-full border border-white/30 bg-white/10 px-8 py-4 text-lg font-semibold backdrop-blur-md transition hover:bg-white/20 active:scale-95"
>
  Explore Cabins
</button>
          </div>

          {/* HERO DOTS
          <div className="mt-10 flex gap-3">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`h-3 w-3 rounded-full transition-all duration-300 ${
                  currentImage === index
                    ? "bg-amber-400 scale-125"
                    : "bg-white/50"
                }`}
              />
            ))}
          </div> */}
        </div>
      </section>

      {/* BOOKING MODAL */}
      {showBooking && (
        <div className="fixed inset-0 z-[9999] overflow-y-auto bg-white">
          <button
            onClick={() => setShowBooking(false)}
            className="fixed right-6 top-6 z-[10000] rounded-full bg-black px-4 py-2 text-3xl text-white"
          >
            ✕
          </button>

          <Booking />
        </div>
      )}
    </>
  );
}