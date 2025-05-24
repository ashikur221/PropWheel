import { SlideLeft } from '@/animation/animate';
import BuyerDashboardCard from '@/components/buyerDashboard/BuyerDashboardCard';
import BuyerRecomendation from '@/components/buyerDashboard/BuyerRecomendation';
import BuyerSavedAds from '@/components/buyerDashboard/BuyerSavedAds';
import RecentMessage from '@/components/buyerDashboard/RecentMessage';
import SellerManageAds from '@/components/sellerDashboard/SellerManageAds';


import { motion } from "framer-motion";


const BuyerDashboard = () => {
    return (
        <div>
            <div className="">
                <div>
                    <motion.h3
                        variants={SlideLeft(0.2)}
                        initial="initial"
                        whileInView="animate"
                        className="text-[24px] font-medium text-Dark"
                    >
                        Welcome Back, John Smith
                    </motion.h3>
                    <p className="my-2 font-light">
                        Find your next perfect deal. Browse new listings or check your saved favorites!
                    </p>
                </div>
                <BuyerDashboardCard />
                <BuyerSavedAds />
                <div className="flex flex-col xl:flex-row my-5 gap-5">
                    <div className="xl:w-2/3">
                        <BuyerRecomendation />
                    </div>
                    <div className="xl:w-1/3">
                        <RecentMessage />
                    </div>
                </div>
            </div>

        </div>
    );
};

export default BuyerDashboard;