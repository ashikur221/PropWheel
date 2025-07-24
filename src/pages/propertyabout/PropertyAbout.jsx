import PropertyAboutBanner from "@/components/propertyAboutComponents/PropertyAboutBanner";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const PropertyAbout = () => {
  return (
    <>
      <ScrollRestoration />
      <PropertyAboutBanner />
    </>
  );
};

export default PropertyAbout;
