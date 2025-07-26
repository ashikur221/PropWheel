import { CustomLocationIcon } from "@/lib/CustomIconPackages";
import React from "react";

const PropertyTextDetails = ({ data }) => {
  return (
    <div className="my-10">
      <p className="text-Grey flex gap-2 items-center mb-6">
        <CustomLocationIcon />
        <span>
          {data?.location} {data?.locationState}, {data?.locationSuburb}
        </span>
      </p>

      {/* Property Highlights */}
      <div className="flex flex-col md:flex-row gap-8 mb-8">
        <div className="md:w-1/2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <p className="font-bold">Property Type</p>
              <p className="font-bold">Bedrooms</p>
              <p className="font-bold">Bathrooms</p>
              <p className="font-bold">Square Feet</p>
            </div>
            <div className="space-y-4">
              <p>: {data?.propertyType || "Villa"}</p>
              <p>: {data?.bedrooms || "4"}</p>
              <p>: {data?.bathrooms || "3"}</p>
              <p>: {data?.squareFeet || "3,200"}</p>
            </div>
          </div>
        </div>

        <div className="md:w-1/2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <p className="font-bold">Year Built</p>
              <p className="font-bold">Garage</p>
              <p className="font-bold">Price</p>
              <p className="font-bold">Agent</p>
            </div>
            <div className="space-y-4">
              <p>: {data?.yearBuilt || "2020"}</p>
              <p>: {data?.garage || "2"}</p>
              <p>: {data?.price || "1,250,000"}</p>
              <p>: {data?.dealerName || "Prime Properties"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-gray-50 p-4 rounded-lg mb-8">
        <h3 className="font-bold text-lg mb-3">Contact Information</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="font-bold">Phone</p>
            <p>: {data?.dealerPhone || "+1 (555) 123-4567"}</p>
          </div>
          <div>
            <p className="font-bold">Email</p>
            <p>: {data?.dealerEmail || "contact@primeproperties.com"}</p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mb-8">
        <h3 className="font-bold text-lg mb-3">Description</h3>
        <p className="text-gray-700 leading-relaxed">
          {data?.description || "This beautiful property features..."}
        </p>
      </div>
    </div>
  );
};

export default PropertyTextDetails;
