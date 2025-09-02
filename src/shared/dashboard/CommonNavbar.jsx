import React from "react";
import { IoNotificationsSharp } from "react-icons/io5";
import { Link, useLocation } from "react-router-dom";
import Avatar from "@/assets/images/avatar.png";
import { CustomYellowBellIcon } from "@/lib/CustomIconPackages";
import Title from "@/components/common/Title";

const CommonNavbar = () => {

    const { pathname } = useLocation();

    return (
        <div className=" flex items-center justify-between w-full gap-6 sticky  py-2 px-4 bg-white shadow-md ">
            {/* Search Area */}
            <div className="p-4 max-w-[718px] ml-10 w-full rounded-[16px] flex items-center gap-2  bg-white/5">
                <p className="text-2xl font-bold">{pathname.split("/").includes("seller-dashboard") ? "Seller Dashboard" : "Buyer Dashboard"}</p>
            </div>

            {/* <div className=" flex items-center gap-4">
                <Link
                    to={`#`}
                    className=" p-3 flex cursor-pointer justify-center items-center rounded-[12px] border-[1px] bg-white border-[#E5E5E5]"
                >
                    <span>
                        <CustomYellowBellIcon/>
                    </span>
                </Link>
                
                <div className=" w-px h-[46px]  bg-[#E5E5E5]"></div>

                <div className=" w-[46px] h-[46px] aspect-square rounded-full border-[1px] border-[#E5E5E5] cursor-pointer">
                    <img
                        src={Avatar}
                        alt="image"
                        className=" w-fit h-full object-cover rounded-full"
                    />
                </div>
            </div> */}
        </div>
    );
};

export default CommonNavbar;
