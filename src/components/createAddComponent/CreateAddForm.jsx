import React from "react";

const CreateAddForm = () => {
  return (
    <div className="py-6 ">
      <h2 className="text-[#191919] font-bold text-[48px] my-6 text-center">
        Start by filling in the details below
      </h2>
      <p className="text-[#5A5C5F] py-4 w-[50%] mx-auto text-center font-light">
        Buying or selling a trailer has never been easier. Our platform is built
        to make the process simple, fast, and hassle-free. Just follow a few
        easy steps to get started and you're on your way.
      </p>

      <div className="w-full md:w-[1520px] mx-auto my-4">
        <form className="bg-[#F4F2F2] text-[#191919] p-6 rounded-lg">
          {/* basic information */}
          <h2 className="text-xl font-medium mb-4">Basic Information</h2>

          <div className="flex flex-col md:flex-row gap-4">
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
                placeholder="Enter listing title"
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
                placeholder="Enter category"
              />
            </div>
          </div>
          <div className="flex flex-col mt-3">
            <div className="w-full md:w-1/2">
              <label
                htmlFor="listing-title"
                className="block  font-medium mb-3"
              >
                Condition
              </label>
              <input
                id="condition"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Enter listing title"
              />
            </div>
          </div>

          {/* Trailer details */}
          <h2 className="text-xl font-medium mb-4 mt-8">Trailer Details</h2>
          <div className="flex flex-col md:flex-row gap-4 my-4">
            <div className="w-full md:w-1/2">
              <label htmlFor="Year" className="block  font-medium mb-3">
                Year
              </label>
              <input
                id="listing-title"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Enter listing title"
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
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="w-full md:w-1/2">
              <label
                htmlFor="Brand"
                className="block  font-medium mb-3"
              >
                Brand
              </label>
              <input
                id="listing-title"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Enter listing title"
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
                placeholder="Enter category"
              />
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="w-full md:w-1/2">
              <label
                htmlFor="Weight"
                className="block  font-medium mb-3"
              >
              Weight
              </label>
              <input
                id="listing-title"
                className="block w-full bg-white px-4 py-3 text-[#5A5C5F] rounded-lg  focus:outline-none focus:ring-2 focus:ring-primary"
                type="text"
                placeholder="Enter listing title"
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
                placeholder="Enter category"
              />
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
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
                placeholder="Enter listing title"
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
                placeholder="Enter category"
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateAddForm;
