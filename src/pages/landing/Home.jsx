import Hero from '../../components/landing/Hero';
import CoreServices from '../../components/landing/CoreServices';
import CaseStudies from '../../components/landing/CaseStudies';
import TechStack from '../../components/landing/TechStack';
import SocialProof from '../../components/landing/SocialProof';
import Workflow from '../../components/landing/Workflow';
import TeamSection from '../../components/landing/TeamSection';
import BlogSection from '../../components/landing/BlogSection';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <CoreServices />
      <CaseStudies />
      <TechStack />
      <SocialProof />
      <Workflow />
      <TeamSection />
      <BlogSection />
    </div>
  );
}
