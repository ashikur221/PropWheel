import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { ScrollRestoration } from "react-router-dom";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import useCategorydata from "@/hooks/useCategorydata";
import TextInput from "@/components/forms/TextInput";
import SelectInput from "@/components/forms/SelectInput";
import TextAreaInput from "@/components/forms/TextAreaInput";
import FormSection from "@/components/forms/FormSection";
import ImageUpload from "@/components/forms/ImageUpload";

const PropertyCreateAds = () => {
    const fileInputRef = useRef(null);
    const videoInputRef = useRef(null);
    const { data: allCategory } = useCategorydata();
    const [previewImages, setPreviewImages] = useState([]);
    const [previewVideo, setPreviewVideo] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { register, handleSubmit, setValue, getValues, reset } = useForm();
    const axiosSecure = useAxiosSecure();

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

    const handleVideoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (previewVideo) {
                URL.revokeObjectURL(previewVideo);
            }
            const videoPreview = URL.createObjectURL(file);
            setPreviewVideo(videoPreview);
            setValue("video", file);
        }
    };

    const handleRemoveVideo = () => {
        if (previewVideo) {
            URL.revokeObjectURL(previewVideo);
            setPreviewVideo(null);
            setValue("video", null);
        }
    };

    const handleVideoClick = () => {
        videoInputRef.current.click();
    };

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        
        try {
            // Create FormData for file uploads
            const formData = new FormData();
            
            // Append all form data
            formData.append('status', 'current');
            formData.append('listing_type', data.listing_type);
            formData.append('price', data.price);
            formData.append('headline', data.headline);
            formData.append('description', data.description);
            formData.append('bedrooms', data.bedrooms);
            formData.append('bathrooms', data.bathrooms);
            formData.append('garages', data.garages);
            formData.append('land_area', data.land_area);
            formData.append('land_unit', data.land_unit);
            formData.append('street', data.street);
            formData.append('suburb', data.suburb);
            formData.append('state', data.state);
            formData.append('postcode', data.postcode);
            formData.append('country', data.country);
            formData.append('agent_name', data.agent_name);
            formData.append('agent_email', data.agent_email);
            formData.append('agent_phone', data.agent_phone);
            formData.append('agency_name', data.agency_name);
            formData.append('furnished', data.furnished || false);
            formData.append('property_category_id', data.property_category_id);
            
            // Append images
            if (data.images && data.images.length > 0) {
                data.images.forEach((image, index) => {
                    formData.append('images', image);
                });
            }
            
            // Append video
            if (data.video) {
                formData.append('video', data.video);
            }

            // Log the form data for debugging
            console.log("FormData contents:");
            for (let [key, value] of formData.entries()) {
                console.log(key, value);
            }

            const res = await axiosSecure.post('/property/listing/create', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            
            if (res.data.success) {
                toast.success('Property created successfully!');
                // Reset form
                reset();
                setPreviewImages([]);
                setPreviewVideo(null);
                // You might want to redirect to the property list page
            }
        } catch (error) {
            console.error('Error creating property:', error);
            toast.error(error?.response?.data?.message || 'Failed to create property');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div>
            <ScrollRestoration />
            <Helmet>
                <title>FusionTech | Create Property Ads</title>
            </Helmet>

            <h2 className="text-[24px] font-medium text-Dark my-4">Create Property Ads</h2>

            <div className="bg-[#FFF] p-5 rounded-lg">
                <div className="w-full my-4">
                    <div className="flex justify-between">
                        <h2 className="text-xl font-medium mb-4">Provide Basic Information</h2>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="text-[#191919] p-6 rounded-lg">
                        {/* Basic Information */}
                        <FormSection title="Basic Information">
                            <TextInput
                                label="Listing Headline"
                                name="headline"
                                register={register}
                                placeholder="Enter property headline"
                                required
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
                                required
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
                                required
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
                                    required
                                />

                                <TextInput
                                    label="Bathrooms"
                                    name="bathrooms"
                                    register={register}
                                    placeholder="Number of bathrooms"
                                    type="number"
                                    required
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
                                    required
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
                                    required
                                />

                                <TextInput
                                    label="Suburb"
                                    name="suburb"
                                    register={register}
                                    placeholder="Suburb"
                                    required
                                />

                                <TextInput
                                    label="State"
                                    name="state"
                                    register={register}
                                    placeholder="State"
                                    required
                                />

                                <TextInput
                                    label="Postcode"
                                    name="postcode"
                                    register={register}
                                    placeholder="Postcode"
                                    required
                                />

                                <TextInput
                                    label="Country"
                                    name="country"
                                    register={register}
                                    placeholder="Country"
                                    required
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
                                required
                            />
                        </FormSection>

                        {/* Agent Information */}
                        <FormSection title="Agent Information">
                            <TextInput
                                label="Agent Name"
                                name="agent_name"
                                register={register}
                                placeholder="Agent name"
                                required
                            />
                            <TextInput
                                label="Agent Phone"
                                name="agent_phone"
                                register={register}
                                placeholder="Agent phone number"
                                required
                            />
                            <TextInput
                                label="Agent Email"
                                name="agent_email"
                                register={register}
                                placeholder="Agent email address"
                                required
                            />
                            <TextInput
                                label="Agency Name"
                                name="agency_name"
                                register={register}
                                placeholder="Agency name"
                                required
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
                        <FormSection title="Video" className="!flex-col">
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
                                    accept="video/*"
                                    onChange={handleVideoChange}
                                    className="hidden"
                                />
                            </div>
                        </FormSection>

                        <div className="flex flex-col xxs:flex-row justify-center items-center gap-5 mt-6">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="border border-Primary py-[10px] px-[16px] rounded-lg text-sm text-Primary font-medium hover:bg-Primary hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Creating...' : 'Create'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PropertyCreateAds;