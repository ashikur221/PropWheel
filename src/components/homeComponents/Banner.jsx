import React, { useState } from "react";
import Title from "../common/Title";
import { FaSearch } from "react-icons/fa";
import Button from "../common/Button";
import { motion } from "framer-motion";
import { useBannerData } from "@/hooks/useBannerdata";
import DOMPurify from 'dompurify';
import SkeletonBanner from "../contactComponents/SkeletonBanner";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import useCategorydata from "@/hooks/useCategorydata";
import useSubCategory from "@/hooks/useSubCategory";
import useMakeData from "@/hooks/useMakeData";
import useBrandData from "@/hooks/useBrandData";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";
import useAxiosSecure from "@/hooks/useAxiosSecure";
const Banner = () => {
  const { data: heroData, isLoading, isError, error } = useBannerData();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const { data: allCategory } = useCategorydata();
  const { data: allSubCategory } = useSubCategory();
  const { data: allMake } = useMakeData();
  const { data: allBrand } = useBrandData();
  const axiosSecure = useAxiosSecure();
  const { token } = useAuth();
  

  const onSubmit = async (data) => {
    if (!token) {
      toast.error('Please login first');
      navigate('/signin')
    }
    console.log("Submitted Data:", data);
    navigate('/search-result', { state: data });
    // try {
    //   const params = {
    //     page: currentPage,
    //     limit: 3,
    //     ...data
    //   }
    //   const res = await axiosSecure.get(`/vehicle`, { params });
    //   if (res) {
    //     console.log(res?.data?.data);
    //     navigate('/search-result', { state: res?.data?.data });

    //   }
    // } catch (error) {
    //   console.log(error?.data?.response?.message);
    // }
  };




  const {
    sectionTitle,
    sectionDescription,
    backgroundContent,
    category,
    subcategory,
    make,
    keyword,
    buttonText,
  } = heroData || {};

  const MotionTitle = motion(Title);
  if (isLoading) {
    return <SkeletonBanner />;
  }

  if (isError) {
    return (
      <div className="text-center py-10 text-red-500">
        Error: {error.message}
      </div>
    );
  }


  return (
    <section className="relative w-full section-padding-x min-h-screen md:h-screen overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={backgroundContent} type="video/mp4" />
      </video>

      {/* Optional Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10" />

      {/* Overlay Content */}
      <div className="relative z-20 flex flex-col justify-center h-full text-white px-4 py-10 sm:py-16 lg:py-20">
        <div className="max-w-[1315px] w-full mx-auto">
          <MotionTitle
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.5,
              x: { type: "spring", stiffness: 60 },
              opacity: { duration: 1 },
              ease: "easeOut",
            }}
            animate={{ opacity: 1 }}
            className="leading-custom text-[24px] sm:text-[36px] lg:text-[64px] mt-20 md:lg-0"
            level="title64"
            viewport={{ once: true }}
          >
            {sectionTitle}
          </MotionTitle>

          <MotionTitle
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{
              delay: 0.3,
              x: { type: "spring", stiffness: 60 },
              opacity: { duration: 0.6 },
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            className="leading-custom mt-4 sm:mt-6 max-w-full sm:max-w-[970px] text-[16px] sm:text-[20px] lg:text-[24px]"
            level="title24"
          >

            <p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(sectionDescription) }} />

          </MotionTitle>

          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{
              duration: 1,
              delay: 0.4,
              y: { type: "spring", stiffness: 60 },
              opacity: { duration: 0.2 },
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            animate={{ opacity: 1 }}
            className="w-full mt-6 sm:mt-8"
          >
            <div className="bg-white rounded-12 shadow-sm p-4 flex flex-col lg:flex-row flex-wrap items-stretch gap-3 sm:gap-4">

              <select
                {...register("categoryId")}
                className="flex-1 min-w-[230px] px-4 py-2 rounded-[8px] border border-gray-300 text-black text-sm md:text-base"
              >
                <option value="">{category}</option>
                {allCategory?.categories?.map((cat) => (
                  <option key={cat?._id} value={cat?._id}>
                    {cat?.name}
                  </option>
                ))}
              </select>

              <select
                {...register("subCategory")}
                className="flex-1 min-w-[230px] px-4 py-2 rounded-[8px] border border-gray-300 text-black text-sm md:text-base"
              >
                <option value="">{subcategory}</option>
                {allSubCategory?.map((cat) => (
                  <option key={cat?._id} value={cat?.name}>
                    {cat?.name}
                  </option>
                ))}
              </select>

              <select
                {...register("make")}
                className="flex-1 min-w-[230px] px-4 py-2 rounded-[8px] border border-gray-300 text-black text-sm md:text-base"
              >
                <option value="">{make}</option>
                {allMake?.map((cat) => (
                  <option key={cat?._id} value={cat?.name}>
                    {cat?.name}
                  </option>
                ))}
              </select>


              <select
                {...register("brand")}
                className="flex-1 min-w-[230px] px-4 py-2 rounded-[8px] border border-gray-300 text-black text-sm md:text-base"
              >
                <option value="">{keyword}</option>
                {allBrand?.map((cat) => (
                  <option key={cat?._id} value={cat?.title}>
                    {cat?.title}
                  </option>
                ))}
              </select>

              <Button
                type="submit"
                className="bg-Primary text-white flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] hover:bg-primary-dark transition-all whitespace-nowrap w-full sm:w-auto text-sm md:text-base"
              >
                <FaSearch size={14} />
                {buttonText}
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Banner;
