// ProfileSettingsTabs.jsx
import { useState } from "react";
import BuyerSecurityForm from "./BuyerSecurityForm";
import EditProfileForm from "./EditProfileForm";
import { useDataHook } from "@/hooks/useDataHook";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "@/hooks/useAxiosSecure";

export default function ProfileSettingsTabs() {
    const [activeTab, setActiveTab] = useState("profile");
    const [editMode, setEditMode] = useState(false);
    const axiosSecure = useAxiosSecure();
    // const { profile } = useAuth();

    const { data: profile, refetch: refetchProfile } = useQuery({
        queryKey: ['profile'],
        queryFn: async () => {
            const res = await axiosSecure.get('/profile');
            return res?.data?.data;
        }
    })

    // console.log('in Profile Settings Tabs', profile);

    return (
        <div className="bg-white my-5 rounded-lg mx-auto p-6">
            <div className=" mb-6">
                <nav className="flex space-x-4" aria-label="Tabs">
                    <button
                        onClick={() => setActiveTab("profile")}
                        className={`px-4 py-2 text-2xl font-medium border-b-2 ${activeTab === "profile"
                            ? "border-black text-black"
                            : "border-transparent text-gray-500"
                            }`}
                    >
                        Your Profile
                    </button>
                    <button
                        onClick={() => setActiveTab("security")}
                        className={`px-4 py-2 text-2xl font-medium border-b-2 ${activeTab === "security"
                            ? "border-black text-black"
                            : "border-transparent text-gray-500"
                            }`}
                    >
                        Security
                    </button>
                </nav>
            </div>

            {activeTab === "profile" ? (
                editMode ? (
                    <EditProfileForm profile={profile} refetch={refetchProfile} setEditMode={setEditMode} />
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium">Name</label>
                            <input disabled value={profile?.fullName} className="mt-1 w-full border rounded px-3 py-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Address</label>
                            <input disabled value={profile?.address} className="mt-1 w-full border rounded px-3 py-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Email</label>
                            <input disabled value={profile?.email} className="mt-1 w-full border rounded px-3 py-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Phone Number</label>
                            <input disabled value={profile?.phone} className="mt-1 w-full border rounded px-3 py-2" />
                        </div>
                        <div className="col-span-full flex justify-center">
                            <button
                                onClick={() => setEditMode(true)}
                                className="bg-[#015289] text-white px-6 py-2 rounded"
                            >
                                Edit Profile
                            </button>
                        </div>
                    </div>
                )
            ) : (
                <BuyerSecurityForm />
            )}
        </div>
    );
}
