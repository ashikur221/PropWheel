import { SlideUp } from "@/animation/animate";
import { motion } from "framer-motion";
import { CustomBookMarkIcon } from "@/lib/CustomIconPackages";
import { Link } from "react-router-dom";
import Pagination from "../common/Pagination";
import { imageProvider } from "@/imageProvider/ImageProvider";

const SinglePropertyCard = ({ data, removeAddsFunction }) => {
  return (
    <div className="bg-[#F4F2F2] rounded-lg mb-6 relative overflow-hidden">
      <img
        className="w-full max-h-[280px] hover:scale-105 transform transition-all duration-300 ease-in-out"
        src={data?.imageUrls}
        alt="property"
      />

      <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
          <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
            {data?.title}
          </h2>
          <div className="flex items-center gap-4 font-light">
            <p className="font-bold">${data?.price}</p>
          </div>
        </div>
        <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
          {data?.bedrooms} Beds | {data?.bathrooms} Baths | {data?.squareFeet}{" "}
          sqft
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 my-4">
          <div className="flex gap-5">
            <Link to={`/property-view-details/${data?._id}`}>
              <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg border border-Primary [#191919] font-medium cursor-pointer">
                View Details
              </button>
            </Link>
          </div>
          <div
            onClick={() => removeAddsFunction(data?._id)}
            className="flex py-2 px-2 rounded-lg items-center gap-1 cursor-pointer"
          >
            <CustomBookMarkIcon />
            Remove
          </div>
        </div>
      </div>
    </div>
  );
};

const BuyerSavedProperty = () => {
  // Static property data
  const savedProperties = {
    data: [
      {
        property: {
          _id: "1",
          title: "Luxury Beachfront Villa",
          imageUrls: imageProvider.property6,
          price: "1,250,000",
          bedrooms: 4,
          bathrooms: 3,
          squareFeet: "3,200",
          location: "Malibu, CA",
        },
      },
      {
        property: {
          _id: "2",
          title: "Downtown Modern Loft",
          imageUrls: imageProvider.property7,
          price: "850,000",
          bedrooms: 2,
          bathrooms: 2,
          squareFeet: "1,500",
          location: "New York, NY",
        },
      },
      {
        property: {
          _id: "3",
          title: "Mountain View Cabin",
          imageUrls: imageProvider.property6,
          price: "650,000",
          bedrooms: 3,
          bathrooms: 2,
          squareFeet: "2,100",
          location: "Aspen, CO",
        },
      },
    ],
    pagination: {
      currentPage: 1,
      totalPages: 1,
      hasNextPage: false,
      hasPrevPage: false,
    },
  };

  const removeAddsFunction = (id) => {
    console.log("Remove property with id:", id);
    // In a real implementation, this would call an API to remove the saved property
  };

  return (
    <motion.div
      variants={SlideUp(0.2)}
      initial="initial"
      whileInView="animate"
      className="p-6"
    >
      <h1 className="text-[24px] text-Dark font-medium my-3 pb-4">
        My Saved Properties
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
        {savedProperties?.data?.map((item, index) => (
          <SinglePropertyCard
            key={index}
            data={item?.property}
            removeAddsFunction={removeAddsFunction}
          />
        ))}
      </div>
      <Pagination pagination={savedProperties?.pagination} />
    </motion.div>
  );
};

export default BuyerSavedProperty;
