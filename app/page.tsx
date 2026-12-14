import OrderCursor from "./OrderCursor";
import About from "./components/About";
import FloatingBar from "./components/FloatingBar";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import MustTry from "./components/MustTry";
import HeroStage from "./components/HeroStage";
import RestaurantSchema from "./components/RestaurantSchema";
import Reviews from "./components/Reviews";

export default function Home() {
  return (
    <>
      <RestaurantSchema />
      <OrderCursor />
      <FloatingBar />
      <main className="relative bg-char">
        {/* 1. Hero stays pinned... */}
        <HeroStage>
          <Hero />
        </HeroStage>

        {/* 2. ...and everything below slides up over it */}
        <div className="relative z-10">
          <About />
          <MustTry />
          <Gallery />
          <Reviews />
          <Footer />
        </div>
      </main>
    </>
  );
}
