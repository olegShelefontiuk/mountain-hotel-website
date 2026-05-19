"use client";

type BookingProps = {
  selectedCabin?: string;
};

export default function Booking({
  selectedCabin,
}: BookingProps) {
  return (
    <section className="bg-[#0b0b0b] py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* Title */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm uppercase tracking-[6px] text-amber-300">
            Booking
          </p>

          <h2 className="mb-5 text-5xl font-bold">
            Book Your Mountain Escape
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Choose your dates, cabin and guests to begin your unforgettable stay.
          </p>
        </div>

        {/* Booking Card */}
        <div className="mx-auto max-w-5xl rounded-[40px] bg-[#171717] p-8 shadow-2xl lg:p-12">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Check In */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Check-In
              </label>

              <input
                type="date"
                className="w-full rounded-2xl border border-white/10 bg-[#222] p-4 text-white outline-none transition focus:border-amber-400"
              />
            </div>

            {/* Check Out */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Check-Out
              </label>

              <input
                type="date"
                className="w-full rounded-2xl border border-white/10 bg-[#222] p-4 text-white outline-none transition focus:border-amber-400"
              />
            </div>

            {/* Guests */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Guests
              </label>

              <select className="w-full rounded-2xl border border-white/10 bg-[#222] p-4 text-white outline-none focus:border-amber-400">
                <option>1 Guest</option>
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
                <option>5 Guests</option>
                <option>6 Guests</option>
              </select>
            </div>

            {/* Cabin */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Selected Cabin
              </label>

              {selectedCabin ? (
                <div className="w-full rounded-2xl border border-amber-400/20 bg-[#222] p-4 text-white">
                  {selectedCabin}
                </div>
              ) : (
                <select className="w-full rounded-2xl border border-white/10 bg-[#222] p-4 text-white outline-none focus:border-amber-400">
                  <option>Cozy Cabin</option>
                  <option>Family Cabin</option>
                  <option>Luxury Cabin</option>
                </select>
              )}
            </div>
          </div>

          {/* Request */}
          <div className="mt-6">
            <label className="mb-2 block text-sm text-gray-400">
              Special Request
            </label>

            <textarea
              rows={5}
              placeholder="Tell us anything important about your stay..."
              className="w-full rounded-[30px] border border-white/10 bg-[#222] p-5 text-white outline-none focus:border-amber-400"
            />
          </div>

          {/* Button */}
          <div className="mt-8 text-center">
            <button className="rounded-full bg-amber-500 px-10 py-5 text-lg font-semibold text-black transition hover:scale-105">
              Check Availability
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}