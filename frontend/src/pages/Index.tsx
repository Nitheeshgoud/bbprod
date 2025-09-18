import { GlobalNavbar } from '@/components/layout/GlobalNavbar';
import ModernHero from '@/components/modern/ModernHero';
import ProblemSolutionFlow from '@/components/modern/ProblemSolutionFlow';
import VendorBenefits from '@/components/modern/VendorBenefits';
import DashboardPreview from '@/components/modern/DashboardPreview';
import HowItWorksSteps from '@/components/modern/HowItWorksSteps';
import TrustedVendors from '@/components/modern/TrustedVendors';
import ModernCTA from '@/components/modern/ModernCTA';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <GlobalNavbar />
      <ModernHero />
      <ProblemSolutionFlow />
      <VendorBenefits />
      <DashboardPreview />
      <HowItWorksSteps />
      <TrustedVendors />
      <ModernCTA />
      <Footer />
    </div>
  );
};

export default Index;
