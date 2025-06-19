// SecurityForm.jsx
import { useAuth } from "@/hooks/useAuth";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function BuyerSecurityForm() {
    const axiosSecure = useAxiosSecure();
    const { logout } = useAuth();
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const [showPassword, setShowPassword] = useState(false);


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


    const onSubmit = async (data) => {
        const toastId = toast.loading("Updating...");;

        const payload = {
            newPassword: data.newPassword,
            currentPassword: data.currentPassword,
        }
        console.log(payload);
        try {
            const res = await axiosSecure.put('/auth/change-password', payload);
            if (res) {
                toast.success(res.data.message, { id: toastId });
                const response = await axiosSecure.post("/auth/logout");
                if (response) {
                    logout();
                    navigate("/");
                }
            }
        } catch (error) {
            toast.error(error.response.data.message, { id: toastId });
        }
        // Handle update password logic here
        reset();
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
            <div className="relative">
                <label className="block text-sm font-medium mb-1">
                    Current Password
                </label>

                <input
                    type={showPassword ? "text" : "password"}
                    {...register("currentPassword", { required: "Current password is required" })}
                    className="w-full border rounded px-3 py-2 pr-10"
                />

                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-[36px] text-gray-500"
                >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>

                {errors.currentPassword && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.currentPassword.message}
                    </p>
                )}
            </div>

            <div className="relative">
                <label className="block text-sm font-medium mb-1">New Password</label>
                <input
                    type={showPassword ? "text" : "password"}
                    {...register("newPassword", {
                        required: "New password is required",
                        minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters",
                        },
                    })}
                    className="w-full border rounded px-3 py-2"
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-[36px] text-gray-500"
                >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                {errors.newPassword && (
                    <p className="text-red-500 text-sm mt-1">{errors.newPassword.message}</p>
                )}
            </div>

            <div className="sm:col-span-2 relative">
                <label className="block text-sm font-medium mb-1">
                    Confirm New Password
                </label>
                <input
                    type={showPassword ? "text" : "password"}
                    {...register("confirmPassword", {
                        required: "Please confirm your password",
                        validate: (value, formValues) =>
                            value === formValues.newPassword || "Passwords do not match",
                    })}
                    className="w-full border rounded px-3 py-2"
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-[36px] text-gray-500"
                >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                {errors.confirmPassword && (
                    <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
                )}
            </div>

            <div className="sm:col-span-2 flex justify-center gap-4">
                <button
                    type="button"
                    onClick={() => reset()}
                    className="border border-blue-800 text-blue-800 px-6 py-2 rounded"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="bg-[#015289] text-white px-6 py-2 rounded cursor-pointer"
                >
                    Update
                </button>
            </div>
        </form>
    );
}
