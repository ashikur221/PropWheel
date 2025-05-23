import { SlideLeft } from '@/animation/animate';
import BuyerDashboardCard from '@/components/buyerDashboard/BuyerDashboardCard';
import BuyerSavedAds from '@/components/buyerDashboard/BuyerSavedAds';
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
                <BuyerSavedAds/>
            </div>

        </div>
    );
};

export default BuyerDashboard;