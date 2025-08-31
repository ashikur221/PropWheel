import { Bookmark, Edit, Eye, Mail } from "lucide-react";
import { CustomBookMarkIcon } from "@/lib/CustomIconPackages";
import { Link } from "react-router-dom";
import { Skeleton } from "../ui/skeleton";
import Swal from "sweetalert2";
import { imageProvider } from "@/imageProvider/ImageProvider";
import { useBuyerSavedProperties } from "@/hooks/propertyHooks/BuyerDashboardPropertyHooks";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import SkeletonCard from "../contactComponents/SkeletonCard";

const SavedPropertyAdsCard = ({ data, removeAddsFunction }) => {

  const placeholderImage = "https://placehold.co/600x400";

  // console.log(data);

  return (
    <div className="bg-white border rounded-lg mb-6 overflow-hidden relative">
      <img
        className="w-full h-[320px] hover:scale-105 transform transition-all duration-300 ease-in-out"
        src={data?.image_urls?.[0] || placeholderImage}
        alt="property"
      />

      <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
          <h2 className="text-[#191919] text-base font-medium text-center sm:text-left">
            {data?.headline}
          </h2>
          <div className="flex items-center gap-4 font-light">
            <p className="font-bold">${data?.price}</p>
          </div>
        </div>
        <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
          {data?.bedrooms} Beds | {data?.bathrooms} Baths | {data?.land_area}{" "}
          {data?.land_unit}
        </p>
        <div className="flex flex-col xl:flex-row items-center justify-between gap-5 my-4">
          <div className="flex gap-5">
            <Link to={`/ads-property-details/${data?._id}`}>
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

  const { data: savedProperties, isLoading, refetch } = useBuyerSavedProperties();
  const axiosSecure = useAxiosSecure();


  const removeAddsFunction = async (id) => {
    // const toastId = toast.loading("Removing...");
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, remove it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axiosSecure.delete(`/save/${id}`);
          if (res) {
            // toast.success(res?.data?.message, { id: toastId });
            Swal.fire({
              title: "Removed!",
              text: res?.data?.message,
              icon: "success",
            });
            refetch();
          }
        } catch (error) {
          console.log(error);
          // toast.error(error?.response?.data?.message, { id: toastId });
          Swal.fire({
            title: "Error!",
            text: error?.response?.data?.message || "Something went wrong",
            icon: "error",
          });
        }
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
          <Link to={"/buyer-dashboard/save-ads/my-property"}>
            <button className="bg-[#015289] w-fit text-sm text-white px-4 py-3 cursor-pointer rounded-lg">
              View all Saved Properties
            </button>
          </Link>
        </div>

        {/* card section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
          {isLoading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : (
            <>
              {savedProperties?.data?.map((cardData, index) => (
                <SavedPropertyAdsCard
                  removeAddsFunction={removeAddsFunction}
                  key={index}
                  data={cardData?.item}
                />
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BuyerSavedPropertyAds;
