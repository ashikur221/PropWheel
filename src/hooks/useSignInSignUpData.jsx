import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";


const useSignInSignUpData = () => {
    const axiosPublic = useAxiosPublic();

  return useQuery({
    queryKey: ["signinSignupData"],
    queryFn: async () => {
      const { data } = await axiosPublic.get("/sign");
      if (data) {
        return data.data;
      } else {
        throw new Error(data.message || "Failed to fetch signIn signUp data");
      }
    },
  });
};

export default useSignInSignUpData;