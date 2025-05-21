import React from 'react';
import buycard from "@/assets/images/buycard.png";
import { ArrowLeft, ArrowRight, Bookmark, Camera, Eye, Mail } from 'lucide-react';

const ManageCard = ({ card }) => {
    return (
        <div

            className="bg-[#F4F2F2] rounded-lg mb-6 hover:scale-95 transform transition-all duration-300 ease-in-out"
        >
            <img className="w-full" src={card.image} alt="image" />
            <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
                <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
                    <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
                        {card.title}
                    </h2>
                    <div className="flex items-center gap-4 font-light">
                        <div className="flex items-center gap-0.5">
                            <Eye size={20} />
                            <p>{card?.views}</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Mail size={20} />
                            <p>{card?.mail}</p>
                        </div>
                    </div>
                </div>
                <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
                    {card.type}
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-5 my-4">
                    
                    <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg [#191919] font-medium">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    )
}


const ManageAdCard = () => {
    return (
        <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array(9)
                    .fill({
                        title: "2017 FTE 16 Pallet, Tri Zone, Tail gate",
                        type: "Refrigerated Trailer",
                        image: buycard,
                        views: 24,
                        mail: 12,
                    })
                    .map((card, index) => (
                        <ManageCard key={index} card={card} />
                    ))}


            </div>
            <div className="flex justify-center items-center gap-5 my-6">
                <div className="bg-Primary p-3.5 rounded-xl cursor-pointer">
                    <ArrowLeft className="text-[#FFF]" />
                </div>
                <div className="border border-Primary p-3 rounded-xl cursor-pointer">
                    <ArrowRight className="text-Primary" />
                </div>
            </div>
        </div>
    );
};

export default ManageAdCard;