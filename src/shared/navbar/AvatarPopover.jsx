import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { LogOut, User, Settings } from "lucide-react";
import { getItem, removeItem } from "@/lib/LocalStorage";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import toast from "react-hot-toast";
import { useAuth } from "@/hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";

export default function AvatarPopover() {
  const { logout, profile } = useAuth();
  const navigate = useNavigate();

  const role = getItem("userRole");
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

  // console.log(profile)

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" className="p-0 rounded-full">
          <Avatar className="w-10 h-10">
            <AvatarImage
              src={
                profile?.avatar !== null
                  ? profile?.avatar
                  : "https://github.com/shadcn.png"
              }
              alt="@shadcn"
            />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-56 p-2">
        <div className="text-center mb-2">
          <p className="font-semibold text-sm">{profile?.fullName}</p>
          <p className="text-xs text-muted-foreground"></p>
        </div>
        <div className="flex flex-col gap-1">
          {/* <Link to={"/manage-profile"}>
            <Button variant="ghost" className="w-full justify-start text-sm">
              <User className="mr-2 h-4 w-4" /> Profile
            </Button>
          </Link> */}

          {["seller", "buyer"].includes(role) && (
            <Link to={`/${role}-dashboard`}>
              <Button variant="ghost" className="w-full justify-start text-sm">
                <MdOutlineSpaceDashboard className="mr-2 h-4 w-4" />
                {role.charAt(0).toUpperCase() + role.slice(1)} Dashboard
              </Button>
            </Link>
          )}

          {["admin"].includes(role) && (
            ["buyer", "seller"]?.map(item => <Link to={`/${item}-dashboard`}>
              <Button variant="ghost" className="w-full justify-start text-sm">
                <MdOutlineSpaceDashboard className="mr-2 h-4 w-4" />
                {item.charAt(0).toUpperCase() + item.slice(1)} Dashboard
              </Button>
            </Link>)
          )}


          {/* <Link to={`/buyer-dashboard/${role}-settings`}>
            <Button variant="ghost" className="w-full justify-start text-sm">
              <Settings className="mr-2 h-4 w-4" /> Settings
            </Button>
          </Link> */}
          <Button
            onClick={handleLogout}
            variant="ghost"
            className="w-full justify-start text-sm text-red-500 hover:bg-red-50"
          >
            <LogOut className="mr-2 h-4 w-4" /> Logout
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
