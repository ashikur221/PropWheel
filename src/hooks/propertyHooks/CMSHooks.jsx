import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../useAxiosPublic";



export const useBuyHeroPropertyData = () => {
    const axiosPublic = useAxiosPublic();

    return useQuery({
        queryKey: ["heroPropertyData"],
        queryFn: async () => {
            const { data } = await axiosPublic.get("/property/buy/hero");
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || "Failed to fetch hero property data");
            }
        },
    });
};
