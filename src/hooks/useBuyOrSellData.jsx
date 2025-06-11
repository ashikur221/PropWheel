import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

const useBuyOrSellData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["buyOrSellData"],
    queryFn: async () => {
      const res = await axiosPublic.get("/buy-sell-snap");
      if (res) {
        return res?.data;
      } else {
        throw new Error(data.message || "Failed to fetch buy or sell data");
      }
    },
  });
};

export default useBuyOrSellData;
