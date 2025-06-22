import { imageProvider } from "@/imageProvider/ImageProvider";
import React, { useRef } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { Link, ScrollRestoration } from "react-router-dom";

const EditCardDetails = () => {
  const fileInputRef = useRef(null);
  const { register, handleSubmit, setValue } = useForm();
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setValue("photo", file);
    }
  };

  const handleImageClick = () => {
    fileInputRef.current.click();
  };
  const onSubmit = (data) => {
    console.log(data);
  };

  const handlePublishListing = () => {
    console.log('Publish listing')
  }

  return (
    <div>
      <ScrollRestoration />
      <Helmet>
        <title>FusionTech | Edit Card Details</title>
      </Helmet>

      <h2 className="text-[24px] font-medium text-Dark my-4">Edit Details</h2>


      <div className="bg-[#FFF] p-5 rounded-lg">
        <div className="w-full  my-4">
          <div className="flex justify-between">
            <h2 className="text-xl font-medium mb-4">Basic Information</h2>
            <button
              onClick={handlePublishListing}
              className="bg-Primary py-[4px] px-[8px] rounded-lg text-[#fff] text-sm font-medium"
            >
              Publish Listing
            </button>
          </div>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="text-[#191919] p-6 rounded-lg"
          >
            {/* basic information */}
            <div className="flex flex-col md:flex-row gap-5 mb-4">
              <div className="w-full md:w-1/2">
                <label
                  htmlFor="listingTitle"
                  className="block  font-medium mb-3"
                >
                  Listing Title
                </label>
                <input
                  id="listing-title"
                  {...register("listingTitle", { required: true })}
                  className="block w-full bg-white border border-[#F0F0F0] px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>

              <div className="w-full md:w-1/2">
                <label htmlFor="category" className="block  font-medium mb-3">
                  Category
                </label>
                <input
                  id="category"
                  {...register("category", { required: true })}
                  className="block w-full bg-white px-4 py-3 text-[#5A5C5F] border border-[#F0F0F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>
            </div>
            <div className="flex flex-col mt-3 mr-5">
              <div className="w-full md:w-1/2">
                <label htmlFor="condition" className="block  font-medium mb-3">
                  Condition
                </label>
                <input
                  id="condition"
                  {...register("condition", { required: true })}
                  className="block w-full bg-white px-4 py-3 border border-[#F0F0F0] text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>
            </div>

            {/* Trailer details */}
            <h2 className="text-xl font-medium mb-4 mt-8">Trailer Details</h2>
            <div className="flex flex-col md:flex-row gap-5 my-4">
              <div className="w-full md:w-1/2">
                <label htmlFor="Year" className="block  font-medium mb-3">
                  Year
                </label>
                <input
                  id="year"
                  {...register("year", { required: true })}
                  className="block w-full bg-white px-4 py-3 border border-[#F0F0F0]  text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>

              <div className="w-full md:w-1/2">
                <label htmlFor="Make" className="block  font-medium mb-3">
                  Make
                </label>
                <input
                  id="make"
                  {...register("make", { required: true })}
                  className="block w-full bg-white px-4 py-3 border border-[#F0F0F0]  text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Enter category"
                  required
                />
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-5 mb-4">
              <div className="w-full md:w-1/2">
                <label htmlFor="Brand" className="block  font-medium mb-3">
                  Brand
                </label>
                <input
                  id="bond"
                  {...register("bond", { required: true })}
                  className="block w-full bg-white px-4 py-3 border border-[#F0F0F0]  text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>

              <div className="w-full md:w-1/2">
                <label htmlFor="Model" className="block  font-medium mb-3">
                  Model
                </label>
                <input
                  id="modal"
                  {...register("modal", { required: true })}
                  className="block w-full bg-white px-4 py-3 border border-[#F0F0F0]  text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-5 mb-4">
              <div className="w-full md:w-1/2">
                <label htmlFor="weight" className="block  font-medium mb-3">
                  Weight
                </label>
                <input
                  id="wight"
                  {...register("weight", { required: true })}
                  className="block w-full bg-white px-4 py-3 border border-[#F0F0F0]  text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>

              <div className="w-full md:w-1/2">
                <label htmlFor="length" className="block  font-medium mb-3">
                  Length
                </label>
                <input
                  id="length"
                  {...register("length", { required: true })}
                  className="block w-full bg-white px-4 py-3 border border-[#F0F0F0]  text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>
            </div>

            {/* Pricing*/}
            <h2 className="text-xl font-medium mb-4 mt-8">Pricing</h2>
            <div className="flex flex-col mt-3 mr-5">
              <div className="w-full md:w-1/2">
                <label htmlFor="price" className="block  font-medium mb-3">
                  Price
                </label>
                <input
                  id="price"
                  {...register("price", { required: true })}
                  className="block w-full bg-white px-4 py-3 border border-[#F0F0F0]  text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>
            </div>

            {/* Location */}
            <h2 className="text-xl font-medium mb-4 mt-8">Location</h2>
            <div className="flex flex-col md:flex-row gap-5 mb-4">
              <div className="w-full md:w-1/3">
                <label htmlFor="city" className="block  font-medium mb-3">
                  City
                </label>
                <input
                  id="city"
                  {...register("city", { required: true })}
                  className="block w-full bg-white px-4 py-3 border border-[#F0F0F0]  text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>

              <div className="w-full md:w-1/3">
                <label htmlFor="status" className="block  font-medium mb-3">
                  Status
                </label>
                <input
                  id="status"
                  {...register("status", { required: true })}
                  className="block w-full bg-white px-4 py-3 border border-[#F0F0F0]  text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>
              <div className="w-full md:w-1/3">
                <label htmlFor="length" className="block  font-medium mb-3">
                  Zip Code
                </label>
                <input
                  id="zipCode"
                  {...register("zipCode", { required: true })}
                  className="block w-full bg-white px-4 py-3 border border-[#F0F0F0]  text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                />
              </div>
            </div>

            {/* Description */}
            <h2 className="text-xl font-medium mb-4 mt-8">Description</h2>
            <div className="w-full mt-3 mr-5">
              <div className="w-full">
                <label
                  htmlFor="description"
                  className="block  font-medium mb-3"
                >
                  Detailed Description
                </label>
                <textarea
                  id="description"
                  {...register("description", { required: true })}
                  className="block w-full min-h-[100px] md:min-h-[212px] border border-[#F0F0F0]  bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>
            </div>

            {/* Seller Information */}
            <h2 className="text-xl font-medium mb-4 mt-8">
              Seller Information
            </h2>
            <div className="flex flex-col md:flex-row gap-5 mb-4">
              <div className="w-full md:w-1/3">
                <label htmlFor="name" className="block  font-medium mb-3">
                  Name
                </label>
                <input
                  id="name"
                  {...register("name", { required: true })}
                  className="block w-full bg-white px-4 py-3 border border-[#F0F0F0]  text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>

              <div className="w-full md:w-1/3">
                <label
                  htmlFor="phone number"
                  className="block  font-medium mb-3"
                >
                  Phone Number
                </label>
                <input
                  id="phoneNumber"
                  {...register("phoneNumber", { required: true })}
                  className="block w-full bg-white px-4 py-3 text-[#5A5C5F] border border-[#F0F0F0]  rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>
              <div className="w-full md:w-1/3">
                <label
                  htmlFor="Email Address"
                  className="block  font-medium mb-3"
                >
                  Email Address
                </label>
                <input
                  id="emailAddress"
                  {...register("emailAddress", { required: true })}
                  className="block w-full bg-white px-4 py-3 text-[#5A5C5F] border border-[#F0F0F0]  rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  type="text"
                  placeholder="Name"
                  required
                />
              </div>
            </div>

            {/* upload photos */}
            <h2 className="text-xl font-medium mb-4 mt-8">Photos</h2>
            <div className="w-full mt-3">
              <label htmlFor="photos" className="block font-medium mb-3">
                Upload Photos
              </label>
              <div
                onClick={handleImageClick}
                className="flex justify-center items-center border border-dashed border-Primary w-full min-h-[200px] sm:min-h-[300px] md:min-h-[400px] bg-white px-4 py-3 text-[#5A5C5F] rounded-lg"
              >
                <img
                  src={imageProvider.logo}
                  alt="icon"
                  className="max-w-[80%] max-h-[300px] object-contain"
                />
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
              </div>
            </div>

            <div className="flex flex-col xxs:flex-row justify-center items-center gap-5 mt-6">
              <button className="border border-Primary py-[10px] px-[16px] rounded-lg text-sm text-Primary font-medium">
                Update 
              </button>
            </div>
          </form>
        </div>
      </div >
    </div >
  );
};

export default EditCardDetails;
