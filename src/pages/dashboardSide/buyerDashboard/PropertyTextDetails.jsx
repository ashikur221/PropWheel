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
              <p className="font-bold">Land Area</p>
            </div>
            <div className="space-y-4">
              <p>: {data?.propertyType || "N/A"}</p>
              <p>: {data?.bedrooms || "N/A"}</p>
              <p>: {data?.bathrooms || "N/A"}</p>
              <p>: {data?.landArea ? `${data.landArea} ${data.landUnit}` : "N/A"}</p>
            </div>
          </div>
        </div>

        <div className="md:w-1/2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <p className="font-bold">Garage</p>
              <p className="font-bold">Furnished</p>
              <p className="font-bold">Price</p>
              <p className="font-bold">Status</p>
            </div>
            <div className="space-y-4">
              <p>: {data?.garage || "N/A"}</p>
              <p>: {data?.furnished ? "Yes" : "No"}</p>
              <p>: {data?.price || "N/A"}</p>
              <p>: {data?.status || "N/A"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Agent Information */}
      <div className="bg-gray-50 p-4 rounded-lg mb-8">
        <h3 className="font-bold text-lg mb-3">Agent Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="font-bold">Agent Name</p>
            <p>: {data?.dealerName || "N/A"}</p>
          </div>
          <div>
            <p className="font-bold">Agency</p>
            <p>: {data?.agencyName || "N/A"}</p>
          </div>
          <div>
            <p className="font-bold">Phone</p>
            <p>: {data?.dealerPhone || "N/A"}</p>
          </div>
          <div>
            <p className="font-bold">Email</p>
            <p>: {data?.dealerEmail || "N/A"}</p>
          </div>
        </div>
      </div>

      {/* Property Details */}
      <div className="bg-blue-50 p-4 rounded-lg mb-8">
        <h3 className="font-bold text-lg mb-3">Property Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="font-bold">Listing Type</p>
            <p>: {data?.stockType || "N/A"}</p>
          </div>
          <div>
            <p className="font-bold">Views</p>
            <p>: {data?.view || 0}</p>
          </div>
          <div>
            <p className="font-bold">Listed On</p>
            <p>: {data?.createdAt ? new Date(data.createdAt).toLocaleDateString() : "N/A"}</p>
          </div>
          <div>
            <p className="font-bold">Last Updated</p>
            <p>: {data?.updatedAt ? new Date(data.updatedAt).toLocaleDateString() : "N/A"}</p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mb-8">
        <h3 className="font-bold text-lg mb-3">Description</h3>
        <p className="text-gray-700 leading-relaxed">
          {data?.description || "No description available for this property."}
        </p>
      </div>

      {/* Video Section (if available) */}
      {data?.videoUrl && (
        <div className="mb-8">
          <h3 className="font-bold text-lg mb-3">Property Video</h3>
          <div className="aspect-video">
            <video 
              controls 
              className="w-full h-full rounded-lg"
              src={data.videoUrl}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyTextDetails;
