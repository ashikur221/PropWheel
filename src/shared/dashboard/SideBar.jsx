import React, { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { OverlayPanel } from "primereact/overlaypanel";

import { MdKeyboardArrowDown } from "react-icons/md";
import Title from "@/components/common/Title";
import { SearchIcon } from "lucide-react";

const SideBar = ({ sidebar }) => {

    console.log(sidebar)
    const op = useRef(null);
    const location = useLocation();
    const [activeParentIndex, setActiveParentIndex] = useState(null);

    const toggleOverlay = (e, index) => {
        if (activeParentIndex === index) {
            op.current?.hide();
            setActiveParentIndex(null);
        } else {
            op.current?.show(e);
            setActiveParentIndex(index);
        }
    };

    const isActive = (path) => location.pathname === path;

    return (
        <div className="h-full py-6 bg-[#F2F8FF] backdrop-blur-md px-8 flex flex-col gap-8 shadow-md ">
            {/* Logo */}
            <div className="flex justify-center">
                {/* <img src={Logo} alt="Safe" className="h-12 object-contain" /> */}
                <Title level="title48" className="text-Primary">Logo Here</Title>
            </div>



            {/* Navigation Links */}
            <div className="flex flex-col gap-3">
                {/* Search Area */}
                <div className="p-2  w-full rounded-[10px] flex items-center gap-2 border border-[#D9D9D9] bg-white/5">
                    <span className="text-Grey">
                        <SearchIcon />
                    </span>
                    <input
                        className=" w-fit border-none text-black outline-none bg-transparent placeholder-secondary text-sm font-normal"
                        placeholder="Search anything here..."
                    />
                </div>
                {sidebar?.map((item, index) =>
                    !item?.sublink ? (
                        <Link
                            key={index}
                            to={item?.path}
                            onClick={() => setActiveParentIndex(null)}
                            className={`flex items-center gap-3 px-4 py-2 rounded-lg text-base font-medium transition-colors duration-200 ${isActive(item?.path)
                                ? "bg-[#253E8E] text-white"
                                : "text-gray-700 hover:bg-[#E3ECFF] hover:text-[#253E8E]"
                                }`}
                        >
                            <span className="text-lg">{item?.icon}</span>
                            {item?.text}
                        </Link>
                    ) : (
                        <Link to={item?.path} key={index}>
                            <div
                                className={`flex items-center justify-between px-4 py-2 cursor-pointer w-full rounded-lg transition-all duration-200 ${activeParentIndex === index
                                    ? "bg-[#253E8E] text-white"
                                    : "text-gray-700 hover:bg-[#E3ECFF] hover:text-[#253E8E]"
                                    }`}
                                onClick={(e) => toggleOverlay(e, index)}
                            >
                                <div className="flex items-center gap-3">
                                    <span
                                        className={`text-lg ${activeParentIndex === index ? "text-white" : ""
                                            }`}
                                    >
                                        {item?.icon}
                                    </span>
                                    <p className="font-medium">{item?.text}</p>
                                </div>
                                <span
                                    className={`transform transition-transform duration-300 ${activeParentIndex === index
                                        ? "rotate-180 text-white"
                                        : "rotate-0"
                                        }`}
                                >
                                    <span
                                        className={`${activeParentIndex === index ? "text-white" : ""
                                            }`}
                                    >
                                        <MdKeyboardArrowDown size={20} />
                                    </span>
                                </span>
                            </div>

                            <OverlayPanel ref={op} className="w-[300px]">
                                <div className="flex flex-col gap-3 w-full">
                                    {item?.sublink?.map((value, subIndex) => (
                                        <Link
                                            key={subIndex}
                                            to={value?.path}
                                            className={`block px-4 py-2 rounded-md transition-all ${isActive(value?.path)
                                                ? "text-black font-medium "
                                                : "text-[#5A5C5F] font-normal hover:bg-[#F0F4FF]"
                                                }`}
                                            onClick={() => {
                                                op.current?.hide();
                                                setActiveParentIndex(null);
                                            }}
                                        >
                                            {value?.text}
                                        </Link>
                                    ))}
                                </div>
                            </OverlayPanel>
                        </Link>
                    )
                )}

                {/* Logout */}
                {/* <div className="flex items-center gap-3 px-4 cursor-pointer text-gray-700 hover:text-red-600 transition">
                    <span>
                        <Logout />
                    </span>
                    <p className="font-medium">Log Out</p>
                </div> */}
            </div>
        </div>
    );
};

export default SideBar;
