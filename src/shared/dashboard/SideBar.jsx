import Title from "@/components/common/Title";
import { useAuth } from "@/hooks/useAuth";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import {
  CustomDashboardIcon,
  CustomLogoutIcon,
} from "@/lib/CustomIconPackages";
import { SearchIcon } from "lucide-react";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Sidebar = ({ sidebar, setIsSidebarOpen }) => {
  const location = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const handleLogout = async () => {
    const toastId = toast.loading("Signing out...");

    try {
      const res = await axiosSecure.post("/auth/logout");
      toast.success(res.data.message, { id: toastId });
      // removeItem('token');
      logout();
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message, { id: toastId });
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <div className="h-full py-6 bg-white backdrop-blur-md px-8 flex flex-col gap-8 shadow-md ">
        {/* Logo */}
        <div className="flex justify-center">
          {/* <img src={Logo} alt="Safe" className="h-12 object-contain" /> */}
          <Link to={'/'}>
            <Title className="text-Primary text-[32px] lg:text-[48px] font-semibold">
              Logo Here
            </Title>
          </Link>
        </div>

        <div className="flex flex-col gap-5">
          {/* Search Area */}
          <div className="p-2  w-full rounded-[10px] flex items-center gap-2 border border-[#D9D9D9] bg-white/5">
            <span className="text-Grey">
              <SearchIcon size={18} />
            </span>
            <input
              className="w-fit border-none text-black outline-none bg-transparent placeholder-secondary text-sm font-normal"
              placeholder="Search anything here..."
            />
          </div>

          <div className="mt-5">
            <p className="text-Grey text-sm my-3">NAVIGATION</p>
            {sidebar.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  onClick={() => setIsSidebarOpen(false)}
                  key={item.id}
                  to={item.path}
                  className={`flex font-opensans items-center gap-3 px-4 py-2 my-2 rounded-md font-medium transition-all ${active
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
            <div onClick={handleLogout} className="flex cursor-pointer items-center gap-3 px-4 cursor-pointer font-opensans py-5 border-t mt-5 text-gray-700 hover:text-red-600 transition">
              <span>
                <CustomLogoutIcon />
              </span>
              <p className="font-medium">Log Out</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
