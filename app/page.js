import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Programs from "@/components/Programs";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Partners from "@/components/Partners";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Programs />
      <WhyUs />
      <Testimonials />
      <Partners />
      <LeadForm />
      <Footer />
    </main>
  );
}
