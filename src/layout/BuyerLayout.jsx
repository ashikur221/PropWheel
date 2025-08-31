import {
  CustomAdsIcon,
  CustomDashboardIcon,
  CustomListingIcon,
  CustomMessageIcon,
  CustomSettingIcon,
} from "@/lib/CustomIconPackages";
import CommonNavbar from "@/shared/dashboard/CommonNavbar";
import SideBar from "@/shared/dashboard/SideBar";
import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi"; // Import hamburger and close icons

const BuyerLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // 768px is a common breakpoint for tablets
    };

    // Set initial value
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Clean up
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const sidebar = [
    {
      id: 1,
      text: "Dashboard",
      path: "/buyer-dashboard",
      exact: true,
      icon: (active) => <CustomDashboardIcon active={active} />,
    },
    {
      id: 2,
      text: "Browse Listings",
      path: "/buyer-dashboard/browse-listing",
      icon: (active) => <CustomListingIcon active={active} />,
      submenu: [
        {
          text: "All Vehicles",
          path: "/buyer-dashboard/browse-listing/my-vehicle",
        },
        {
          text: "All Properties",
          path: "/buyer-dashboard/browse-listing/my-property",
        },
      ],
    },
    {
      id: 3,
      text: "Saved Ads",
      path: "/buyer-dashboard/save-ads",
      icon: (active) => <CustomAdsIcon active={active} />,
      submenu: [
        {
          text: "Vehicles Ads",
          path: "/buyer-dashboard/save-ads/my-vehicle",
        },
        {
          text: "Properties Ads",
          path: "/buyer-dashboard/save-ads/my-property",
        },
      ],
    },
    {
      id: 4,
      text: "Messages",
      path: "/buyer-dashboard/buyer-messages",
      icon: (active) => <CustomMessageIcon active={active} />,
    },
    {
      id: 5,
      text: "Settings",
      path: "/buyer-dashboard/buyer-settings",
      icon: (active) => <CustomSettingIcon active={active} />,
    },
  ];

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-[#f2faff] min-h-screen w-full relative">
      {/* Mobile sidebar toggle button */}
      {isMobile && (
        <button
          onClick={toggleSidebar}
          className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-white shadow-md"
        >
          {isSidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      )}

      {/* Sidebar - hidden on mobile by default */}
      <div
        className={`bg-white ${
          isMobile
            ? `fixed inset-y-0 left-0 z-40 w-[280px]  transform ${
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
              } transition-transform duration-300 ease-in-out`
            : "xl:w-[350px] w-[260px]"
        }`}
      >
        <SideBar setIsSidebarOpen={setIsSidebarOpen} sidebar={sidebar} />
      </div>

      {/* Overlay for mobile when sidebar is open */}
      {isMobile && isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 bg-opacity-50 z-30"
          onClick={toggleSidebar}
        />
      )}

      {/* Main content area */}
      <div
        className={`flex-1 bg-dark flex flex-col overflow-auto custom-scrollbar ${
          isMobile && isSidebarOpen ? "overflow-hidden" : ""
        }`}
      >
        <div className="flex flex-col">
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
