import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoBar from "@/components/LogoBar";
import Features from "@/components/Features";
import Testimonial from "@/components/Testimonial";
import UseCases from "@/components/UseCases";
import BottomCTA from "@/components/BottomCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <LogoBar />
      <Features />
      <Testimonial />
      <UseCases />
      <BottomCTA />
      <Footer />
    </main>
  );
}
