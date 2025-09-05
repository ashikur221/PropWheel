import { ArrowLeft, ArrowRight, Edit, Eye, Mail } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { imageProvider } from "@/imageProvider/ImageProvider";
import Pagination from "@/components/common/Pagination";
import { useSellerProperties, useSellerSpecificProperties } from "@/hooks/propertyHooks/SellerDashboardPropertyHooks";
import { FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import useAxiosSecure from "@/hooks/useAxiosSecure";

const SellerPropertyAds = () => {
  const axiosSecure = useAxiosSecure();


  const { data: propertyAllData, refetch: refetchPropertyAllData } = useSellerSpecificProperties();

  const deleteAdsFunction = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axiosSecure.delete(`/seller/properties/${id}`);
          if (res) {
            Swal.fire({
              title: "Deleted!",
              text: res?.data?.message,
              icon: "success"
            });
            refetchPropertyAllData();

          }
        } catch (error) {
          Swal.fire({
            title: "Deleted!",
            text: error?.response?.data?.message,
            icon: "success"
          });
          refetchPropertyAllData();
        }

      }
    });



  }

  const onPageChange = (page) => {
    console.log("Page changed to:", page);
    // You would typically fetch new data here
  };

  return (
    <div className="p-6">
      <div className="flex justify-between">
        <h1 className="text-[24px] text-Dark font-medium my-3 pb-4">
          My Properties
        </h1>
        <Link to={"/seller-dashboard/property/create-ads"}>
          <button className="px-[16px] py-[10px] rounded-lg bg-Primary text-[#FFF] text-[15px] font-medium button-hover">
            + Post new property
          </button>
        </Link>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
        {propertyAllData?.properties?.map((item, index) => (
          <div
            key={index}
            className="bg-[#F4F2F2] rounded-lg mb-6 overflow-hidden relative"
          >
            <img
              className="w-full h-[300px] hover:scale-105 transform transition-all duration-300 ease-in-out"
              src={item?.image_urls[0]}
              alt="property"
            />
            {item?.isActive ? (
              <p className="absolute top-2 left-2 rounded-lg text-xs md:text-base bg-Secondary py-2 px-4">
                Active ad
              </p>
            ) : (
              <p className="absolute top-2 left-2 rounded-lg text-xs md:text-base bg-red-500 py-2 px-4">
                Inactive ad
              </p>
            )}

            <Link to={`/seller-dashboard/property/edit-ads/${item?._id}`}>
              <p className="bg-white absolute top-2 right-2 rounded-xl p-2">
                <Edit />
              </p>
            </Link>
            <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
              <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
                <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
                  {item?.headline}
                </h2>
                <div className="flex items-center gap-4 font-light">
                  <div className="flex items-center gap-0.5">
                    <Eye size={20} />
                    <p>{item?.view}</p>
                  </div>
                  {/* <div className="flex items-center gap-1.5">
                  <Mail size={20} />
                  <p>{item?.inquiries || reusableCards?.mail}</p>
                </div> */}
                </div>
              </div>
              <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
                {item?.bedrooms} beds | {item?.bathrooms} baths | {item?.land_area} {item?.land_unit}
              </p>
              <p className="text-Primary font-medium text-lg text-center sm:text-left">
                {item?.price}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-5 my-4">
                <Link to={`/ads-property-details/${item?._id}`}>
                  <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] rounded-lg border border-Primary [#191919] font-medium cursor-pointer">
                    View Details
                  </button>
                </Link>

                <button
                  onClick={() => deleteAdsFunction(item?._id)}
                  className="py-3 px-[16px] bg-[#FFF] text-[14px] border border-Primary rounded-lg [#191919] font-medium cursor-pointer">
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Pagination
        pagination={propertyAllData?.pagination}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default SellerPropertyAds;
