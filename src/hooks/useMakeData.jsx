import useAxiosPublic from "./useAxiosPublic";
import { useQuery } from "@tanstack/react-query";

const useMakeData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["makeData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/make");
      if (data.success) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch make data");
      }
    },
  });
};

export default useMakeData;
