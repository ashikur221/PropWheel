import CategoryDetailsBanner from "@/components/categoryDetails/CategoryDetailsBanner";
import React from "react";
import { ScrollRestoration, useLocation, useParams } from "react-router-dom";

const CategoryDetails = () => {
  const location = useLocation();

  const data = location.state?.data;
  const mainData = { name: data.name, image: data.image };

  if (!data) return <div>No category data found.</div>;
  return (
    <div>
      <ScrollRestoration />
      <CategoryDetailsBanner mainData={mainData} />
    </div>
  );
};

export default CategoryDetails;
