import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

const useTestimonialData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["testimonialData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/testimonials");
      if (data) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch testimonial data");
      }
    },
  });
};

export default useTestimonialData;
