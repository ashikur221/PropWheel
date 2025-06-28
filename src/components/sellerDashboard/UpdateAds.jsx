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
// Constants for your select options
const WEIGHT_OPTIONS = [
    { value: 'light', label: 'Light' },
    { value: 'medium', label: 'Medium' },
    { value: 'heavy', label: 'Heavy' }
];

const HEIGHT_OPTIONS = [
    { value: 'short', label: 'Short' },
    { value: 'average', label: 'Average' },
    { value: 'tall', label: 'Tall' }
];

const UpdateAds = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const { data: allCategory } = useCategorydata();
    const { data: allMake } = useMakeData();
    const { data: allBrand } = useBrandData();

    console.log("ALl brands", allBrand);

    const [existingImages, setExistingImages] = useState([]);
    const [previewImages, setPreviewImages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        getValues,
        reset,
        formState: { errors }
    } = useForm();

    const axiosSecure = useAxiosSecure();

    // Fetch existing ad data
    useEffect(() => {
        const fetchAdData = async () => {
            try {
                setIsLoading(true);
                const res = await axiosSecure.get(`/vehicle/${id}`);
                console.log(res?.data);
                // if (data?.success) {
                //     const adData = data.data;

                //     // Set existing images
                //     setExistingImages(adData.images || []);

                //     // Prepare form data
                //     const formData = {
                //         title: adData.title,
                //         categoryId: adData.categoryId,
                //         variant: adData.variant,
                //         kilometers: adData.kilometers,
                //         transmission: adData.transmission,
                //         bodyType: adData.bodyType,
                //         fuelType: adData.fuelType,
                //         engineSize: adData.engineSize,
                //         color: adData.color,
                //         driveType: adData.driveType,
                //         vin: adData.vin,
                //         registrationNumber: adData.registrationNumber,
                //         regoExpiry: adData.regoExpiry,
                //         stockType: adData.stockType,
                //         year: adData.year,
                //         make: adData.make,
                //         brand: adData.brand,
                //         model: adData.model,
                //         weight: adData.weight,
                //         height: adData.height,
                //         price: adData.price,
                //         locationSuburb: adData.locationSuburb,
                //         locationState: adData.locationState,
                //         locationPostcode: adData.locationPostcode,
                //         description: adData.description,
                //         dealerName: adData.dealerName,
                //         dealerPhone: adData.dealerPhone,
                //         dealerEmail: adData.dealerEmail,
                //     };

                //     reset(formData);
                // }
            } catch (error) {
                console.error("Failed to fetch ad data:", error);
                toast.error(error.response?.data?.message || "Failed to load ad data");
                navigate("/dashboard/my-ads");
            } finally {
                setIsLoading(false);
            }
        };


    }, [id, axiosSecure, reset, navigate]);


    const { data: singleData, refetch: singleAdRefetch } = useQuery({
        queryKey: ["singleData", id],
        queryFn: async () => {
            try {
                setIsLoading(true);
                const res = await axiosSecure.get(`/vehicle/${id}`);
                console.log(res?.data);
                if (res) {
                    const adData = res?.data?.data;

                    // Set existing images
                    setExistingImages(adData.images || []);

                    // Prepare form data
                    const formData = {
                        title: adData.title,
                        categoryId: adData.categoryId,
                        variant: adData.variant,
                        kilometers: adData.kilometers,
                        transmission: adData.transmission,
                        bodyType: adData.bodyType,
                        fuelType: adData.fuelType,
                        engineSize: adData.engineSize,
                        color: adData.color,
                        driveType: adData.driveType,
                        vin: adData.vin,
                        registrationNumber: adData.registrationNumber,
                        regoExpiry: adData.regoExpiry,
                        stockType: adData.stockType,
                        year: adData.year,
                        make: adData.make,
                        brand: adData.brand,
                        model: adData.model,
                        weight: adData.weight,
                        height: adData.height,
                        price: adData.price,
                        locationSuburb: adData.locationSuburb,
                        locationState: adData.locationState,
                        locationPostcode: adData.locationPostcode,
                        description: adData.description,
                        dealerName: adData.dealerName,
                        dealerPhone: adData.dealerPhone,
                        dealerEmail: adData.dealerEmail,
                    };

                    reset(formData);
                }
                return res?.data?.data;
            } catch (error) {
                console.error("Failed to fetch ad data:", error);
                toast.error(error.response?.data?.message || "Failed to load ad data");
                // navigate("/dashboard/my-ads");
            } finally {
                setIsLoading(false);
            }
        }
    })


    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            // Validate file size and type
            const validFiles = files.filter(file => {
                if (file.size > 10 * 1024 * 1024) {
                    toast.error(`${file.name} is too large (max 10MB)`);
                    return false;
                }
                if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
                    toast.error(`${file.name} is not a supported image type`);
                    return false;
                }
                return true;
            });

            if (validFiles.length === 0) return;

            const imagePreviews = validFiles.map(file => URL.createObjectURL(file));
            setPreviewImages(prev => [...prev, ...imagePreviews]);

            // Get current files and append new ones
            const currentFiles = getValues("newImages") || [];
            setValue("newImages", [...currentFiles, ...validFiles]);
        }
    };

    const handleRemoveExistingImage = (index) => {
        // Mark existing image for deletion
        const imageToDelete = existingImages[index];
        const currentDeletions = getValues("imagesToDelete") || [];
        setValue("imagesToDelete", [...currentDeletions, imageToDelete.public_id]);

        // Remove from existing images display
        setExistingImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleRemoveNewImage = (index) => {
        // Remove from previews
        URL.revokeObjectURL(previewImages[index]);
        setPreviewImages(prev => prev.filter((_, i) => i !== index));

        // Remove from form files
        const currentFiles = getValues("newImages") || [];
        const updatedFiles = currentFiles.filter((_, i) => i !== index);
        setValue("newImages", updatedFiles);
    };

    const handleImageClick = () => {
        fileInputRef.current.click();
    };

    const onSubmit = async (data) => {
        if (isSubmitting) return;

        try {
            setIsSubmitting(true);

            const formData = new FormData();

            // Append all non-image data
            Object.keys(data).forEach(key => {
                if (key !== 'newImages' && key !== 'imagesToDelete') {
                    formData.append(key, data[key]);
                }
            });

            // Append images to delete
            if (data.imagesToDelete?.length > 0) {
                formData.append('imagesToDelete', JSON.stringify(data.imagesToDelete));
            }

            // Append new images
            if (data.newImages?.length > 0) {
                data.newImages.forEach(file => formData.append('images', file));
            }

            const res = await axiosSecure.put(`/vehicle/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (res.data.success) {
                toast.success("Ad updated successfully");
                navigate("/seller-dashboard/my-ads");
            }
        } catch (error) {
            console.error("Update failed:", error);
            toast.error(error.response?.data?.message || "Failed to update ad");
        } finally {
            setIsSubmitting(false);
        }
    };


    console.log('Adds Data', singleData)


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
                    const res = await axiosSecure.put(`/seller/ad-status/${id}`);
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
    }

    return (
        <div className="container mx-auto px-4 py-6">
            <Helmet>
                <title>FusionTech | Update Ad</title>
            </Helmet>

            <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex gap-4 items-center">
                        <h1 className="text-2xl font-bold text-gray-800">Update Your Ad</h1>
                        <button onClick={handlePublish} className={`${singleData?.isActive ? "bg-red-500 " : "bg-Primary"} text-white py-2 px-4 rounded`}>{singleData?.isActive ? "Unpublish Now" : "Publish Now"}</button>
                    </div>
                    <button
                        onClick={() => navigate(-1)}
                        className="text-gray-500 hover:text-gray-700"
                    >
                        ← Back
                    </button>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                    {/* Basic Information */}
                    <FormSection title="Basic Information">
                        <TextInput
                            label="Listing Title"
                            name="title"
                            register={register}
                            required
                            placeholder="Enter listing title"
                            error={errors.title}
                        />
                        <SelectInput
                            label="Category"
                            name="categoryId"
                            register={register}
                            required
                            options={allCategory?.categories?.map(cat => ({
                                value: cat._id,
                                label: cat.name
                            }))}
                            placeholder="Select category"
                            error={errors.categoryId}
                            defaultValue={getValues("categoryId")}
                        />
                    </FormSection>

                    <FormSection>
                        <TextInput
                            label="Variant"
                            name="variant"
                            register={register}
                            required
                            placeholder="Enter variant"
                            error={errors.variant}
                        />
                        <TextInput
                            label="Kilometers"
                            name="kilometers"
                            register={register}
                            required
                            placeholder="Enter kilometers"
                            error={errors.kilometers}
                        />
                    </FormSection>

                    <FormSection>
                        <TextInput
                            label="Transmission"
                            name="transmission"
                            register={register}
                            required
                            placeholder="Enter transmission type"
                            error={errors.transmission}
                        />
                        <TextInput
                            label="Body Type"
                            name="bodyType"
                            register={register}
                            required
                            placeholder="Enter body type"
                            error={errors.bodyType}
                        />
                    </FormSection>

                    <FormSection>
                        <TextInput
                            label="Fuel Type"
                            name="fuelType"
                            register={register}
                            required
                            placeholder="Enter fuel type"
                            error={errors.fuelType}
                        />
                        <TextInput
                            label="Engine Size"
                            name="engineSize"
                            register={register}
                            required
                            placeholder="Enter engine size"
                            error={errors.engineSize}
                        />
                    </FormSection>

                    <FormSection>
                        <TextInput
                            label="Color"
                            name="color"
                            register={register}
                            required
                            placeholder="Enter color"
                            error={errors.color}
                        />
                        <TextInput
                            label="Drive Type"
                            name="driveType"
                            register={register}
                            required
                            placeholder="Enter drive type"
                            error={errors.driveType}
                        />
                    </FormSection>

                    <FormSection>
                        <TextInput
                            label="VIN"
                            name="vin"
                            register={register}
                            required
                            placeholder="Enter VIN"
                            error={errors.vin}
                        />
                        <TextInput
                            label="Registration Number"
                            name="registrationNumber"
                            register={register}
                            required
                            placeholder="Enter registration number"
                            error={errors.registrationNumber}
                        />
                    </FormSection>

                    <FormSection>
                        <TextInput
                            label="Registration Expiry"
                            name="regoExpiry"
                            register={register}
                            required
                            placeholder="Enter registration expiry"
                            error={errors.regoExpiry}
                        />
                        <TextInput
                            label="Stock Type"
                            name="stockType"
                            register={register}
                            required
                            placeholder="Enter stock type"
                            error={errors.stockType}
                        />
                    </FormSection>

                    {/* Vehicle Details */}
                    <FormSection title="Vehicle Details">
                        <TextInput
                            label="Year"
                            name="year"
                            register={register}
                            required
                            placeholder="Enter year"
                            error={errors.year}
                        />
                        <SelectInput
                            label="Make"
                            name="make"
                            register={register}
                            required
                            options={allMake?.map(make => ({
                                value: make.name.toLowerCase(),
                                label: make.name
                            }))}
                            placeholder="Select make"
                            error={errors.make}
                            defaultValue={getValues("make")}
                            caseInsensitive={true}
                        />
                    </FormSection>

                    <FormSection>
                        <SelectInput
                            label="Brand"
                            name="brand"
                            register={register}
                            required
                            options={allBrand?.map(brand => ({
                                value: brand.title.toLowerCase(),
                                label: brand.title
                            }))}
                            placeholder="Select brand"
                            error={errors.brand}
                            defaultValue={getValues("brand")}
                            caseInsensitive={true}
                        />
                        <TextInput
                            label="Model"
                            name="model"
                            register={register}
                            required
                            placeholder="Enter model"
                            error={errors.model}
                        />
                    </FormSection>

                    <FormSection>
                        <SelectInput
                            label="Weight"
                            name="weight"
                            register={register}
                            required
                            options={WEIGHT_OPTIONS}
                            placeholder="Select weight"
                            error={errors.weight}
                            defaultValue={getValues("weight")}
                            caseInsensitive={true}
                        />
                        <SelectInput
                            label="Height"
                            name="height"
                            register={register}
                            required
                            options={HEIGHT_OPTIONS}
                            placeholder="Select height"
                            error={errors.height}
                            defaultValue={getValues("height")}
                            caseInsensitive={true}
                        />
                    </FormSection>

                    {/* Pricing */}
                    <FormSection title="Pricing" className="!flex-col">
                        <TextInput
                            label="Price"
                            name="price"
                            register={register}
                            required
                            placeholder="Enter price"
                            type="number"
                            className="w-full md:w-1/2"
                            error={errors.price}
                        />
                    </FormSection>

                    {/* Location */}
                    <FormSection title="Location">
                        <TextInput
                            label="Suburb"
                            name="locationSuburb"
                            register={register}
                            required
                            placeholder="Enter suburb"
                            error={errors.locationSuburb}
                        />
                        <TextInput
                            label="State"
                            name="locationState"
                            register={register}
                            required
                            placeholder="Enter state"
                            error={errors.locationState}
                        />
                        <TextInput
                            label="Postcode"
                            name="locationPostcode"
                            register={register}
                            required
                            placeholder="Enter postcode"
                            error={errors.locationPostcode}
                        />
                    </FormSection>

                    {/* Description */}
                    <FormSection title="Description" className="!flex-col">
                        <TextAreaInput
                            label="Detailed Description"
                            name="description"
                            register={register}
                            required
                            placeholder="Provide a detailed description of your vehicle..."
                            rows={6}
                            error={errors.description}
                        />
                    </FormSection>

                    {/* Seller Information */}
                    <FormSection title="Seller Information">
                        <TextInput
                            label="Name"
                            name="dealerName"
                            register={register}
                            required
                            placeholder="Enter your name"
                            error={errors.dealerName}
                        />
                        <TextInput
                            label="Phone Number"
                            name="dealerPhone"
                            register={register}
                            required
                            placeholder="Enter phone number"
                            error={errors.dealerPhone}
                        />
                        <TextInput
                            label="Email Address"
                            name="dealerEmail"
                            register={register}
                            required
                            placeholder="Enter email address"
                            type="email"
                            error={errors.dealerEmail}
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