import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";


const useCategorydata = () => {
     const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["categoryData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/category");
      console.log(data);
      if (data.success) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch category data");
      }
    },
  });
};

export default useCategorydata;