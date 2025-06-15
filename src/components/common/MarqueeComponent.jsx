import React from "react";
import Title from "../common/Title";

const MarqueeComponent = ({ testimonials }) => {
  return (
    <div className="flex gap-6  pl-6">
      {testimonials?.map((item, index) => (
        <div
          key={index}
          className="bg-[#F4F2F2] min-w-[300px] max-w-[527px] p-6 rounded-12 flex flex-col gap-6 h-full"
        >
          <div className="flex items-center gap-4">
            <img
              src={item.avatarUrl}
              alt={item.name}
              className="w-14 h-14 object-cover rounded-full"
            />
            <div>
              <Title level="title24">{item.name}</Title>
              <Title className="text-Grey" level="title16">
                {item.role}
              </Title>
            </div>
          </div>
          <Title className="text-Grey" level="title14">
            {item.message}
          </Title>
        </div>
      ))}
    </div>
  );
};

export default MarqueeComponent;
