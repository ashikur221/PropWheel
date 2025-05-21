import React from "react";
import logo from "../../assets/logo/CreateLogo.png";
import { motion } from "framer-motion";
import { SlideUp } from "@/animation/animate";
import Title from "../common/Title";

const CreateAddForm = () => {
  return (
    <div className="py-6 ">
     

      <Title level="title48" className="text-center text-[#191919] text-[48px] ">Start by filling in the details below</Title>

      <p className="text-[#5A5C5F] py-4 w-[50%] mx-auto text-center font-light">
        Buying or selling a trailer has never been easier. Our platform is built
        to make the process simple, fast, and hassle-free. Just follow a few
        easy steps to get started and you're on your way.
      </p>

      <div className="w-full  my-4">
        <motion.form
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
              <label
                htmlFor="listing-title"
                className="block  font-medium mb-3"
              >
                Listing Title
              </label>
              <input
                id="listing-title"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
              />
            </div>

            <div className="w-full md:w-1/2">
              <label htmlFor="category" className="block  font-medium mb-3">
                Category
              </label>
              <input
                id="category"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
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
                id="listing-title"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
              />
            </div>

            <div className="w-full md:w-1/2">
              <label htmlFor="Make" className="block  font-medium mb-3">
                Make
              </label>
              <input
                id="category"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Enter category"
              />
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-5 mb-4">
            <div className="w-full md:w-1/2">
              <label htmlFor="Brand" className="block  font-medium mb-3">
                Brand
              </label>
              <input
                id="listing-title"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
              />
            </div>

            <div className="w-full md:w-1/2">
              <label htmlFor="Model" className="block  font-medium mb-3">
                Model
              </label>
              <input
                id="category"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
              />
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-5 mb-4">
            <div className="w-full md:w-1/2">
              <label htmlFor="weight" className="block  font-medium mb-3">
                Weight
              </label>
              <input
                id="listing-title"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
              />
            </div>

            <div className="w-full md:w-1/2">
              <label htmlFor="length" className="block  font-medium mb-3">
                Length
              </label>
              <input
                id="category"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
              />
            </div>
          </div>

          {/* Location */}
          <h2 className="text-xl font-medium mb-4 mt-8">Location</h2>
          <div className="flex flex-col md:flex-row gap-5 mb-4">
            <div className="w-full md:w-1/3">
              <label htmlFor="weight" className="block  font-medium mb-3">
                City
              </label>
              <input
                id="listing-title"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
              />
            </div>

            <div className="w-full md:w-1/3">
              <label htmlFor="length" className="block  font-medium mb-3">
                Status
              </label>
              <input
                id="category"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
              />
            </div>
            <div className="w-full md:w-1/3">
              <label htmlFor="length" className="block  font-medium mb-3">
                Zip Code
              </label>
              <input
                id="category"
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
              <label htmlFor="price" className="block  font-medium mb-3">
                Detailed Description
              </label>
              <textarea
                id="price"
                className="block w-full h-[212px] bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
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
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
              />
            </div>

            <div className="w-full md:w-1/3">
              <label htmlFor="phone number" className="block  font-medium mb-3">
                Phone Number
              </label>
              <input
                id="name"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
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
                id="category"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Name"
              />
            </div>
          </div>

          {/* Description */}
          <h2 className="text-xl font-medium mb-4 mt-8">Photos</h2>
          <div className="w-full mt-3 mr-5">
            <div className="w-full">
              <label htmlFor="price" className="block  font-medium mb-3">
                Upload Photos
              </label>
              <div className="flex justify-center items-center w-full h-[412px] bg-white px-4 py-3 text-[#5A5C5F] rounded-lg">
                <img src={logo} alt="icon" />
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center gap-5 mt-6">
            <button className="border border-Primary py-[10px] px-[16px] rounded-lg text-sm text-Primary font-medium">
              Preview Listing
            </button>
            <button className="bg-Primary py-[10px] px-[16px] rounded-lg text-[#fff] text-sm font-medium">
              Publish Listing
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
};

export default CreateAddForm;
