import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../useAxiosPublic";

export const usePropertyTypes = () => {
    const axiosPublic = useAxiosPublic();

    return useQuery({
        queryKey: ["PropertyTypes"],
        queryFn: async () => {
            const { data } = await axiosPublic.get("/property/type/all");
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || "Failed to fetch hero property types");
            }
        },
    });
};



export const usePropertyCategory = () => {
    const axiosPublic = useAxiosPublic();

    return useQuery({
        queryKey: ["PropertyCategory"],
        queryFn: async () => {
            const { data } = await axiosPublic.get("/property/category/all");
            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || "Failed to fetch hero property types");
            }
        },
    });
};