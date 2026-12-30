import { Booking } from "@/components/Booking";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { Testimonials } from "@/components/Testimonials";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WorkSlider } from "@/components/WorkSlider";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WorkSlider />
        <FeaturedWork />
        <Stats />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
