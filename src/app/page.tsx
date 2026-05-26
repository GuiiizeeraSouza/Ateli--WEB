import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-[#141414] min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Features />
      <Gallery />
      <HowItWorks />
      {/* <Testimonials /> */}
      <CTA />
      <Footer />
    </div>
  );
}
