import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

const useSellData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["sellData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/sell-hero");
      if (data) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch sell data");
      }
    },
  });
};

export default useSellData;
