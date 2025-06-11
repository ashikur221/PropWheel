import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

const useContactBannerData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["contactBannerData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/contact-hero");
      if (data) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch contact banner data");
      }
    },
  });
};

export default useContactBannerData;

export const useContactContantData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["contactContentData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/contact-content");
      if (data) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch contact content data");
      }
    },
  });
};
