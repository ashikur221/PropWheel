import useAxiosSecure from "@/hooks/useAxiosSecure";
import { useRecommendationAds } from "@/hooks/useBuyerHooks";
import { imageProvider } from "@/imageProvider/ImageProvider";
import { Bookmark } from "lucide-react";
import React from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const RecommendationCard = ({ data, refetch }) => {
  const axiosSecure = useAxiosSecure();
  const placeholderImage = "https://placehold.co/600x400";

  const saveAddsFunction = async (id, state) => {
    const payload = { vehicleId: id };
    const toastId = toast.loading(state ? "Removing..." : "Saving...");
    try {
      console.log('State', state)
      const res = state ? await axiosSecure.delete(`/save/${id}`) :
        await axiosSecure.post('/save', payload);
      // const res = await axiosSecure.delete(`/save`, payload);
      if (res) {
        toast.success(res?.data?.message, { id: toastId });
        refetch();
      }
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message, { id: toastId });
    }
  }


  return (
    <div className="border rounded-xl flex flex-col md:flex-row gap-5 p-5">
      <img
        src={data?.imageUrls?.[0] || placeholderImage}
        className="w-full md:h-auto md:w-24 h-24 object-cover rounded-lg"
        alt=""
      />
      <div className="space-y-5">
        <div className="flex justify-between gap-5 ">
          <p className="">{data?.title}</p>
          <p className="">${data?.price}</p>
        </div>

        <div className="flex justify-between items-center text-Grey gap-5">
          <Link to={`/ads-view-details/${data?._id}`}>
            <button className="bg-[#015289] text-sm text-white px-4 py-2 cursor-pointer rounded-lg">
              View Details
            </button>
          </Link>

          {/* <p onClick={() => saveAddsFunction(data?._id, data?.isSaved)} className={`flex cursor-pointer items-center ${data?.isSaved ? "text-Primary py-2 text-sm px-4 rounded-lg" : ""}`}>
            <Bookmark />
            {data?.isSaved ? "Remove" : "Save"}
          </p> */}
        </div>
      </div>
    </div>
  );
};

const BuyerRecomendation = () => {
  const { data: recommendation, refetch: recommendationRefetch } = useRecommendationAds();

  // console.log("Recomendation", recommendation);
  return (
    <div className="bg-white  p-5 rounded-[12px]">
      <div className="flex flex-col lg:flex-row justify-between items-center">
        <h2 className="text-[20px] font-medium text-Dark my-2">
          Recommended for You
        </h2>
        {/* <Link to={'/buyer-dashboard/save-ads'}>
          <button className="bg-[#015289] text-sm text-white px-4 py-3 cursor-pointer rounded-lg">
            View all Saved ads
          </button>
        </Link> */}
      </div>

      <div className="grid grid-cols-1 xlg:grid-cols-2 gap-5 mt-8">
        {
          recommendation?.map((item, index) => (
            <RecommendationCard data={item} refetch={recommendationRefetch} key={index} />
          ))}
      </div>
    </div>
  );
};

export default BuyerRecomendation;
