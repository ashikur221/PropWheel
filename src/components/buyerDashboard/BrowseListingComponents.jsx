import React, { useState } from "react";
import Title from "../common/Title";
import filtterLogo from "../../assets/logo/filtter.png";
import buycard from "../../assets/images/buycard.png";
import {
    ArrowLeft,
    ArrowRight,
    Bookmark,
    Camera,
    ChevronDown,
    ChevronRight,
    ChevronUp,
} from "lucide-react";
import { Link } from "react-router-dom";

const BrowseListingComponents = ({ data }) => {

    const [openSections, setOpenSections] = useState({
        Category: false,
        Make: false,
        Brand: false,
        Price: false,
        Weight: false,
        Height: false,
    });

    const [isFeatureModal, setIsFeatureModal] = useState(false);
    const [selectedOption, setSelectedOption] = useState("Feature");

    const toggleSection = (section) => {
        setOpenSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    const renderSection = (label, content) => (
        <div className="my-6">
            {/* Section header */}
            <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => toggleSection(label)}
            >
                <h4 className="text-[#191919] font-light">{label}</h4>
                {openSections[label] ? (
                    <ChevronDown size={18} />
                ) : (
                    <ChevronRight size={18} />
                )}
            </div>

            {/* Section content */}
            {openSections[label] && (
                <div className="ml-4 mt-3 p-2 px-4 border border-[#E5E5E5] rounded-lg text-sm space-y-3 font-light">
                    {content}
                </div>
            )}
        </div>
    );

    const options = [
        "Newest",
        "Price High to Low",
        "Price Low to High",
        "Featured",
        "Year mood (Price High to Low)",
        "Year mood (Price Low to High)",
        "Make (A-Z)",
        "Make (Z-A)",
        "Last Update",
    ];

    const handleSelect = (option) => {
        setSelectedOption(option);
        setIsFeatureModal(false);
    };

    return (
        <div>
            <Title level="title24" className="mb-8">
                3,330 <span className="text-Primary">Trailers</span> for sale in
                Australia
            </Title>

            <div className="flex flex-col lg:flex-row justify-between gap-8 ">
                <div className="w-full lg:w-[26%] ">
                    <div className="bg-white rounded-lg p-3">
                        <div className="flex justify-between item py-2">
                            <div className="flex items-center gap-3">
                                <img src={filtterLogo} alt="icon" />
                                <h2 className="text-[#5A5C5F] font-medium">Refine Search</h2>
                            </div>
                            <p className="text-[#5A5C5F] font-medium">Clear All</p>
                        </div>
                        <div className="bg-[#FFF] p-4 mt-5 mb-3 rounded-lg cursor-pointer">
                            {renderSection(
                                "Category",
                                <>
                                    <p>Car</p>
                                    <p>Bike</p>
                                    <p>Boat</p>
                                    <p className="font-normal">Trailers</p>
                                </>
                            )}

                            {renderSection(
                                "Make",
                                <>
                                    <p>Toyota</p>
                                    <p>Ford</p>
                                    <p>Tesla</p>
                                </>
                            )}

                            {renderSection(
                                "Brand",
                                <>
                                    <p>Honda</p>
                                    <p>BMW</p>
                                    <p>Chevrolet</p>
                                </>
                            )}

                            {renderSection(
                                "Price",
                                <>
                                    <p>$0 - $10,000</p>
                                    <p>$10,001 - $20,000</p>
                                    <p>$20,001+</p>
                                </>
                            )}

                            {renderSection(
                                "Weight",
                                <>
                                    <p>Light</p>
                                    <p>Medium</p>
                                    <p>Heavy</p>
                                </>
                            )}

                            {renderSection(
                                "Height",
                                <>
                                    <p>Short</p>
                                    <p>Average</p>
                                    <p>Tall</p>
                                </>
                            )}
                        </div>
                    </div>
                </div>
                <div className="w-full lg:w-[56%]">
                    {Array(8)
                        .fill({
                            title: "2017 FTE 16 Pallet, Tri Zone, Tail gate",
                            type: "Refrigerated Trailer",
                            image: buycard,
                            saves: "Save",
                            photos: 24,
                        })
                        .map((card, index) => (
                            <div
                                key={index}
                                className="bg-[#F4F2F2] rounded-lg mb-6 overflow-hidden hover:scale-95 transform transition-all duration-300 ease-in-out"
                            >
                                <img
                                    className="w-full hover:scale-105 transform transition-all duration-300 ease-in-out"
                                    src={card.image}
                                    alt="image"
                                />
                                <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
                                    <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
                                        <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
                                            {card.title}
                                        </h2>
                                        <div className="flex items-center gap-4 font-light">
                                            <div className="flex items-center gap-0.5">
                                                <Bookmark size={20} />
                                                <p>{card.saves}</p>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Camera size={20} />
                                                <p>{card.photos}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
                                        {card.type}
                                    </p>
                                    <div className="flex flex-col sm:flex-row items-center gap-5 my-4">
                                        <Link to={'/buyer-dashboard/contact-seller'}>
                                            <button className="py-[10px] px-[16px] bg-Primary rounded-lg text-[#FFF] text-[14px] font-medium cursor-pointer">
                                                Contact Seller
                                            </button>
                                        </Link>
                                        <Link to={'/buyer-dashboard/ads-view-details'}>
                                            <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg [#191919] font-medium cursor-pointer">
                                                View Details
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}

                    <div className="flex justify-center items-center gap-5 my-6">
                        <div className="bg-Primary p-3.5 rounded-xl">
                            <ArrowLeft className="text-[#FFF]" />
                        </div>
                        <div className="border border-Primary p-3 rounded-xl">
                            <ArrowRight className="text-Primary" />
                        </div>
                    </div>
                </div>

                <div className="w-full lg:w-[15%]">
                    <div className="relative">
                        <div
                            onClick={() => setIsFeatureModal((prev) => !prev)}
                            className="flex justify-between items-center px-4.5 py-3 border border-[#E5E5E5] rounded-lg cursor-pointer"
                        >
                            <p className="font-light">
                                Sort by :{" "}
                                <span className="text-[#1B1B1B] font-medium">
                                    {selectedOption}
                                </span>
                            </p>
                            {isFeatureModal ? (
                                <ChevronUp size={20} />
                            ) : (
                                <ChevronDown size={20} />
                            )}
                        </div>

                        {isFeatureModal && (
                            <div className="absolute left-0 w-full bg-[#FFFFFF] px-5 py-4 mt-2 rounded-lg shadow-md text-[14px] font-light space-y-3 z-50">
                                {options.map((option, index) => (
                                    <div key={index}>
                                        <p
                                            onClick={() => handleSelect(option)}
                                            className="hover:text-[#1B1B1B] cursor-pointer"
                                        >
                                            {option}
                                        </p>
                                        {index !== options.length - 1 && (
                                            <hr className="text-[#E5E5E5]" />
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BrowseListingComponents;