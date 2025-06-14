import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

const useBrandData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["brandData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/brand");
      if (data.success) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch brand data");
      }
    },
  });
};

export default useBrandData;
