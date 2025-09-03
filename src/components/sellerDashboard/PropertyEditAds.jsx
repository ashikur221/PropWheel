import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useParams, useNavigate } from "react-router-dom";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import useCategorydata from "@/hooks/useCategorydata";
import TextInput from "@/components/forms/TextInput";
import SelectInput from "@/components/forms/SelectInput";
import TextAreaInput from "@/components/forms/TextAreaInput";
import FormSection from "@/components/forms/FormSection";
import ImageUpload from "@/components/forms/ImageUpload";
import { useSellerProperty } from "@/hooks/propertyHooks/SellerDashboardPropertyHooks";
import Swal from "sweetalert2";
import { usePropertyCategory } from "@/hooks/propertyHooks/PropertyHooks";

const PropertyEditAds = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const videoInputRef = useRef(null);
    const { data: allCategory } = usePropertyCategory();
    const [existingImages, setExistingImages] = useState([]);
    const [previewImages, setPreviewImages] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [videoFile, setVideoFile] = useState(null);
    const [imageFiles, setImageFiles] = useState([]);
    const [removeExistingVideo, setRemoveExistingVideo] = useState(false);
    const [imagesToDelete, setImagesToDelete] = useState([]);
    const [videoPreviewUrl, setVideoPreviewUrl] = useState(null);

    const { register, handleSubmit, setValue, reset } = useForm();
    const axiosSecure = useAxiosSecure();
    const { id } = useParams();
    const { data: propertyData, refetch: refetchPropertyData, isLoading: isDataLoading } = useSellerProperty(id);

    console.log("Property data:", propertyData);

    // Validation function according to schema
    const validateFormData = (data) => {
        const errors = [];

        // Required fields validation
        if (!data.headline?.trim()) {
            errors.push("Headline is required");
        }

        if (!data.listing_type) {
            errors.push("Listing type is required");
        }

        if (!data.price) {
            errors.push("Price is required");
        } else {
            const price = parseFloat(data.price);
            if (isNaN(price) || price < 0) {
                errors.push("Price must be a positive number");
            }
        }

        if (!data.description?.trim()) {
            errors.push("Description is required");
        }

        if (!data.street?.trim()) {
            errors.push("Street is required");
        }

        if (!data.suburb?.trim()) {
            errors.push("Suburb is required");
        }

        if (!data.state?.trim()) {
            errors.push("State is required");
        }

        if (!data.postcode?.trim()) {
            errors.push("Postcode is required");
        }

        if (!data.agent_name?.trim()) {
            errors.push("Agent name is required");
        }

        if (!data.agent_email?.trim()) {
            errors.push("Agent email is required");
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.agent_email)) {
                errors.push("Please enter a valid email address");
            }
        }

        if (!data.agent_phone?.trim()) {
            errors.push("Agent phone is required");
        }

        if (!data.agency_name?.trim()) {
            errors.push("Agency name is required");
        }

        if (!data.property_category_id) {
            errors.push("Property category is required");
        }

        // Image validation - for update, we need at least one image (existing + new)
        const totalImages = (existingImages.length + imageFiles.length);
        console.log("Image validation - existingImages:", existingImages.length, "imageFiles:", imageFiles.length, "total:", totalImages);

        if (totalImages === 0) {
            errors.push("At least one image is required");
        }

        if (totalImages > 20) {
            errors.push("Maximum of 20 images allowed");
        }

        return errors;
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            console.log("Files selected:", files.length);

            // Check file sizes (10MB limit per image)
            const oversizedFiles = files.filter(file => file.size > 10 * 1024 * 1024);
            if (oversizedFiles.length > 0) {
                toast.error("Image files must be less than 10MB each");
                e.target.value = '';
                return;
            }

            // Check maximum number of images (20 as per schema)
            if (existingImages.length + imageFiles.length + files.length > 20) {
                toast.error("Maximum of 20 images allowed");
                e.target.value = '';
                return;
            }

            const imagePreviews = files.map(file => URL.createObjectURL(file));
            console.log("Created previews:", imagePreviews.length);

            setPreviewImages(prev => {
                const newPreviews = [...prev, ...imagePreviews];
                console.log("Updated preview images:", newPreviews.length);
                return newPreviews;
            });

            setImageFiles(prev => {
                const newFiles = [...prev, ...files];
                console.log("Updated image files:", newFiles.length);
                return newFiles;
            });

            // Clear the file input to prevent duplicate selections
            e.target.value = '';
        }
    };

    const handleRemoveExistingImage = (index) => {
        // Mark existing image for deletion
        const imageToDelete = existingImages[index];

        console.log("Removing existing image:", imageToDelete);

        // Add to imagesToDelete state
        setImagesToDelete(prev => [...prev, imageToDelete.public_id]);

        // Remove from existing images display
        setExistingImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleRemoveNewImage = (index) => {
        console.log("Removing new image at index:", index);

        // Remove from previews
        URL.revokeObjectURL(previewImages[index]);
        setPreviewImages(prev => {
            const newPreviews = prev.filter((_, i) => i !== index);
            console.log("Updated preview images after removal:", newPreviews.length);
            return newPreviews;
        });

        // Remove from image files
        setImageFiles(prev => {
            const updatedFiles = prev.filter((_, i) => i !== index);
            console.log("Updated image files after removal:", updatedFiles.length);
            return updatedFiles;
        });
    };

    const handleImageClick = () => {
        fileInputRef.current.click();
    };

    const handleVideoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Check file size (50MB limit)
            if (file.size > 50 * 1024 * 1024) {
                toast.error("Video file size must be less than 50MB");
                e.target.value = '';
                return;
            }

            // Create preview URL
            const previewUrl = URL.createObjectURL(file);
            setVideoPreviewUrl(previewUrl);
            setVideoFile(file);
            setValue("video", file);
        }
    };

    const handleRemoveVideo = () => {
        if (videoFile && videoFile instanceof File) {
            setVideoFile(null);
            setValue("video", null);
            if (videoPreviewUrl) {
                URL.revokeObjectURL(videoPreviewUrl);
                setVideoPreviewUrl(null);
            }
        }
    };

    const handleVideoClick = () => {
        videoInputRef.current.click();
    };

    const onSubmit = async (data) => {
        if (isSubmitting) return;
        const toastId = toast.loading("Updating ad...");

        try {
            setIsSubmitting(true);

            console.log("Form data:", data);
            console.log("Image files state:", imageFiles);
            console.log("Image files length:", imageFiles.length);
            console.log("Existing images:", existingImages);
            console.log("Preview images:", previewImages);
            console.log("Images to delete:", imagesToDelete);
            console.log("Video file:", videoFile);

            // Validate form data
            const validationErrors = validateFormData(data);
            if (validationErrors.length > 0) {
                toast.error(validationErrors[0]);
                return;
            }

            const formData = new FormData();

            // Add all non-file fields with proper data types
            Object.keys(data).forEach(key => {
                if (key !== 'images' && key !== 'video' && key !== 'imagesToDelete' && data[key] !== undefined && data[key] !== '') {
                    let value = data[key];

                    // Convert data types according to schema
                    if (['price', 'bedrooms', 'bathrooms', 'garages', 'land_area'].includes(key)) {
                        value = parseFloat(value);
                    } else if (key === 'furnished') {
                        value = Boolean(value);
                    }

                    formData.append(key, value);
                }
            });

            // Append images to delete
            if (imagesToDelete.length > 0) {
                console.log("Images to delete:", imagesToDelete);
                formData.append('imagesToDelete', JSON.stringify(imagesToDelete));
            } else {
                console.log("No images to delete");
            }

            // Add new image files
            if (imageFiles.length > 0) {
                console.log("Adding", imageFiles.length, "new image files");
                imageFiles.forEach((file, index) => {
                    console.log(`Adding image file ${index + 1}:`, file.name, file.size, file.type);
                    formData.append('images', file);
                });
            } else {
                console.log("No new image files to add");
            }

            // Add video file - only if it's a new File object
            if (videoFile && videoFile instanceof File) {
                console.log("Adding video file:", videoFile.name, videoFile.size, videoFile.type);
                formData.append("video", videoFile);
            }

            // Handle video removal
            if (removeExistingVideo) {
                formData.append("removeVideo", "true");
            }

            // Log FormData contents for debugging
            console.log("=== FormData Contents ===");
            for (let [key, value] of formData.entries()) {
                if (value instanceof File) {
                    console.log(`${key}: File(${value.name}, ${value.size} bytes, ${value.type})`);
                } else {
                    console.log(`${key}:`, value);
                }
            }
            console.log("=== End FormData Contents ===");

            const res = await axiosSecure.put(`/property/listing/update/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                timeout: 60000
            });

            if (res) {
                toast.success("Property updated successfully", { id: toastId });

                // Reset file input
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }

                // Reset image states
                setImageFiles([]);
                setPreviewImages([]);
                setImagesToDelete([]);

                navigate("/seller-dashboard/my-ads/my-property");
            }
        } catch (error) {
            console.error("=== ERROR DETAILS ===");
            console.error("Error object:", error);
            console.error("Error message:", error.message);
            console.error("Error response:", error.response);
            console.error("Error status:", error.response?.status);
            console.error("Error data:", error.response?.data);
            console.error("Error headers:", error.response?.headers);
            console.error("=== END ERROR DETAILS ===");

            if (error.response?.status === 413) {
                toast.error("File(s) too large. Please reduce file size.", { id: toastId });
            } else if (error.response?.status === 400) {
                toast.error(error.response?.data?.message || "Invalid data provided", { id: toastId });
            } else if (error.response?.status === 500) {
                toast.error("Server error. Please try again later or contact support.", { id: toastId });
            } else if (error.code === 'ECONNABORTED') {
                toast.error("Request timeout. Please try again.", { id: toastId });
            } else {
                toast.error(error?.response?.data?.message || "Failed to update property", { id: toastId });
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    // Effect to handle form data after loading
    useEffect(() => {
        if (propertyData && !isDataLoading) {
            console.log("Property data loaded:", propertyData);

            // Reset image states when loading new data
            setImageFiles([]);
            setPreviewImages([]);
            setImagesToDelete([]);

            // Set existing images - handle both array of strings and array of objects
            if (propertyData.image_urls && Array.isArray(propertyData.image_urls)) {
                const formattedImages = propertyData.image_urls.map(img => {
                    if (typeof img === 'string') {
                        // For string URLs, we'll use the URL as both url and public_id
                        // The backend will need to handle this appropriately
                        return { url: img, public_id: img };
                    }
                    return img;
                });
                setExistingImages(formattedImages);
                console.log("Formatted existing images:", formattedImages);
            }

            // Set existing video if available - don't set videoFile for existing videos
            // videoFile should only be used for new uploads

            // Prepare form data with proper data type handling
            const formData = {
                headline: propertyData.headline || '',
                property_category_id: propertyData.property_category_id || '',
                listing_type: propertyData.listing_type || '',
                price: propertyData.price || '',
                description: propertyData.description || '',
                bedrooms: propertyData.bedrooms || '',
                bathrooms: propertyData.bathrooms || '',
                garages: propertyData.garages || '',
                land_area: propertyData.land_area || '',
                land_unit: propertyData.land_unit || '',
                street: propertyData.street || '',
                suburb: propertyData.suburb || '',
                state: propertyData.state || '',
                postcode: propertyData.postcode || '',
                country: propertyData.country || '',
                agent_name: propertyData.agent_name || '',
                agent_email: propertyData.agent_email || '',
                agent_phone: propertyData.agent_phone || '',
                agency_name: propertyData.agency_name || '',
                furnished: propertyData.furnished || false,
                video_url: propertyData.video_url || '',
            };

            console.log("Setting form data:", formData);
            reset(formData);

            // Set select values explicitly to ensure they display correctly
            if (propertyData.property_category_id) setValue("property_category_id", propertyData.property_category_id);
            if (propertyData.listing_type) setValue("listing_type", propertyData.listing_type);
            if (propertyData.land_unit) setValue("land_unit", propertyData.land_unit);
        }
    }, [propertyData, isDataLoading, reset, setValue]);

    // Cleanup video preview URL on unmount
    useEffect(() => {
        return () => {
            if (videoPreviewUrl) {
                URL.revokeObjectURL(videoPreviewUrl);
            }
        };
    }, [videoPreviewUrl]);

    const handlePublish = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, do it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    const res = await axiosSecure.put(`/seller/properties/ad-status/${id}`);
                    if (res) {
                        refetchPropertyData();
                        Swal.fire({
                            title: "Success!",
                            text: res?.data?.message,
                            icon: "success"
                        });
                    }
                } catch (error) {
                    toast.error(error?.response?.data?.message);
                }
            }
        });
    };

    if (isDataLoading || !propertyData) {
        return (
            <div className="container mx-auto px-4 py-6">
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
                        <div className="space-y-4">
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-6">
            <Helmet>
                <title>FusionTech | Edit Property Ads</title>
            </Helmet>

            <h1 className="text-2xl font-bold text-gray-800 my-4">Edit Property Ads</h1>

            <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex gap-4 items-center justify-between w-full">
                        <h1 className="text-2xl font-bold text-gray-800">Edit {propertyData?.headline}</h1>
                        <button onClick={handlePublish} className={`${propertyData?.isActive ? "bg-red-500 " : "bg-Primary"} text-white cursor-pointer py-2 px-4 rounded`}>{propertyData?.isActive ? "Unpublish Now" : "Publish Now"}</button>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                    {/* Basic Information */}
                    <FormSection title="Basic Information">
                        <TextInput
                            label="Listing Headline"
                            name="headline"
                            register={register}
                            placeholder="Enter property headline"
                        />
                        <SelectInput
                            label="Property Category"
                            name="property_category_id"
                            register={register}
                            options={allCategory?.map(cat => ({
                                value: cat._id,
                                label: cat.name
                            }))}
                            placeholder="Select category"
                        />
                        <SelectInput
                            label="Listing Type"
                            name="listing_type"
                            register={register}
                            options={[
                               
                                { value: "sale", label: "For Sale" },
                                { value: "rent", label: "For Rent" }
                            ]}
                            placeholder="Select listing type"
                        />
                    </FormSection>

                    {/* Property Details */}
                    <FormSection title="Property Details">
                        <TextInput
                            label="Bedrooms"
                            name="bedrooms"
                            type="number"
                            min="0"
                            register={register}
                            placeholder="Number of bedrooms"
                        />
                        <TextInput
                            label="Bathrooms"
                            name="bathrooms"
                            type="number"
                            min="0"
                            register={register}
                            placeholder="Number of bathrooms"
                        />
                        <TextInput
                            label="Garages"
                            name="garages"
                            type="number"
                            min="0"
                            register={register}
                            placeholder="Number of garages"
                        />
                        <TextInput
                            label="Land Area"
                            name="land_area"
                            type="number"
                            min="0"
                            step="0.01"
                            register={register}
                            placeholder="Land area"
                        />
                        <SelectInput
                            label="Land Unit"
                            name="land_unit"
                            register={register}
                            options={[
                                { value: "", label: "Select Unit" },
                                { value: "sqm", label: "Square Meters" },
                                { value: "acres", label: "Acres" },
                                { value: "hectares", label: "Hectares" }
                            ]}
                            placeholder="Select unit"
                        />
                        <div className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                id="furnished"
                                {...register("furnished")}
                                className="w-4 h-4 text-Primary bg-gray-100 border-gray-300 rounded focus:ring-Primary"
                            />
                            <label htmlFor="furnished" className="text-sm font-medium text-gray-700">
                                Furnished
                            </label>
                        </div>
                    </FormSection>

                    {/* Pricing */}
                    <FormSection title="Pricing" className="!flex-col">
                        <TextInput
                            label="Price"
                            name="price"
                            type="number"
                            min="0"
                            step="0.01"
                            register={register}
                            placeholder="Enter price"
                            className="w-full md:w-1/2"
                        />
                    </FormSection>

                    {/* Location */}
                    <FormSection title="Location">
                        <TextInput
                            label="Street Address"
                            name="street"
                            register={register}
                            placeholder="Street address"
                        />
                        <TextInput
                            label="Suburb"
                            name="suburb"
                            register={register}
                            placeholder="Suburb"
                        />
                        <TextInput
                            label="State"
                            name="state"
                            register={register}
                            placeholder="State"
                        />
                        <TextInput
                            label="Postcode"
                            name="postcode"
                            register={register}
                            placeholder="Postcode"
                        />
                        <TextInput
                            label="Country"
                            name="country"
                            register={register}
                            placeholder="Country"
                            defaultValue="Australia"
                        />
                    </FormSection>

                    {/* Description */}
                    <FormSection title="Description" className="!flex-col">
                        <TextAreaInput
                            label="Detailed Description"
                            name="description"
                            register={register}
                            placeholder="Provide a detailed description of your property..."
                            rows={6}
                        />
                    </FormSection>

                    {/* Agent Information */}
                    <FormSection title="Agent Information">
                        <TextInput
                            label="Agent Name"
                            name="agent_name"
                            register={register}
                            placeholder="Agent name"
                        />
                        <TextInput
                            label="Agent Phone"
                            name="agent_phone"
                            register={register}
                            placeholder="Agent phone number"
                        />
                        <TextInput
                            label="Agent Email"
                            name="agent_email"
                            type="email"
                            register={register}
                            placeholder="Agent email address"
                        />
                        <TextInput
                            label="Agency Name"
                            name="agency_name"
                            register={register}
                            placeholder="Agency name"
                        />
                    </FormSection>

                    {/* Photos */}
                    <FormSection title="Photos" className="!flex-col">
                        <ImageUpload
                            existingImages={existingImages}
                            previewImages={previewImages}
                            handleFileChange={handleFileChange}
                            handleRemoveExistingImage={handleRemoveExistingImage}
                            handleRemoveNewImage={handleRemoveNewImage}
                            handleImageClick={handleImageClick}
                            fileInputRef={fileInputRef}
                        />
                    </FormSection>

                    {/* Video Upload */}


                    <FormSection title="Video Upload">
                        <div className="w-full">
                            <label className="block font-medium mb-3">Video</label>
                            <p className="text-sm text-gray-600 mb-4">
                                Upload a video showcasing your property. Supported formats: MP4, MOV, AVI, WEBM.
                                Maximum file size: 50MB.
                            </p>

                            {/* Existing Video Display */}
                            {propertyData?.video_url && !removeExistingVideo && (
                                <div className="mb-4">
                                    <p className="text-sm text-gray-600 mb-2">Current Video:</p>
                                    <div className="relative max-w-md">
                                        <video
                                            controls
                                            className="w-full max-w-md rounded-lg shadow-md"
                                            src={propertyData.video_url}
                                            onError={(e) => {
                                                console.error("Video playback error:", e);
                                                toast.error("Failed to load video. Please check the video URL.");
                                            }}
                                        >
                                            Your browser does not support the video tag.
                                        </video>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setRemoveExistingVideo(true);
                                                setValue("video_url", "");
                                            }}
                                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 transition-colors"
                                            title="Remove video"
                                        >
                                            ×
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* New Video Upload */}
                            <div className="space-y-3">
                                {!propertyData?.video_url && !videoFile && !removeExistingVideo && (
                                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                        <p className="text-sm text-blue-800">
                                            📹 No video uploaded yet. Add a video to showcase your property better!
                                        </p>
                                    </div>
                                )}

                                <input
                                    type="file"
                                    accept="video/mp4,video/mov,video/avi,video/webm"
                                    onChange={handleVideoChange}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-Primary focus:border-transparent"
                                />

                                {videoFile && videoFile instanceof File && (
                                    <div className="p-3 bg-gray-50 rounded-lg border">
                                        <p className="text-sm text-gray-600 mb-2">
                                            Selected: <span className="font-medium">{videoFile.name}</span>
                                        </p>
                                        <p className="text-xs text-gray-500 mb-2">
                                            Size: {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                                        </p>

                                        {/* Preview of new video */}
                                        <div className="mt-3">
                                            <p className="text-sm text-gray-600 mb-2">Preview:</p>
                                            <div className="relative max-w-md">

                                                <video
                                                    controls
                                                    className="w-full max-w-md rounded-lg shadow-md"
                                                    src={videoPreviewUrl}
                                                    onError={(e) => {
                                                        console.error("Preview video error:", e);
                                                        toast.error("Failed to load preview video.");
                                                    }}
                                                >
                                                    Your browser does not support the video tag.
                                                </video>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setVideoFile(null);
                                                setValue("video", null);
                                                if (videoPreviewUrl) {
                                                    URL.revokeObjectURL(videoPreviewUrl);
                                                    setVideoPreviewUrl(null);
                                                }
                                            }}
                                            className="text-red-500 text-sm hover:text-red-700 transition-colors mt-3"
                                        >
                                            Remove new video
                                        </button>
                                    </div>
                                )}

                                {/* Show reset button if existing video was removed */}
                                {removeExistingVideo && (
                                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                        <p className="text-sm text-yellow-800 mb-2">
                                            ⚠️ Existing video will be removed
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setRemoveExistingVideo(false);
                                            }}
                                            className="text-blue-600 text-sm hover:text-blue-800 transition-colors"
                                        >
                                            Keep existing video
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </FormSection>

                    <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2 bg-Primary text-white rounded-md hover:bg-PrimaryDark transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Updating...' : 'Update Property'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PropertyEditAds;