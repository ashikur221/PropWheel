import { SlideUp } from "@/animation/animate";
import { motion } from "framer-motion";
import { CustomBookMarkIcon } from "@/lib/CustomIconPackages";
import { Link } from "react-router-dom";
import Pagination from "../common/Pagination";
import { imageProvider } from "@/imageProvider/ImageProvider";
import { useBuyerSavedProperties } from "@/hooks/propertyHooks/BuyerDashboardPropertyHooks";
import SkeletonCard from "../contactComponents/SkeletonCard";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import Swal from "sweetalert2";

const SinglePropertyCard = ({ data, removeAddsFunction }) => {
  const placeholderImage = "https://placehold.co/600x400";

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
        <div className="flex items-center justify-between gap-5 my-4">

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

const BuyerSavedProperty = () => {
  // Static property data

  const axiosSecure = useAxiosSecure();

  const { data: savedProperties, isLoading, refetch } = useBuyerSavedProperties();

  console.log(savedProperties);


  const removeAddsFunction = async (id) => {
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
          const res = await axiosSecure.delete(`/property/save/${id}`);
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
          // console.log(error)
          Swal.fire({
            title: "Removed!",
            text: error?.response?.data?.message,
            icon: "success",
          });
        }
      }
    });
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
        {
          isLoading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : (

            savedProperties?.data?.map((item, index) => (
              <SinglePropertyCard
                key={index}
                data={item?.item}
                removeAddsFunction={removeAddsFunction}
              />
            ))
          )
        }


      </div>
      <Pagination pagination={savedProperties?.pagination} />
    </motion.div>
  );
};

export default BuyerSavedProperty;
