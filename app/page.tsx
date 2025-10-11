'use client'

import Image from "next/image";

import Header from "./components/header";
import BannerSection from "./components/BannerSection";
import AccountIntroSection from "./components/AccountIntroSection";
import AdsAccountSection from "./components/AdsAccountSection";
import PartnerSection from "./components/PartnerSection";
import WhyChooseUsSection from "./components/WhyChooseUsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/footer";
import { useTranslation } from 'react-i18next';
import ResultPartnerArchivedSection from "./components/ResultPartnerArchivedSection";
import CallForActionSection from "./components/CallForActionSection";
import WorkflowSection from "./components/WorkflowSection";

export default function Home() {
  const { t } = useTranslation();
  return (
    <>
      <div className="animate-slide-down-1 relative z-[200]">
        <Header />
      </div>
      <main className="pt-20 relative z-10">
        <div className="animate-slide-down-2 relative z-20">
          <BannerSection 
            bannerText1={t('banner.title1')}
            bannerText2={t('banner.title2')}
            sloganText={t('banner.slogan')}
          />
        </div>
        <div className="animate-slide-down-4 relative z-10">
          <AdsAccountSection />
        </div>
        <div className="animate-slide-down-5 relative z-10">
          <PartnerSection />
        </div>
        <div className="animate-slide-down-3 relative z-10">
          <AccountIntroSection />
        </div>
        <div className="animate-slide-down-6 relative z-10">
          <WhyChooseUsSection />
        </div>
        {/* Workflow section */}
        
        <div className="animate-slide-down-7 relative z-10">
          <WorkflowSection />
        </div>
        <div className="animate-slide-down-7 relative z-10">
          <ResultPartnerArchivedSection />
        </div>
        <div className="animate-slide-down-7 relative z-10">
          <CallForActionSection />
        </div>
        <div className="animate-slide-down-7 relative z-10">
          <ContactSection />
        </div>
      </main>

      <div className="animate-slide-down-8 relative z-10">
        <Footer />
      </div>
    </>
  );
}
