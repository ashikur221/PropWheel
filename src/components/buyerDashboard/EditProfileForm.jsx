// EditProfileForm.jsx
import { useAuth } from "@/hooks/useAuth";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function EditProfileForm({ setEditMode, refetch, profile }) {
    const [avatarFile, setAvatarFile] = useState(null);
    const [isEditing, setIsEditing] = useState(true);
    const fileInputRef = useRef(null);
    const [preview, setPreview] = useState(profile?.avatar || '');

    const axiosSecure = useAxiosSecure();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            fullName: profile?.fullName,
            address: profile?.address,
            phone: profile?.phone,
        },
    });

    const onSubmit = async (data) => {
        const toastId = toast.loading("Updating...");
        console.log("Updated profile data:", data);
        const payload = {
            fullName: data.fullName,
            address: data.address,
            phone: data.phone,
            image: avatarFile
        }

        console.log(payload);
        try {
            const res = await axiosSecure.put('/profile', payload)
            if (res) {
                toast.success(res?.data?.message, { id: toastId });
                refetch();
            }
        } catch (error) {
            console.log(error)
            toast.error(error?.response?.data?.message, { id: toastId });
        }

        setEditMode(false);
    };

    const triggerFileSelect = () => {
        if (isEditing && fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatarFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
            <div className="flex items-center gap-4 mb-6">
                <div
                    className={`w-20 h-20 rounded-full bg-gray-100 overflow-hidden cursor-pointer border-2 ${isEditing ? "hover:border-blue-500" : ""}`}
                    onClick={triggerFileSelect}
                >
                    {preview ? (
                        <img
                            src={preview}
                            alt="avatar preview"
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="flex items-center justify-center w-full h-full text-xl font-semibold text-gray-600">
                            {profile.fullName?.[0] || 'U'}
                        </div>
                    )}
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleAvatarChange}
                        accept="image/*"
                        className="hidden"
                        disabled={!isEditing}
                    />
                </div>

                <div>
                    <h2 className="text-xl font-semibold">{profile.fullName || 'User'}</h2>
                    <p className="text-gray-500">{profile.email || ''}</p>
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input
                    type="text"
                    {...register("fullName", { required: "Name is required" })}
                    className="w-full border rounded px-3 py-2"
                />
                {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Address</label>
                <input
                    type="text"
                    {...register("address", { required: "Address is required" })}
                    className="w-full border rounded px-3 py-2"
                />
                {errors.address && (
                    <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
                )}
            </div>

            {/* <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                    type="email"
                    {...register("email", {
                        required: "Email is required",
                        pattern: {
                            value: /\S+@\S+\.\S+/,
                            message: "Invalid email address",
                        },
                    })}
                    className="w-full border rounded px-3 py-2"
                />
                {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
            </div> */}

            <div>
                <label className="block text-sm font-medium mb-1">Phone Number</label>
                <input
                    type="text"
                    {...register("phone", {
                        required: "Phone number is required",

                    })}
                    className="w-full border rounded px-3 py-2"
                />
                {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                )}
            </div>

            <div className="sm:col-span-2 flex justify-center gap-4">
                <button
                    type="button"
                    onClick={() => setEditMode(false)}
                    className="border border-blue-800 text-blue-800 px-6 py-2 rounded"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="bg-[#015289] text-white px-6 py-2 rounded"
                >
                    Save Changes
                </button>
            </div>
        </form>
    );
}
