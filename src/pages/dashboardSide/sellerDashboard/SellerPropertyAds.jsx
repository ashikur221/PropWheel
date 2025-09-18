import { ArrowLeft, ArrowRight, Download, Edit, Eye, Mail, QrCode } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { imageProvider } from "@/imageProvider/ImageProvider";
import Pagination from "@/components/common/Pagination";
import { useSellerProperties, useSellerSpecificProperties } from "@/hooks/propertyHooks/SellerDashboardPropertyHooks";
import { FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { QRCodeCanvas } from "qrcode.react";






const SellerPropertyAds = () => {
  const axiosSecure = useAxiosSecure();


  const [selectedAd, setSelectedAd] = useState(null);

  // 🔹 Download QR code
  const downloadQrCode = (id) => {
    const canvas = document.getElementById(`qr-property-${id}`);
    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");

    const downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = `ad-${id}-qrcode.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };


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

                {/* QR Preview Button */}
                <button
                  onClick={() => setSelectedAd(item)}
                  className="py-3 px-[16px] bg-[#FFF] text-[14px] border border-green-600 rounded-lg font-medium cursor-pointer flex items-center gap-2"
                >
                  <QrCode size={16} /> QR
                </button>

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

      {selectedAd && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[350px]">
            <h2 className="text-lg font-semibold mb-4 text-center">
              QR Code for {selectedAd?.headline}
            </h2>
            <div className="flex flex-col items-center gap-4">
              <QRCodeCanvas
                id={`qr-property-${selectedAd._id}`}
                value={`${window.location.origin}/ads-property-details/${selectedAd._id}`}
                size={200}
                includeMargin={true}
              />
              <button
                onClick={() => downloadQrCode(selectedAd._id)}
                className="px-4 py-2 bg-Primary text-white rounded-lg flex items-center gap-2"
              >
                <Download size={16} /> Download QR
              </button>
              <button
                onClick={() => setSelectedAd(null)}
                className="px-4 py-2 bg-gray-300 text-black rounded-lg mt-2"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerPropertyAds;
