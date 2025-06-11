import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

const useFooterData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["footerData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/footer");
      if (data) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch footer data");
      }
    },
  });
};

export default useFooterData;
