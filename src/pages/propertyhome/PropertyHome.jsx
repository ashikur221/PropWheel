import OurClientSay from "@/components/homeComponents/OurClientSay";
import ExplorePropertyTypes from "@/components/PropertyComponents/ExplorePropertyTypes";
import PropertiesCity from "@/components/PropertyComponents/PropertiesCity";
import PropertyBuyOrSell from "@/components/PropertyComponents/PropertyBuyOrSell";
import PropertyExperience from "@/components/PropertyComponents/PropertyExperience";
import PropertyFeatureListing from "@/components/PropertyComponents/PropertyFeatureListing";
import PropertyHomeBanner from "@/components/PropertyComponents/PropertyHomeBanner";
import WhyChooseUsProperty from "@/components/PropertyComponents/WhyChooseUsProperty";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const PropertyHome = () => {
  return (
    <>
      <ScrollRestoration />
      <PropertyHomeBanner />
      <ExplorePropertyTypes />
      <PropertyFeatureListing />
      <WhyChooseUsProperty />
      {/* <PropertyExperience /> */}
      {/* <PropertiesCity /> */}
      <div className="my-10 lg:my-20">
        <OurClientSay />
      </div>
      <PropertyBuyOrSell />
    </>
  );
};

export default PropertyHome;
