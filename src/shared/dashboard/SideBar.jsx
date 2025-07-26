import Title from "@/components/common/Title";
import { useAuth } from "@/hooks/useAuth";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import {
  CustomDashboardIcon,
  CustomLogoutIcon,
  CustomListingIcon,
} from "@/lib/CustomIconPackages";
import { SearchIcon } from "lucide-react";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const Sidebar = ({ sidebar, setIsSidebarOpen }) => {
  const location = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const [openSubmenuId, setOpenSubmenuId] = useState(null);

  const handleLogout = async () => {
    const toastId = toast.loading("Signing out...");
    try {
      const res = await axiosSecure.post("/auth/logout");
      toast.success(res.data.message, { id: toastId });
      logout();
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Logout failed", {
        id: toastId,
      });
    }
  };

  const isActive = (path, exact = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path) && path !== "/seller-dashboard";
  };

  return (
    <div className="h-full py-6 bg-white backdrop-blur-md px-8 flex flex-col gap-8 shadow-md">
      {/* Logo */}
      <div className="flex justify-center">
        <Link to={"/"}>
          <Title className="text-Primary text-[32px] lg:text-[48px] font-semibold">
            Logo Here
          </Title>
        </Link>
      </div>

      <div className="flex flex-col gap-5">
        {/* Search */}
        <div className="p-2 w-full rounded-[10px] flex items-center gap-2 border border-[#D9D9D9] bg-white/5">
          <span className="text-Grey">
            <SearchIcon size={18} />
          </span>
          <input
            className="w-fit border-none text-black outline-none bg-transparent placeholder-secondary text-sm font-normal"
            placeholder="Search anything here..."
          />
        </div>

        {/* Navigation */}
        <div className="mt-5">
          <p className="text-Grey text-sm my-3">NAVIGATION</p>

          {sidebar.map((item) => {
            const active = isActive(item.path, item.exact);

            if (item.submenu) {
              const isParentActive = item.submenu.some((sub) =>
                isActive(sub.path)
              );
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setOpenSubmenuId(item.id)}
                  onMouseLeave={() => setOpenSubmenuId(null)}
                >
                  <div
                    className={`flex font-opensans items-center gap-3 px-4 py-2 my-2 rounded-md font-medium transition-all cursor-pointer ${
                      isParentActive
                        ? "bg-[#f2faff] text-black"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {item.icon(isParentActive)}
                    {item.text}
                  </div>

                  {openSubmenuId === item.id && (
                    <div className="ml-6 mt-1 space-y-1">
                      {item.submenu.map((sub, index) => (
                        <Link
                          key={index}
                          to={sub.path}
                          onClick={() => setIsSidebarOpen(false)}
                          className={`block px-3 py-2.5 rounded-md text-sm font-medium transition duration-200 ease-in-out ${
                            isActive(sub.path)
                              ? "bg-orange-100 text-black"
                              : "text-gray-700 hover:bg-gray-100"
                          }`}
                        >
                          {sub.text}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex font-opensans items-center gap-3 px-4 py-2 my-2 rounded-md font-medium transition-all ${
                  active
                    ? "bg-[#f2faff] text-black"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item.icon(active)}
                {item.text}
              </Link>
            );
          })}

          {/* Logout */}
          <div
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 cursor-pointer font-opensans py-5 border-t mt-5 text-gray-700 hover:text-red-600 transition"
          >
            <span>
              <CustomLogoutIcon />
            </span>
            <p className="font-medium">Log Out</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
