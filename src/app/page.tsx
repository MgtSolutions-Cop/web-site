import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import DocumentManagementSection from "@/components/DocumentManagementSection";
import SoftwareSection from "@/components/SoftwareSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
// src/app/page.tsx
export default function Home() {
  return (
    // Padding top grande (pt-32 aprox 130px) para que el texto no quede debajo de la barra
    <div style={{ paddingTop: '8px', paddingLeft: '5px', paddingRight: '5px' }}>
     <Hero/>
     <div>
        <TrustBar/>
        <DocumentManagementSection />
        <SoftwareSection />
        <FeaturesGrid />
        <Contact />
        <Footer />
        
      </div>
    </div>
  );
}