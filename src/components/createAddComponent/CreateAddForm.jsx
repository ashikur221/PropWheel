import React, { useRef } from "react";
import logo from "../../assets/logo/CreateLogo.png";
import { motion } from "framer-motion";
import { SlideUp } from "@/animation/animate";
import Title from "../common/Title";
import { useForm } from "react-hook-form";

const CreateAddForm = () => {
  const fileInputRef = useRef(null);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();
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
  return (
    <div className="py-6 ">
      <Title
        level="title48"
        className="text-center text-[#191919] text-[32px] md:text-[48px] "
      >
        Start by filling in the details below
      </Title>
      <p className="text-[#5A5C5F] py-4 w-full lg:w-[50%] mx-auto text-center font-light">
        Buying or selling a trailer has never been easier. Our platform is built
        to make the process simple, fast, and hassle-free. Just follow a few
        easy steps to get started and you're on your way.
      </p>

      <div className="w-full  my-4">
        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          variants={SlideUp()}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
          className="bg-[#F4F2F2] text-[#191919] p-6 rounded-lg"
        >
          {/* basic information */}
          <h2 className="text-xl font-medium mb-4">Basic Information</h2>

          <div className="flex flex-col md:flex-row gap-5 mb-4">
            <div className="w-full md:w-1/2">
              <label htmlFor="listingTitle" className="block  font-medium mb-3">
                Listing Title
              </label>
              <input
                id="listing-title"
                {...register("listingTitle", { required: true })}
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
              />
            </div>
          </div>

          {/* Description */}
          <h2 className="text-xl font-medium mb-4 mt-8">Description</h2>
          <div className="w-full mt-3 mr-5">
            <div className="w-full">
              <label htmlFor="description" className="block  font-medium mb-3">
                Detailed Description
              </label>
              <textarea
                id="description"
                {...register("description", { required: true })}
                className="block w-full min-h-[100px] md:min-h-[212px] bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
                required
              />
            </div>
          </div>

          {/* Seller Information */}
          <h2 className="text-xl font-medium mb-4 mt-8">Seller Information</h2>
          <div className="flex flex-col md:flex-row gap-5 mb-4">
            <div className="w-full md:w-1/3">
              <label htmlFor="name" className="block  font-medium mb-3">
                Name
              </label>
              <input
                id="name"
                {...register("name", { required: true })}
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
                required
              />
            </div>

            <div className="w-full md:w-1/3">
              <label htmlFor="phone number" className="block  font-medium mb-3">
                Phone Number
              </label>
              <input
                id="phoneNumber"
                {...register("phoneNumber", { required: true })}
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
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
              className="flex justify-center items-center w-full min-h-[200px] sm:min-h-[300px] md:min-h-[400px] bg-white px-4 py-3 text-[#5A5C5F] rounded-lg"
            >
              <img
                src={logo}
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
              Preview Listing
            </button>
            <button
              type="submit"
              className="bg-Primary py-[10px] px-[16px] rounded-lg text-[#fff] text-sm font-medium"
            >
              Publish Listing
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
};

export default CreateAddForm;
