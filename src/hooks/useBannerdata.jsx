import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

export const useBannerData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["heroData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/home-hero");
      console.log(data);
      if (data.success) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch hero data");
      }
    },
  });
};
