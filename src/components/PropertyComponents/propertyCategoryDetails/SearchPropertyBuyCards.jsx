import React, { useState, useEffect } from "react";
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
import { useAuth } from "@/hooks/useAuth";
import { usePropertyCategory, usePropertyTypes } from "@/hooks/propertyHooks/PropertyHooks";

const SearchPropertyBuyCards = ({
  data,
  onPageChange,
  onFilterChange,
  currentFilters,
  refetchAllProperties,
}) => {
  const { token } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const [openSections, setOpenSections] = useState({
    "Listing Type": false,
    "Furnished": false,
    Price: false,
  });

  const [isFeatureModal, setIsFeatureModal] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Newest");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { data: typeData } = usePropertyTypes();


  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleOptionSelect = (section, option) => {
    // Map UI section names to API filter keys
    const filterKeyMap = {
      "Listing Type": "listing_type",
      "Furnished": "furnished",
      "Status": "status",
      "Price": "price"
    };

    const filterKey = filterKeyMap[section];

    if (!filterKey) return;

    const newFilters = {
      ...currentFilters,
      [filterKey]: currentFilters[filterKey] === option ? "" : option,
    };

    onFilterChange(newFilters);
  };

  const handleSortSelect = (option) => {
    const sortMap = {

      "Price High to Low": "priceHighToLow",
      "Price Low to High": "priceLowToHigh",
      "Most Viewed": "mostViewed",
      "Last Update": "lastUpdate",
    };

    const newFilters = {
      ...currentFilters,
      sortBy: sortMap[option] || "",
    };

    setSelectedOption(option);
    setIsFeatureModal(false);
    onFilterChange(newFilters);
  };

  const clearAllSelections = () => {
    const resetFilters = {
      listing_type: '',
      apartment_type: '',
      category: '',
      price: '',
      sortBy: ''
    };

    onFilterChange(resetFilters);
  };

  const renderSection = (label, options) => {
    // Map UI section names to API filter keys
    const filterKeyMap = {
      "Listing Type": "listing_type",
      "Furnished": "furnished",
      "Status": "status",
      "Price": "price"
    };

    const filterKey = filterKeyMap[label];
    if (!filterKey) return null;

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
            {options && options.map((option, index) => (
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
    );
  };

  const sortOptions = [
    "Last Update",
    "Most Viewed",
    "Price High to Low",
    "Price Low to High",
  ];

  const saveAddsFunction = async (id, state) => {
    const token = getItem("token");
    if (!token) {
      toast.error("Please login first");
      navigate("/signin");
    }

    const payload = { itemId: id };
    const toastId = toast.loading(state ? "Removing..." : "Saving...");
    try {
      const res = state
        ? await axiosSecure.delete(`/property/save/${id}`)
        : await axiosSecure.post(`/property/save`, payload);

      if (res) {
        toast.success(res?.data?.message, { id: toastId });
        refetchAllProperties();
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message, { id: toastId });
    }
  };

  return (
    <div>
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
              {renderSection("Listing Type", ["buy", "rent"])}
              {renderSection(
                "Property Type",
                typeData?.map((item) => item?.title)
              )}
              {/* {renderSection(
                "Furnished", ["true", "false"]

              )} */}
              {renderSection(
                "Status", ["current", "sold"]

              )}
              {renderSection("Price", [
                "0-10000",
                "10001-20000",
                "20001+",
              ])}

              {/* <div className="flex justify-end px-2 mt-4">
                <button
                  className="px-2.5 text-sm cursor-pointer py-1 border border-Primary rounded-lg"
                  onClick={() => onFilterChange(currentFilters)}
                >
                  Apply
                </button>
              </div> */}
            </div>
          </div>
        </div>

        <div className="w-full lg:w-[56%]">
          {data?.properties?.length > 0 ? (
            data.properties.map((card, index) => (
              <div
                key={index}
                className="bg-[#F4F2F2] rounded-lg mb-6 overflow-hidden"
              >
                {card?.image_urls?.length > 0 && (
                  <img
                    className="w-full h-64 object-cover hover:scale-105 transform transition-all duration-300 ease-in-out"
                    src={card.image_urls[0]}
                    alt="property"
                  />
                )}

                <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
                  <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-10">
                      <h2 className="text-[#191919] text-lg font-medium">
                        {card?.headline}
                      </h2>
                      <h2 className="text-[#191919] text-lg font-medium">
                        ${card?.price?.toLocaleString()}
                      </h2>
                    </div>

                    <div className="flex items-center gap-4 font-light">
                      {token && (
                        <div
                          onClick={() => saveAddsFunction(card?._id, card?.isSaved)}
                          className={`flex items-center gap-0.5 cursor-pointer p-2 rounded-lg transform transition-all duration-300 ease-in-out ${card?.isSaved
                            ? "bg-Primary text-white"
                            : "border border-[#5A5C5F] hover:border-Primary"
                            }`}
                        >
                          <Bookmark size={20} />
                          <p>{card?.isSaved ? "Remove" : "Save"}</p>
                        </div>
                      )}

                      <div className="flex items-center gap-1.5">
                        <Camera size={20} />
                        <p>{card?.image_urls?.length || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="mt-2 flex items-center gap-4">
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Bed />
                        <p>{card?.bedrooms} Beds</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Bath />
                        <p>{card?.bathrooms} Baths</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <SQT />
                        <p>{card?.land_area} {card?.land_unit}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-5 my-4">
                    {/* <SellerContactPopup propertyData={card} /> */}
                    <Link to={`/ads-property-details/${card?._id}`}>
                      <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg [#191919] font-medium cursor-pointer border border-gray-300 hover:border-Primary">
                        View Details
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-500">No properties found matching your filters.</p>
            </div>
          )}

          {/* Pagination */}
          {data?.pagination && (
            <Pagination
              pagination={data.pagination}
              onPageChange={onPageChange}
            />
          )}
        </div>

        {/* Sort by filter */}
        <div className="w-full hidden sm:block lg:w-[15%]">
          <div className="relative">
            <div
              onClick={() => setIsFeatureModal((prev) => !prev)}
              className="flex justify-between items-center px-4.5 py-3 border border-[#E5E5E5] rounded-lg cursor-pointer"
            >
              <p className="font-light">
                Sort by:{" "}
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
                {sortOptions.map((option, index) => (
                  <div key={index}>
                    <p
                      onClick={() => handleSortSelect(option)}
                      className={`hover:text-[#1B1B1B] cursor-pointer ${selectedOption === option
                        ? "text-Primary font-medium"
                        : ""
                        }`}
                    >
                      {option}
                    </p>
                    {index !== sortOptions.length - 1 && (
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

export default SearchPropertyBuyCards;