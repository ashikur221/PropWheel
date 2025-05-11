import Banner from "@/components/homeComponents/Banner";
import BuyOrSell from "@/components/homeComponents/BuyOrSell";
import ExploreCategories from "@/components/homeComponents/ExploreCategories";
import HotPicks from "@/components/homeComponents/HotPicks";
import HowWorks from "@/components/homeComponents/HowWorks";
import OurClientSay from "@/components/homeComponents/OurClientSay";
import React from "react";

const Home = () => {
  return <div className="space-y-[100px]">
    <Banner />
    <ExploreCategories />
    <HotPicks />
    <OurClientSay />
    <HowWorks />
    <BuyOrSell />
  </div>;
};

export default Home;
