import Title from "@/components/common/Title";
import React, { useState } from "react";
import details1 from "@/assets/images/details1.png";
import details2 from "@/assets/images/details2.png";
import { ChevronLeft, ChevronRight } from "lucide-react";
import DetailsImageBanner from "@/components/buyerDashboard/DetailsImageBanner";
import { CustomLocationIcon } from "@/lib/CustomIconPackages";
import PropertyDetails from "@/components/buyerDashboard/PropertyDetails";
import { Helmet } from "react-helmet-async";
import { ScrollRestoration, useNavigate, useParams } from "react-router-dom";
import { CommonPageWrapper } from "@/components/common/CommonPageWrapper";
import { useMutation, useQuery } from "@tanstack/react-query";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import CommonBtn2 from "@/components/common/CommonBtn2";
import SellerContactPopup from "./SellerContactPopup";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useAuth } from "@/hooks/useAuth";

const AdsViewDetails = () => {
  const axiosSecure = useAxiosSecure();
  const axiosPublic = useAxiosPublic();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { id } = useParams();

  const {
    data: adsData,
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["adsData", id],
    queryFn: async () => {
      const res = await axiosPublic.get(`/vehicle/${id}`);
      return res?.data?.data;
    },
  });

  console.log(adsData)

  const { data: manageView } = useQuery({
    queryKey: ["manageView", id],
    queryFn: async () => {
      const res = await axiosSecure.put(`/vehicle/view/${id}`);
      return res?.data?.data;
    },
  });

  const createChatRoom = useMutation({
    mutationFn: async (chatData) => {
      const res = await axiosSecure.post(`/chats`, chatData);
      return res.data;
    },
    onSuccess: (data) => {
      console.log(data?.data?._id)
      console.log("Chat room created:");
      navigate(`/messages/${data?.data?._id}`);
    },
    onError: (error) => {
      console.error("Error creating chat:", error);
    },
  });

  const handleClick = () => {
    const payload = {
      listingId: id,
      listingType: "vehicle"
    };
    createChatRoom.mutate(payload);
  };
  return (
    <div>
      <ScrollRestoration />
      <Helmet>
        <title>FusionTech | Ads View Details</title>
      </Helmet>
      <CommonPageWrapper>
        <div className="">
          <div className="flex flex-col xmd:flex-row gap-3 justify-between items-center">
            <div className="">
              <button
                onClick={() => navigate(-1)}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded"
              >
                ⬅️ Go Back
              </button>
            </div>

            <div className="">
              <p className="text-sm text-center text-gray-600 my-2">
                Contact with seller
              </p>
              <div className="flex flex-col md:flex-row gap-3">

                {/* <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${adsData?.dealerEmail}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-[10px] px-20 rounded-lg border border-Primary text-Primary font-medium cursor-pointer inline-block text-center"
                >
                  Email
                </a> */}
                <SellerContactPopup vehicleData={adsData} />

                {
                  adsData?.dealerPhone && (
                    <CommonBtn2 title={"Phone"} value={adsData?.dealerPhone} />
                  )
                }



                {
                  user && (
                    <button
                      onClick={handleClick}
                      className="border px-5 rounded-xl whitespace-nowrap py-2.5 text-white bg-Primary"
                    >
                      {createChatRoom.isPending ? "sending..." : "Send Message"}
                    </button>
                  )
                }



              </div>
            </div>
          </div>

          <h2 className="text-[24px] font-medium text-Dark my-2">
            {adsData?.dealerName} {adsData?.category?.name} Deals
          </h2>

          <div className="bg-white rounded-lg p-6">
            <Title level="title48">{adsData?.title}</Title>
            <p className="text-Grey my-5">{adsData?.stockType}</p>

            <div className="">
              <div className=" gap-6 lg:gap-8">
                {/* image gallery section  */}
                <div className="">
                  <DetailsImageBanner data={adsData} isLoading={isLoading} />
                </div>

                {/* key points  */}
                <PropertyDetails data={adsData} />
              </div>
            </div>
          </div>
        </div>
      </CommonPageWrapper>
    </div>
  );
};

export default AdsViewDetails;
