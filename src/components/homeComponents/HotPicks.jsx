import React from "react";
import Title from "../common/Title";
import hot1 from "../../assets/images/hot1.png";
import hot2 from "../../assets/images/hot2.png";
import hot3 from "../../assets/images/hot3.png";

const HotPicks = () => {
  return (
    <div className="section-padding-x">
      <Title
        className="text-center mb-12 max-w-[600px] w-full mx-auto"
        level="title48"
      >
        Snappy's <span className="text-Primary">Hot Picks</span> Bite-sized
        deals. Big-time value.
      </Title>

      <div className="flex w-full items-center gap-6 h-[374px]">
          <div className="w-[20%] h-full relative group overflow-hidden">
          <img
            src={hot1}
            alt="Hot Pick 3"
            className="w-full h-full object-cover rounded-lg"
          />
                  <div className="absolute flex items-center justify-between p-4 left-0 -bottom-20 rounded-b-12 group-hover:bottom-0 duration-300  w-full h-[76px] bg-custom2">
            <div className="flex flex-col">
              <Title className=" text-white" level={"title12"}>
                2017 FTE 16 Pallet, Tri Zone, Tail gate
              </Title>
              <Title className=" text-white" level={"title12"}>
                24983 Lou Field, Austria
              </Title>
            </div>
                <Title className=" text-white" level={"title12"}>
             $99,000*
              </Title>
          </div>
        </div>
        <div className="w-[60%] h-full relative group overflow-hidden ">
          <img
            src={hot2}
            alt="Hot Pick 2"
            className="w-full h-full object-cover rounded-lg"
          />
          <div className="absolute flex items-center justify-between p-4 left-0 -bottom-20 rounded-b-12 group-hover:bottom-0 duration-300  w-full h-[76px] bg-custom2">
            <div className="flex flex-col">
              <Title className=" text-white" level={"title18"}>
                2017 FTE 16 Pallet, Tri Zone, Tail gate
              </Title>
              <Title className=" text-white" level={"title14"}>
                24983 Lou Field, Austria
              </Title>
            </div>
                <Title className=" text-white" level={"title18"}>
             $99,000*
              </Title>
          </div>
        </div>
        <div className="w-[20%] h-full relative group overflow-hidden">
          <img
            src={hot3}
            alt="Hot Pick 3"
            className="w-full h-full object-cover rounded-lg"
          />
                  <div className="absolute flex items-center justify-between p-4 left-0 -bottom-20 rounded-b-12 group-hover:bottom-0 duration-300  w-full h-[76px] bg-custom2">
            <div className="flex flex-col">
              <Title className=" text-white" level={"title12"}>
                2017 FTE 16 Pallet, Tri Zone, Tail gate
              </Title>
              <Title className=" text-white" level={"title12"}>
                24983 Lou Field, Austria
              </Title>
            </div>
                <Title className=" text-white" level={"title12"}>
             $99,000*
              </Title>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotPicks;
