import CategoryDetailsBanner from "@/components/categoryDetails/CategoryDetailsBanner";
import CategoryFeature from "@/components/categoryDetails/CategoryFeature";
import CategoryWorks from "@/components/categoryDetails/CategoryWorks";
import PopularCategoryCard from "@/components/categoryDetails/PopularCategoryCard";
import WhyChooseUs from "@/components/categoryDetails/WhyChooseUs";
import { CommonPageWrapper } from "@/components/common/CommonPageWrapper";
import BuyOrSell from "@/components/homeComponents/BuyOrSell";
import OurClientSay from "@/components/homeComponents/OurClientSay";
import React from "react";
import { ScrollRestoration, useLocation } from "react-router-dom";

const CategoryDetails = () => {
  const location = useLocation();

  const data = location.state?.data;
  const mainData = { name: data?.name, image: data?.image };

  if (!data) return <div>No category data found.</div>;
  return (
    <div>
      <ScrollRestoration />
      <CategoryDetailsBanner mainData={mainData} />
      <CommonPageWrapper>
        <PopularCategoryCard data={data} />
        <WhyChooseUs />
        <CategoryFeature data={data} />

        <CategoryWorks />
      </CommonPageWrapper>
      <OurClientSay />

      <CommonPageWrapper>
        <BuyOrSell />
      </CommonPageWrapper>
    </div>
  );
};

export default CategoryDetails;
