import { imageProvider } from "@/imageProvider/ImageProvider";
import { Camera, ChevronLeft } from "lucide-react";
import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

const SellerMessage = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const chats = [
    { name: "Jhon Smith", message: "If the super sale starts", time: "7 min" },
    { name: "Jhon Smith", message: "If the super sale starts", time: "7 min" },
    { name: "Jhon Smith", message: "If the super sale starts", time: "7 min" },
    { name: "Jhon Smith", message: "If the super sale starts", time: "7 min" },
  ];

  return (
    <div>
      <div className="bg-[#F9F9F9] rounded-lg p-5 my-4 min-h-[915px] flex justify-between">
        <div className="w-full md:w-2/6">
          <div className="relative w-full max-w-md mb-12">
            <FaSearch
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-[#FFF] pl-10 pr-4 py-3 font-light rounded-[12px]  focus:outline-none"
            />
          </div>
          <div>
            {chats.map((chat, index) => (
              <div
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-full max-w-md flex justify-between  p-5 my-3 rounded-lg cursor-pointer transition-all duration-300 ${
                  activeIndex === index ? "bg-[#F2F8FF]" : "bg-[#FFF]"
                }`}
              >
                <div className="flex items-center gap-5">
                  <img src={imageProvider.message} alt="icon" />
                  <div>
                    <h2 className="text-[16px] font-medium mb-1 text-Dark">
                      {chat.name}
                    </h2>
                    <p className="text-[14px] font-light">{chat.message}</p>
                  </div>
                </div>

                <div className="text-right space-y-2">
                  <p className="text-[#6B6B6B]">{chat.time}</p>
                  {activeIndex === index && (
                    <img className="ml-4" src={imageProvider.star} alt="star" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* message */}
        <div className="w-full md:flex-1 bg-[#F2FAFF] rounded-lg p-6 flex flex-col space-y-4 min-h-[860px] mb-6 ">
          {/* Header */}
          <div className="flex items-center space-x-2">
            <ChevronLeft size={18} className="text-[#5A5C5F]" />
            <img src={imageProvider.women} alt="women" />
            <div>
              <p className="font-semibold">Rida Anam</p>
              <p className="text-sm text-gray-500 font-light">
                Active 30 minutes ago
              </p>
            </div>
          </div>

          {/* Date Divider */}
          <div className="flex justify-center">
            <span className="text-gray-400 text-sm">12 Dec 2024</span>
          </div>

          {/* Message Left (Other user) */}
          <div className="flex items-start space-x-2">
            <img src={imageProvider.man1} alt="man" />
            <div>
              <div className="bg-white rounded-lg p-3 shadow-sm max-w-md">
                <p className="text-gray-800 font-light">
                  We should catch up soon!
                </p>
              </div>
              <span className="text-xs text-gray-500 ml-1">14:37</span>
            </div>
          </div>

          {/* Message Right (You) */}
          <div className="flex items-start justify-end space-x-2">
            <div className="text-right">
              <div className="bg-Primary text-white rounded-lg p-3 shadow-sm max-w-md">
                <p className="font-light">We should catch up soon!</p>
              </div>
              <span className="text-xs text-gray-500 mr-1">14:37</span>
            </div>
            <img src={imageProvider.man1} alt="man" />
          </div>

          {/* Longer Message (Left) */}
          <div className="flex items-start space-x-2">
            <img src={imageProvider.man1} alt="man" />
            <div>
              <div className="bg-white rounded-lg p-3 shadow-sm max-w-md">
                <p className="text-gray-800 font-light">
                  Amet minim mollit non deserunt ullamco est sit aliqua dolor do
                  amet sint. Velit officia consequat duis enim velit mollit.
                  Exercitation veniam consequat sunt nostrud amet.cccc
                </p>
              </div>
              <span className="text-xs text-gray-500 ml-1">14:37</span>
            </div>
          </div>

          {/* Longer Message (Right) */}
          <div className="flex items-start justify-end space-x-2">
            <div className="text-right">
              <div className="bg-Primary text-white rounded-lg p-3 shadow-sm max-w-md">
                <p className="font-light">
                  Amet minim mollit non deserunt ullamco est sit aliqua dolor do
                  amet sint. Velit officia consequat duis enim velit mollit.
                  Exercitation veniam consequat sunt nostrud amet.cccc
                </p>
              </div>
              <span className="text-xs text-gray-500 mr-1">14:37</span>
            </div>
            <img src={imageProvider.man1} alt="man" />
          </div>

          {/* Date Divider */}
          <div className="flex justify-center">
            <span className="text-gray-400 text-sm">Today</span>
          </div>

          {/* Repeat sample message */}
          <div className="flex items-start space-x-2">
            <img src={imageProvider.man1} alt="man" />
            <div>
              <div className="bg-white rounded-lg p-3 shadow-sm max-w-md">
                <p className="text-gray-800 font-light">
                  We should catch up soon!
                </p>
              </div>
              <span className="text-xs text-gray-500 ml-1">14:37</span>
            </div>
          </div>

          <div className="flex items-start justify-end space-x-2">
            <div className="text-right">
              <div className="bg-Primary text-white rounded-lg p-3 shadow-sm max-w-md">
                <p className="font-light">We should catch up soon!</p>
              </div>
              <span className="text-xs text-gray-500 mr-1">14:37</span>
            </div>
            <img src={imageProvider.man1} alt="man" />
          </div>

          {/* Message Input Area */}

          <div className="flex items-center space-x-3 mb-4">
            <Camera size={18} className="text-[#5A5C5F]" />
            <img src={imageProvider.link} alt="icon" />
            <div className="w-full flex-1 flex items-center bg-white border border-[#FEAA65] rounded-3xl px-4 py-2">
              <input
                type="text"
                placeholder="Write your message"
                className="flex-1 text-sm bg-transparent focus:outline-none"
              />
              <span className="ml-2 cursor-pointer">😊</span>
            </div>

            <img
              className="w-[22px] mb-1"
              src={imageProvider.send}
              alt="send icon"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerMessage;
