import ExplorePropertyTypes from "@/components/PropertyComponents/ExplorePropertyTypes";
import PropertyHomeBanner from "@/components/PropertyComponents/PropertyHomeBanner";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const PropertyHome = () => {
  return (
    <>
      <ScrollRestoration />
      <PropertyHomeBanner />
      <ExplorePropertyTypes />
    </>
  );
};

export default PropertyHome;
