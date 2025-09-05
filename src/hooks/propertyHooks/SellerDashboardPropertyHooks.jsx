import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../useAxiosSecure"

export const useSellerProperties = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ["sellerProperties"],
        queryFn: async () => {
            const { data } = await axiosSecure.get("/property/listing/all");
            if (data) {
                return data?.data;
            } else {
                throw new Error(data?.message || "Failed to fetch seller properties");
            }
        }
    });
}


export const useSellerSpecificProperties = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ["sellerProperties"],
        queryFn: async () => {
            const { data } = await axiosSecure.get("/seller/properties");
            if (data) {
                return data?.data;
            } else {
                throw new Error(data?.message || "Failed to fetch seller properties");
            }
        }
    });
}

export const useSellerProperty = (id) => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ["sellerProperty", id],
        queryFn: async () => {
            const { data } = await axiosSecure.get(`/property/listing/details/${id}`);
            if(data) {
                return data?.data;
            }else{
                throw new Error(data?.message || "Failed to fetch seller property");
            }
        }
    });
}