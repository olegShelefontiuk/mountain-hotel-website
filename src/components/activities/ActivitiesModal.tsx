"use client";

import { useEffect, useState, useRef } from "react";

type Activity = {
  title: string;
  description: string;
  emoji: string;
  photos: string[];
  details: string[];
};

type Props = {
  activity: Activity | null;
  onClose: () => void;
};

export default function ActivityModal({
  activity,
  onClose,
}: Props) {
  const [currentPhoto, setCurrentPhoto] = useState(0);

  // SWIPE
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setCurrentPhoto(0);
  }, [activity]);

  if (!activity) return null;

  const nextPhoto = () => {
    setCurrentPhoto((prev) =>
      prev === activity.photos.length - 1 ? 0 : prev + 1
    );
  };

  const prevPhoto = () => {
    setCurrentPhoto((prev) =>
      prev === 0 ? activity.photos.length - 1 : prev - 1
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
            src={activity.photos[currentPhoto]}
            alt={activity.title}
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
            onClick={(e) => {
              e.stopPropagation();
              prevPhoto();
            }}
            className="absolute left-6 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/50 px-5 py-4 text-3xl text-white md:block"
          >
            ←
          </button>

          {/* RIGHT - DESKTOP ONLY */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextPhoto();
            }}
            className="absolute right-6 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/50 px-5 py-4 text-3xl text-white md:block"
          >
            →
          </button>

          {/* PHOTO DOTS */}
          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3 rounded-full bg-black/30 px-4 py-2 backdrop-blur-sm">
            {activity.photos.map((_, index) => (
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
          <div className="mb-4 text-6xl">
            {activity.emoji}
          </div>

          <h2 className="mb-4 text-4xl font-bold">
            {activity.title}
          </h2>

          <p className="mb-8 text-gray-300">
            {activity.description}
          </p>

          <div className="space-y-3">
            {activity.details.map((item, index) => (
              <p key={index}>{item}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}