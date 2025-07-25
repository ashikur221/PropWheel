import Footer from "@/shared/footer/Footer";
import PropertyNavbar from "@/shared/navbar/PropertyNavbar";
import React from "react";
import { Outlet } from "react-router-dom";

const PropertyLayout = () => {
  return (
    <div>
      <PropertyNavbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default PropertyLayout;
