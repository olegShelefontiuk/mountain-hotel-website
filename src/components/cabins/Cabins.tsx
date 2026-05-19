"use client";

import { useState } from "react";
import CabinModal from "./CabinModal";
import { cabins } from "./cabinsData";

export default function Cabins() {
  const [selectedCabin, setSelectedCabin] =
    useState<(typeof cabins)[0] | null>(null);

  const openCabin = (cabin: (typeof cabins)[0]) => {
    setSelectedCabin(cabin);
  };

  return (
    <section
  id="cabins"
  className="py-24"
>
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm uppercase tracking-[6px] text-amber-300">
            Our Cabins
          </p>

          <h2 className="mb-5 text-5xl font-bold">
            Find Your Perfect Cabin
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {cabins.map((cabin) => (
            <div
              key={cabin.id}
              role="button"
              tabIndex={0}
              onPointerUp={() => openCabin(cabin)}
              className="cursor-pointer overflow-hidden rounded-[30px] bg-[#1b1b1b] active:scale-[0.98] transition"
            >
              <img
                src={cabin.image}
                alt={cabin.name}
                className="h-[300px] w-full object-cover select-none"
                draggable={false}
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold">
                  {cabin.name}
                </h3>

                <p className="text-gray-400">
                  {cabin.guests}
                </p>

                <p className="text-amber-300">
                  {cabin.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CabinModal
        cabin={selectedCabin}
        onClose={() => setSelectedCabin(null)}
      />
    </section>
  );
}