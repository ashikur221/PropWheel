import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

const useAboutUsData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["aboutUsData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/about-hero");
      if (data) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch about us data");
      }
    },
  });
};
export default useAboutUsData;

export const useAboutUsData1 = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["aboutUsData1"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/about-us");
      if (data) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch about us data");
      }
    },
  });
};
export const useWhoWeAreData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["whoWeAreData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/who-we-are");
      if (data) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch who we are data");
      }
    },
  });
};
export const useWhyChooseUsData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["whyChooseUsData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/why-choose-us");
      if (data) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch why choose us data");
      }
    },
  });
};
