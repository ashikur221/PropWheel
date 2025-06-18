import { CustomLocationIcon } from "@/lib/CustomIconPackages";
import React from "react";
import { Link } from "react-router-dom";

const PropertyDetails = ({data}) => {
  return (
    <div className="my-10">
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-1/2">
          <p className="text-Grey flex gap-2">
            <CustomLocationIcon /> {data?.locationPostcode} {data?.locationState},  {data?.locationSuburb}
          </p>
          <div className="grid grid-cols-2 w-1/2 gap-5 my-5">
            <p className="font-bold">Make</p>
            <p className="">: Lorem ipsum dolor </p>
            <p className="font-bold">Brand</p>
            <p className="">: Lorem ipsum dolor </p>
            <p className="font-bold">Year</p>
            <p className="">: 2025 </p>
            <p className="font-bold">Seller Name</p>
            <p className="">: Lorem ipsum dolor </p>
            <p className="font-bold">Phone Number</p>
            <p className="">: XXXXXXXXXXX </p>
          </div>
        </div>
        <div className="lg:w-1/2">
          <p className="font-bold text-2xl">$999,000</p>
          <div className="grid grid-cols-2 w-1/2 gap-5 my-5">
            <p className="font-bold">Model</p>
            <p className="">: Lorem ipsum dolor </p>
            <p className="font-bold">Weight</p>
            <p className="">: Lorem ipsum dolor </p>
            <p className="font-bold">Height</p>
            <p className="">: Lorem ipsum dolor </p>
            <p className="font-bold">Email</p>
            <p className="">: info@gmail.com </p>
          </div>
        </div>
      </div>

      <div className="">
        <p className="font-bold">Description</p>
        <p className="font-opensans">
          Lorem ipsum dolor sit amet consectetur. Lacus velit lorem risus
          egestas volutpat ac. Ut at leo quam eget tempor tincidunt feugiat
          aliquet. Eget egestas elit ut turpis tristique amet eget ut dictumst.
          Tortor donec etiam egestas sed sit. Tortor a dolor mi risus et lorem
          hac blandit. Viverra porta purus urna adipiscing porta platea
          malesuada. Enim vitae vel gravida risus. Pellentesque condimentum
          pellentesque sed diam. Dignissim feugiat in placerat tempor. Volutpat
          sapien facilisis nunc eu purus sem neque. Scelerisque viverra
          pellentesque enim netus. Lorem ipsum dolor sit amet consectetur. Lacus
          velit lorem risus egestas volutpat ac. Ut at leo quam eget tempor
          tincidunt feugiat aliquet. Eget egestas elit ut turpis tristique amet
          eget ut dictumst. Tortor donec etiam egestas sed sit. Tortor a dolor
          mi risus et lorem hac blandit. Viverra porta purus urna adipiscing
          porta platea malesuada. Enim vitae vel gravida risus. Pellentesque
          condimentum pellentesque sed diam. Dignissim feugiat in placerat
          tempor. Volutpat sapien facilisis nunc eu purus sem neque. Scelerisque
          viverra pellentesque enim netus.
        </p>
      </div>

      <div className="w-fit mx-auto my-6 pt-4 flex gap-4">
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
      </div>
    </div>
  );
};

export default PropertyDetails;
