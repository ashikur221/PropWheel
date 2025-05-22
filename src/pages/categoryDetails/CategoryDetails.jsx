import CategoryDetailsBanner from "@/components/categoryDetails/CategoryDetailsBanner";
import PopularCategoryCard from "@/components/categoryDetails/PopularCategoryCard";
import { CommonPageWrapper } from "@/components/common/CommonPageWrapper";
import React from "react";
import { ScrollRestoration, useLocation} from "react-router-dom";

const CategoryDetails = () => {
  const location = useLocation();

  const data = location.state?.data;
  const mainData = { name: data.name, image: data.image };

  if (!data) return <div>No category data found.</div>;
  return (
    <div>
      <ScrollRestoration />
      <CategoryDetailsBanner mainData={mainData} />
      <CommonPageWrapper>
        <PopularCategoryCard data={data} />
      </CommonPageWrapper>
    </div>
  );
};

export default CategoryDetails;
