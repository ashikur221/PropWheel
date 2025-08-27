import React from "react";
import Title from "../common/Title";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { Link } from "react-router-dom";
import { MoveUpRight } from "lucide-react";

const PopularCategoryCard = ({ data }) => {
  const { name, _id } = data;
  // console.log(_id);
  const axiosSecure = useAxiosSecure();
  const [serverMessage, setServerMessage] = React.useState("");
  const { data: categoryDetailsData } = useQuery({
    queryKey: ["categoryDetailsData", _id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/subCategory/by-category?id=${_id}`);
      setServerMessage(res?.data?.message);
      return res?.data?.data;
    },
  });
  console.log(categoryDetailsData);
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{
        delay: 0.3,
        y: { type: "spring", stiffness: 60 },
        opacity: { duration: 0.3, ease: "easeOut" },
      }}
      viewport={{ once: true }}
    >
      <Title
        level="title48"
        className="text-center text-[#191919] text-[32px] md:text-[48px] "
      >
        Browse Popular <span className="text-Primary">{name}</span> Types
      </Title>
      <p className="text-[#5A5C5F] py-6 w-full lg:w-[50%] mx-auto text-center font-light">
        Buying or selling a trailer has never been easier. Our platform is built
        to make the process simple, fast, and hassle-free. Just follow a few
        easy steps to get started and you're on your way.
      </p>



      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {categoryDetailsData?.length > 0 ? (
          categoryDetailsData?.map((item) => (
            <div className="relative w-full overflow-hidden rounded-lg">
              <img
                className="w-full h-full hover:scale-105 transform transition-all duration-300 ease-in-out"
                src={item?.image}
                alt="image"
              />
              <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#015289] to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 w-full flex justify-between items-center px-4 py-3">
                <h2 className="text-white font-medium text-[18px]">
                  {item?.name}
                </h2>

              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-400">
            {serverMessage}
          </p>
        )}
      </div>
      <div className="flex justify-center mt-8">
        <Link to={`/buy-details/${_id}`}>
          <button className="py-[10px] px-[16px] cursor-pointer bg-gray-300 rounded-lg text-Dark hover:scale-95 transform transition-all duration-300 ease-in-out">
            View Listing
          </button>
        </Link>
      </div>
    </motion.div>
  );
};

export default PopularCategoryCard;
