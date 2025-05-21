import SideBar from '@/shared/dashboard/SideBar';
import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { CustomAdsIcon, CustomDashboardIcon, CustomListingIcon, CustomMessageIcon, CustomSettingIcon } from '@/lib/CustomIconPackages';
import { FiMenu, FiX } from 'react-icons/fi';
import CommonNavbar from '@/shared/dashboard/CommonNavbar';
import Sidebar from '@/shared/dashboard/SideBar';

const SellerLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        handleResize();

        window.addEventListener('resize', handleResize);

        // clean up 
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const sidebar = [
        {
            id: 1,
            text: "Dashboard",
            path: "/seller-dashboard",
            icon: (active) => <CustomDashboardIcon active={active} />,
        },
        {
            id: 2,
            text: "My Ads",
            path: "/seller-dashboard/my-ads",
            icon: (active) => <CustomListingIcon active={active} />,
        },
       
        {
            id: 4,
            text: "Messages",
            path: "/seller-dashboard/seller-messages",
            icon: (active) => <CustomMessageIcon active={active} />,
        },
        {
            id: 5,
            text: "Settings",
            path: "/seller-dashboard/seller-settings",
            icon: (active) => <CustomSettingIcon active={active} />,
        },
    ];

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen)
    }

    return (
        <div className="flex h-screen bg-[#f2faff] min-h-screen w-full relative">
            {/* Mobile sidebar toogle button  */}
            {
                isMobile && (
                    <button
                        onClick={toggleSidebar}
                        className='md:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-white shadow-md'
                    >
                        {isSidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                    </button>
                )
            }

            {/* Sidebar hidden on mobile by default  */}
            <div className={`bg-white ${isMobile ?
                `fixed inset-y-0 left-0 z-40 w-[280px] transform ${isSidebarOpen ?
                    'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out` :
                'w-[350px]'}`}>
                <Sidebar setIsSidebarOpen={setIsSidebarOpen} sidebar={sidebar} />
            </div>

            {/* Overlay for mobile when sidebar is open  */}
            {
                isMobile && isSidebarOpen && (
                    <div className="fixed inset-0 bg-black/30 bg-opacity-50 z-30" onClick={toggleSidebar} />
                )
            }

            {/* Main content area  */}
            <div className={`flex-1 bg-dark flex flex-col overflow-auto custom-scrollbar ${isMobile && isSidebarOpen ? 'overflow-hidden' : ''}`}>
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

export default SellerLayout;