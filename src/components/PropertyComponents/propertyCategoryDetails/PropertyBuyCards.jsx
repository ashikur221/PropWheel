import React, { useState } from "react";
import {
    ArrowLeft,
    ArrowRight,
    Bookmark,
    Camera,
    ChevronDown,
    ChevronRight,
    ChevronUp,
} from "lucide-react";
import useBrandData from "@/hooks/useBrandData";
import useMakeData from "@/hooks/useMakeData";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import SellerContactPopup from "@/pages/dashboardSide/buyerDashboard/SellerContactPopup";
import { getItem } from "@/lib/LocalStorage";
import Title from "@/components/common/Title";
import { ImageProvider2 } from "@/imageProvider/ImageProvider2";
import Pagination from "@/components/common/Pagination";
import { Bath, Bed, SQT } from "@/lib/CustomIconPackages";

const brandData = {
    "success": true,
    "message": "Brands fetched successfully",
    "code": 200,
    "data": [
        {
            "_id": "684a97e92eb20fc32b233d2b",
            "title": "Toyota3",
            "createdAt": "2025-06-12T09:03:37.058Z",
            "updatedAt": "2025-06-22T05:19:16.688Z"
        },
        {
            "_id": "684a97f32eb20fc32b233d2d",
            "title": "Honda",
            "createdAt": "2025-06-12T09:03:47.135Z",
            "updatedAt": "2025-06-12T09:03:47.135Z"
        },
        {
            "_id": "684a97fe2eb20fc32b233d2f",
            "title": "Tata",
            "createdAt": "2025-06-12T09:03:58.319Z",
            "updatedAt": "2025-06-12T09:03:58.319Z"
        },
        {
            "_id": "684a98052eb20fc32b233d31",
            "title": "Suzuki",
            "createdAt": "2025-06-12T09:04:05.081Z",
            "updatedAt": "2025-06-12T09:04:05.081Z"
        },
        {
            "_id": "6860cbe21a7f7e628ab46305",
            "title": "Samsung",
            "createdAt": "2025-06-29T05:15:14.833Z",
            "updatedAt": "2025-06-29T05:15:14.833Z"
        }
    ]
}
const makeData = {
    "success": true,
    "message": "Makes fetched successfully",
    "code": 200,
    "data": [
        {
            "_id": "684bb8b07407d0f286d1a45b",
            "name": "Toyota3",
            "createdAt": "2025-06-13T05:35:44.482Z",
            "updatedAt": "2025-06-22T05:44:06.711Z"
        },
        {
            "_id": "684bb8b87407d0f286d1a45d",
            "name": "Honda",
            "createdAt": "2025-06-13T05:35:52.434Z",
            "updatedAt": "2025-06-13T05:35:52.434Z"
        },
        {
            "_id": "684bb8c17407d0f286d1a45f",
            "name": "Suzuki",
            "createdAt": "2025-06-13T05:36:01.395Z",
            "updatedAt": "2025-06-13T05:36:01.395Z"
        }
    ]
}

const PropertyBuyCards = ({ data, onPageChange, onFilterChange, currentFilters, refetchAllVehicles }) => {


    console.log(data);



    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();

    // console.log(data);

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
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const [selectedOptions, setSelectedOptions] = useState({
        Category: "Trailers",
        Make: "",
        Brand: "",
        Price: "",
        Weight: "",
        Height: "",
    });

    const toggleSection = (section) => {
        setOpenSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };
    const handleOptionSelect = (section, option) => {

        const newFilters = {
            ...currentFilters,
            [section.toLowerCase()]: option === selectedOptions[section] ? '' : option
        };

        setSelectedOptions((prev) => ({
            ...prev,
            [section]: option === prev[section] ? '' : option
        }));
        onFilterChange(newFilters)
    };

    const handleSortSelect = (option) => {
        const sortMap = {
            'Newest': 'newest',
            'Price High to Low': 'priceHighToLow',
            'Price Low to High': 'priceLowToHigh',
            'Featured': 'featured',
            'Make (A-Z)': 'makeAsc',
            'Make (Z-A)': 'makeDesc',
            'Last Update': 'lastUpdated'
        };

        const newFilters = {
            ...currentFilters,
            sortBy: sortMap[option] || ''
        };

        setSelectedOption(option);
        setIsFeatureModal(false);
        onFilterChange(newFilters);
    }

    const clearAllSelections = () => {
        setSelectedOptions({
            Category: "",
            Make: "",
            Brand: "",
            Price: "",
            Weight: "",
            Height: "",
        });
        onFilterChange({
            keyword: '',
            subCategory: '',
            make: '',
            brand: '',
            price: '',
            weight: '',
            height: '',
            location: '',
            sortBy: ''
        });
    };


    const renderSection = (label, options) => {
        const filterKey = label.toLowerCase();
        return (
            <div className="my-6">
                {/* Header */}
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

                {/* Body */}
                {openSections[label] && (
                    <div className="ml-4 mt-3 p-2 px-4 border border-[#E5E5E5] rounded-lg text-sm space-y-3 font-light">
                        {options.map((option, index) => (
                            <p
                                key={index}
                                className={`cursor-pointer 

                ${currentFilters[filterKey] === option
                                        ? "text-Primary font-medium"
                                        : ""
                                    }`}

                                onClick={() => handleOptionSelect(label, option)}
                            >
                                {option}
                            </p>
                        ))}
                    </div>
                )}
            </div>
        )
    }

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

    // Update your sort options handler 
    const handleSelect = (option) => {
        handleSortSelect(option);
    };



    const saveAddsFunction = async (id, state) => {

        const token = getItem('token');
        if (!token) {
            toast.error('Please login first');
            navigate('/signin')
        }

        const payload = { vehicleId: id };
        const toastId = toast.loading(state ? "Removing..." : "Saving...");
        try {
            console.log('State', state)
            const res = state ? await axiosSecure.delete(`/save/${id}`) :
                await axiosSecure.post('/save', payload);
            // const res = await axiosSecure.delete(`/save`, payload);
            if (res) {
                toast.success(res?.data?.message, { id: toastId });
                refetchAllVehicles();
            }
        } catch (error) {
            console.log(error)
            toast.error(error?.response?.data?.message, { id: toastId });
        }
    }


    return (
        <div>
            <Title level="title48" className="mb-8">
                3,330 <span className="text-Primary">{data?.category}</span> for sale in
                Australia
            </Title>

            <div className="flex flex-col lg:flex-row justify-between gap-8">
                <div className="w-full lg:w-[26%]">
                    <div className="bg-[#F4F2F2] rounded-lg p-3">
                        {/* Header */}
                        <div className="flex justify-between items-center p-2">
                            <div className="flex items-center gap-3">
                                <img
                                    className="w-[22px] cursor-pointer"
                                    src={ImageProvider2.filterLogo}
                                    alt="icon"
                                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                                />
                                <h2 className="text-[#5A5C5F] font-medium">Refine Search</h2>
                            </div>
                            <button
                                className="text-[#5A5C5F] font-medium cursor-pointer hover:scale-105 transform transition-all duration-200 ease-in-out"
                                onClick={clearAllSelections}
                            >
                                Clear All
                            </button>
                        </div>

                        {/* Main filter body */}
                        <div
                            className={`bg-[#FFF] p-4 mt-5 mb-3 rounded-lg cursor-pointer transition-all duration-300 ease-in-out ${isSidebarOpen ? "block" : "hidden"
                                } sm:block`}
                        >
                            {/* {renderSection("Category", ["Car", "Bike", "Boat", "Trailers"])} */}
                            {renderSection(
                                "Make",
                                makeData?.data?.map((item) => item.name)
                            )}

                            {renderSection(
                                "Brand",
                                brandData?.data?.map((item) => item.title)
                            )}
                            {renderSection("Price", [
                                "$0 - $10,000",
                                "$10,001 - $20,000",
                                "$20,001+",
                            ])}
                            {renderSection("Weight", ["Light", "Medium", "Heavy"])}
                            {renderSection("Height", ["Short", "Average", "Tall"])}
                            <div className="flex justify-end px-2">
                                <button className="px-2.5 text-sm cursor-pointer  py-1 border border-Primary rounded-lg">
                                    Apply
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-full lg:w-[56%]">
                    {data?.vehicles
                        .map((card, index) => (
                            <div
                                key={index}
                                className="bg-[#F4F2F2] rounded-lg mb-6 overflow-hidden"
                            >
                                <img
                                    className="w-full  hover:scale-105 transform transition-all duration-300 ease-in-out"
                                    src={card?.imageUrls[0]}
                                    alt="image"
                                />
                                <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
                                    <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
                                        <div className="flex gap-10">
                                            <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
                                                {card?.title}
                                            </h2>
                                            <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
                                                ${card?.price}
                                            </h2>
                                        </div>

                                        <div className="flex items-center gap-4 font-light">
                                            <div onClick={() => saveAddsFunction(card?._id, card?.isSaved)} className={`flex items-center gap-0.5 cursor-pointer  ${card?.isSaved ? "bg-Primary text-white" : "border-[#5A5C5F]"} hover:border-Primary rounded-lg p-2 transform transition-all duration-300 ease-in-out`}>
                                                <Bookmark size={20} />
                                                <p className="">{card?.isSaved ? "Remove" : "Save"}</p>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Camera size={20} />
                                                <p>{card?.imageUrls?.length}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-4">

                                        <div className="mt-2 flex items-center gap-4">
                                            <div className="flex items-center gap-1 text-sm text-gray-500">
                                                <Bed />
                                                <p>3 Beds</p>
                                            </div>
                                            <div className="flex items-center gap-1 text-sm text-gray-500">
                                                <Bath />
                                                <p>4 Baths</p>
                                            </div>
                                            <div className="flex items-center gap-1 text-sm text-gray-500">
                                                <SQT />
                                                <p>5 sqft</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row items-center gap-5 my-4">
                                        <SellerContactPopup vehicleData={card} />
                                        <Link to={`/ads-view-details/${card?._id}`}>

                                            <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg [#191919] font-medium cursor-pointer">
                                                View Details
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}


                    {/* pagination code  */}

                    <Pagination
                        pagination={data?.pagination}
                        onPageChange={onPageChange}
                    />
                </div>

                {/* sort by filter  */}
                <div className="w-full hidden sm:block lg:w-[15%]">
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
                                            className={`hover:text-[#1B1B1B] cursor-pointer ${selectedOption === option ? "text-Primary font-medium" : ""}`}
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

export default PropertyBuyCards;