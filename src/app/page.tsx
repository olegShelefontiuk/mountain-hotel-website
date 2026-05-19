import Hero from "@/components/hero/Hero";
import Cabins from "@/components/cabins/Cabins";
import Activities from "@/components/activities/Activities";
import Gallery from "@/components/gallery/Gallery";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Cabins />
      <Activities />
      <Gallery />
    
      <Footer />

    </>
  );
}