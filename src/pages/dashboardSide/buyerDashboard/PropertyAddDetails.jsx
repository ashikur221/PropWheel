import Title from "@/components/common/Title";
import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import DetailsImageBanner from "@/components/buyerDashboard/DetailsImageBanner";
import { CustomLocationIcon } from "@/lib/CustomIconPackages";
import { Helmet } from "react-helmet-async";
import { ScrollRestoration, useNavigate, useParams } from "react-router-dom";
import { CommonPageWrapper } from "@/components/common/CommonPageWrapper";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import CommonBtn2 from "@/components/common/CommonBtn2";
import SellerContactPopup from "./SellerContactPopup";
import { imageProvider } from "@/imageProvider/ImageProvider";
import PropertyTextDetails from "./PropertyTextDetails";
import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import PropertySellerContactPopUp from "@/pages/propertyRelated/propertyContact/PropertySellerContactPopUp";

const PropertyAddDetails = () => {
  const navigate = useNavigate();
  const staticAdsData = {
    dealerName: "Prime Properties",
    category: { name: "Luxury" },
    title: "Modern Luxury Villa with Ocean View",
    stockType: "Premium Listing",
    dealerEmail: "contact@primeproperties.com",
    dealerPhone: "+1 (555) 123-4567",
    imageUrls: [
      imageProvider.property7,
      imageProvider.property7,
      imageProvider.property7,
    ],
    features: {
      bedrooms: 4,
      bathrooms: 3,
      squareFeet: 3200,
      yearBuilt: 2020,
      garage: 2,
    },
    price: "$1,250,000",
    description:
      "Stunning modern villa with panoramic ocean views, located in the most prestigious neighborhood. Features floor-to-ceiling windows, smart home technology, and a infinity pool.",
    location: "Malibu, California",
  };
  const { id } = useParams();

  const axiosSecure = useAxiosSecure();
  const axiosPublic = useAxiosPublic();

  const { data: propertyData } = useQuery({
    queryKey: ['single-property', id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/property/listing/details/${id}`);
      return res?.data?.data;
    }
  });

  console.log('propertyData', propertyData);

  const handleClick = () => {
    console.log("Message button clicked");
  };

  return (
    <div>
      <ScrollRestoration />
      <Helmet>
        <title>FusionTech | Property Details</title>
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
                <PropertySellerContactPopUp propertyData={propertyData} />
                <CommonBtn2
                  title={"Phone"}
                  value={propertyData?.agent_phone}
                />
                <button
                  onClick={handleClick}
                  className="border px-5 rounded-xl whitespace-nowrap py-2.5 text-white bg-Primary"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>

          <h2 className="text-[24px] font-medium text-Dark my-2">
            {propertyData?.agent_name} {propertyData?.property_type?.title} Deals
          </h2>

          <div className="bg-white rounded-lg p-6">
            <Title level="title48">{propertyData?.headline}</Title>
            <p className="text-Grey my-5">{propertyData?.listing_type} Listing</p>

            <div className="">
              <div className="gap-6 lg:gap-8">
                {/* image gallery section */}
                <div className="">
                  {/* <DetailsImageBanner data={propertyData} isLoading={false} /> */}
                </div>

                {/* key points */}
                <PropertyTextDetails data={staticAdsData} />
              </div>
            </div>
          </div>
        </div>
      </CommonPageWrapper>
    </div>
  );
};

export default PropertyAddDetails;
