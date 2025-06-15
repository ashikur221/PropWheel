import React from "react";
import { Skeleton } from "../ui/skeleton";

const SkeletonBanner = () => {
  return (
    <div className="flex justify-center items-center w-full h-[50vh] mt-10">
      <div className="flex flex-col space-y-3">
        <Skeleton className="h-[225px] w-[680px] rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[680px]" />
          <Skeleton className="h-4 w-[640px]" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonBanner;
