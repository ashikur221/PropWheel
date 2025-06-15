import React from "react";
import { Skeleton } from "../ui/skeleton";

const SkeletonBanner = () => {
  return (
    <div className="flex justify-center items-center w-full h-[50vh] mt-10">
      <div className="flex ">
        <Skeleton className="h-[60vh] w-[100vw] rounded-xl" />
        
      </div>
    </div>
  );
};

export default SkeletonBanner;
