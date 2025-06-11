import React from "react";
import truck from "../../assets/images/truck.png";
import Button from "../common/Button";
import { motion } from "framer-motion";
import { Zooming } from "@/animation/animate";
import { Link } from "react-router-dom";
import useBuyOrSellData from "@/hooks/useBuyOrSellData";

const BuyOrSell = () => {
  const { data: buyOrSellData, isLoading, isError, error } = useBuyOrSellData();

  if (isLoading) {
    return <div>Loading buy sell data...</div>;
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }
  const { message } = buyOrSellData;
  return (
    <motion.div
      variants={Zooming(0.4)}
      initial="initial"
      whileInView={"animate"}
      viewport={{ once: true }}
      className=" "
    >
      <div className="relative w-full h-[500px] ">
        <img
          src={truck}
          alt="Truck Banner"
          className="w-full h-full object-cover rounded-12"
        />

        {/* Dark Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 rounded-12" />

        {/* Centered Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-white text-4xl font-semibold">{message}</h1>
          <Link to={"/contact"}>
            <Button className="mt-6 bg-Secondary">Contact Us</Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default BuyOrSell;
