import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { ScrollRestoration } from "react-router-dom";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import useBrandData from "@/hooks/useBrandData";
import useCategorydata from "@/hooks/useCategorydata";
import useMakeData from "@/hooks/useMakeData";
import { imageProvider } from "@/imageProvider/ImageProvider";
import TextInput from "@/components/forms/TextInput";
import SelectInput from "@/components/forms/SelectInput";
import TextAreaInput from "@/components/forms/TextAreaInput";
import FormSection from "@/components/forms/FormSection";
import ImageUpload from "@/components/forms/ImageUpload";


const PropertyEditAds = () => {

    const fileInputRef = useRef(null);
    const { data: allCategory } = useCategorydata();
    const { data: allMake } = useMakeData();
    const { data: allBrand } = useBrandData();
    const [previewImages, setPreviewImages] = useState([]);
    const { register, handleSubmit, setValue, reset, getValues } = useForm();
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

    const onSubmit = async (data) => {

        console.log(data);

        try {
            const formData = new FormData();
            Object.keys(data).forEach(key => {
                if (key !== 'images') formData.append(key, data[key]);
            });
            if (data.images?.length > 0) {
                data.images.forEach(file => formData.append('images', file));
            }

            const res = await axiosSecure.post('/vehicle', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if (res) toast.success(res?.data?.message);
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message);
        }
    };

    useEffect(() => {
        reset({
            title: "Luxury Apartment in Downtown",
            categoryId: "Sample Category",
            condition: "Sample Condition",
            price: "Sample Price",
            location: "Sample Location",
            description: "Sample Description",
            bed: 3,
            kitchen: 2,
            bath:4,
            drawing: 6,
            dining:4,
            sqft: 1000,
            price: 1394,
            images: []
        })
    }, [])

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
                        <h2 className="text-xl font-medium mb-4">Edit Basic Information</h2>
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
                        </FormSection>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <TextInput
                                label="Condition"
                                name="condition"
                                register={register}
                                placeholder="Working Condition"
                            />

                        </div>


                        <div className="my-10">
                            <h1 className="text-xl font-medium mb-4">House Details</h1>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <TextInput
                                    label="Bed"
                                    name="bed"
                                    register={register}
                                    placeholder="Bed"
                                />

                                <TextInput
                                    label="Kitchen"
                                    name="kitchen"
                                    register={register}
                                    placeholder="Kitchen"
                                />

                                <TextInput
                                    label="Bath"
                                    name="bath"
                                    register={register}
                                    placeholder="Bath"
                                />

                                <TextInput
                                    label="Drawing"
                                    name="drawing"
                                    register={register}
                                    placeholder="Drawing"
                                />

                                <TextInput
                                    label="Dining"
                                    name="dining"
                                    register={register}
                                    placeholder="Dining"
                                />

                                <TextInput
                                    label="Sqft"
                                    name="sqft"
                                    register={register}
                                    placeholder="Sqft"
                                />
                            </div>
                        </div>

                        <div className="my-10">
                            <h1 className="text-xl font-medium mb-4">Rent</h1>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <TextInput
                                    label="Price"
                                    name="price"
                                    register={register}
                                    placeholder="Price"
                                />


                            </div>
                        </div>


                        <div className="my-10">
                            <h1 className="text-xl font-medium mb-4">Location</h1>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <TextInput
                                    label="City"
                                    name="city"
                                    register={register}
                                    placeholder="City"
                                />

                                <TextInput
                                    label="State"
                                    name="state"
                                    register={register}
                                    placeholder="State"
                                />


                                <TextInput
                                    label="Zip Code"
                                    name="zipCode"
                                    register={register}
                                    placeholder="Zip Code"
                                />


                            </div>
                        </div>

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
                                Create
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PropertyEditAds;