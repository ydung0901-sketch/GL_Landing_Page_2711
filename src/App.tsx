import { HeaderNew } from './components/HeaderNew';
import { HeroNew } from './components/HeroNew';
import { ReasonsSection } from './components/ReasonsSection';
import { AboutServiceSection } from './components/AboutServiceSection';
import { ComparisonSection } from './components/ComparisonSection';
import { ProcessStepsSection } from './components/ProcessStepsSection';
import { SampleCollectionSection } from './components/SampleCollectionSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { FAQSection } from './components/FAQSection';
import { VideoSection } from './components/VideoSection';
import { RegisterFormNew } from './components/RegisterFormNew';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FooterNew } from './components/FooterNew';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeaderNew />
      <main>
        <HeroNew />
        <ReasonsSection />
        <AboutServiceSection />
        <ComparisonSection />
        <ProcessStepsSection />
        <SampleCollectionSection />
        <WhyChooseUsSection />
        <CertificationsSection />
        <FAQSection />
        <VideoSection />
        <RegisterFormNew />
        <TestimonialsSection />
      </main>
      <FooterNew />
    </div>
  );
}