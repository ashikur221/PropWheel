import React from "react";
import { motion } from "framer-motion";
import Title from "../common/Title";
import Button from "../common/Button";
import { FaSearch } from "react-icons/fa";
import { CommonPageWrapper } from "../common/CommonPageWrapper";
import useMakeData from "@/hooks/useMakeData";
import useBrandData from "@/hooks/useBrandData";
import { useForm } from "react-hook-form";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";

const CategoryDetailsBanner = ({ mainData }) => {
  const { image, name } = mainData;
  const MotionTitle = motion(Title);
  const { data: allMake } = useMakeData();
  const { data: allBrand } = useBrandData();
  const { register, handleSubmit } = useForm();
  const { token } = useAuth();
  const navigate = useNavigate();
  const { _id } = useParams();


  const onSubmit = async (data) => {
    if (!token) {
      toast.error('Please login first');
      navigate('/signin')
    }
    console.log("Submitted Data:", data);
    navigate('/search-result', { state: data });

  };

  return (
    <div
      className="h-[350px] min-h-screen flex justify-start items-center px-4 py-8 mb-22"
      style={{
        backgroundImage: `linear-gradient(0deg, #00000066, #00000066), url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <CommonPageWrapper>
        <div className="relative z-20 flex flex-col  justify-center h-full text-white px-2 sm:px-4">
          <div className="w-full max-w-[740px]">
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
              className="leading-custom text-[28px] sm:text-[36px] md:text-[48px] lg:text-[64px] font-bold"
              level="title64"
              viewport={{ once: true }}
            >
              Buy & Sell <span className="text-Secondary">{name}</span>
              <br />
              Easily, Anytime.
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
              className="leading-normal mt-4 sm:mt-6 w-full max-w-[940px] text-[14px] sm:text-[16px] font-extralight"
            >
              Looking for a trailer? You’re in the right place. Our platform
              makes buying and selling trailers simple and fast. Browse
              listings, connect directly, and seal the deal — hassle-free.
            </MotionTitle>

            <motion.div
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

              <Link to={`/buy-details/${_id}`}>
                <button className="py-[10px] px-[16px] cursor-pointer bg-Primary rounded-lg text-white text-xl lg:text-3xl font-semibold hover:scale-95 transform transition-all duration-300 ease-in-out">
                  Explore {name} Listing
                </button>
              </Link>

              {/* <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-12 shadow-sm p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-center gap-3 sm:gap-4">

                <select
                  {...register("make")}
                  className="flex-1  px-4 py-2 rounded-[8px] border border-gray-300 text-black text-sm md:text-base"
                >
                  <option value="">make</option>
                  {allMake?.map((cat) => (
                    <option key={cat?._id} value={cat?.name}>
                      {cat?.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  {...register("price")}
                  placeholder="Price"
                  className="flex-1 w-full sx:w-[175px] px-3 py-2 rounded-[8px] border border-gray-300 text-black"
                />
                <input
                  type="text"
                  {...register("location")}
                  placeholder="Location"
                  className="flex-1 w-full sx:w-[175px] px-3 py-2 rounded-[8px] border border-gray-300 text-black"
                />
                <Button
                  type="submit"
                  className="bg-Primary text-white flex items-center justify-center gap-2 w-full sx:w-[125px] px-6 py-2.5 rounded-[8px] hover:bg-primary-dark transition-all whitespace-nowrap">
                  <FaSearch size={14} />
                  Search
                </Button>
              </form> */}
            </motion.div>
          </div>
        </div>
      </CommonPageWrapper>
    </div>
  );
};

export default CategoryDetailsBanner;
