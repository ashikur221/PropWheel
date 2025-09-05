import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import useCategorydata from "@/hooks/useCategorydata";
import TextInput from "@/components/forms/TextInput";
import SelectInput from "@/components/forms/SelectInput";
import TextAreaInput from "@/components/forms/TextAreaInput";
import FormSection from "@/components/forms/FormSection";
import ImageUpload from "@/components/forms/ImageUpload";
import { usePropertyCategory, usePropertyTypes } from "@/hooks/propertyHooks/PropertyHooks";

const PropertyCreateAds = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const videoInputRef = useRef(null);
    // const { data: allCategory } = useCategorydata();
    const { data: allCategory } = usePropertyCategory();
    const { data: allPropertyType } = usePropertyTypes();

    const [previewImages, setPreviewImages] = useState([]);
    const [previewVideo, setPreviewVideo] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [imageFiles, setImageFiles] = useState([]);
    const [videoFile, setVideoFile] = useState(null);

    const { register, handleSubmit, reset } = useForm();

    const axiosSecure = useAxiosSecure();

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

        // Image validation
        if (imageFiles.length === 0) {
            errors.push("At least one image is required");
        }

        if (imageFiles.length > 20) {
            errors.push("Maximum of 20 images allowed");
        }

        return errors;
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            // Check file sizes (10MB limit per image)
            const oversizedFiles = files.filter(file => file.size > 10 * 1024 * 1024);
            if (oversizedFiles.length > 0) {
                toast.error("Image files must be less than 10MB each");
                e.target.value = '';
                return;
            }

            // Check maximum number of images (20 as per schema)
            if (imageFiles.length + files.length > 20) {
                toast.error("Maximum of 20 images allowed");
                e.target.value = '';
                return;
            }

            const imagePreviews = files.map(file => URL.createObjectURL(file));
            setPreviewImages(prev => [...prev, ...imagePreviews]);
            setImageFiles(prev => [...prev, ...files]);

            // Clear the file input to prevent duplicate selections
            e.target.value = '';
        }
    };

    const handleRemoveImage = (index) => {
        URL.revokeObjectURL(previewImages[index]);
        setPreviewImages(prev => prev.filter((_, i) => i !== index));
        setImageFiles(prev => prev.filter((_, i) => i !== index));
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

            if (previewVideo) {
                URL.revokeObjectURL(previewVideo);
            }
            const videoPreview = URL.createObjectURL(file);
            setPreviewVideo(videoPreview);
            setVideoFile(file);
        }
    };

    const handleRemoveVideo = () => {
        if (previewVideo) {
            URL.revokeObjectURL(previewVideo);
            setPreviewVideo(null);
            setVideoFile(null);
        }
    };

    const handleVideoClick = () => {
        videoInputRef.current.click();
    };

    const onSubmit = async (data) => {
        if (isSubmitting) return;

        try {
            setIsSubmitting(true);

            console.log("Form data:", data);
            console.log("Image files:", imageFiles);
            console.log("Video file:", videoFile);

            // Validate form data
            const validationErrors = validateFormData(data);
            if (validationErrors.length > 0) {
                toast.error(validationErrors[0]);
                return;
            }

            // Create FormData for file uploads
            const formData = new FormData();

            // Add all non-file fields with proper data types
            Object.keys(data).forEach(key => {
                if (key !== 'images' && key !== 'video' && data[key] !== undefined && data[key] !== '') {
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

            // Add default values
            formData.append('status', 'current');
            // formData.append('country', data.country || 'Australia');

            // Append images
            if (imageFiles.length > 0) {
                imageFiles.forEach((file, index) => {
                    console.log(`Adding image file ${index + 1}:`, file.name, file.size, file.type);
                    formData.append('images', file);
                });
            }

            // Append video
            if (videoFile) {
                console.log("Adding video file:", videoFile.name, videoFile.size, videoFile.type);
                formData.append('video', videoFile);
            }

            // Log the form data for debugging
            console.log("=== FormData Contents ===");
            for (let [key, value] of formData.entries()) {
                if (value instanceof File) {
                    console.log(`${key}: File(${value.name}, ${value.size} bytes, ${value.type})`);
                } else {
                    console.log(`${key}:`, value);
                }
            }
            console.log("=== End FormData Contents ===");

            const res = await axiosSecure.post('/property/listing/create', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                timeout: 60000
            });

            if (res.data.success) {
                toast.success('Property created successfully!');

                // Reset form
                reset();
                setPreviewImages([]);
                setPreviewVideo(null);
                setImageFiles([]);
                setVideoFile(null);

                // Reset file inputs
                if (fileInputRef.current) fileInputRef.current.value = '';
                if (videoInputRef.current) videoInputRef.current.value = '';

                // Navigate to property list
                navigate("/seller-dashboard/my-ads/my-property");
            }
        } catch (error) {
            console.error("=== ERROR DETAILS ===");
            console.error("Error object:", error);
            console.error("Error message:", error.message);
            console.error("Error response:", error.response);
            console.error("Error status:", error.response?.status);
            console.error("Error data:", error.response?.data);
            console.error("=== END ERROR DETAILS ===");

            if (error.response?.status === 413) {
                toast.error("File(s) too large. Please reduce file size.");
            } else if (error.response?.status === 400) {
                toast.error(error.response?.data?.message || "Invalid data provided");
            } else if (error.response?.status === 500) {
                toast.error("Server error. Please try again later or contact support.");
            } else if (error.code === 'ECONNABORTED') {
                toast.error("Request timeout. Please try again.");
            } else {
                toast.error(error?.response?.data?.message || 'Failed to create property');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-6">
            <Helmet>
                <title>FusionTech | Create Property Ads</title>
            </Helmet>

            <h1 className="text-2xl font-bold text-gray-800 my-4">Create Property Ads</h1>

            <div className="bg-white rounded-lg shadow-sm p-6">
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
                            label="Property Type"
                            name="property_type_id"
                            register={register}
                            options={allPropertyType?.map(cat => ({
                                value: cat._id,
                                label: cat.title
                            }))}
                            placeholder="Select Property Type"
                        />

                        <SelectInput
                            label="Listing Type"
                            name="listing_type"
                            register={register}
                            options={[
                                // { value: "", label: "Select Listing Type" },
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
                                // { value: "", label: "Select Unit" },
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
                        {/* <TextInput
                            label="Country"
                            name="country"
                            register={register}
                            placeholder="Country"
                            
                        /> */}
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
                            previewImages={previewImages}
                            handleFileChange={handleFileChange}
                            handleRemoveImage={handleRemoveImage}
                            handleImageClick={handleImageClick}
                            fileInputRef={fileInputRef}
                        />
                    </FormSection>

                    {/* Video */}
                    <FormSection title="Video Upload" className="!flex-col">
                        <div className="w-full">
                            <label className="block font-medium mb-3">Video</label>

                            <div className="space-y-4">
                                <div className="flex items-center space-x-4">
                                    <button
                                        type="button"
                                        onClick={handleVideoClick}
                                        className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                                    >
                                        Upload Video
                                    </button>
                                    {previewVideo && (
                                        <button
                                            type="button"
                                            onClick={handleRemoveVideo}
                                            className="px-4 py-2 border border-red-300 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                                        >
                                            Remove Video
                                        </button>
                                    )}
                                </div>

                                {previewVideo && (
                                    <div className="relative">
                                        <video
                                            src={previewVideo}
                                            controls
                                            className="w-full max-w-md h-auto rounded-lg"
                                        />
                                    </div>
                                )}

                                <input
                                    ref={videoInputRef}
                                    type="file"
                                    accept="video/mp4,video/mov,video/avi"
                                    onChange={handleVideoChange}
                                    className="hidden"
                                />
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
                            {isSubmitting ? 'Creating...' : 'Create Property'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PropertyCreateAds;