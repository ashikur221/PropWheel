import BuyerDashboardCard from "@/components/buyerDashboard/BuyerDashboardCard";
import BuyerRecomendation from "@/components/buyerDashboard/BuyerRecomendation";
import BuyerSavedAds from "@/components/buyerDashboard/BuyerSavedAds";
import BuyerSavedPropertyAds from "@/components/buyerDashboard/BuyerSavedPropertyAds ";
import RecentMessage from "@/components/buyerDashboard/RecentMessage";
import { useAuth } from "@/hooks/useAuth";

const BuyerDashboard = () => {

  const { user } = useAuth();

  return (
    <div>
      <div className="">
        <div>
          <h3 className="text-[18px] md:text-[24px] font-medium text-Dark">
            Welcome Back, {user?.fullName}
          </h3>
          <p className="my-2 font-light">
            Find your next perfect deal. Browse new listings or check your saved
            favorites!
          </p>
        </div>
        <BuyerDashboardCard />
        <BuyerSavedAds />
        <BuyerSavedPropertyAds />
        <div className="flex flex-col xl:flex-row my-5 gap-5">
          <div className="xl:w-2/3">
            <BuyerRecomendation />
          </div>
          <div className="xl:w-1/3">{/* <RecentMessage /> */}</div>
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;
