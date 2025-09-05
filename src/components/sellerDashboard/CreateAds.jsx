import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { ScrollRestoration } from "react-router-dom";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import useBrandData from "@/hooks/useBrandData";
import useCategorydata from "@/hooks/useCategorydata";
import useMakeData from "@/hooks/useMakeData";
import TextInput from "@/components/forms/TextInput";
import SelectInput from "@/components/forms/SelectInput";
import TextAreaInput from "@/components/forms/TextAreaInput";
import FormSection from "@/components/forms/FormSection";
import ImageUpload from "@/components/forms/ImageUpload";
import { useSubCategorydata } from "@/hooks/vehiclesHooks/SellerDashboardVehiclesHooks";

const CreateAds = () => {
    const fileInputRef = useRef(null);
    const { data: allCategory } = useCategorydata();
    const { data: allSubCategory } = useSubCategorydata();
    
    console.log('allSubCategory', allSubCategory);
    const { data: allMake } = useMakeData();
    const { data: allBrand } = useBrandData();
    const [previewImages, setPreviewImages] = useState([]);
    const { register, handleSubmit, setValue } = useForm();
    const axiosSecure = useAxiosSecure();
    const [videoFile, setVideoFile] = useState(null);
    const [imageFiles, setImageFiles] = useState([]);

    const handleVideoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Check file size (50MB limit)
            if (file.size > 50 * 1024 * 1024) {
                toast.error("Video file size must be less than 50MB");
                e.target.value = '';
                return;
            }
            setVideoFile(file);
            setValue("video", file);
        }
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
            if (files.length > 20) {
                toast.error("Maximum of 20 images allowed");
                e.target.value = '';
                return;
            }

            // Clean up previous preview URLs
            previewImages.forEach(url => URL.revokeObjectURL(url));

            const imagePreviews = files.map(file => URL.createObjectURL(file));
            setPreviewImages(imagePreviews);
            setImageFiles(files); // Store the actual files
            setValue("images", files);
        }
    };

    const handleRemoveImage = (index) => {
        URL.revokeObjectURL(previewImages[index]);
        const updatedPreviews = previewImages.filter((_, i) => i !== index);
        const updatedFiles = imageFiles.filter((_, i) => i !== index);

        setPreviewImages(updatedPreviews);
        setImageFiles(updatedFiles);
        setValue("images", updatedFiles);
    };

    const handleImageClick = () => {
        fileInputRef.current.click();
    };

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

        // Image validation
        if (imageFiles.length === 0) {
            errors.push("At least one image is required");
        }

        if (imageFiles.length > 20) {
            errors.push("Maximum of 20 images allowed");
        }

        return errors;
    };

    const onSubmit = async (data) => {
        try {
            console.log("Form data:", data);
            console.log("Image files:", imageFiles);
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
                if (key !== 'images' && key !== 'video' && data[key] !== undefined && data[key] !== '') {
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

            // Add image files
            if (imageFiles.length > 0) {
                imageFiles.forEach(file => {
                    console.log("Adding image file:", file.name, file.size, file.type);
                    formData.append('images', file);
                });
            }

            // Add video file
            if (videoFile) {
                console.log("Adding video file:", videoFile.name, videoFile.size, videoFile.type);
                formData.append("video", videoFile);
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

            console.log("Sending request to:", `${import.meta.env.VITE_API_URL}/vehicle`);

            const res = await axiosSecure.post('/vehicle', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
                timeout: 60000, // Increase timeout for file uploads
            });

            console.log("Response received:", res);

            if (res) {
                toast.success(res?.data?.message || 'Ad created successfully!');
                // Reset form
                setPreviewImages([]);
                setImageFiles([]);
                setVideoFile(null);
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
                toast.error("File(s) too large. Please reduce file size.");
            } else if (error.response?.status === 400) {
                toast.error(error.response?.data?.message || "Invalid data provided");
            } else if (error.response?.status === 500) {
                toast.error("Server error. Please try again later or contact support.");
            } else if (error.code === 'ECONNABORTED') {
                toast.error("Request timeout. Please try again.");
            } else {
                toast.error(error?.response?.data?.message || 'Failed to create ad');
            }
        }
    };

    return (
        <div>
            <ScrollRestoration />
            <Helmet>
                <title>FusionTech | Create Ads</title>
            </Helmet>

            <h2 className="text-[24px] font-medium text-Dark my-4">Create Ads</h2>

            <div className="bg-[#FFF] p-5 rounded-lg">
                <div className="w-full my-4">
                    <div className="flex justify-between">
                        <h2 className="text-xl font-medium mb-4">Provide Basic Information</h2>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="text-[#191919] p-6 rounded-lg">
                        {/* Basic Information */}
                        <FormSection title="Basic Information">
                            <TextInput
                                label="Listing Title"
                                name="title"
                                register={register}
                                placeholder="Title"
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
                                placeholder="Category"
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
                                placeholder="Variant"
                            />
                            <TextInput
                                label="Kilometers"
                                name="kilometers"
                                type="number"
                                min="0"
                                register={register}
                                placeholder="Kilometers"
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
                                placeholder="Transmission"
                            />
                            <TextInput
                                label="Body Type"
                                name="bodyType"
                                register={register}
                                placeholder="Body Type"
                            />
                        </FormSection>

                        <FormSection>
                            <TextInput
                                label="Fuel Type"
                                name="fuelType"
                                register={register}
                                placeholder="Fuel Type"
                            />
                            <TextInput
                                label="Engine Size"
                                name="engineSize"
                                register={register}
                                placeholder="Engine Size"
                            />
                        </FormSection>

                        <FormSection>
                            <TextInput
                                label="Color"
                                name="color"
                                register={register}
                                placeholder="Color"
                            />
                            <TextInput
                                label="Drive Type"
                                name="driveType"
                                register={register}
                                placeholder="Drive Type"
                            />
                        </FormSection>

                        <FormSection>
                            <TextInput
                                label="Vin"
                                name="vin"
                                register={register}
                                placeholder="Vin"
                            />
                            <TextInput
                                label="Registration Number"
                                name="registrationNumber"
                                register={register}
                                placeholder="Registration Number"
                            />
                        </FormSection>

                        <FormSection>
                            <TextInput
                                label="Registration Expiry"
                                name="regoExpiry"
                                type="date"
                                register={register}
                                placeholder="Registration Expiry"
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
                                placeholder="Stock Type"
                            />
                        </FormSection>

                        {/* Other Details */}
                        <FormSection title="Other Details">
                            <TextInput
                                label="Year"
                                name="year"
                                type="number"
                                min="1900"
                                max={new Date().getFullYear() + 1}
                                register={register}
                                placeholder="Year"
                            />
                            <SelectInput
                                label="Make"
                                name="make"
                                register={register}
                                options={allMake?.map(make => ({
                                    value: make.name.toLowerCase(),
                                    label: make.name
                                }))}
                                placeholder="Make"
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
                                placeholder="Brand"
                            />
                            <TextInput
                                label="Model"
                                name="model"
                                register={register}
                                placeholder="Model"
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
                                placeholder="Weight"
                            />
                            <SelectInput
                                label="Height"
                                name="height"
                                register={register}
                                options={["Short", "Average", "Tall"].map(item => ({
                                    value: item.toLowerCase(),
                                    label: item
                                }))}
                                placeholder="Height"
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
                                placeholder="Price"
                                className="w-full md:w-1/2"
                            />
                        </FormSection>

                        {/* Location */}
                        <FormSection title="Location">
                            <TextInput
                                label="Suburb"
                                name="locationSuburb"
                                register={register}
                                placeholder="Suburb"
                            />
                            <TextInput
                                label="State"
                                name="locationState"
                                register={register}
                                placeholder="State"
                            />
                            <TextInput
                                label="Postcode"
                                name="locationPostcode"
                                register={register}
                                placeholder="Postcode"
                            />
                        </FormSection>

                        {/* Description */}
                        <FormSection title="Description" className="!flex-col">
                            <TextAreaInput
                                label="Detailed Description"
                                name="description"
                                register={register}
                                placeholder="Detailed description of your vehicle..."
                                rows={8}
                            />
                        </FormSection>

                        {/* Seller Information */}
                        <FormSection title="Seller Information">
                            <TextInput
                                label="Name"
                                name="dealerName"
                                register={register}
                                placeholder="Name"
                            />
                            <TextInput
                                label="Phone Number"
                                name="dealerPhone"
                                register={register}
                                placeholder="Phone Number"
                            />
                            <TextInput
                                label="Email Address"
                                name="dealerEmail"
                                register={register}
                                placeholder="Email Address"
                            />
                        </FormSection>

                        {/* Photos */}
                        <FormSection title="Photos" className="!flex-col">
                            <ImageUpload
                                existingImages={[]} // if editing, pass current images
                                previewImages={previewImages}
                                handleFileChange={handleFileChange}
                                handleRemoveExistingImage={() => { }} // not used in create
                                handleRemoveNewImage={handleRemoveImage} // map correctly
                                handleImageClick={handleImageClick}
                                fileInputRef={fileInputRef}
                            />
                        </FormSection>

                        <FormSection title="Video Upload">
                            <div className="w-full">
                                <label className="block font-medium mb-3">Video</label>
                                <input
                                    type="file"
                                    accept="video/mp4,video/mov,video/avi"
                                    onChange={handleVideoChange}
                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                />
                                {videoFile && (
                                    <p className="text-sm text-gray-600 mt-2">
                                        Selected: {videoFile.name}
                                    </p>
                                )}
                            </div>
                        </FormSection>

                        <div className="flex flex-col xxs:flex-row justify-center items-center gap-5 mt-6">
                            <button
                                type="submit"
                                className="border border-Primary py-[10px] px-[16px] rounded-lg text-sm text-Primary font-medium hover:bg-Primary hover:text-white transition-colors"
                            >
                                Create
                            </button>
                            {/* <button
                                type="button"
                                onClick={() => {
                                    // This button is for testing without files,
                                    // but the validation and form submission are now more robust.
                                    // Keeping it for now, but it might need adjustment
                                    // depending on how the test function is intended to be used.
                                    // For now, it will just trigger the validation and onSubmit.
                                    handleSubmit(onSubmit)();
                                }}
                                className="border border-gray-400 py-[10px] px-[16px] rounded-lg text-sm text-gray-600 font-medium hover:bg-gray-100 transition-colors"
                            >
                                Test (No Files)
                            </button> */}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateAds;






