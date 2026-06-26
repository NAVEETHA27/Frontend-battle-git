import dynamic from "next/dynamic";
import Loader     from "@/components/Loader";
import Navigation from "@/components/Navigation";
import Hero       from "@/components/Hero";
import Footer     from "@/components/Footer";

// Lazy-loaded below-fold sections
const LogosBelt    = dynamic(() => import("@/components/LogosBelt"));
const Features     = dynamic(() => import("@/components/Features"));
const BentoGrid    = dynamic(() => import("@/components/BentoGrid"));
const Pricing      = dynamic(() => import("@/components/Pricing"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const FAQ          = dynamic(() => import("@/components/FAQ"));
const CTA          = dynamic(() => import("@/components/CTA"));

export default function Home() {
  return (
    <>
      <Loader />
      <Navigation />
      <main>
        <Hero />
        <LogosBelt />
        <Features />
        <BentoGrid />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
