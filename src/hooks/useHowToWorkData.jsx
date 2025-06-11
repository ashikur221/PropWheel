import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

const useHowToWorkData = () => {
  const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["howitWorksData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/how-it-works");
      if (data.success) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch how it work data");
      }
    },
  });
};

export default useHowToWorkData;
