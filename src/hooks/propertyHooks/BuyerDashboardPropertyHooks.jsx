import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../useAxiosSecure"

export const useBuyerSavedProperties = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ["buyerSavedProperties"],
        queryFn: async () => {
            const { data } = await axiosSecure.get("/property/save");
            if (data) {
                return data?.data;
            } else {
                throw new Error(data?.message || "Failed to fetch buyer saved properties");
            }
        }
    });
}