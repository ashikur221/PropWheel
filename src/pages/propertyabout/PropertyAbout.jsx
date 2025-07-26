import { CommonPageWrapper } from "@/components/common/CommonPageWrapper";
import OurClientSay from "@/components/homeComponents/OurClientSay";
import AboutSectionProperty from "@/components/propertyAboutComponents/AboutSectionProperty";
import PropertyAboutBanner from "@/components/propertyAboutComponents/PropertyAboutBanner";
import PropertyChooseUs from "@/components/propertyAboutComponents/PropertyChooseUs";
import PropertyWhoSection from "@/components/propertyAboutComponents/PropertyWhoSection";
import PropertyBuyOrSell from "@/components/PropertyComponents/PropertyBuyOrSell";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const PropertyAbout = () => {
  return (
    <>
      <ScrollRestoration />
      <PropertyAboutBanner />
      <CommonPageWrapper>
        <AboutSectionProperty />
      </CommonPageWrapper>

      <PropertyChooseUs />

      <CommonPageWrapper>
        <PropertyWhoSection />
      </CommonPageWrapper>
      <OurClientSay />
       <PropertyBuyOrSell />
    </>
  );
};

export default PropertyAbout;
