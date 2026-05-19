"use client";

import { useState } from "react";
import ActivityModal from "./ActivitiesModal"
import { activities } from "./activitiesData";

export default function Activities() {
  const [selectedActivity, setSelectedActivity] =
    useState<(typeof activities)[0] | null>(null);

  return (
    <section className="bg-[#0c0c0c] py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* TITLE */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm uppercase tracking-[6px] text-amber-300">
            Experiences
          </p>

          <h2 className="mb-5 text-5xl font-bold">
            Adventure & Relaxation
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Whether you seek adventure or relaxation,
            our mountain retreat offers unforgettable
            experiences year-round.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              onClick={() => setSelectedActivity(activity)}
              className="cursor-pointer rounded-[30px] bg-[#171717] p-8 text-center transition duration-300 hover:-translate-y-2"
            >
              <div className="mb-5 text-5xl">
                {activity.emoji}
              </div>

              <h3 className="mb-4 text-2xl font-bold">
                {activity.title}
              </h3>

              <p className="text-gray-400">
                {activity.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FULLSCREEN MODAL */}
      <ActivityModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
      />
    </section>
  );
}