export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
  ];

  return (
    <section className="bg-black py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 uppercase tracking-[6px] text-amber-300">
            Gallery
          </p>

          <h2 className="mb-4 text-5xl font-bold">
            Experience the Atmosphere
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Cozy cabins, fireplaces, mountain adventures and unforgettable views.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-[30px]"
            >
              <img
                src={image}
                alt="Mountain Cabin"
                className="h-[320px] w-full object-cover transition duration-500 hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}