import { CommonPageWrapper } from "@/components/common/CommonPageWrapper";
import OurClientSay from "@/components/homeComponents/OurClientSay";
import AboutSectionProperty from "@/components/propertyAboutComponents/AboutSectionProperty";
import PropertyAboutBanner from "@/components/propertyAboutComponents/PropertyAboutBanner";
import PropertyChooseUs from "@/components/propertyAboutComponents/PropertyChooseUs";
import PropertyWhoSection from "@/components/propertyAboutComponents/PropertyWhoSection";
import PropertyBuyOrSell from "@/components/PropertyComponents/PropertyBuyOrSell";
import WhyChooseUsProperty from "@/components/PropertyComponents/WhyChooseUsProperty";
import { useAboutHeroPropertyData } from "@/hooks/propertyHooks/CMSHooks";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const PropertyAbout = () => {

  const { data } = useAboutHeroPropertyData();

  return (
    <>
      <ScrollRestoration />
      <PropertyAboutBanner data={data} />
      <CommonPageWrapper>
        <AboutSectionProperty />
      </CommonPageWrapper>

      {/* <PropertyChooseUs /> */}
      <WhyChooseUsProperty />

      <CommonPageWrapper>
        <PropertyWhoSection />

      </CommonPageWrapper>
      <OurClientSay />
      <PropertyBuyOrSell />
    </>
  );
};

export default PropertyAbout;
