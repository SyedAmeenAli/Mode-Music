import LiveHero from '@/components/broadcast/LiveHero';
import NowNextRail from '@/components/broadcast/NowNextRail';
import BrandStatement from '@/components/layout/BrandStatement';
import LatestTransmissions from '@/components/content/LatestTransmissions';
import GenreUniverse from '@/components/content/GenreUniverse';
import FeaturedTransmission from '@/components/content/FeaturedTransmission';
import CityFrequencies from '@/components/content/CityFrequencies';
import SchedulePreview from '@/components/broadcast/SchedulePreview';
import ArchiveRabbitHole from '@/components/content/ArchiveRabbitHole';
import ShopTeaser from '@/components/commerce/ShopTeaser';
import MembershipTeaser from '@/components/layout/MembershipTeaser';
import SignalSignup from '@/components/forms/SignalSignup';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* 02. Live broadcast hero */}
      <LiveHero />
      
      {/* 03. Now / Next broadcast bar */}
      <NowNextRail />
      
      {/* 04. Brand statement */}
      <BrandStatement />
      
      {/* 05. Latest transmissions */}
      <LatestTransmissions />
      
      {/* 06. Genre universe */}
      <GenreUniverse />
      
      {/* 07. Featured transmission */}
      <FeaturedTransmission />
      
      {/* 08. India / city frequencies */}
      <CityFrequencies />
      
      {/* 09. Schedule preview */}
      <SchedulePreview />
      
      {/* 10. Archive rabbit hole */}
      <ArchiveRabbitHole />
      
      {/* 11. Shop teaser */}
      <ShopTeaser />
      
      {/* 12. Membership teaser */}
      <MembershipTeaser />
      
      {/* 13. Transmission-list/email signup */}
      <SignalSignup />
      
      {/* 14. Massive footer */}
      <Footer />
    </div>
  );
}
