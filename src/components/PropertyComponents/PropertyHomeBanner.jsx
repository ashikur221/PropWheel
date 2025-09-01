/* eslint-disable no-unused-vars */
import { imageProvider } from "@/imageProvider/ImageProvider";
import React, { useState } from "react";
import Title from "../common/Title";
import { motion } from "framer-motion";
import { slideInBottom } from "@/animation/animate";
import { useHomeHero } from "@/hooks/propertyHooks/CMSHooks";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const PropertyHomeBanner = () => {
  const [activeTab, setActiveTab] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const navigate = useNavigate();
  const tabs = [

    {
      label: "All",
      value: ""
    },
    {
      label: "For Sale",
      value: "sale"
    },
    {
      label: "For Rent",
      value: "rent"
    }
  ];

  const { data, isLoading } = useHomeHero();

  // Handle search functionality
  const handleSearch = () => {
    if (searchInput === "") {
      toast.error('Please enter a keyword');
      return;
    }
    console.log("Search Input:", searchInput);
    console.log("Active Tab:", activeTab);
    navigate('/property-layout/property-search-result', { state: { keyword: searchInput, listing_type: activeTab } });
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // console.log(data);

  return (
    <section className="relative w-full section-padding-x h-[350px] md:h-screen overflow-hidden">
      <img
        src={data?.backgroundContent}
        alt="Banner"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />

      {/* Text Content */}
      <div className="relative z-20 h-full flex flex-col justify-center items-center gap-4 text-white">
        <div className="text-center hidden md:block">
          <motion.h1
            variants={slideInBottom}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-xl md:text-2xl font-semibold"
            dangerouslySetInnerHTML={{ __html: data?.subtitle }}
          >

          </motion.h1>
          <motion.div
            variants={slideInBottom}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="text-white my-2 text-2xl md:text-6xl font-bold" dangerouslySetInnerHTML={{ __html: data?.title }}>

            </p>
          </motion.div>
          <motion.h2
            variants={slideInBottom}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-lg md:text-xl font-medium"
            dangerouslySetInnerHTML={{ __html: data?.description }}
          >

          </motion.h2>
        </div>


        {/* Tabs and Search Bar */}
        <motion.div
          variants={slideInBottom}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-6 w-full max-w-3xl flex flex-col px-4"
        >
          {/* Tabs */}
          <div className="flex justify-center gap-x-2 bg-white rounded-t-lg p-3 overflow-hidden text-sm md:text-base border-b w-[80%] lg:w-[42%]">
            {tabs.map((tab, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(tab.value)}
                className={`px-4 pb-2 font-medium text-black transition-all duration-300 ease-in-out border-b-2 ${activeTab === tab.value
                  ? "border-black"
                  : "border-transparent hover:border-gray-300"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="bg-white rounded-b-lg rounded-tr-lg flex items-center px-6 py-4 shadow-md">
            <span className="text-gray-400 mr-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1012 19.5a7.5 7.5 0 004.65-1.65z"
                />
              </svg>
            </span>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter an address, suburb, postcode or state"
              className="w-full outline-none text-[15px] bg-gray-100 text-black p-3 rounded-lg"
            />
            <button
              onClick={handleSearch}
              className="ml-2 bg-Primary text-white p-3 rounded-lg transition hover:bg-Primary/90"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1012 19.5a7.5 7.5 0 004.65-1.65z"
                />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PropertyHomeBanner;
