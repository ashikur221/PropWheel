import { useRef, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useParams, useNavigate } from "react-router-dom";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import useBrandData from "@/hooks/useBrandData";
import useCategorydata from "@/hooks/useCategorydata";
import useMakeData from "@/hooks/useMakeData";
import TextInput from "@/components/forms/TextInput";
import SelectInput from "@/components/forms/SelectInput";
import TextAreaInput from "@/components/forms/TextAreaInput";
import FormSection from "@/components/forms/FormSection";
import ImageUpload from "@/components/forms/ImageUpload";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { useSubCategorydata } from "@/hooks/vehiclesHooks/SellerDashboardVehiclesHooks";
import ReactPlayer from "react-player";

const UpdateAds = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const { data: allCategory } = useCategorydata();
    const { data: allSubCategory } = useSubCategorydata();
    const { data: allMake } = useMakeData();
    const { data: allBrand } = useBrandData();

    // console.log("ALl brands", allBrand);

    const [existingImages, setExistingImages] = useState([]);
    const [previewImages, setPreviewImages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [videoFile, setVideoFile] = useState(null);
    const [imageFiles, setImageFiles] = useState([]);
    const [removeExistingVideo, setRemoveExistingVideo] = useState(false);
    const [imagesToDelete, setImagesToDelete] = useState([]);
    const [videoPreviewUrl, setVideoPreviewUrl] = useState(null);

    const {
        register,
        handleSubmit,
        setValue,
        reset
    } = useForm();

    const axiosSecure = useAxiosSecure();

    const { data: singleData, refetch: singleAdRefetch } = useQuery({
        queryKey: ["singleData", id],
        queryFn: async () => {
            try {
                setIsLoading(true);
                const res = await axiosSecure.get(`/vehicle/${id}`);
                console.log("Fetched ad data:", res?.data);
                if (res?.data?.success) {
                    return res?.data?.data;
                }
                return null;
            } catch (error) {
                console.error("Failed to fetch ad data:", error);
                toast.error(error.response?.data?.message || "Failed to load ad data");
                return null;
            } finally {
                setIsLoading(false);
            }
        }
    });

    console.log("Single data", singleData);


    // Effect to handle form data after loading
    useEffect(() => {
        if (singleData && !isLoading) {
            console.log("Single data loaded:", singleData);

            // Reset image states when loading new data
            setImageFiles([]);
            setPreviewImages([]);
            setImagesToDelete([]);

            // Set existing images - handle both array of strings and array of objects
            if (singleData.imageUrls && Array.isArray(singleData.imageUrls)) {
                const formattedImages = singleData.imageUrls.map(img => {
                    if (typeof img === 'string') {
                        return { url: img, public_id: img };
                    }
                    return img;
                });
                setExistingImages(formattedImages);
            }

            // Set existing video if available
            if (singleData.videoUrl) {
                setValue("videoUrl", singleData.videoUrl);
            }

            // Prepare form data with proper data type handling
            const formData = {
                title: singleData.title || '',
                categoryId: singleData.categoryId || '',
                subCategory: singleData.subCategory || '',
                variant: singleData.variant || '',
                kilometers: singleData.kilometers || '',
                transmission: singleData.transmission || '',
                bodyType: singleData.bodyType || '',
                fuelType: singleData.fuelType || '',
                engineSize: singleData.engineSize || '',
                color: singleData.color || '',
                driveType: singleData.driveType || '',
                vin: singleData.vin || '',
                registrationNumber: singleData.registrationNumber || '',
                regoExpiry: singleData.regoExpiry ? new Date(singleData.regoExpiry).toISOString().split('T')[0] : '',
                stockType: singleData.stockType || '',
                year: singleData.year || '',
                make: singleData.make || '',
                brand: singleData.brand || '',
                model: singleData.model || '',
                weight: singleData.weight || '',
                height: singleData.height || '',
                price: singleData.price || '',
                locationSuburb: singleData.locationSuburb || '',
                locationState: singleData.locationState || '',
                locationPostcode: singleData.locationPostcode || '',
                description: singleData.description || '',
                dealerName: singleData.dealerName || '',
                dealerPhone: singleData.dealerPhone || '',
                dealerEmail: singleData.dealerEmail || '',
                videoUrl: singleData.videoUrl || '',
            };

            console.log("Setting form data:", formData);
            reset(formData);

            // Set select values explicitly to ensure they display correctly
            if (singleData.categoryId) setValue("categoryId", singleData.categoryId);
            if (singleData.subCategory) setValue("subCategory", singleData.subCategory);
            if (singleData.transmission) setValue("transmission", singleData.transmission);
            if (singleData.stockType) setValue("stockType", singleData.stockType);
            if (singleData.make) setValue("make", singleData.make);
            if (singleData.brand) setValue("brand", singleData.brand);
            if (singleData.weight) setValue("weight", singleData.weight);
            if (singleData.height) setValue("height", singleData.height);
        }
    }, [singleData, isLoading, reset, setValue]);

    // Cleanup video preview URL on unmount
    useEffect(() => {
        return () => {
            if (videoPreviewUrl) {
                URL.revokeObjectURL(videoPreviewUrl);
            }
        };
    }, [videoPreviewUrl]);

    // Validation function according to schema
    const validateFormData = (data) => {
        const errors = [];

        // Required fields validation
        if (!data.title?.trim()) {
            errors.push("Title is required");
        }

        if (!data.categoryId) {
            errors.push("Category is required");
        }

        if (!data.make?.trim()) {
            errors.push("Make is required");
        }

        if (!data.brand?.trim()) {
            errors.push("Brand is required");
        }

        if (!data.model?.trim()) {
            errors.push("Model is required");
        }

        if (!data.year) {
            errors.push("Year is required");
        } else {
            const year = parseInt(data.year);
            if (isNaN(year) || year < 1900 || year > new Date().getFullYear() + 1) {
                errors.push(`Year must be between 1900 and ${new Date().getFullYear() + 1}`);
            }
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

        if (!data.locationState?.trim()) {
            errors.push("Location State is required");
        }

        if (!data.locationSuburb?.trim()) {
            errors.push("Location Suburb is required");
        }

        if (!data.locationPostcode?.trim()) {
            errors.push("Location Postcode is required");
        }

        if (!data.dealerName?.trim()) {
            errors.push("Dealer Name is required");
        }

        if (!data.dealerEmail?.trim()) {
            errors.push("Dealer Email is required");
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.dealerEmail)) {
                errors.push("Please enter a valid email address");
            }
        }

        if (!data.dealerPhone?.trim()) {
            errors.push("Dealer Phone is required");
        }

        if (!data.weight) {
            errors.push("Weight is required");
        } else if (!['light', 'medium', 'heavy'].includes(data.weight.toLowerCase())) {
            errors.push("Weight must be Light, Medium, or Heavy");
        }

        if (!data.height) {
            errors.push("Height is required");
        } else if (!['short', 'average', 'tall'].includes(data.height.toLowerCase())) {
            errors.push("Height must be Short, Average, or Tall");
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
            const totalImages = existingImages.length + imageFiles.length + files.length;
            if (totalImages > 20) {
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
                    if (key === 'year') {
                        value = parseInt(value);
                    } else if (key === 'price') {
                        value = parseFloat(value);
                    } else if (key === 'kilometers') {
                        value = value ? parseInt(value) : null;
                    } else if (['weight', 'height', 'make', 'brand', 'model', 'subCategory'].includes(key)) {
                        value = value.toLowerCase();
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

            // Add video file
            if (videoFile) {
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

            const res = await axiosSecure.put(`/vehicle/update/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                timeout: 60000
            });

            if (res) {
                toast.success("Ad updated successfully", { id: toastId });

                // Reset file input
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }

                // Reset image states
                setImageFiles([]);
                setPreviewImages([]);
                setImagesToDelete([]);

                navigate("/seller-dashboard/my-ads/my-vehicle");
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
                toast.error(error?.response?.data?.message || "Failed to update ad", { id: toastId });
            }
        } finally {
            setIsSubmitting(false);
        }
    };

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
                    const res = await axiosSecure.put(`/seller/vehicles/ad-status/${id}`);
                    if (res) {
                        singleAdRefetch();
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

    if (isLoading) {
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
                <title>FusionTech | Update Ad</title>
            </Helmet>
            <h1 className="text-2xl font-bold text-gray-800 my-4">Update Your Vehicle Ads</h1>

            <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex gap-4 items-center justify-between w-full">
                        <h1 className="text-2xl font-bold text-gray-800">Update {singleData?.title}</h1>
                        <button onClick={handlePublish} className={`${singleData?.isActive ? "bg-red-500 " : "bg-Primary"} text-white cursor-pointer py-2 px-4 rounded`}>{singleData?.isActive ? "Unpublish Now" : "Publish Now"}</button>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                    {/* Basic Information */}
                    <FormSection title="Basic Information">
                        <TextInput
                            label="Listing Title"
                            name="title"
                            register={register}
                            placeholder="Enter listing title"
                        />
                    </FormSection>

                    <FormSection title="Category Related Information">
                        <SelectInput
                            label="Category"
                            name="categoryId"
                            register={register}
                            options={allCategory?.categories?.map(cat => ({
                                value: cat._id,
                                label: cat.name
                            }))}
                            placeholder="Select category"
                        />
                        <SelectInput
                            label="Sub Category"
                            name="subCategory"
                            register={register}
                            options={allSubCategory?.map(cat => ({
                                value: cat.name.toLowerCase(),
                                label: cat.name
                            }))}
                            placeholder="Sub Category"
                        />
                    </FormSection>

                    <FormSection>
                        <TextInput
                            label="Variant"
                            name="variant"
                            register={register}
                            placeholder="Enter variant"
                        />
                        <TextInput
                            label="Kilometers"
                            name="kilometers"
                            type="number"
                            min="0"
                            register={register}
                            placeholder="Enter kilometers"
                        />
                    </FormSection>

                    <FormSection>
                        <SelectInput
                            label="Transmission"
                            name="transmission"
                            register={register}
                            options={[
                                { value: "", label: "Select Transmission" },
                                { value: "Automatic", label: "Automatic" },
                                { value: "Manual", label: "Manual" }
                            ]}
                            placeholder="Select transmission type"
                        />
                        <TextInput
                            label="Body Type"
                            name="bodyType"
                            register={register}
                            placeholder="Enter body type"
                        />
                    </FormSection>

                    <FormSection>
                        <TextInput
                            label="Fuel Type"
                            name="fuelType"
                            register={register}
                            placeholder="Enter fuel type"
                        />
                        <TextInput
                            label="Engine Size"
                            name="engineSize"
                            register={register}
                            placeholder="Enter engine size"
                        />
                    </FormSection>

                    <FormSection>
                        <TextInput
                            label="Color"
                            name="color"
                            register={register}
                            placeholder="Enter color"
                        />
                        <TextInput
                            label="Drive Type"
                            name="driveType"
                            register={register}
                            placeholder="Enter drive type"
                        />
                    </FormSection>

                    <FormSection>
                        <TextInput
                            label="VIN"
                            name="vin"
                            register={register}
                            placeholder="Enter VIN"
                        />
                        <TextInput
                            label="Registration Number"
                            name="registrationNumber"
                            register={register}
                            placeholder="Enter registration number"
                        />
                    </FormSection>

                    <FormSection>
                        <TextInput
                            label="Registration Expiry"
                            name="regoExpiry"
                            type="date"
                            register={register}
                            placeholder="Enter registration expiry"
                        />
                        <SelectInput
                            label="Stock Type"
                            name="stockType"
                            register={register}
                            options={[
                                { value: "", label: "Select Stock Type" },
                                { value: "New", label: "New" },
                                { value: "Used", label: "Used" },
                                { value: "Demo", label: "Demo" }
                            ]}
                            placeholder="Select stock type"
                        />
                    </FormSection>

                    {/* Vehicle Details */}
                    <FormSection title="Vehicle Details">
                        <TextInput
                            label="Year"
                            name="year"
                            type="number"
                            min="1900"
                            max={new Date().getFullYear() + 1}
                            register={register}
                            placeholder="Enter year"
                        />
                        <SelectInput
                            label="Make"
                            name="make"
                            register={register}
                            options={allMake?.map(make => ({
                                value: make.name.toLowerCase(),
                                label: make.name
                            }))}
                            placeholder="Select make"
                        />
                    </FormSection>

                    <FormSection>
                        <SelectInput
                            label="Brand"
                            name="brand"
                            register={register}
                            options={allBrand?.map(brand => ({
                                value: brand.title.toLowerCase(),
                                label: brand.title
                            }))}
                            placeholder="Select brand"
                        />
                        <TextInput
                            label="Model"
                            name="model"
                            register={register}
                            placeholder="Enter model"
                        />
                    </FormSection>

                    <FormSection>
                        <SelectInput
                            label="Weight"
                            name="weight"
                            register={register}
                            options={["Light", "Medium", "Heavy"].map(item => ({
                                value: item.toLowerCase(),
                                label: item
                            }))}
                            placeholder="Select weight"
                        />
                        <SelectInput
                            label="Height"
                            name="height"
                            register={register}
                            options={["Short", "Average", "Tall"].map(item => ({
                                value: item.toLowerCase(),
                                label: item
                            }))}
                            placeholder="Select height"
                        />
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
                            label="Suburb"
                            name="locationSuburb"
                            register={register}
                            placeholder="Enter suburb"
                        />
                        <TextInput
                            label="State"
                            name="locationState"
                            register={register}
                            placeholder="Enter state"
                        />
                        <TextInput
                            label="Postcode"
                            name="locationPostcode"
                            register={register}
                            placeholder="Enter postcode"
                        />
                    </FormSection>

                    {/* Description */}
                    <FormSection title="Description" className="!flex-col">
                        <TextAreaInput
                            label="Detailed Description"
                            name="description"
                            register={register}
                            placeholder="Provide a detailed description of your vehicle..."
                            rows={6}
                        />
                    </FormSection>

                    {/* Seller Information */}
                    <FormSection title="Seller Information">
                        <TextInput
                            label="Name"
                            name="dealerName"
                            register={register}
                            placeholder="Enter your name"
                        />
                        <TextInput
                            label="Phone Number"
                            name="dealerPhone"
                            register={register}
                            placeholder="Enter phone number"
                        />
                        <TextInput
                            label="Email Address"
                            name="dealerEmail"
                            register={register}
                            placeholder="Enter email address"
                            type="email"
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

                    <FormSection title="Video Upload">
                        <div className="w-full">
                            <label className="block font-medium mb-3">Video</label>
                            <p className="text-sm text-gray-600 mb-4">
                                Upload a video showcasing your vehicle. Supported formats: MP4, MOV, AVI, WEBM.
                                Maximum file size: 50MB.
                            </p>

                            {/* Existing Video Display */}
                            {singleData?.videoUrl && !videoFile && !removeExistingVideo && (
                                <div className="mb-4">
                                    <p className="text-sm text-gray-600 mb-2">Current Video:</p>
                                    <div className="relative max-w-md">

                                        <video
                                            controls
                                            className="w-full max-w-md rounded-lg"
                                            src={singleData.videoUrl}
                                        >
                                            Your browser does not support the video tag.
                                        </video>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setRemoveExistingVideo(true);
                                                setValue("videoUrl", "");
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
                                {!singleData?.videoUrl && !videoFile && (
                                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                        <p className="text-sm text-blue-800">
                                            📹 No video uploaded yet. Add a video to showcase your vehicle better!
                                        </p>
                                    </div>
                                )}

                                <input
                                    type="file"
                                    accept="video/mp4,video/mov,video/avi,video/webm"
                                    onChange={handleVideoChange}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-Primary focus:border-transparent"
                                />

                                {videoFile && (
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
                                                    className="w-full max-w-md rounded-lg"
                                                    src={videoPreviewUrl}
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
                            {isSubmitting ? 'Updating...' : 'Update Ad'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateAds;