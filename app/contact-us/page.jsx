import ContactSection from "@/components/forms/ContactSection";
import SiteLayout from "@/components/layout/SiteLayout";
import ContactHero from "@/components/sections/ContactHero";

export default function ContactPage() {
  return (
  <>
  <SiteLayout>
  <ContactSection />;
  <ContactHero/>
  </SiteLayout>
  </>
  )
}