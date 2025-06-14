import { CommonPageWrapper } from "@/components/common/CommonPageWrapper";
import Banner from "@/components/homeComponents/Banner";
import BuyOrSell from "@/components/homeComponents/BuyOrSell";
import ExploreCategories from "@/components/homeComponents/ExploreCategories";
import HotPicks from "@/components/homeComponents/HotPicks";
import HowWorks from "@/components/homeComponents/HowWorks";
import OurClientSay from "@/components/homeComponents/OurClientSay";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const Home = () => {
  return (
    <div className="">
      <ScrollRestoration />

      <Banner />

      <CommonPageWrapper>
        <ExploreCategories />
        <HotPicks />
      </CommonPageWrapper>

      <OurClientSay />

      <CommonPageWrapper>
        {/* <HowWorks /> */}
        <BuyOrSell />
      </CommonPageWrapper>
    </div>
  );
};

export default Home;
