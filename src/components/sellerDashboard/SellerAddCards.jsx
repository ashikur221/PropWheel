import { QRCodeCanvas } from "qrcode.react";
import { FaTrash } from "react-icons/fa";
import { Download, Edit, Eye, QrCode } from "lucide-react";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import React, { useContext, useState } from "react";
import { AuthContext } from "@/context";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import Pagination from "../common/Pagination";

const SellerAddCards = ({ data, onPageChange, refetchAllVehicles }) => {
  const { reusableCards } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const [selectedAd, setSelectedAd] = useState(null);

  // 🔹 Download QR code
  const downloadQrCode = (id) => {
    const canvas = document.getElementById(`qr-${id}`);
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

  // 🔹 Delete ad function
  const deleteAdsFunction = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axiosSecure.delete(`/seller/vehicles/${id}`);
          if (res) {
            Swal.fire({
              title: "Deleted!",
              text: res?.data?.message,
              icon: "success",
            });
            refetchAllVehicles();
          }
        } catch (error) {
          Swal.fire({
            title: "Error!",
            text: error?.response?.data?.message,
            icon: "error",
          });
          refetchAllVehicles();
        }
      }
    });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between">
        <h1 className="text-[24px] text-Dark font-medium my-3 pb-4">My Ads</h1>
        <Link to={"/seller-dashboard/create-ads"}>
          <button className="px-[16px] py-[10px] rounded-lg bg-Primary text-[#FFF] text-[15px] font-medium button-hover">
            + Post new ads
          </button>
        </Link>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
        {data?.vehicles?.map((item, index) => (
          <div
            key={index}
            className="bg-[#F4F2F2] rounded-lg mb-6 overflow-hidden relative"
          >
            <img
              className="w-full hover:scale-105 h-[300px] object-cover transform transition-all duration-300 ease-in-out"
              src={item?.imageUrls[0]}
              alt="image"
            />

            {/* Active / Inactive */}
            <p
              className={`absolute top-2 left-2 rounded-lg text-xs md:text-base py-2 px-4 ${item?.isActive ? "bg-Secondary" : "bg-red-500"
                }`}
            >
              {item?.isActive ? "Active ad" : "Inactive ad"}
            </p>

            <Link to={`/seller-dashboard/edit-card-details/${item._id}`}>
              <p className="bg-white absolute top-2 right-2 rounded-xl p-2">
                <Edit />
              </p>
            </Link>

            <div className="px-4 sm:px-6 md:px-8 pt-8 pb-3">
              <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-8">
                <h2 className="text-[#191919] text-lg font-medium text-center sm:text-left">
                  {item?.title}
                </h2>
                <div className="flex items-center gap-4 font-light">
                  <div className="flex items-center gap-0.5">
                    <Eye size={20} />
                    <p>{item?.view}</p>
                  </div>
                </div>
              </div>
              <p className="py-4 text-[#5A5C5F] font-light text-center sm:text-left">
                {item?.bodyType}
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-5 my-4">
                <Link to={`/ads-view-details/${item._id}`}>
                  <button className="py-[10px] px-[16px] bg-[#FFF] text-[14px] border border-Primary rounded-lg [#191919] font-medium cursor-pointer">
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

                {/* Delete Button */}
                <button
                  onClick={() => deleteAdsFunction(item?._id)}
                  className="py-3 px-[16px] bg-[#FFF] text-[14px] border border-Primary rounded-lg font-medium cursor-pointer"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <Pagination pagination={data?.pagination} onPageChange={onPageChange} />

      {/* Custom Modal */}
      {selectedAd && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[350px]">
            <h2 className="text-lg font-semibold mb-4 text-center">
              QR Code for {selectedAd.title}
            </h2>
            <div className="flex flex-col items-center gap-4">
              <QRCodeCanvas
                id={`qr-${selectedAd._id}`}
                value={`${window.location.origin}/ads-view-details/${selectedAd._id}`}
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

export default SellerAddCards;
