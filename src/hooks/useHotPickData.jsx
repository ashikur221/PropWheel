import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

export const useHotPickData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["hotPickData"],
    queryFn: async () => {
      const res = await axiosPublic.get("/hot-pick");
      if (res) {
        return res?.data;
      } else {
        throw new Error(data.message || "Failed to fetch hot pick data");
      }
    },
  });
};
