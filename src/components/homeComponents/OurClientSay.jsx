import React from "react";
import Title from "../common/Title";
import Marquee from "react-fast-marquee";
import MarqueeComponent from "../common/MarqueeComponent";

const OurClientSay = () => {
  return (
    <div className="">
      <Title className="text-center mb-12" level="title48">
        What <span className="text-Primary">our clients</span> say about us
      </Title>
<div className="flex gap-6 flex-col">
      <Marquee direction="right" speed={50} pauseOnHover gradient={false}>
        <MarqueeComponent />
      </Marquee>
      <Marquee direction="left" speed={50} pauseOnHover gradient={false}>
        <MarqueeComponent />
      </Marquee>

</div>
    </div>
  );
};

export default OurClientSay;
