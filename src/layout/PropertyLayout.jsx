import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/navbar/Navbar";
import React from "react";
import { Outlet } from "react-router-dom";

const PropertyLayout = () => {
  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default PropertyLayout;
