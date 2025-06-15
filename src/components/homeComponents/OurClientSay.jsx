import React from "react";
import Title from "../common/Title";
import Marquee from "react-fast-marquee";
import MarqueeComponent from "../common/MarqueeComponent";
import useTestimonialData from "@/hooks/useTestimonialData";
import SkeletonCard from "../contactComponents/SkeletonCard";

const OurClientSay = () => {
  const {
    data: testimonialData,
    isLoading,
    isError,
    error,
  } = useTestimonialData();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SkeletonCard /> <SkeletonCard /> <SkeletonCard />
      </div>
    );
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }
  const { sectionTitle, testimonials } = testimonialData || {};
  return (
    <div className="">
      <Title className="text-center mb-12" level="title48">
        {sectionTitle?.split("our client").map((part, index, arr) => (
          <React.Fragment key={index}>
            {part}
            {index < arr.length - 1 && (
              <span className="text-Primary">our client</span>
            )}
          </React.Fragment>
        ))}
      </Title>

      <div className="flex gap-6 flex-col">
        <Marquee direction="right" speed={50} pauseOnHover gradient={false}>
          <MarqueeComponent testimonials={testimonials} />
        </Marquee>
        <Marquee direction="left" speed={50} pauseOnHover gradient={false}>
          <MarqueeComponent testimonials={testimonials} />
        </Marquee>
      </div>
    </div>
  );
};

export default OurClientSay;
