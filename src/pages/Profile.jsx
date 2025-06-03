import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useAuth } from "@/hooks/useAuth";
import ProfileBanner from "@/components/auth/ProfileBanner";
import toast from "react-hot-toast";
import useAxiosSecure from "@/hooks/useAxiosSecure";

const Profile = () => {
    const { profile, token, setProfile } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const axiosSecure = useAxiosSecure();
    const [formData, setFormData] = useState({
        phone: '',
        address: '',
        avatar: null,
        ...profile
    });
    const [preview, setPreview] = useState(profile?.avatar || '');
    const [isLoading, setIsLoading] = useState(false);
    const fileInputRef = useRef(null);

    // Initialize form data when profile loads or changes
    useEffect(() => {
        if (profile) {
            setFormData({
                phone: profile.phone || '',
                address: profile.address || '',
                avatar: null,
                ...profile
            });
            setPreview(profile.avatar || '');
        }
    }, [profile]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({
                ...prev,
                avatar: file
            }));
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        if (!formData) return;

        setIsLoading(true);

        try {
            const formDataToSend = new FormData();

            // Append all fields
            if (formData.phone) formDataToSend.append('phone', formData.phone);
            if (formData.address) formDataToSend.append('address', formData.address);
            if (formData.avatar instanceof File) {
                formDataToSend.append('avatar', formData.avatar);
            }

            const response = await axiosSecure.put("/profile", formDataToSend);
            console.log(response)
            setProfile(response?.data?.data);
            toast.success("Profile updated successfully!");
            setIsEditing(false);
        } catch (error) {
            console.error("Update error:", error);
            toast.error(
                error.response?.data?.message ||
                "Failed to update profile. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        if (profile) {
            setFormData({
                phone: profile.phone || '',
                address: profile.address || '',
                avatar: null,
                ...profile
            });
            setPreview(profile.avatar || '');
        }
        setIsEditing(false);
    };

    const triggerFileSelect = () => {
        if (isEditing && fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    if (!profile) return <div className="p-6 text-gray-500">Loading profile...</div>;

    return (
        <>
            <ProfileBanner />
            <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow-xl rounded-2xl">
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

                <div className="grid grid-cols-1 gap-4">
                    {[
                        { label: "Phone", name: "phone", editable: true },
                        { label: "Address", name: "address", editable: true },
                        {
                            label: "Role",
                            name: "role",
                            value: profile.isAdmin ? "Admin" : profile.isBuyer ?  "Buyer": profile.isSeller ? "Seller" : "User",
                            editable: false
                        },
                    ].map(({ label, name, value, editable }) => (
                        <div key={name}>
                            <label className="text-sm text-gray-600">{label}</label>
                            {isEditing && editable ? (
                                <input
                                    type="text"
                                    name={name}
                                    value={formData[name] || ''}
                                    onChange={handleChange}
                                    className="mt-1 w-full border rounded-md p-2 text-gray-700"
                                />
                            ) : (
                                <div className="mt-1 text-gray-800">
                                    {value || (profile[name] ? profile[name] : 'Not provided')}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-6 flex justify-end gap-3">
                    {isEditing ? (
                        <>
                            <button
                                onClick={handleCancel}
                                disabled={isLoading}
                                className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={isLoading}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                            >
                                {isLoading ? "Saving..." : "Save"}
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                        >
                            Update Profile
                        </button>
                    )}
                </div>
            </div>
        </>
    );
};

export default Profile;