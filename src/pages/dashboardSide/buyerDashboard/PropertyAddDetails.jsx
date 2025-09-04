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

import PropertyTextDetails from "./PropertyTextDetails";
import { useMutation, useQuery } from "@tanstack/react-query";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import PropertySellerContactPopUp from "@/pages/propertyRelated/propertyContact/PropertySellerContactPopUp";
import { useAuth } from "@/hooks/useAuth";

const PropertyAddDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();

  const axiosSecure = useAxiosSecure();
  const axiosPublic = useAxiosPublic();

  const { data: manageView } = useQuery({
    queryKey: ["manageView", id],
    queryFn: async () => {
      const res = await axiosSecure.put(`/property/listing/view/${id}`);
      return res?.data?.data;
    },
  });

  const { data: propertyData, isLoading } = useQuery({
    queryKey: ['propertyData', id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/property/listing/details/${id}`);
      return res?.data?.data;
    }
  });

  console.log('propertyData', propertyData);

  // Transform API data to match component expectations
  const transformedData = propertyData ? {
    dealerName: propertyData.agent_name,
    agencyName: propertyData.agency_name,
    category: { name: propertyData.property_type?.title },
    title: propertyData.headline,
    stockType: propertyData.listing_type === 'sale' ? 'For Sale' : 'For Rent',
    dealerEmail: propertyData.agent_email,
    dealerPhone: propertyData.agent_phone,
    imageUrls: propertyData.image_urls || [],
    features: {
      bedrooms: propertyData.bedrooms,
      bathrooms: propertyData.bathrooms,
      squareFeet: propertyData.land_area,
      yearBuilt: propertyData.yearBuilt,
      garage: propertyData.garages,
    },
    price: `$${propertyData.price?.toLocaleString()}`,
    description: propertyData.description,
    location: `${propertyData.street}, ${propertyData.suburb}`,
    locationState: propertyData.state,
    locationSuburb: propertyData.suburb,
    propertyType: propertyData.property_type?.title,
    bedrooms: propertyData.bedrooms,
    bathrooms: propertyData.bathrooms,
    squareFeet: propertyData.land_area,
    yearBuilt: propertyData.yearBuilt,
    garage: propertyData.garages,
    landArea: propertyData.land_area,
    landUnit: propertyData.land_unit,
    furnished: propertyData.furnished,
    view: propertyData.view,
    status: propertyData.status,
    createdAt: propertyData.createdAt,
    updatedAt: propertyData.updatedAt,
    isActive: propertyData.isActive,
    isSaved: propertyData.isSaved,
    videoUrl: propertyData.video_url,
  } : null;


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
      listingType: "property"
    };
    createChatRoom.mutate(payload);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!propertyData) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Property Not Found</h2>
          <p className="text-gray-600 mb-4">The property you're looking for doesn't exist or has been removed.</p>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <ScrollRestoration />
      <Helmet>
        <title>FusionTech | {propertyData.headline}</title>
        <meta name="description" content={propertyData.description} />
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
                {user && (<button
                  onClick={handleClick}
                  className="border px-5 cursor-pointer rounded-xl whitespace-nowrap py-2.5 text-white bg-Primary"
                >
                  Send Message
                </button>)}
              </div>
            </div>
          </div>

          <h2 className="text-[24px] font-medium text-Dark my-2">
            {propertyData?.agent_name} {propertyData?.property_type?.title} Deals
          </h2>

          <div className="bg-white rounded-lg p-6">
            <Title level="title48">{propertyData?.headline}</Title>
            <p className="text-Grey my-5">{propertyData?.listing_type === 'sale' ? 'For Sale' : 'For Rent'} Listing</p>

            {/* Price Display */}
            <div className="mb-6">
              <h3 className="text-3xl font-bold text-primary">
                ${propertyData?.price?.toLocaleString()}
              </h3>
              <p className="text-gray-600 text-sm">
                {propertyData?.furnished ? 'Furnished' : 'Unfurnished'} • {propertyData?.status} • {propertyData?.view} views
              </p>
            </div>

            <div className="">
              <div className="gap-6 lg:gap-8">
                {/* image gallery section */}
                <div className="mb-8">
                  <DetailsImageBanner data={transformedData} isLoading={isLoading} />
                </div>

                {/* key points */}
                <PropertyTextDetails data={transformedData} />
              </div>
            </div>
          </div>
        </div>
      </CommonPageWrapper>
    </div>
  );
};

export default PropertyAddDetails;
