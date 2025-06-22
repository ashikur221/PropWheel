import { useRef, useState } from "react";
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

const CreateAds = () => {
    const fileInputRef = useRef(null);
    const { data: allCategory } = useCategorydata();
    const { data: allMake } = useMakeData();
    const { data: allBrand } = useBrandData();
    const [previewImages, setPreviewImages] = useState([]);
    const { register, handleSubmit, setValue, getValues } = useForm();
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
                                register={register}
                                placeholder="Kilometers"
                            />
                        </FormSection>

                        <FormSection>
                            <TextInput
                                label="Transmission"
                                name="transmission"
                                register={register}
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
                                register={register}
                                placeholder="Registration Expiry"
                            />
                            <TextInput
                                label="Stock Type"
                                name="stockType"
                                register={register}
                                placeholder="Stock Type"
                            />
                        </FormSection>

                        {/* Other Details */}
                        <FormSection title="Other Details">
                            <TextInput
                                label="Year"
                                name="year"
                                register={register}
                                placeholder="Year"
                            />
                            <SelectInput
                                label="Make"
                                name="make"
                                register={register}
                                options={allMake?.map(make => ({
                                    value: make.name,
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
                                    value: brand.title,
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
                                    value: item,
                                    label: item
                                }))}
                                placeholder="Weight"
                            />
                            <SelectInput
                                label="Height"
                                name="height"
                                register={register}
                                options={["Short", "Average", "Tall"].map(item => ({
                                    value: item,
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

export default CreateAds;