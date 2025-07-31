import Footer from "@/shared/footer/Footer";
import PropertyFooter from "@/shared/footer/PropertyFooter";
import PropertyNavbar from "@/shared/navbar/PropertyNavbar";
import React from "react";
import { Outlet } from "react-router-dom";

const PropertyLayout = () => {
  return (
    <div>
      <PropertyNavbar />
      <Outlet />
      <PropertyFooter/>
    </div>
  );
};

export default PropertyLayout;
