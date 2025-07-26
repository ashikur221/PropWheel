import { Bookmark, Edit, Eye, Mail } from "lucide-react";
import { CustomBookMarkIcon } from "@/lib/CustomIconPackages";
import { Link } from "react-router-dom";
import { Skeleton } from "../ui/skeleton";
import Swal from "sweetalert2";
import { imageProvider } from "@/imageProvider/ImageProvider";

const SavedPropertyAdsCard = ({ data, removeAddsFunction }) => {
  return (
    <div className="bg-white border rounded-lg mb-6 overflow-hidden relative">
      <img
        className="w-full h-[320px] hover:scale-105 transform transition-all duration-300 ease-in-out"
        src={data?.imageUrls}
        alt="property"
      />

      <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
          <h2 className="text-[#191919] text-base font-medium text-center sm:text-left">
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
        <div className="flex flex-col xl:flex-row items-center justify-between gap-5 my-4">
          <div className="flex gap-5">
            <Link to={`/property-view-details/${data?._id}`}>
              <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg border border-Primary [#191919] font-medium cursor-pointer">
                View Details
              </button>
            </Link>
          </div>
          <div
            onClick={() => removeAddsFunction(data?._id)}
            className="flex items-center gap-1 cursor-pointer"
          >
            <CustomBookMarkIcon />
            Remove
          </div>
        </div>
      </div>
    </div>
  );
};

const BuyerSavedPropertyAds = () => {
  // Sample saved property data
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
          title: "Downtown Penthouse",
          imageUrls: imageProvider.property7,
          price: "2,500,000",
          bedrooms: 3,
          bathrooms: 2.5,
          squareFeet: "2,800",
          location: "New York, NY",
        },
      },
      {
        property: {
          _id: "3",
          title: "Mountain View Cabin",
          imageUrls: imageProvider.property6,
          price: "750,000",
          bedrooms: 3,
          bathrooms: 2,
          squareFeet: "1,800",
          location: "Aspen, CO",
        },
      },
    ],
  };

  const removeAddsFunction = async () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, remove it!",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire(
          "Removed!",
          "Your property has been removed from saved ads.",
          "success"
        );
      }
    });
  };

  return (
    <div>
      <div className="w-full bg-[#FFFFFF] p-5 rounded-lg">
        {/* header section */}
        <div className="flex flex-col md:flex-row justify-center md:justify-between items-center">
          <h2 className="text-[20px] font-medium text-Dark my-2">
            Your Saved Properties
          </h2>
          <Link to={"/buyer-dashboard/saved-properties"}>
            <button className="bg-[#015289] w-fit text-sm text-white px-4 py-3 cursor-pointer rounded-lg">
              View all Saved Properties
            </button>
          </Link>
        </div>

        {/* card section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
          {savedProperties?.data?.map((cardData, index) => (
            <SavedPropertyAdsCard
              removeAddsFunction={removeAddsFunction}
              key={index}
              data={cardData?.property}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BuyerSavedPropertyAds;
