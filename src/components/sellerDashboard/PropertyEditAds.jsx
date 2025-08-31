import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { ScrollRestoration, useParams } from "react-router-dom";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import useCategorydata from "@/hooks/useCategorydata";
import TextInput from "@/components/forms/TextInput";
import SelectInput from "@/components/forms/SelectInput";
import TextAreaInput from "@/components/forms/TextAreaInput";
import FormSection from "@/components/forms/FormSection";
import ImageUpload from "@/components/forms/ImageUpload";
import { useSellerProperty } from "@/hooks/propertyHooks/SellerDashboardPropertyHooks";
import Swal from "sweetalert2";


const PropertyEditAds = () => {

    const fileInputRef = useRef(null);
    const { data: allCategory } = useCategorydata();
    const [previewImages, setPreviewImages] = useState([]);
    const { register, handleSubmit, setValue, reset, getValues } = useForm();
    const axiosSecure = useAxiosSecure();
    const { id } = useParams();
    const { data: propertyData, refetch: refetchPropertyData } = useSellerProperty(id);

    console.log(propertyData);



    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            previewImages.forEach(url => URL.revokeObjectURL(url));
            const imagePreviews = files.map(file => URL.createObjectURL(file));
            setPreviewImages(imagePreviews);
            setValue("images", files);
        }
    };

    const handleRemoveImage = (index) => {
        URL.revokeObjectURL(previewImages[index]);
        const updatedPreviews = previewImages.filter((_, i) => i !== index);
        setPreviewImages(updatedPreviews);
        const currentFiles = getValues("images") || [];
        const updatedFiles = currentFiles.filter((_, i) => i !== index);
        setValue("images", updatedFiles);
    };

    const handleImageClick = () => {
        fileInputRef.current.click();
    };

    const onSubmit = async (data) => {
        console.log(data);

        try {
            const formData = new FormData();

            // Add all form fields except images
            Object.keys(data).forEach(key => {
                if (key !== 'images') {
                    if (typeof data[key] === 'boolean') {
                        formData.append(key, data[key].toString());
                    } else {
                        formData.append(key, data[key]);
                    }
                }
            });

            // Add new images if any
            if (data.images?.length > 0) {
                data.images.forEach(file => formData.append('images', file));
            }

            console.log(formData)

            const res = await axiosSecure.put(`/property/listing/update/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (res.data.success) {
                toast.success('Property updated successfully!');
            }
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || 'Failed to update property');
        }
    };

    useEffect(() => {
        if (propertyData) {
            reset({
                headline: propertyData.headline || "",
                property_category_id: propertyData.property_category_id || "",
                listing_type: propertyData.listing_type || "sale",
                price: propertyData.price || "",
                description: propertyData.description || "",
                bedrooms: propertyData.bedrooms || "",
                bathrooms: propertyData.bathrooms || "",
                garages: propertyData.garages || "",
                land_area: propertyData.land_area || "",
                land_unit: propertyData.land_unit || "sqm",
                street: propertyData.street || "",
                suburb: propertyData.suburb || "",
                state: propertyData.state || "",
                postcode: propertyData.postcode || "",
                country: propertyData.country || "",
                agent_name: propertyData.agent_name || "",
                agent_email: propertyData.agent_email || "",
                agent_phone: propertyData.agent_phone || "",
                agency_name: propertyData.agency_name || "",
                furnished: propertyData.furnished || false,
                images: []
            });

            // Set existing images as preview
            if (propertyData.image_urls && propertyData.image_urls.length > 0) {
                setPreviewImages(propertyData.image_urls);
            }
        }
    }, [propertyData, reset])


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
                    refetchPropertyData();
                }


            }
        });
    }

    return (
        <div>
            <ScrollRestoration />
            <Helmet>
                <title>FusionTech | Edit Property Ads</title>
            </Helmet>

            <h2 className="text-[24px] font-medium text-Dark my-4">Edit Property Ads</h2>

            <div className="bg-[#FFF] p-5 rounded-lg">
                <div className="w-full my-4">
                    <div className="flex justify-between">
                        <h2 className="text-xl font-medium mb-4">Edit Basic Information of {propertyData?.headline}</h2>
                        <button onClick={handlePublish} className={`${propertyData?.isActive ? "bg-red-500 " : "bg-Primary"} text-white py-2 px-4 rounded`}>{propertyData?.isActive ? "Unpublish Now" : "Publish Now"}</button>

                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="text-[#191919] p-6 rounded-lg">
                        {/* Basic Information */}
                        <FormSection title="Basic Information">
                            <TextInput
                                label="Listing Title"
                                name="headline"
                                register={register}
                                placeholder="Enter property headline"
                            />
                            <SelectInput
                                label="Property Category"
                                name="property_category_id"
                                register={register}
                                options={allCategory?.categories?.map(cat => ({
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


                        <div className="my-10">
                            <h1 className="text-xl font-medium mb-4">Property Details</h1>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <TextInput
                                    label="Bedrooms"
                                    name="bedrooms"
                                    register={register}
                                    placeholder="Number of bedrooms"
                                    type="number"
                                />

                                <TextInput
                                    label="Bathrooms"
                                    name="bathrooms"
                                    register={register}
                                    placeholder="Number of bathrooms"
                                    type="number"
                                />

                                <TextInput
                                    label="Garages"
                                    name="garages"
                                    register={register}
                                    placeholder="Number of garages"
                                    type="number"
                                />

                                <TextInput
                                    label="Land Area"
                                    name="land_area"
                                    register={register}
                                    placeholder="Land area"
                                    type="number"
                                />

                                <SelectInput
                                    label="Land Unit"
                                    name="land_unit"
                                    register={register}
                                    options={[
                                        { value: "sqm", label: "Square Meters" },
                                        { value: "sqft", label: "Square Feet" },
                                        { value: "acres", label: "Acres" }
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
                            </div>
                        </div>

                        <div className="my-10">
                            <h1 className="text-xl font-medium mb-4">Pricing</h1>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <TextInput
                                    label="Price"
                                    name="price"
                                    register={register}
                                    placeholder="Enter price"
                                    type="number"
                                />
                            </div>
                        </div>


                        <div className="my-10">
                            <h1 className="text-xl font-medium mb-4">Location</h1>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <FormSection title="Description" className="!flex-col">
                            <TextAreaInput
                                label="Detailed Description"
                                name="description"
                                register={register}
                                placeholder="Detailed description of your property..."
                                rows={8}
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
                        <div className="flex flex-col xxs:flex-row justify-center items-center gap-5 mt-6">
                            <button
                                type="submit"
                                className="border border-Primary py-[10px] px-[16px] rounded-lg text-sm text-Primary font-medium hover:bg-Primary hover:text-white transition-colors"
                            >
                                Update Property
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PropertyEditAds;