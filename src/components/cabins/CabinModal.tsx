"use client";

import { useState, useEffect, useRef } from "react";
import Booking from "../booking/Booking";

type Cabin = {
  name: string;
  guests: string;
  price: string;
  description: string;
  photos: string[];
  amenities: string[];
};

type CabinModalProps = {
  cabin: Cabin | null;
  onClose: () => void;
};

export default function CabinModal({
  cabin,
  onClose,
}: CabinModalProps) {
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [showBooking, setShowBooking] = useState(false);

  // SWIPE
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setCurrentPhoto(0);
  }, [cabin]);

  if (!cabin) return null;

  const nextPhoto = () => {
    setCurrentPhoto((prev) =>
      prev === cabin.photos.length - 1 ? 0 : prev + 1
    );
  };

  const prevPhoto = () => {
    setCurrentPhoto((prev) =>
      prev === 0 ? cabin.photos.length - 1 : prev - 1
    );
  };

  const handleTouchStart = (
    e: React.TouchEvent<HTMLDivElement>
  ) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (
    e: React.TouchEvent<HTMLDivElement>
  ) => {
    if (touchStartX.current === null) return;

    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    // swipe sensitivity
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextPhoto(); // swipe left
      } else {
        prevPhoto(); // swipe right
      }
    }

    touchStartX.current = null;
  };

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/95"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex h-full flex-col lg:flex-row"
        >
          {/* IMAGE */}
          <div
            className="relative flex-1"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={cabin.photos[currentPhoto]}
              alt={cabin.name}
              className="h-full w-full object-cover"
            />

            {/* CLOSE */}
            <button
              onClick={onClose}
              className="absolute right-6 top-6 rounded-full bg-black/50 px-4 py-2 text-3xl text-white"
            >
              ✕
            </button>

            {/* LEFT - DESKTOP ONLY */}
            <button
              onClick={prevPhoto}
              className="absolute left-6 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/50 px-5 py-4 text-3xl text-white md:block"
            >
              ←
            </button>

            {/* RIGHT - DESKTOP ONLY */}
            <button
              onClick={nextPhoto}
              className="absolute right-6 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/50 px-5 py-4 text-3xl text-white md:block"
            >
              →
            </button>

            {/* PHOTO DOTS */}
<div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3 rounded-full bg-black/30 px-4 py-2 backdrop-blur-sm">
  {cabin.photos.map((_, index) => (
    <button
      key={index}
      onClick={() => setCurrentPhoto(index)}
      className={`h-3 w-3 rounded-full transition-all duration-300 ${
        currentPhoto === index
          ? "bg-amber-400 scale-125"
          : "bg-white/50"
      }`}
    />
  ))}
</div>
          </div>

          {/* INFO */}
          <div className="w-full overflow-y-auto bg-[#111111] p-10 text-white lg:w-[450px]">
            <h2 className="mb-4 text-4xl font-bold">
              {cabin.name}
            </h2>

            <p className="mb-2 text-gray-400">
              {cabin.guests}
            </p>

            <p className="mb-6 text-xl text-amber-300">
              {cabin.price}
            </p>

            <p className="mb-8 text-gray-300">
              {cabin.description}
            </p>

            <div className="mb-10 space-y-3 text-gray-300">
              {cabin.amenities.map((item, index) => (
                <p key={index}>{item}</p>
              ))}
            </div>

            <button
              onClick={() => setShowBooking(true)}
              className="w-full rounded-xl bg-amber-500 py-4 text-lg font-semibold text-black transition hover:bg-amber-400"
            >
              Book Your Stay
            </button>
          </div>
        </div>
      </div>

      {/* FULLSCREEN BOOKING MODAL */}
      {showBooking && (
        <div className="fixed inset-0 z-[9999] overflow-y-auto bg-white">
          <button
            onClick={() => setShowBooking(false)}
            className="fixed right-6 top-6 z-[10000] rounded-full bg-black px-4 py-2 text-3xl text-white"
          >
            ✕
          </button>

          <Booking selectedCabin={cabin.name} />
        </div>
      )}
    </>
  );
}