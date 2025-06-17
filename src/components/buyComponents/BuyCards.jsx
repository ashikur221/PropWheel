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
import useBrandData from "@/hooks/useBrandData";
import useMakeData from "@/hooks/useMakeData";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import toast from "react-hot-toast";

const BuyCards = ({ data }) => {
  const { data: brandData } = useBrandData({});
  const { data: makeData } = useMakeData({});
  const axiosSecure = useAxiosSecure();

  console.log(data);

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
    setSelectedOptions((prev) => ({
      ...prev,
      [section]: option,
    }));
  };

  const renderSection = (label, options) => (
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
              className={`cursor-pointer ${selectedOptions[label] === option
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

  const clearAllSelections = () => {
    setSelectedOptions({
      Category: "",
      Make: "",
      Brand: "",
      Price: "",
      Weight: "",
      Height: "",
    });
  };

  const saveAddsFunction = async (id) => {
    const payload = { vehicleId: id };
    const toastId = toast.loading("Saving...");
    try {
      const res = await axiosSecure.post('/save', payload);
      if (res) {
        toast.success("Saved", { id: toastId });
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
                  src={filtterLogo}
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
              {renderSection("Category", ["Car", "Bike", "Boat", "Trailers"])}
              {renderSection(
                "Make",
                makeData?.map((item) => item.name)
              )}

              {renderSection(
                "Brand",
                brandData?.map((item) => item.title)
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
                    <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
                      {card?.title}
                    </h2>
                    <div className="flex items-center gap-4 font-light">
                      <div onClick={() => saveAddsFunction(card?._id)} className="flex items-center gap-0.5 cursor-pointer hover:border hover:border-Primary rounded-lg p-1 transform transition-all duration-300 ease-in-out">
                        <Bookmark size={20} />
                        <p>Save</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Camera size={20} />
                        <p>{card?.imageUrls?.length}</p>
                      </div>
                    </div>
                  </div>
                  <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
                    {card?.category?.name}
                  </p>
                  <div className="flex flex-col sm:flex-row items-center gap-5 my-4">
                    <button className="py-[10px] px-[16px] bg-Primary rounded-lg text-[#FFF] text-[14px] font-medium cursor-pointer">
                      Contact Seller
                    </button>
                    <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg [#191919] font-medium cursor-pointer">
                      View Details
                    </button>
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

export default BuyCards;
