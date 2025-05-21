import CommonNavbar from '@/shared/dashboard/CommonNavbar';
import SideBar from '@/shared/dashboard/SideBar';
import React from 'react';
import { Outlet } from 'react-router-dom';

const BuyerLayout = () => {

    const sideBar = [
        {
            id: 1,

            text: "Dashboard",
            path: "/dashboard",
            sublink: false,
        },
        {
            id: 2,

            text: "Invoices & Payments",
            path: "/dashboard/payment",
            sublink: false,
        },
        {
            id: 3,

            text: "Maintenance Requests",
            path: "/dashboard/maintanace-request",
            sublink: false,
        },
        {
            id: 4,

            text: "Violations & Compliance",
            path: "/dashboard/violation-compliance",
            sublink: false,
        },
        {
            id: 5,

            text: "Settings",
            path: "/dashboard/setting",
            sublink: false,
        },


    ]

    return (
        <div className="flex  h-screen min-h-screen w-full">
            <div className=" w-[350px] ">
                <SideBar sidebar={sideBar} />
            </div>
            <div className="flex-1 bg-dark  flex flex-col overflow-auto custom-scrollbar">
                <div className=" flex flex-col gap-10 py-6 ">
                    <CommonNavbar />
                    <div className="p-4">
                        <Outlet />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BuyerLayout;