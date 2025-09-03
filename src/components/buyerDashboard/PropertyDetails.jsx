import { CustomLocationIcon } from "@/lib/CustomIconPackages";
import React from "react";
import { Link } from "react-router-dom";

const PropertyDetails = ({ data }) => {
  console.log('property details data:', data);
  return (
    <div className="my-10">
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-1/2">
          <p className="text-Grey flex gap-2">
            <CustomLocationIcon /> {data?.locationPostcode} {data?.locationState},  {data?.locationSuburb}
          </p>
          <div className="grid grid-cols-2 w-1/2 gap-5 my-5">
            <p className="font-bold">Make</p>
            <p className="">: {data?.make}</p>
            <p className="font-bold">Brand</p>
            <p className="">: {data?.brand} </p>
            <p className="font-bold">Year</p>
            <p className="">: {data?.year} </p>
            <p className="font-bold">Seller Name</p>
            <p className="">: {data?.dealerName} </p>
            <p className="font-bold">Phone Number</p>
            <p className="">: {data?.dealerPhone} </p>
          </div>
        </div>
        <div className="lg:w-1/2">
          <p className="font-bold text-2xl">${data?.price}</p>
          <div className="grid grid-cols-2 w-1/2 gap-5 my-5">
            <p className="font-bold">Model</p>
            <p className="">: {data?.model} </p>
            <p className="font-bold">Weight</p>
            <p className="">: {data?.weight} </p>
            <p className="font-bold">Height</p>
            <p className="">: {data?.height} </p>
            <p className="font-bold">Email</p>
            <p className="">: {data?.dealerEmail} </p>
          </div>
        </div>
      </div>

      <div className="">
        <p className="font-bold">Description</p>
        <p className="font-opensans">
          {data?.description}
        </p>
        {
          data?.videoUrl && 
          <div className="my-10">
            <p className="font-bold text-3xl text-center my-3">Vehicle's Video</p>
            <video
              controls
              className="w-8/10 mx-auto   rounded-lg"
              src={data?.videoUrl}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        }

      </div>

      {/* <div className="w-fit mx-auto my-6 pt-4 flex gap-4">
        <Link to={"/seller-dashboard/edit-card-details"}>
          <button className="text-[#015289] w-[165px] bg-white px-2 border border-Primary rounded-lg py-1.5 cursor-pointer button-hover">
            Edit
          </button>
        </Link>
        <Link to={"/buyer-dashboard/buyer-messages"}>
          <button className="bg-[#015289] text-white px-4 rounded-lg py-2 cursor-pointer button-hover">
            Delete Listing
          </button>
        </Link>
      </div> */}
    </div>
  );
};

export default PropertyDetails;
