import Button from "@/components/common/Button";
import React from "react";
import { FaSearch } from "react-icons/fa";

const SellerMessages = () => {
  return (
    <div className="m-3">
      <h3 className="text-[24px] font-medium text-Dark ">Messages</h3>

      <div className="bg-[#F9F9F9] rounded-lg p-5 my-4 h-[865px] flex justify-between">
        <div className="w-full md:w-2/6">
          <div className="relative w-full max-w-md">
            <FaSearch
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2.5 rounded-[10px] border border-gray-300 focus:outline-none"
            />
          </div>
        </div>
        <div className="w-full md:flex-1 bg-[#F2FAFF] rounded-lg p-4">
          <p>Rida Anam</p>
        </div>
      </div>
    </div>
  );
};

export default SellerMessages;
