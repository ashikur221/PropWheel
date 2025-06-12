import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";


const usePriceData = () => {
    const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["priceData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/pricing");
      if (data.success) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch pricing data");
      }
    },
  });
};

export default usePriceData;