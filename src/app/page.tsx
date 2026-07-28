import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import ServiceAreas from "@/components/ServiceAreas";
import WhyChooseUs from "@/components/WhyChooseUs";
import QuoteForm from "@/components/QuoteForm";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CountUp from "@/components/CountUp";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <CountUp />
      <Services />
      <ServiceAreas />
      <WhyChooseUs />
      <QuoteForm />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
