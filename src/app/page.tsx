import FaqSection from "@/components/FaqSection";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWoks";
import NewsletterSection from "@/components/NewsletterSection";
import TrustedPartners from "@/components/Trusted/TrustedPartners";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <TrustedPartners />
      <HowItWorks />
      <WhyChooseUs />
      <NewsletterSection />
      <FaqSection />
    </div>
  );
}
