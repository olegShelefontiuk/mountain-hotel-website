export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-4">
        
        {/* About */}
        <div>
          <h3 className="mb-5 text-xl font-bold">
            About Us
          </h3>

          <p className="text-gray-400">
            Cozy wooden cabins surrounded by nature,
            fireplaces, mountain adventures and unforgettable
            moments all year round.
          </p>
        </div>

        {/* Location */}
        <div>
          <h3 className="mb-5 text-xl font-bold">
            Location
          </h3>

          <p className="text-gray-400">
            Located near Devil’s Head, Wisconsin.
          </p>

          <p className="mt-3 text-gray-500">
            Exact location coming soon.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-xl font-bold">
            Contact
          </h3>

          <p className="text-gray-400">
            Phone: Coming Soon
          </p>

          <p className="mt-2 text-gray-400">
            Email: Coming Soon
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-xl font-bold">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-gray-400">
            <a href="#">Cabins</a>
            <a href="#">Activities</a>
            <a href="#">Gallery</a>
            <a href="#">Booking</a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-500">
        © 2026 Luxury Mountain Cabins. All rights reserved.
      </div>
    </footer>
  );
}